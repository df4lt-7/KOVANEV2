"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    WalletCards,
    BookOpen,
    TrendingUp,
    Settings,
    ClipboardList,
    Bell
} from "lucide-react";
import { KovaneLogo } from "@/components/usages/KovaneLogo";

const NAV_ITEMS = [
    { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { href: "/accounts", icon: WalletCards, label: "Accounts" },
    { href: "/journal", icon: BookOpen, label: "Journal" },
    { href: "/trading-plan", icon: ClipboardList, label: "Trading Plan" },
    { href: "/performance", icon: TrendingUp, label: "Performance" },
    { href: "/settings", icon: Settings, label: "Settings" },
];

export default function Sidebar() {
    const pathname = usePathname();
    const [mounted, setMounted] = useState(false);
    const [showNotifications, setShowNotifications] = useState(false);

    // Mock notifications
    const notifications = [
        { id: 1, type: "reflection", message: "EURUSD trade is open — record your entry reflection", tradeId: 1, urgent: true },
        { id: 2, type: "drawdown", message: "Apex Phase 1 is at 82% daily loss limit", urgent: true },
        { id: 3, type: "reflection", message: "XAUUSD exit reflection due in 2h 14m", tradeId: 2, urgent: false },
        { id: 4, type: "target", message: "FTMO Phase 2 is 92% to weekly profit target", urgent: false },
    ];

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    const urgentCount = notifications.filter(n => n.urgent).length;

    return (
        <aside
            className="fixed left-0 top-0 z-50 h-screen w-20 flex flex-col justify-between py-6 bg-transparent border-none pointer-events-none"
        >
            <div className="flex flex-col items-center pointer-events-auto">
                {/* Logo Section */}
                <Link href="/dashboard" className="mb-8 w-full flex items-center justify-center pl-4 relative group cursor-pointer">
                     <KovaneLogo className="w-8 h-8 opacity-80 text-white shrink-0" />
                     <span className="absolute left-14 font-display text-xl tracking-[0.25em] whitespace-nowrap text-text-primary px-2">KOVANE</span>
                </Link>

                {/* Notification Bell */}
                <div className="relative mb-6 w-full flex justify-center">
                    <button
                        onClick={() => setShowNotifications(!showNotifications)}
                        className="group/bell relative flex items-center justify-center w-12 h-12 rounded-xl transition-all duration-300 text-[#7C838C] hover:text-white hover:bg-[#12151A]/60 hover:backdrop-blur-md"
                    >
                        <Bell size={22} strokeWidth={1.75} />
                        {urgentCount > 0 && (
                            <span className="absolute top-2 right-2 w-4 h-4 bg-[#E8A33D] rounded-full text-[9px] font-bold text-black flex items-center justify-center shadow-[0_0_8px_rgba(232,163,61,0.6)] animate-pulse">
                                {urgentCount}
                            </span>
                        )}
                    </button>

                    {/* Notification Dropdown */}
                    {showNotifications && (
                        <>
                            <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)} />
                            <div className="absolute left-16 top-0 z-50 w-80 bg-[#12151A]/95 backdrop-blur-xl border border-glass-border rounded-xl shadow-2xl overflow-hidden">
                                <div className="px-4 py-3 border-b border-glass-border flex justify-between items-center">
                                    <h3 className="text-sm font-medium text-white">Notifications</h3>
                                    <span className="text-xs text-text-muted">{notifications.length} active</span>
                                </div>
                                <div className="max-h-80 overflow-y-auto">
                                    {notifications.map((n) => (
                                        <Link
                                            key={n.id}
                                            href={n.tradeId ? `/journal?tradeId=${n.tradeId}` : n.type === 'drawdown' ? '/accounts' : '/dashboard'}
                                            onClick={() => setShowNotifications(false)}
                                            className="block px-4 py-3 border-b border-glass-border/50 hover:bg-white/5 transition-colors group/notif"
                                        >
                                            <div className="flex items-start gap-3">
                                                <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${n.urgent ? 'bg-[#E8A33D] shadow-[0_0_6px_rgba(232,163,61,0.5)]' : 'bg-[#35D0BA]'}`} />
                                                <div>
                                                    <p className="text-sm text-white group-hover/notif:text-[#35D0BA] transition-colors">{n.message}</p>
                                                    <p className="text-xs text-text-dim mt-1">
                                                        {n.type === 'reflection' ? 'Reflection Required' : n.type === 'drawdown' ? 'Risk Alert' : 'Goal Progress'}
                                                    </p>
                                                </div>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </>
                    )}
                </div>

                {/* Nav Items */}
                <nav className="flex flex-col gap-3 w-full px-3">
                    {NAV_ITEMS.map((item) => {
                        const isActive = pathname.startsWith(item.href);
                        return (
                            <Link key={item.href} href={item.href} className="group/nav relative w-full flex justify-center">
                                <div className={`flex items-center justify-center w-12 h-12 rounded-xl transition-all duration-300 shadow-sm ${isActive ? 'bg-[#12151A]/80 border border-white/10 text-[#35D0BA] backdrop-blur-md' : 'bg-transparent text-[#7C838C] hover:text-white hover:bg-[#12151A]/60 hover:backdrop-blur-md'}`}>
                                    <item.icon size={22} strokeWidth={1.75} />
                                </div>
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
                    <div className="absolute left-14 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-[#12151A]/90 backdrop-blur-md border border-glass-border rounded-lg opacity-0 -translate-x-2 group-hover/nav:opacity-100 group-hover/nav:translate-x-0 transition-all duration-300 pointer-events-none whitespace-nowrap z-50 text-sm font-medium text-white shadow-lg">
                        Profile
                    </div>
                </Link>
            </div>
        </aside>
    );
}
