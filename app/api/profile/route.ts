// app/api/profile/route.ts
import { z } from 'zod';
// Singleton, same pattern as trading-goals — one profile row per user.

import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { updateProfileSchema, errorResponse } from '@/lib/validations';

export async function GET() {
    const supabase = await createClient();

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
        return NextResponse.json(errorResponse('Not authenticated', 401), { status: 401 });
    }

    const { data, error } = await supabase.from('profiles').select('*').eq('id', user.id).single();

    if (error || !data) {
        console.error('[GET /api/profile]', error);
        return NextResponse.json(errorResponse('Profile not found', 404), { status: 404 });
    }

    return NextResponse.json({ profile: data });
}

export async function PATCH(request: NextRequest) {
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

    const parsed = updateProfileSchema.safeParse(body);
    if (!parsed.success) {
        return NextResponse.json(
            errorResponse('Validation failed', 400, z.flattenError(parsed.error).fieldErrors),
            { status: 400 }
        );
    }

    if (Object.keys(parsed.data).length === 0) {
        return NextResponse.json(errorResponse('No valid fields to update', 400), { status: 400 });
    }

    const { data, error } = await supabase
        .from('profiles')
        .update(parsed.data)
        .eq('id', user.id)
        .select()
        .single();

    if (error) {
        console.error('[PATCH /api/profile]', error);
        return NextResponse.json(errorResponse('Failed to update profile', 500), { status: 500 });
    }

    return NextResponse.json({ profile: data });
}