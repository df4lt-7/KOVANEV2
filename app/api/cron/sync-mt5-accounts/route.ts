// app/api/cron/sync-mt5-accounts/route.ts
//
// Triggered on a schedule (pg_cron + pg_net → this route). Protected by
// a shared secret header, NOT user auth — there's no logged-in user in
// a scheduled job. Uses the admin client throughout, since it needs to
// read across every user's accounts, which no user-scoped session can do.

import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';
import * as indexnano from '@/lib/indexnano';

export async function POST(request: NextRequest) {
    const cronSecret = request.headers.get('x-cron-secret');
    if (cronSecret !== process.env.CRON_SECRET) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const admin = createAdminClient();

    // Automatic for every account with real credentials filled in — per
    // Hermes's explicit decision, not opt-in.
    const { data: accounts, error: accountsError } = await admin
        .from('accounts')
        .select('id, server, platform_login, platform_password_secret_id, indexnano_connection_id')
        .not('server', 'is', null)
        .not('platform_login', 'is', null)
        .not('platform_password_secret_id', 'is', null);

    if (accountsError) {
        console.error('[sync-mt5-accounts] failed to list eligible accounts:', accountsError);
        return NextResponse.json({ error: 'Failed to list accounts' }, { status: 500 });
    }

    const results: { account_id: string; status: 'ok' | 'failed'; error?: string }[] = [];

    for (const account of accounts ?? []) {
        try {
            await syncOneAccount(admin, account);
            results.push({ account_id: account.id, status: 'ok' });
        } catch (err) {
            // One account failing must not stop the rest of the batch —
            // log it, record it, move on to the next account.
            console.error(`[sync-mt5-accounts] account ${account.id} failed:`, err);
            results.push({
                account_id: account.id,
                status: 'failed',
                error: err instanceof Error ? err.message : 'Unknown error',
            });
        }
    }

    return NextResponse.json({ synced: results.length, results });
}

async function syncOneAccount(
    admin: ReturnType<typeof createAdminClient>,
    account: { id: string; server: string; platform_login: string; indexnano_connection_id: string | null }
) {
    // Reuse an existing connection if it's still alive — avoids paying
    // for a fresh connect on every single hourly sync.
    let connectionId = account.indexnano_connection_id;
    const stillConnected = connectionId ? await indexnano.checkConnect(connectionId) : false;

    if (!stillConnected) {
        const { data: password, error: pwError } = await admin.rpc('get_account_platform_password_admin', {
            p_account_id: account.id,
        });
        if (pwError || !password) {
            throw new Error('No password saved for this account — cannot connect');
        }

        const { connection_id } = await indexnano.connect({
            account_number: account.platform_login,
            password,
            server: account.server,
        });
        connectionId = connection_id;

        await admin.from('accounts').update({ indexnano_connection_id: connectionId }).eq('id', account.id);
    }

    // At this point connectionId is guaranteed non-null LOGICALLY (either
    // it was already valid, or we just set it above) — but TypeScript's
    // control-flow analysis can't prove that across the if-block, so it
    // still sees `string | null` here. This check satisfies TypeScript
    // correctly (a real narrowing, not a suppressed error) and is also a
    // genuine safety net: if connect() ever returned something falsy
    // without throwing, we want to fail loudly here instead of passing
    // null three calls deep into the Indexnano client.
    if (!connectionId) {
        throw new Error('Failed to establish an MT5 connection — no connection id returned');
    }

    const [summary, openOrders, closedOrders] = await Promise.all([
        indexnano.getAccountSummary(connectionId),
        indexnano.getOpenedOrders(connectionId),
        indexnano.getClosedOrders(connectionId),
    ]);

    // Update the account's live equity snapshot.
    await admin
        .from('accounts')
        .update({ current_equity: summary.equity, last_synced_at: new Date().toISOString() })
        .eq('id', account.id);

    // Both open and closed trades sync, per Hermes's decision — open
    // trades show up (closed_at null, pnl_amount null) so reflections can
    // attach to them before they close.
    const allOrders = [...openOrders, ...closedOrders];

    for (const order of allOrders) {
        const isClosed = Boolean(order.closeTime);
        await admin.from('trades').upsert(
            {
                account_id: account.id,
                trading_plan_id: null, // no natural mapping from MT5 — assign later
                external_ticket: order.ticket,
                source: 'mt5_sync',
                symbol: order.symbol,
                direction: order.orderType.toLowerCase().includes('sell') ? 'short' : 'long',
                entry_price: order.openPrice,
                exit_price: isClosed ? order.closePrice : null,
                lot_size: order.lots,
                opened_at: order.openTime,
                closed_at: isClosed ? order.closeTime : null,
                pnl_amount: isClosed ? order.profit : null,
            },
            { onConflict: 'account_id,external_ticket' }
        );
    }

    // Pause the connection to stop billing until the next scheduled sync —
    // matches Indexnano's pay-as-you-go model, don't pay for idle hours.
    await indexnano.pauseDeployment(connectionId);
}