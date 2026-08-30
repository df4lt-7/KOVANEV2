// app/api/trading-plans/route.ts
import { z } from 'zod';

import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createTradingPlanSchema, errorResponse } from '@/lib/validations';

export async function GET() {
    const supabase = await createClient();

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
        return NextResponse.json(errorResponse('Not authenticated', 401), { status: 401 });
    }

    const { data, error } = await supabase
        .from('trading_plans')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) {
        console.error('[GET /api/trading-plans]', error);
        return NextResponse.json(errorResponse('Failed to fetch trading plans', 500), { status: 500 });
    }

    return NextResponse.json({ trading_plans: data });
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

    const parsed = createTradingPlanSchema.safeParse(body);
    if (!parsed.success) {
        return NextResponse.json(
            errorResponse('Validation failed', 400, z.flattenError(parsed.error).fieldErrors),
            { status: 400 }
        );
    }

    const { data, error } = await supabase
        .from('trading_plans')
        .insert({ user_id: user.id, ...parsed.data })
        .select()
        .single();

    if (error) {
        console.error('[POST /api/trading-plans]', error);
        return NextResponse.json(errorResponse('Failed to create trading plan', 500), { status: 500 });
    }

    return NextResponse.json({ trading_plan: data }, { status: 201 });
}

// ─────────────────────────────────────────────────────────
// app/api/rule-templates/route.ts
//
// rule_templates has NO user_id column and NO RLS ownership check tied
// to a specific user — these are shared, prop-firm-defined rule sets
// (e.g. "FTMO", "MyForexFunds"), not something an individual user
// creates for themselves. Read-only from the client's perspective:
// GET lets any authenticated user browse available firm rule sets to
// attach to their account; there's no POST here because you (the
// founder), not end users, will be the one adding new firm templates —
// almost certainly through the Supabase dashboard directly, not an API.
// ─────────────────────────────────────────────────────────

/*
export async function GET() {
  const supabase = await createClient();

  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) {
    return NextResponse.json(errorResponse('Not authenticated', 401), { status: 401 });
  }

  const { data, error } = await supabase
    .from('rule_templates')
    .select('*')
    .order('firm_name', { ascending: true });

  if (error) {
    console.error('[GET /api/rule-templates]', error);
    return NextResponse.json(errorResponse('Failed to fetch rule templates', 500), { status: 500 });
  }

  return NextResponse.json({ rule_templates: data });
}
*/