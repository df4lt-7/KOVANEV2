// app/signup/page.tsx

import { Suspense } from 'react';
import Link from 'next/link';
import { signup } from '@/app/auth/action';
import { GoogleSignInButton } from '@/components/sign-in/Google_Sign_in';
import {KovaneLogo} from "@/components/usages/KovaneLogo";

// 1. Separate component to safely await dynamic searchParams
async function ErrorBanner({
                               searchParams,
                           }: {
    searchParams: Promise<{ error?: string }>;
}) {
    const { error } = await searchParams;

    if (!error) return null;

    return (
        <div className="mb-4 rounded-lg bg-red-500/10 border border-red-500/20 px-4 py-3 text-sm text-red-400">
            {decodeURIComponent(error)}
        </div>
    );
}

// 2. Main page shell (prerendered statically)
export default function SignupPage({
                                       searchParams,
                                   }: {
    searchParams: Promise<{ error?: string }>;
}) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-[#0a0d12] px-4">
            <div className="w-full max-w-sm">
                <div className="flex items-center gap-2 mb-10 justify-center">
                    <KovaneLogo height={26} width={24}/>
                    <span className="tracking-[0.2em] text-lg text-text-primary font-display">KOVANE</span>
                </div>

                <h1 className="text-white text-2xl font-medium mb-1">Create your account</h1>
                <p className="text-white/50 text-sm mb-8">Start building your trading discipline</p>

                {/* Wrapped in Suspense to isolate dynamic data access */}
                <Suspense fallback={null}>
                    <ErrorBanner searchParams={searchParams} />
                </Suspense>
                <div >

                    <div className="mb-6 ">
                        <GoogleSignInButton />
                    </div>

                    <div className="flex items-center gap-3 mb-6">
                        <div className="h-px flex-1 bg-white/10" />
                        <span className="text-white/30 text-xs">OR</span>
                        <div className="h-px flex-1 bg-white/10" />
                    </div>

                    <form action={signup} className="space-y-4">
                        <div>
                            <label htmlFor="email" className="block text-xs text-white/50 mb-1.5">
                                Email
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                required
                                className="w-full rounded-lg bg-white/5 border border-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-teal-400/50"
                                placeholder="you@example.com"
                            />
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-xs text-white/50 mb-1.5">
                                Password
                            </label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                required
                                minLength={8}
                                className="w-full rounded-lg bg-white/5 border border-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-teal-400/50"
                                placeholder="At least 8 characters"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full rounded-lg bg-teal-400 hover:bg-teal-300 transition-colors px-4 py-2.5 text-sm font-medium text-black"
                        >
                            Create account
                        </button>
                    </form>
                </div>

                <p className="text-center text-sm text-white/50 mt-6">
                    Already have an account?{' '}
                    <Link href="/login" className="text-teal-400 hover:text-teal-300">
                        Sign in
                    </Link>
                </p>
            </div>
        </div>
    );
}