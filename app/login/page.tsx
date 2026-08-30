// app/login/page.tsx

import Link from 'next/link';
import { login } from '@/app/auth/action';
import { GoogleSignInButton } from '@/components/sign-in/Google_Sign_in';

export default async function LoginPage({
                                            searchParams,
                                        }: {
    searchParams: Promise<{ error?: string }>;
}) {
    const { error } = await searchParams;

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#0a0d12] px-4">
            <div className="w-full max-w-sm">
                {/* Logo — matches the KOVANE wordmark + triangle icon from your dashboard */}
                <div className="flex items-center gap-2 mb-10 justify-center">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M12 2L22 20H2L12 2Z" stroke="#2dd4bf" strokeWidth="1.5" />
                        <path d="M12 20L2 6H22L12 20Z" stroke="#2dd4bf" strokeWidth="1.5" opacity="0.5" />
                    </svg>
                    <span className="text-white tracking-[0.2em] text-sm font-medium">KOVANE</span>
                </div>

                <h1 className="text-white text-2xl font-medium mb-1">Welcome back</h1>
                <p className="text-white/50 text-sm mb-8">Sign in to your account</p>

                {error && (
                    <div className="mb-4 rounded-lg bg-red-500/10 border border-red-500/20 px-4 py-3 text-sm text-red-400">
                        {decodeURIComponent(error)}
                    </div>
                )}

                <div className="mb-6">
                    <GoogleSignInButton />
                </div>

                <div className="flex items-center gap-3 mb-6">
                    <div className="h-px flex-1 bg-white/10" />
                    <span className="text-white/30 text-xs">OR</span>
                    <div className="h-px flex-1 bg-white/10" />
                </div>

                <form action={login} className="space-y-4">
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
                            className="w-full rounded-lg bg-white/5 border border-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-teal-400/50"
                            placeholder="••••••••"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full rounded-lg bg-teal-400 hover:bg-teal-300 transition-colors px-4 py-2.5 text-sm font-medium text-black"
                    >
                        Sign in
                    </button>
                </form>

                <p className="text-center text-sm text-white/50 mt-6">
                    Don&apos;t have an account?{' '}
                    <Link href="/sign-up" className="text-teal-400 hover:text-teal-300">
                        Sign up
                    </Link>
                </p>
            </div>
        </div>
    );
}