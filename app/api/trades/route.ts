// app/api/trades/route.ts — corrected
// FIX vs. the last version I sent: stop_loss is nullable again (see validations-v2),
// so computeRResult can no longer assume it's always a number. r_result now only
// gets computed when BOTH exit_price AND stop_loss are present — if a trade closed
// with no stop loss on record (real for some broker-sourced trades), r_result stays
// null rather than the function crashing or silently producing garbage. A trade with
// no stop simply has no R-multiple to compute — that's correct, not a bug to paper
// over with a fake value.
// Everything else (account_id + trading_plan_id ownership checks, GET) unchanged.

import { z } from 'zod';

import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createTradeSchema, errorResponse } from '@/lib/validations';

export async function GET(request: NextRequest) {
    const supabase = await createClient();

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
        return NextResponse.json(errorResponse('Not authenticated', 401), { status: 401 });
    }

    const accountId = request.nextUrl.searchParams.get('account_id');
    const limitParam = request.nextUrl.searchParams.get('limit');
    const limit = Math.min(Number(limitParam) || 50, 200);

    let query = supabase
        .from('trades')
        .select('*')
        .order('opened_at', { ascending: false })
        .limit(limit);

    if (accountId) {
        if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(accountId)) {
            return NextResponse.json(errorResponse('account_id must be a valid UUID', 400), { status: 400 });
        }
        query = query.eq('account_id', accountId);
    }

    const { data, error } = await query;

    if (error) {
        console.error('[GET /api/trades]', error);
        return NextResponse.json(errorResponse('Failed to fetch trades', 500), { status: 500 });
    }

    return NextResponse.json({ trades: data });
}

function computeRResult(params: {
    direction: 'long' | 'short';
    entry_price: number;
    exit_price: number;
    stop_loss: number;
}): number {
    const risk = Math.abs(params.entry_price - params.stop_loss);
    if (risk === 0) return 0;
    const reward =
        params.direction === 'long'
            ? params.exit_price - params.entry_price
            : params.entry_price - params.exit_price;
    return reward / risk;
}

export async function POST(request: NextRequest) {
    const supabase = await createClient();

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
        return NextResponse.json(errorResponse('Not authenticated', 401), { status: 401 });
    }

    let body: unknown;
    try {
        body = await request.json();
    } catch {
        return NextResponse.json(errorResponse('Invalid JSON body', 400), { status: 400 });
    }

    const parsed = createTradeSchema.safeParse(body);
    if (!parsed.success) {
        return NextResponse.json(
            errorResponse('Validation failed', 400, z.flattenError(parsed.error).fieldErrors),
            { status: 400 }
        );
    }

    const { data: account, error: accountError } = await supabase
        .from('accounts')
        .select('id')
        .eq('id', parsed.data.account_id)
        .single();

    if (accountError || !account) {
        return NextResponse.json(errorResponse('Account not found', 404), { status: 404 });
    }

    if (parsed.data.trading_plan_id) {
        const { data: plan, error: planError } = await supabase
            .from('trading_plans')
            .select('id')
            .eq('id', parsed.data.trading_plan_id)
            .single();

        if (planError || !plan) {
            return NextResponse.json(errorResponse('Trading plan not found', 404), { status: 404 });
        }
    }

    const { entry_reflection, exit_reflection, ...tradeFields } = parsed.data;

    // Guard on BOTH being present now — stop_loss can legitimately be null.
    const r_result =
        tradeFields.exit_price != null && tradeFields.stop_loss != null
            ? computeRResult({
                direction: tradeFields.direction,
                entry_price: tradeFields.entry_price,
                exit_price: tradeFields.exit_price,
                stop_loss: tradeFields.stop_loss,
            })
            : null;

    const tradeInsertData = {
        ...tradeFields,
        r_result,
        source: parsed.data.source ?? 'manual',
    };

    const { data, error } = await supabase
        .from('trades')
        .insert(tradeInsertData)
        .select()
        .single();

    if (error) {
        console.error('[POST /api/trades]', error);
        return NextResponse.json(errorResponse('Failed to create trade', 500), { status: 500 });
    }

    // Still open: entry_reflection / exit_reflection captured here aren't written to
    // narrative_summaries anywhere in this route — confirm whether a DB trigger
    // handles it, or this needs an explicit insert.

    return NextResponse.json({ trade: data }, { status: 201 });
}