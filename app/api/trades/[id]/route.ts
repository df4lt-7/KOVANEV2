// app/api/trades/[id]/route.ts
import { z } from 'zod';

import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { updateTradeSchema, errorResponse } from '@/lib/validations';

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Next.js 15+: params is a Promise, must be awaited before use — this was
// the root cause of "Invalid account id"/"Invalid trade id" errors when
// params.id was read directly without awaiting first (it silently
// evaluated to undefined, which fails the UUID regex).
export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const supabase = await createClient();

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
        return NextResponse.json(errorResponse('Not authenticated', 401), { status: 401 });
    }

    if (!UUID_RE.test(id)) {
        return NextResponse.json(errorResponse('Invalid trade id', 400), { status: 400 });
    }

    const { data, error } = await supabase.from('trades').select('*').eq('id', id).single();

    if (error || !data) {
        return NextResponse.json(errorResponse('Trade not found', 404), { status: 404 });
    }

    return NextResponse.json({ trade: data });
}

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const supabase = await createClient();

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
        return NextResponse.json(errorResponse('Not authenticated', 401), { status: 401 });
    }

    if (!UUID_RE.test(id)) {
        return NextResponse.json(errorResponse('Invalid trade id', 400), { status: 400 });
    }

    let body: unknown;
    try {
        body = await request.json();
    } catch {
        return NextResponse.json(errorResponse('Invalid JSON body', 400), { status: 400 });
    }

    // .strict() in the schema means this rejects any field not in the
    // allowed patch list — someone cannot sneak account_id or user_id
    // through here even if they try.
    const parsed = updateTradeSchema.safeParse(body);
    if (!parsed.success) {
        return NextResponse.json(
            errorResponse('Validation failed', 400, z.flattenError(parsed.error).fieldErrors),
            { status: 400 }
        );
    }

    if (Object.keys(parsed.data).length === 0) {
        return NextResponse.json(errorResponse('No valid fields to update', 400), { status: 400 });
    }

    // Auto-compute r_result server-side when a trade is being closed
    // (exit_price provided) rather than trusting a client-sent value —
    // this is a grading input, it cannot be client-authored.
    const updatePayload: Record<string, unknown> = { ...parsed.data };
    if (parsed.data.exit_price != null) {
        const { data: trade } = await supabase
            .from('trades')
            .select('entry_price, stop_loss, direction')
            .eq('id', id)
            .single();

        if (trade?.entry_price && trade?.stop_loss) {
            const risk = Math.abs(trade.entry_price - trade.stop_loss);
            const reward =
                trade.direction === 'long'
                    ? parsed.data.exit_price - trade.entry_price
                    : trade.entry_price - parsed.data.exit_price;
            updatePayload.r_result = risk > 0 ? Number((reward / risk).toFixed(2)) : null;
        }
        if (!updatePayload.closed_at) {
            updatePayload.closed_at = new Date().toISOString();
        }
    }

    const { data, error } = await supabase
        .from('trades')
        .update(updatePayload)
        .eq('id', id)
        .select()
        .single();

    if (error || !data) {
        console.error('[PATCH /api/trades/:id]', error);
        return NextResponse.json(errorResponse('Failed to update trade', 500), { status: 500 });
    }

    return NextResponse.json({ trade: data });
}

export async function DELETE(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const supabase = await createClient();

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
        return NextResponse.json(errorResponse('Not authenticated', 401), { status: 401 });
    }

    if (!UUID_RE.test(id)) {
        return NextResponse.json(errorResponse('Invalid trade id', 400), { status: 400 });
    }

    const { error, count } = await supabase
        .from('trades')
        .delete({ count: 'exact' })
        .eq('id', id);

    if (error) {
        console.error('[DELETE /api/trades/:id]', error);
        return NextResponse.json(errorResponse('Failed to delete trade', 500), { status: 500 });
    }

    if (count === 0) {
        return NextResponse.json(errorResponse('Trade not found', 404), { status: 404 });
    }

    return NextResponse.json({ success: true });
}