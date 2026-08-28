// app/api/accounts/route.ts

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
        .select('*')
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
            errorResponse('Validation failed', 400, parsed.error.flatten().fieldErrors),
            { status: 400 }
        );
    }

    const { data, error } = await supabase
        .from('accounts')
        .insert({ user_id: user.id, ...parsed.data })
        .select()
        .single();

    if (error) {
        console.error('[POST /api/accounts]', error);
        return NextResponse.json(errorResponse('Failed to create account', 500), { status: 500 });
    }

    return NextResponse.json({ account: data }, { status: 201 });
}