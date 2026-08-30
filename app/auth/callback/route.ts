// app/auth/callback/route.ts
//
// Google redirects here after the user approves the sign-in, with a
// ?code=... query param. This route exchanges that code for a real
// Supabase session (which sets the auth cookies your middleware and
// every API route depend on) — without this route, the user approves
// on Google's side and then just... lands on a broken page with a
// code that never gets used.

import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET(request: NextRequest) {
    const { searchParams, origin } = request.nextUrl;
    const code = searchParams.get('code');
    // 'next' lets you send the user back to whatever page they started
    // from (e.g. they clicked "sign in" from a specific page) — defaults
    // to the dashboard if nothing was specified.
    const next = searchParams.get('next') ?? '/dashboard';

    if (code) {
        const supabase = await createClient();
        const { error } = await supabase.auth.exchangeCodeForSession(code);

        if (!error) {
            return NextResponse.redirect(`${origin}${next}`);
        }

        console.error('[GET /auth/callback] exchange failed:', error.message);
    }

    // No code, or the exchange failed — send them to login with an error
    // flag your login page can read and display, instead of a blank fail.
    return NextResponse.redirect(`${origin}/login?error=auth_callback_failed`);
}