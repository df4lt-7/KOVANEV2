'use client'

import { createClient } from '@/lib/supabase/client'

export function GoogleSignInButton() {
    const supabase = createClient()

    const handleGoogleSignIn = async () => {
        const { error } = await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: {
                redirectTo: `${location.origin}/auth/callback`,
            },
        })
        if (error) console.error(error)
    }

    return (
        <button onClick={handleGoogleSignIn}>
            Continue with Google
        </button>
    )
}