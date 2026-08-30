// app/signup/check-email/page.tsx
//
// Only reached if email confirmation is ON in your Supabase Auth
// settings — signup() redirects here instead of /dashboard when
// data.session comes back null. If you turn confirmation OFF, this
// page becomes unreachable dead code — fine to delete at that point.

import {KovaneLogo} from "@/components/usages/KovaneLogo";

export default function CheckEmailPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-[#0a0d12] px-4">
            <div className="w-full max-w-sm text-center">
                <div className="flex items-center gap-2 mb-10 justify-center">
                    <KovaneLogo height={32} width={26}/>
                    <span className="text-text-primary tracking-wide text-xl font-display ">KOVANE</span>
                </div>

                <h1 className="text-white text-2xl font-medium mb-2">Check your email</h1>
                <p className="text-white/50 text-sm">
                    We&apos;ve sent a confirmation link to your inbox. Click it to activate your account and
                    sign in.
                </p>
            </div>
        </div>
    );
}