"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
    LayoutDashboard, 
    WalletCards, 
    BookOpen, 
    TrendingUp, 
    Settings
} from "lucide-react";
import { KovaneLogo } from "@/components/usages/KovaneLogo";

const NAV_ITEMS = [
    { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { href: "/accounts", icon: WalletCards, label: "Accounts" },
    { href: "/journal", icon: BookOpen, label: "Journal" },
    { href: "/performance", icon: TrendingUp, label: "Performance" },
    { href: "/settings", icon: Settings, label: "Settings" },
];

export default function Sidebar() {
    const pathname = usePathname();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <aside 
            className="fixed left-0 top-0 z-50 h-screen w-20 flex flex-col justify-between py-6 bg-transparent border-none pointer-events-none"
        >
            <div className="flex flex-col items-center pointer-events-auto">
                <Link href="/" className="mb-10 w-full flex items-center justify-center pl-4 relative group cursor-pointer">
                     <KovaneLogo className="w-8 h-8 opacity-80 text-white shrink-0" />
                     {/* Floating Kovane text always beside the logo */}
                     <span className="absolute left-14 font-display text-white text-xl whitespace-nowrap">Kovane</span>
                </Link>
                
                <nav className="flex flex-col gap-4 w-full px-3">
                    {NAV_ITEMS.map((item) => {
                        const isActive = pathname.startsWith(item.href);
                        return (
                            <Link key={item.href} href={item.href} className="group/nav relative w-full flex justify-center">
                                <div className={`flex items-center justify-center w-12 h-12 rounded-xl transition-all duration-300 shadow-sm ${isActive ? 'bg-[#12151A]/80 border border-white/10 text-[#35D0BA] backdrop-blur-md' : 'bg-transparent text-[#7C838C] hover:text-white hover:bg-[#12151A]/60 hover:backdrop-blur-md'}`}>
                                    <item.icon size={22} strokeWidth={1.75} />
                                </div>
                                {/* Tooltip animation for only the hovered icon */}
                                <div className="absolute left-14 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-[#12151A]/90 backdrop-blur-md border border-glass-border rounded-lg opacity-0 -translate-x-2 group-hover/nav:opacity-100 group-hover/nav:translate-x-0 transition-all duration-300 pointer-events-none whitespace-nowrap z-50 text-sm font-medium text-white shadow-lg">
                                    {item.label}
                                </div>
                            </Link>
                        );
                    })}
                </nav>
            </div>

            <div className="flex flex-col items-center w-full px-3 gap-4 pointer-events-auto">
                <Link href="/profile" className="group/nav relative w-full flex justify-center">
                    <div className={`flex items-center justify-center w-12 h-12 rounded-xl transition-all duration-300 shadow-sm ${pathname.startsWith('/profile') ? 'bg-[#12151A]/80 border border-white/10 text-white backdrop-blur-md' : 'bg-transparent text-[#7C838C] hover:bg-[#12151A]/60 hover:backdrop-blur-md'}`}>
                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#35D0BA] to-[#1D7A8C] flex items-center justify-center shrink-0 shadow-inner">
                            <span className="text-xs text-white font-bold">H</span>
                        </div>
                    </div>
                    {/* Tooltip for profile */}
                    <div className="absolute left-14 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-[#12151A]/90 backdrop-blur-md border border-glass-border rounded-lg opacity-0 -translate-x-2 group-hover/nav:opacity-100 group-hover/nav:translate-x-0 transition-all duration-300 pointer-events-none whitespace-nowrap z-50 text-sm font-medium text-white shadow-lg">
                        Profile
                    </div>
                </Link>
            </div>
        </aside>
    );
}
