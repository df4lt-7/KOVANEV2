// app/api/narrative-summaries/route.ts
import { z } from 'zod';

import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createNarrativeSummarySchema, errorResponse } from '@/lib/validations';

const EXIT_GRACE_HOURS = 3; // keep in sync with sweep_missed_narratives() in Postgres

function computeStatus(type: 'entry' | 'exit', tradeClosedAt: string | null, submittedAt: Date): 'submitted' | 'late' {
    if (type === 'entry') return 'submitted'; // no lateness concept for entry — deadline is trade close, enforced only by the sweep job

    const closedAt = tradeClosedAt ? new Date(tradeClosedAt) : submittedAt;
    const elapsedMs = submittedAt.getTime() - closedAt.getTime();
    return elapsedMs <= EXIT_GRACE_HOURS * 60 * 60 * 1000 ? 'submitted' : 'late';
}

export async function GET(request: NextRequest) {
    const supabase = await createClient();

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
        return NextResponse.json(errorResponse('Not authenticated', 401), { status: 401 });
    }

    const tradeId = request.nextUrl.searchParams.get('trade_id');
    let query = supabase.from('narrative_summaries').select('*').order('recorded_at', { ascending: false });
    if (tradeId) query = query.eq('trade_id', tradeId);

    const { data, error } = await query;

    if (error) {
        console.error('[GET /api/narrative-summaries]', error);
        return NextResponse.json(errorResponse('Failed to fetch narrative summaries', 500), { status: 500 });
    }

    return NextResponse.json({ narrative_summaries: data });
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

    const parsed = createNarrativeSummarySchema.safeParse(body);
    if (!parsed.success) {
        return NextResponse.json(
            errorResponse('Validation failed', 400, z.flattenError(parsed.error).fieldErrors),
            { status: 400 }
        );
    }

    const { data: trade, error: tradeError } = await supabase
        .from('trades')
        .select('closed_at')
        .eq('id', parsed.data.trade_id)
        .single();

    if (tradeError || !trade) {
        return NextResponse.json(errorResponse('Trade not found', 404), { status: 404 });
    }

    const status = computeStatus(parsed.data.type, trade.closed_at, new Date());

    const { data, error } = await supabase
        .from('narrative_summaries')
        .insert({ ...parsed.data, user_id: user.id, status })
        .select()
        .single();

    if (error) {
        if (error.code === '23505') {
            return NextResponse.json(
                errorResponse('A narrative summary already exists for this trade and type', 409),
                { status: 409 }
            );
        }
        console.error('[POST /api/narrative-summaries]', error);
        return NextResponse.json(errorResponse('Failed to create narrative summary', 500), { status: 500 });
    }

    return NextResponse.json({ narrative_summary: data }, { status: 201 });
}