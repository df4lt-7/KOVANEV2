import Link from "next/link";

export default function QuickActions() {
    return (
        <div className="h-full flex flex-col justify-center space-y-3">
            <p className="text-xs tracking-[0.15em] text-text-muted uppercase mb-2">
                Quick Actions
            </p>
            <button className="w-full rounded-lg bg-accent-glass py-3 font-medium text-bg-primary hover:bg-accent-glass">
                + Log a trade
            </button>
            <button className="w-full rounded-lg border border-glass-border py-3 text-text-primary">
                Import CSV
            </button>
            <button className="w-full rounded-lg border border-glass-border py-3 text-text-primary">


                <Link
                    href="/Accounts/Account_Entry">
                    Connect account
                </Link>
            </button>
        </div>
    );
}