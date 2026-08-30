// app/api/trades/route.ts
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
    const limit = Math.min(Number(limitParam) || 50, 200); // hard cap — never let a client request unbounded rows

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

    // Confirm the account_id actually belongs to this user before inserting.
    // RLS will block a cross-user insert at the DB level too, but checking
    // here first lets you return a clean 404 instead of a generic RLS
    // rejection the frontend can't easily interpret.
    const { data: account, error: accountError } = await supabase
        .from('accounts')
        .select('id')
        .eq('id', parsed.data.account_id)
        .single();

    if (accountError || !account) {
        return NextResponse.json(errorResponse('Account not found', 404), { status: 404 });
    }

    const { data, error } = await supabase
        .from('trades')
        .insert(parsed.data) // no user_id here — trades has no such column; ownership is via account_id → accounts.user_id
        .select()
        .single();

    if (error) {
        console.error('[POST /api/trades]', error);
        return NextResponse.json(errorResponse('Failed to create trade', 500), { status: 500 });
    }

    return NextResponse.json({ trade: data }, { status: 201 });
}