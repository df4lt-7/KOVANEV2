// app/api/rule-templates/route.ts
import { z } from 'zod';
//
// Rules are now manually entered PER ACCOUNT by the trader themselves —
// not picked from a shared firm catalog. Fields offered depend on the
// account's type:
//   - challenge / funded → max_drawdown, daily_loss_limit,
//     profit_target always; consistency_score is OFFERED but optional —
//     not every prop firm scores on consistency
//   - personal (live trading)            → max_drawdown, daily_loss_limit,
//     profit_target only; consistency_score isn't offered at all — it's
//     a prop-firm evaluation concept, doesn't apply to a live account
// Both types also accept additional_rules (jsonb) as a catch-all for any
// prop-firm-specific rule that doesn't have its own dedicated column.
//
// POST creates the rule set AND links it to the account in one call —
// the client doesn't need two separate requests.

import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import {
    createPropFirmRuleTemplateSchema,
    createPersonalRuleTemplateSchema,
    errorResponse,
} from '@/lib/validations';

const PROP_FIRM_TYPES = ['challenge', 'funded'];

export async function GET(request: NextRequest) {
    const supabase = await createClient();

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
        return NextResponse.json(errorResponse('Not authenticated', 401), { status: 401 });
    }

    const accountId = request.nextUrl.searchParams.get('account_id');

    let query = supabase.from('rule_templates').select('*').order('created_at', { ascending: false });
    if (accountId) {
        // rule_templates has no account_id column directly — it's linked
        // via accounts.rule_template_id — so look the account up first.
        const { data: account, error: accountError } = await supabase
            .from('accounts')
            .select('rule_template_id')
            .eq('id', accountId)
            .single();

        if (accountError || !account) {
            return NextResponse.json(errorResponse('Account not found', 404), { status: 404 });
        }
        if (!account.rule_template_id) {
            return NextResponse.json({ rule_template: null });
        }
        query = query.eq('id', account.rule_template_id);
    }

    const { data, error } = await query;

    if (error) {
        console.error('[GET /api/rule-templates]', error);
        return NextResponse.json(errorResponse('Failed to fetch rule templates', 500), { status: 500 });
    }

    return NextResponse.json(accountId ? { rule_template: data[0] ?? null } : { rule_templates: data });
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

    if (typeof body !== 'object' || body === null || !('account_id' in body)) {
        return NextResponse.json(errorResponse('account_id is required', 400), { status: 400 });
    }
    const { account_id, ...ruleFields } = body as Record<string, unknown>;

    if (typeof account_id !== 'string') {
        return NextResponse.json(errorResponse('account_id must be a string', 400), { status: 400 });
    }

    // Look up the account to determine which rule set applies. This also
    // confirms the account exists and belongs to this user — RLS on
    // 'accounts' means a cross-user account_id simply won't be found.
    const { data: account, error: accountError } = await supabase
        .from('accounts')
        .select('id, type')
        .eq('id', account_id)
        .single();

    if (accountError || !account) {
        return NextResponse.json(errorResponse('Account not found', 404), { status: 404 });
    }

    const isPropFirmAccount = PROP_FIRM_TYPES.includes(account.type);
    const schema = isPropFirmAccount ? createPropFirmRuleTemplateSchema : createPersonalRuleTemplateSchema;

    const parsed = schema.safeParse(ruleFields);
    if (!parsed.success) {
        return NextResponse.json(
            errorResponse(
                `Validation failed for a '${account.type}' account`,
                400,
                z.flattenError(parsed.error).fieldErrors
            ),
            { status: 400 }
        );
    }

    // Two writes: create the rule set, then link it to the account.
    // These aren't wrapped in a single DB transaction here — if the second
    // write fails, the rule_templates row is rolled back manually below so
    // you don't end up with an orphaned, unlinked row. For a fully atomic
    // version later, this belongs in a Postgres function (same pattern as
    // sweep_missed_narratives) — flagging that as a known gap, not hiding it.
    const { data: ruleTemplate, error: insertError } = await supabase
        .from('rule_templates')
        .insert({ user_id: user.id, ...parsed.data })
        .select()
        .single();

    if (insertError) {
        console.error('[POST /api/rule-templates] insert failed', insertError);
        return NextResponse.json(errorResponse('Failed to create rule template', 500), { status: 500 });
    }

    const { error: linkError } = await supabase
        .from('accounts')
        .update({ rule_template_id: ruleTemplate.id })
        .eq('id', account_id);

    if (linkError) {
        console.error('[POST /api/rule-templates] link failed, rolling back', linkError);
        await supabase.from('rule_templates').delete().eq('id', ruleTemplate.id);
        return NextResponse.json(errorResponse('Failed to link rule template to account', 500), { status: 500 });
    }

    return NextResponse.json({ rule_template: ruleTemplate }, { status: 201 });
}