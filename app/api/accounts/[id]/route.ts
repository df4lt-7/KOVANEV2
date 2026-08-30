// app/api/accounts/[id]/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { renameAccountSchema, errorResponse } from '@/lib/validations';
import { z } from 'zod';

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Same exclusion as the list route — platform_password_secret_id is
// internal plumbing, it never needs to reach the frontend.
const SAFE_COLUMNS = 'id, user_id, rule_template_id, nickname, broker_name, type, platform, server, platform_login, initial_balance, current_equity, currency, connected_at, last_synced_at, created_at, updated_at';

export async function GET(_request: NextRequest, { params }: { params: { id: string } }) {
    const supabase = await createClient();

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
        return NextResponse.json(errorResponse('Not authenticated', 401), { status: 401 });
    }

    if (!UUID_RE.test(params.id)) {
        return NextResponse.json(errorResponse('Invalid account id', 400), { status: 400 });
    }

    const { data, error } = await supabase
        .from('accounts')
        .select(SAFE_COLUMNS)
        .eq('id', params.id)
        .single();

    if (error || !data) {
        return NextResponse.json(errorResponse('Account not found', 404), { status: 404 });
    }

    return NextResponse.json({ account: data });
}

// PATCH is deliberately narrow — rename ONLY. Every other account field
// (broker, balance, type, credentials) has no edit path on purpose;
// changing those is a bigger decision than a rename and isn't part of
// what was asked for here. If that changes, this route should stay this
// narrow and a separate, explicit "edit account" endpoint should be
// built instead of quietly widening this one.
export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
    const supabase = await createClient();

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
        return NextResponse.json(errorResponse('Not authenticated', 401), { status: 401 });
    }

    if (!UUID_RE.test(params.id)) {
        return NextResponse.json(errorResponse('Invalid account id', 400), { status: 400 });
    }

    let body: unknown;
    try {
        body = await request.json();
    } catch {
        return NextResponse.json(errorResponse('Invalid JSON body', 400), { status: 400 });
    }

    const parsed = renameAccountSchema.safeParse(body);
    if (!parsed.success) {
        return NextResponse.json(
            errorResponse('Validation failed', 400, z.flattenError(parsed.error).fieldErrors),
            { status: 400 }
        );
    }

    const { data, error } = await supabase
        .from('accounts')
        .update({ nickname: parsed.data.nickname })
        .eq('id', params.id)
        .select(SAFE_COLUMNS)
        .single();

    if (error || !data) {
        console.error('[PATCH /api/accounts/:id]', error);
        return NextResponse.json(errorResponse('Failed to rename account', 500), { status: 500 });
    }

    return NextResponse.json({ account: data });
}

export async function DELETE(_request: NextRequest, { params }: { params: { id: string } }) {
    const supabase = await createClient();

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
        return NextResponse.json(errorResponse('Not authenticated', 401), { status: 401 });
    }

    if (!UUID_RE.test(params.id)) {
        return NextResponse.json(errorResponse('Invalid account id', 400), { status: 400 });
    }

    // Deleting an account is clean here — unlike the full delete_own_data()
    // function used for whole-user deletion, a single account's trades
    // (account_id) genuinely have a real CASCADE constraint with no
    // RESTRICT in the way, so this doesn't need the same explicit-order
    // workaround. Verified this against the live schema before relying on it.
    const { error, count } = await supabase
        .from('accounts')
        .delete({ count: 'exact' })
        .eq('id', params.id);

    if (error) {
        console.error('[DELETE /api/accounts/:id]', error);
        return NextResponse.json(errorResponse('Failed to delete account', 500), { status: 500 });
    }

    if (count === 0) {
        return NextResponse.json(errorResponse('Account not found', 404), { status: 404 });
    }

    return NextResponse.json({ success: true });
}