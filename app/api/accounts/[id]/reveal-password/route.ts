// app/api/accounts/[id]/reveal-password/route.ts
//
// POST, not GET — this returns sensitive data, and GET requests are
// more likely to end up cached, logged in browser history, or captured
// in server access logs. Deliberately never called automatically; only
// in direct response to a user clicking "Reveal password".

import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { errorResponse } from '@/lib/validations';

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Next.js 15+: params is a Promise, must be awaited before use.
export async function POST(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const supabase = await createClient();

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
        return NextResponse.json(errorResponse('Not authenticated', 401), { status: 401 });
    }

    if (!UUID_RE.test(id)) {
        return NextResponse.json(errorResponse('Invalid account id', 400), { status: 400 });
    }

    // get_account_platform_password() independently re-checks that this
    // account belongs to auth.uid() before decrypting anything — this
    // route doesn't trust its own auth check alone to gate access to the
    // vault, the database does too.
    const { data, error } = await supabase.rpc('get_account_platform_password', {
        p_account_id: id,
    });

    if (error) {
        console.error('[POST /api/accounts/:id/reveal-password]', error.message);
        return NextResponse.json(errorResponse('Could not reveal password', 403), { status: 403 });
    }

    return NextResponse.json({ password: data });
}