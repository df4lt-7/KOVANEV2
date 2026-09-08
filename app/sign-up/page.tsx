// app/signup/page.tsx
"use client";

import React, { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { GlassPanel } from "@/components/usages/GlassPanel";
import { signup, login } from "@/app/auth/action";
import { GoogleSignInButton } from "@/components/sign-in/Google_Sign_in";

type Mode = 'signup' | 'login';

function AuthForm() {
    const searchParams = useSearchParams();
    const urlError = searchParams.get('error');

    const [mode, setMode] = useState<Mode>('signup');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [clientError, setClientError] = useState('');

    const displayedError = clientError || (urlError ? decodeURIComponent(urlError) : '');

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setClientError('');

        if (mode === 'signup' && password !== confirmPassword) {
            setClientError("Passwords don't match");
            return;
        }

        setSubmitting(true);
        const formData = new FormData(e.currentTarget);

        if (mode === 'signup') {
            await signup(formData);
        } else {
            await login(formData);
        }
    }

    return (
        <div className="w-full max-w-sm">
            <div className="flex items-center gap-2 mb-8 justify-center">
                <span className="font-display text-lg tracking-[0.2em] text-white">KOVANE</span>
            </div>

            <GlassPanel className="p-6">
                <div className="flex mb-6 bg-[#12151A] border border-glass-border rounded-lg p-1">
                    <button
                        type="button"
                        onClick={() => { setMode('signup'); setClientError(''); }}
                        className={`flex-1 py-2 rounded-md text-sm font-medium transition-colors ${
                            mode === 'signup' ? 'bg-[#35D0BA] text-[#0A0B0D]' : 'text-text-muted hover:text-white'
                        }`}
                    >
                        Sign Up
                    </button>
                    <button
                        type="button"
                        onClick={() => { setMode('login'); setClientError(''); }}
                        className={`flex-1 py-2 rounded-md text-sm font-medium transition-colors ${
                            mode === 'login' ? 'bg-[#35D0BA] text-[#0A0B0D]' : 'text-text-muted hover:text-white'
                        }`}
                    >
                        Log In
                    </button>
                </div>

                <h1 className="text-xl font-display text-white mb-1">
                    {mode === 'signup' ? 'Create your account' : 'Welcome back'}
                </h1>
                <p className="text-sm text-text-muted mb-6">
                    {mode === 'signup' ? 'Start building your trading discipline' : 'Sign in to your account'}
                </p>

                {displayedError && (
                    <div className="mb-4 rounded-lg bg-red-500/10 border border-red-500/20 px-4 py-2.5 text-sm text-red-400">
                        {displayedError}
                    </div>
                )}

                <div className="mb-6">
                    <GoogleSignInButton />
                </div>

                <div className="flex items-center gap-3 mb-6">
                    <div className="h-px flex-1 bg-glass-border" />
                    <span className="text-text-dim text-xs">OR</span>
                    <div className="h-px flex-1 bg-glass-border" />
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {mode === 'signup' && (
                        <div>
                            <label className="block text-xs text-text-muted uppercase tracking-wider mb-2">Full Name</label>
                            <input
                                name="full_name"
                                type="text"
                                required
                                className="w-full bg-[#12151A] border border-glass-border text-sm rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#35D0BA] transition-colors"
                                placeholder="Your name"
                            />
                        </div>
                    )}

                    <div>
                        <label className="block text-xs text-text-muted uppercase tracking-wider mb-2">Email</label>
                        <input
                            name="email"
                            type="email"
                            required
                            className="w-full bg-[#12151A] border border-glass-border text-sm rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#35D0BA] transition-colors"
                            placeholder="you@example.com"
                        />
                    </div>

                    <div>
                        <label className="block text-xs text-text-muted uppercase tracking-wider mb-2">Password</label>
                        <input
                            name="password"
                            type="password"
                            required
                            minLength={mode === 'signup' ? 8 : undefined}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-[#12151A] border border-glass-border text-sm rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#35D0BA] transition-colors"
                            placeholder={mode === 'signup' ? 'At least 8 characters' : '••••••••'}
                        />
                    </div>

                    {mode === 'signup' && (
                        <div>
                            <label className="block text-xs text-text-muted uppercase tracking-wider mb-2">Confirm Password</label>
                            <input
                                type="password"
                                required
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                className="w-full bg-[#12151A] border border-glass-border text-sm rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#35D0BA] transition-colors"
                                placeholder="Re-enter your password"
                            />
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={submitting}
                        className="w-full bg-[#35D0BA] text-[#0A0B0D] px-5 py-3 rounded-lg font-medium hover:bg-[#1D7A8C] hover:text-white transition-colors disabled:opacity-50 mt-2"
                    >
                        {submitting ? 'Please wait...' : mode === 'signup' ? 'Create account' : 'Sign in'}
                    </button>
                </form>
            </GlassPanel>
        </div>
    );
}

export default function AuthPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-[#0A0B0D] px-4">
            <Suspense fallback={<div className="text-text-muted text-sm">Loading...</div>}>
                <AuthForm />
            </Suspense>
        </div>
    );
}