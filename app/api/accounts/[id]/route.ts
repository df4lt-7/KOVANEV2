import { z } from 'zod';
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { updateAccountCredentialsSchema, errorResponse } from '@/lib/validations';

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const SAFE_COLUMNS = 'id, user_id, rule_template_id, nickname, broker_name, type, platform, server, platform_login, initial_balance, current_equity, currency, connected_at, last_synced_at, indexnano_connection_id, created_at, updated_at';

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const supabase = await createClient();

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
        return NextResponse.json(errorResponse('Not authenticated', 401), { status: 401 });
    }
    if (!UUID_RE.test(id)) {
        return NextResponse.json(errorResponse('Invalid account id', 400), { status: 400 });
    }

    const { data, error } = await supabase
        .from('accounts')
        .select(SAFE_COLUMNS)
        .eq('id', id)
        .eq('user_id', user.id)
        .single();

    if (error || !data) {
        return NextResponse.json(errorResponse('Account not found', 404), { status: 404 });
    }
    return NextResponse.json({ account: data });
}

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const supabase = await createClient();

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
        return NextResponse.json(errorResponse('Not authenticated', 401), { status: 401 });
    }
    if (!UUID_RE.test(id)) {
        return NextResponse.json(errorResponse('Invalid account id', 400), { status: 400 });
    }

    let body: unknown;
    try {
        body = await request.json();
    } catch {
        return NextResponse.json(errorResponse('Invalid JSON body', 400), { status: 400 });
    }

    const parsed = updateAccountCredentialsSchema.safeParse(body);
    if (!parsed.success) {
        return NextResponse.json(
            errorResponse('Validation failed', 400, z.flattenError(parsed.error).fieldErrors),
            { status: 400 }
        );
    }

    const { password, ...accountFields } = parsed.data;

    // Any connection-relevant field changing invalidates the cached
    // Indexnano session — force a fresh reconnect next sync instead of
    // reusing a connection tied to now-stale credentials.
    const connectionFieldsChanged = 'server' in accountFields || 'platform_login' in accountFields || password;
    const updatePayload: Record<string, unknown> = { ...accountFields };
    if (connectionFieldsChanged) {
        updatePayload.indexnano_connection_id = null;
    }

    if (Object.keys(updatePayload).length > 0) {
        const { error: updateError } = await supabase
            .from('accounts')
            .update(updatePayload)
            .eq('id', id)
            .eq('user_id', user.id);

        if (updateError) {
            console.error('[PATCH /api/accounts/:id] metadata update error:', updateError);
            return NextResponse.json(errorResponse('Failed to update account credentials', 500), { status: 500 });
        }
    }

    if (password) {
        const { error: vaultError } = await supabase.rpc('set_account_platform_password', {
            p_account_id: id,
            p_password: password,
        });
        if (vaultError) {
            console.error('[PATCH /api/accounts/:id] vault password update error:', vaultError);
            return NextResponse.json(errorResponse('Failed to update platform password', 500), { status: 500 });
        }
    }

    const { data: updatedAccount, error: fetchError } = await supabase
        .from('accounts')
        .select(SAFE_COLUMNS)
        .eq('id', id)
        .eq('user_id', user.id)
        .single();

    if (fetchError || !updatedAccount) {
        return NextResponse.json(errorResponse('Account updated, but failed to fetch fresh record', 500), { status: 500 });
    }
    return NextResponse.json({ account: updatedAccount });
}

export async function DELETE(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const supabase = await createClient();

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
        return NextResponse.json(errorResponse('Not authenticated', 401), { status: 401 });
    }
    if (!UUID_RE.test(id)) {
        return NextResponse.json(errorResponse('Invalid account id', 400), { status: 400 });
    }

    const { error, count } = await supabase
        .from('accounts')
        .delete({ count: 'exact' })
        .eq('id', id)
        .eq('user_id', user.id);

    if (error) {
        console.error('[DELETE /api/accounts/:id]', error);
        return NextResponse.json(errorResponse('Failed to delete account', 500), { status: 500 });
    }
    if (count === 0) {
        return NextResponse.json(errorResponse('Account not found', 404), { status: 404 });
    }
    return NextResponse.json({ success: true });
}