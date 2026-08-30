// app/api/trading-goals/route.ts
import { z } from 'zod';
//
// One row per trader, not per account — personal targets ("hit $500
// today", "don't lose more than $250 today") evaluated against a
// trader's TOTAL capital across accounts. Separate concept from
// rule_templates, which are per-account, often prop-firm-imposed rules.
//
// This is a singleton, not a list: GET returns the trader's one goals
// row (or null if never set), PUT upserts it. No POST/DELETE — there's
// nothing to create multiple of or remove, just update or leave unset.
//
// KNOWN GAP: comparing actual progress against these targets requires
// summing realized dollar PnL for the period, but trades.r_result is an
// R-multiple, not a dollar amount — there's no dollar PnL field on
// trades yet. This route only stores the targets; computing "did you
// hit today's target" is a separate, not-yet-built piece.

import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { updateTradingGoalsSchema, errorResponse } from '@/lib/validations';

export async function GET() {
    const supabase = await createClient();

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
        return NextResponse.json(errorResponse('Not authenticated', 401), { status: 401 });
    }

    const { data, error } = await supabase
        .from('trading_goals')
        .select('*')
        .eq('user_id', user.id)
        .maybeSingle(); // no row yet is a valid state, not an error

    if (error) {
        console.error('[GET /api/trading-goals]', error);
        return NextResponse.json(errorResponse('Failed to fetch trading goals', 500), { status: 500 });
    }

    return NextResponse.json({ trading_goals: data });
}

export async function PUT(request: NextRequest) {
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

    const parsed = updateTradingGoalsSchema.safeParse(body);
    if (!parsed.success) {
        return NextResponse.json(
            errorResponse('Validation failed', 400, z.flattenError(parsed.error).fieldErrors),
            { status: 400 }
        );
    }

    // upsert on user_id (which has a UNIQUE constraint) — first save creates
    // the row, every save after that updates the same one.
    const { data, error } = await supabase
        .from('trading_goals')
        .upsert({ user_id: user.id, ...parsed.data }, { onConflict: 'user_id' })
        .select()
        .single();

    if (error) {
        console.error('[PUT /api/trading-goals]', error);
        return NextResponse.json(errorResponse('Failed to save trading goals', 500), { status: 500 });
    }

    return NextResponse.json({ trading_goals: data });
}