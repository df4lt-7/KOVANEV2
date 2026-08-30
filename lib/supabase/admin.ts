// lib/supabase/admin.ts
//
// This client uses the SECRET key, which bypasses RLS entirely — it
// must NEVER be imported into any file that could run in the browser
// (no 'use client' components, nothing sent to the frontend). It exists
// for exactly one reason right now: auth.admin.deleteUser() requires
// admin privileges that no user-scoped client (publishable key) has
// access to, no matter how the request is authenticated.
//
// Env var: SUPABASE_SECRET_KEY — deliberately has NO NEXT_PUBLIC_ prefix.
// If you ever see this value in browser dev tools or a client bundle,
// something is wrong and needs fixing immediately.

import { createClient as createSupabaseClient } from '@supabase/supabase-js';

export function createAdminClient() {
    return createSupabaseClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SECRET_KEY!,
        {
            auth: {
                autoRefreshToken: false,
                persistSession: false,
            },
        }
    );
}