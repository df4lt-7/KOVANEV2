// app/api/accounts/route.ts
import { z } from 'zod';

import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createAccountSchema, errorResponse } from '@/lib/validations';

export async function GET() {
    const supabase = await createClient();

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
        return NextResponse.json(errorResponse('Not authenticated', 401), { status: 401 });
    }

    const { data, error } = await supabase
        .from('accounts')
        .select('id, user_id, rule_template_id, nickname, broker_name, type, platform, server, platform_login, initial_balance, current_equity, currency, connected_at, last_synced_at, created_at, updated_at')
        .order('created_at', { ascending: false });

    if (error) {
        console.error('[GET /api/accounts]', error);
        return NextResponse.json(errorResponse('Failed to fetch accounts', 500), { status: 500 });
    }

    return NextResponse.json({ accounts: data });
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

    const parsed = createAccountSchema.safeParse(body);
    if (!parsed.success) {
        return NextResponse.json(
            errorResponse('Validation failed', 400, z.flattenError(parsed.error).fieldErrors),
            { status: 400 }
        );
    }

    // platform_password never goes into the insert directly — it has to
    // go through set_account_platform_password(), which routes it into
    // Vault. Everything else inserts normally.
    const { platform_password, ...accountFields } = parsed.data;

    const { data, error } = await supabase
        .from('accounts')
        .insert({ user_id: user.id, ...accountFields })
        .select('id, user_id, rule_template_id, nickname, broker_name, type, platform, server, platform_login, initial_balance, current_equity, currency, connected_at, last_synced_at, created_at, updated_at')
        .single();

    if (error) {
        console.error('[POST /api/accounts]', error);
        return NextResponse.json(errorResponse('Failed to create account', 500), { status: 500 });
    }

    if (platform_password) {
        const { error: vaultError } = await supabase.rpc('set_account_platform_password', {
            p_account_id: data.id,
            p_password: platform_password,
        });

        if (vaultError) {
            // The account itself was created successfully — don't fail the
            // whole request over the password specifically, but be loud
            // about it rather than silently pretending it saved.
            console.error('[POST /api/accounts] account created but password storage failed:', vaultError.message);
            return NextResponse.json(
                { account: data, warning: 'Account created, but the password could not be saved. You can add it later.' },
                { status: 201 }
            );
        }
    }

    return NextResponse.json({ account: data }, { status: 201 });
}