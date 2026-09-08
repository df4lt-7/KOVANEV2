// app/(auth)/actions.ts
'use server'

import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { redirect } from 'next/navigation'
import { headers } from 'next/headers'
import { signupSchema, loginSchema } from '@/lib/validations'

export async function signup(formData: FormData) {
    // Validated the same way every API route validates input — 'as string'
    // casts on formData.get() lie to TypeScript if the field is missing
    // (you'd get null pretending to be a string); this actually checks.
    const parsed = signupSchema.safeParse({
        full_name: formData.get('full_name'),
        email: formData.get('email'),
        password: formData.get('password'),
    })

    if (!parsed.success) {
        const message = parsed.error.issues[0]?.message ?? 'Invalid input'
        redirect('/signup?error=' + encodeURIComponent(message))
    }

    const supabase = await createClient()
    const origin = (await headers()).get('origin')

    const { data, error } = await supabase.auth.signUp({
        email: parsed.data.email,
        password: parsed.data.password,
        options: {
            // Without this, the confirmation email link sends the user to a
            // generic Supabase page instead of back into your app's callback
            // route — meaning they'd confirm their email but never actually
            // get signed into Kovane.
            emailRedirectTo: `${origin}/auth/callback`,
            // This lands in auth.users.raw_user_meta_data — exactly what
            // handle_new_user() already reads via raw_user_meta_data->>'full_name'
            // when it creates the profiles row. No separate write needed here;
            // the trigger picks this up automatically the moment the user is
            // created.
            data: {
                full_name: parsed.data.full_name,
            },
        },
    })

    if (error) {
        redirect('/signup?error=' + encodeURIComponent(error.message))
    }

    // signUp() only returns a live session if email confirmation is OFF
    // in your Supabase project settings. If it's ON (the default), there's
    // no session yet — the user still has to click the link in their inbox.
    // Redirecting to /dashboard in that case would just bounce them right
    // back to /login via your middleware, which is confusing, not broken —
    // but sending them somewhere that explains "check your email" instead
    // is the correct UX either way.
    if (!data.session) {
        redirect('/signup/check-email')
    }

    redirect('/dashboard')
}

export async function login(formData: FormData) {
    const parsed = loginSchema.safeParse({
        email: formData.get('email'),
        password: formData.get('password'),
    })

    if (!parsed.success) {
        const message = parsed.error.issues[0]?.message ?? 'Invalid input'
        redirect('/signup?error=' + encodeURIComponent(message))
    }

    const supabase = await createClient()

    const { error } = await supabase.auth.signInWithPassword({
        email: parsed.data.email,
        password: parsed.data.password,
    })

    if (error) {
        redirect('/signup?error=' + encodeURIComponent(error.message))
    }

    redirect('/dashboard')
}

export async function logout() {
    const supabase = await createClient()
    await supabase.auth.signOut()
    redirect('/signup')
}

export async function deleteAccount() {
    const supabase = await createClient()

    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) {
        redirect('/signup')
    }

    // Step 1: clear all owned data in the deterministic, RESTRICT-safe
    // order defined in the delete_own_data() Postgres function — this
    // runs through the user's own authenticated client, so RLS still
    // genuinely scopes it to their own data even though the function
    // itself is security definer.
    const { error: dataError } = await supabase.rpc('delete_own_data')
    if (dataError) {
        console.error('[deleteAccount] failed to clear user data:', dataError.message)
        redirect('/settings?error=' + encodeURIComponent('Failed to delete account data. Nothing was removed — try again.'))
    }

    // Step 2: remove the actual auth user. This is the ONLY step that
    // needs the admin client — deleting a user is not something any
    // user-scoped client can do to themselves, regardless of RLS.
    // profiles cascades automatically once this succeeds.
    const admin = createAdminClient()
    const { error: deleteError } = await admin.auth.admin.deleteUser(user.id)

    if (deleteError) {
        // Data is already gone at this point but the auth user survived —
        // flag this loudly rather than pretending it succeeded. A user
        // stuck in this state can still log in to an empty account, which
        // is confusing but not data-unsafe; needs manual follow-up.
        console.error('[deleteAccount] data cleared but auth user deletion failed:', deleteError.message)
        redirect('/settings?error=' + encodeURIComponent('Account data was removed but final deletion failed — contact support.'))
    }

    await supabase.auth.signOut()
    redirect('/goodbye')
}