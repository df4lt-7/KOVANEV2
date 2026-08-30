// components/auth/google-sign-in-button.tsx
'use client'; // required — this runs in the browser on click, not on the server

import { createClient } from '@/lib/supabase/client';

export function GoogleSignInButton() {
    const supabase = createClient();

    async function handleGoogleSignIn() {
        const { error } = await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: {
                // This must exactly match a URL you've added to Supabase's
                // Auth → URL Configuration → Redirect URLs allowlist, or the
                // OAuth flow will fail after the user approves on Google's side.
                redirectTo: `${window.location.origin}/auth/callback`,
            },
        });

        if (error) {
            // In production, surface this in your UI (toast/inline error)
            // rather than just logging — a silent failure here means the
            // user clicks the button and nothing visibly happens.
            console.error('Google sign-in failed:', error.message);
        }
        // No need to redirect manually on success — signInWithOAuth handles
        // navigating the browser to Google itself.
    }

    return (
        <button
            onClick={handleGoogleSignIn}
            type="button"
            className="flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-white w-full hover:bg-white/10 transition-colors"
        >
            {/* Swap in your actual Google icon asset — this is a placeholder */}
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84c-.21 1.13-.84 2.09-1.8 2.73v2.27h2.91c1.7-1.57 2.69-3.88 2.69-6.64z"/>
                <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.91-2.27c-.81.54-1.84.86-3.05.86-2.34 0-4.32-1.58-5.03-3.71H.96v2.34C2.44 15.98 5.48 18 9 18z"/>
                <path fill="#FBBC05" d="M3.97 10.7A5.4 5.4 0 013.68 9c0-.59.1-1.17.29-1.7V4.96H.96A9 9 0 000 9c0 1.45.35 2.83.96 4.04l3.01-2.34z"/>
                <path fill="#EA4335" d="M9 3.58c1.32 0 2.51.45 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0 5.48 0 2.44 2.02.96 4.96l3.01 2.34C4.68 5.16 6.66 3.58 9 3.58z"/>
            </svg>
            Continue with Google
        </button>
    );
}