"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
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
    const [showLogoText, setShowLogoText] = useState(true);

    // Mock notifications
    const notifications = [
        {
            id: 1,
            type: "reflection",
            message: "EURUSD trade is open — record your entry reflection",
            tradeId: 1,
            urgent: true
        },
        { id: 2, type: "drawdown", message: "Apex Phase 1 is at 82% daily loss limit", urgent: true },
        { id: 3, type: "reflection", message: "XAUUSD exit reflection due in 2h 14m", tradeId: 2, urgent: false },
        { id: 4, type: "target", message: "FTMO Phase 2 is 92% to weekly profit target", urgent: false },
    ];


        const [isHovered, setIsHovered] = useState(false);

        useEffect(() => {
            setMounted(true);

            const timer = setTimeout(() => {
                setShowLogoText(false);
            }, 1500);

            return () => clearTimeout(timer);
        }, []);

        if (!mounted) return null;

        // 2. Define isTextVisible here BEFORE the return statement
        const isTextVisible = showLogoText || isHovered;




    const urgentCount = notifications.filter(n => n.urgent).length;

    return (
        <>
            {/* MOBILE TOP HEADER BAR */}
            <header className="md:hidden fixed top-0 left-0 right-0 z-40 bg-[#0A0B0D]/85 backdrop-blur-xl border-b border-white/10 px-4 py-2.5 flex items-center justify-between">
                <Link href="/dashboard" className="flex items-center gap-2.5">
                    <KovaneLogo className="w-7 h-7 text-white" />
                    <span className="font-display text-lg tracking-[0.2em] text-white font-semibold">KOVANE</span>
                </Link>

                <div className="flex items-center gap-2">
                    <div className="relative">
                        <button
                            onClick={() => setShowNotifications(!showNotifications)}
                            className="relative p-2 rounded-xl text-zinc-400 hover:text-white bg-white/5 border border-white/10 transition-colors"
                        >
                            <Bell size={18} />
                            {urgentCount > 0 && (
                                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#E8A33D] rounded-full text-[9px] font-bold text-black flex items-center justify-center animate-pulse">
                                    {urgentCount}
                                </span>
                            )}
                        </button>

                        {/* Mobile Notifications Dropdown */}
                        {showNotifications && (
                            <>
                                <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)} />
                                <div className="absolute right-0 top-12 z-50 w-72 bg-[#12151A]/95 backdrop-blur-2xl border border-white/15 rounded-2xl shadow-2xl overflow-hidden">
                                    <div className="px-4 py-3 border-b border-white/10 flex justify-between items-center">
                                        <h3 className="text-xs font-semibold uppercase tracking-wider text-white">Notifications</h3>
                                        <span className="text-[10px] text-zinc-400">{notifications.length} active</span>
                                    </div>
                                    <div className="max-h-72 overflow-y-auto">
                                        {notifications.map((n) => (
                                            <Link
                                                key={n.id}
                                                href={n.tradeId ? `/journal?tradeId=${n.tradeId}` : n.type === 'drawdown' ? '/accounts' : '/dashboard'}
                                                onClick={() => setShowNotifications(false)}
                                                className="block px-3.5 py-2.5 border-b border-white/5 hover:bg-white/5 transition-colors"
                                            >
                                                <p className="text-xs text-white font-medium">{n.message}</p>
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            </>
                        )}
                    </div>

                    <Link href="/profile" className="p-1">
                        <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-[#35D0BA] to-[#1D7A8C] flex items-center justify-center shadow-inner">
                            <span className="text-xs text-white font-bold">H</span>
                        </div>
                    </Link>
                </div>
            </header>

            {/* MOBILE APPLE-STYLE FLOATING GLASS DOCK */}
            <nav className="md:hidden fixed bottom-3 left-3 right-3 z-40 bg-[#12151A]/90 backdrop-blur-2xl border border-white/15 rounded-2xl p-1.5 flex items-center justify-around shadow-[0_10px_35px_rgba(0,0,0,0.85)]">
                {NAV_ITEMS.map((item) => {
                    const isActive = pathname.startsWith(item.href);
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-300 ${
                                isActive
                                    ? "bg-[#35D0BA]/15 text-[#35D0BA] border border-[#35D0BA]/30 shadow-[0_0_15px_rgba(53,208,186,0.2)]"
                                    : "text-zinc-400 hover:text-white"
                            }`}
                        >
                            <item.icon size={20} strokeWidth={isActive ? 2.2 : 1.75} />
                            <span className="text-[10px] font-medium mt-0.5 tracking-tight">{item.label}</span>
                        </Link>
                    );
                })}
            </nav>

            {/* DESKTOP FLOATING LEFT SIDEBAR */}
            <aside className="hidden md:flex fixed left-0 top-0 z-50 h-screen w-20 flex-col justify-between py-6 bg-transparent border-none pointer-events-none">
                <div className="flex flex-col items-center pointer-events-auto">
                    {/* Logo Section */}
                    <Link
                        href="/dashboard"
                        onMouseEnter={() => setIsHovered(true)}
                        onMouseLeave={() => setIsHovered(false)}
                        className="mb-8 flex items-center justify-start pl-6 w-full relative group cursor-pointer h-10"
                    >
                        <KovaneLogo className="w-8 h-8 opacity-80 text-white shrink-0 z-10 transition-transform duration-300 group-hover:scale-105" />

                        <AnimatePresence>
                            {isTextVisible && (
                                <motion.span
                                    initial={{ opacity: 0, x: -10, filter: "blur(4px)" }}
                                    animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                                    exit={{
                                        opacity: 0,
                                        x: -25,
                                        filter: "blur(4px)",
                                    }}
                                    transition={{
                                        duration: 0.5,
                                        ease: [0.4, 0, 0.2, 1],
                                    }}
                                    className="absolute left-16 font-display text-xl tracking-[0.25em] whitespace-nowrap text-text-primary z-0 pointer-events-none"
                                >
                                    KOVANE
                                </motion.span>
                            )}
                        </AnimatePresence>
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
        </>
    );
}