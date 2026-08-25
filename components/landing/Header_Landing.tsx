"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { LiquidSurface } from "@/components/usages/GlassPanel";

const navLinks = [
    { label: "Features", href: "#features" },
    { label: "Community", href: "#community" },
    { label: "Pricing", href: "#pricing" },
];

const Header = () => {
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 w-full px-4 pt-4">
            <LiquidSurface className="mx-auto max-w-6xl rounded-2xl border border-[#1E2126] backdrop-blur-xl">
                {/* Floating Inner Container with your original sizes */}
                <div className="relative flex h-16 w-full items-center justify-between px-6">
                    {/* Left: Logo */}
                    <div className="flex flex-col items-start">
                        <h1 className="font-display text-2xl font-semibold tracking-tight text-[#f4f7f9]">
                            Kovane
                        </h1>
                        <span className="flow-line mt-0.5 h-px w-12" aria-hidden="true" />
                    </div>

                    {/* Center: Nav links (desktop) */}
                    <nav className="hidden items-center gap-8 md:flex">
                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                className="text-sm tracking-wide text-[#f4f7f9]/50 transition-colors duration-300 hover:text-[#3fd6e0]"
                            >
                                {link.label}
                            </a>
                        ))}
                    </nav>

                    {/* Right: CTA + Mobile menu */}
                    <div className="flex items-center gap-4">
                        <Link
                            href="/sign-in"
                            className="hidden text-sm text-[#f4f7f9]/60 transition-colors hover:text-[#f4f7f9] md:inline-flex"
                        >
                            Login
                        </Link>
                        <Link
                            href="/sign-in"
                            className="hidden border border-[#3fd6e0]/30 bg-[#3fd6e0]/10 px-5 py-2 text-sm font-medium text-[#3fd6e0] transition-colors hover:bg-[#3fd6e0]/20 md:inline-flex"
                        >
                            Get Started
                        </Link>

                        {/* Mobile hamburger */}
                        <button
                            onClick={() => setMobileOpen(!mobileOpen)}
                            className="text-[#f4f7f9]/70 transition-colors hover:text-[#f4f7f9] md:hidden"
                            aria-label="Toggle menu"
                        >
                            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {mobileOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            className="overflow-hidden border-t border-[#1E2126] bg-[#0A0B0D]/95 backdrop-blur-xl md:hidden"
                        >
                            <nav className="flex flex-col gap-4 px-6 py-6">
                                {navLinks.map((link) => (
                                    <a
                                        key={link.href}
                                        href={link.href}
                                        onClick={() => setMobileOpen(false)}
                                        className="text-lg text-[#f4f7f9]/60 transition-colors hover:text-[#3fd6e0]"
                                    >
                                        {link.label}
                                    </a>
                                ))}
                                <div className="mt-2 flex flex-col gap-3 border-t border-[#f4f7f9]/10 pt-4">
                                    <Link
                                        href="/sign-in"
                                        className="text-[#f4f7f9]/60 transition-colors hover:text-[#f4f7f9]"
                                    >
                                        Login
                                    </Link>
                                    <Link
                                        href="/sign-in"
                                        className="border border-[#3fd6e0]/30 bg-[#3fd6e0]/10 px-5 py-3 text-center font-medium text-[#3fd6e0] transition-colors hover:bg-[#3fd6e0]/20"
                                    >
                                        Get Started
                                    </Link>
                                </div>
                            </nav>
                        </motion.div>
                    )}
                </AnimatePresence>
            </LiquidSurface>

            <style>{`
                .flow-line {
                    background: linear-gradient(
                        90deg,
                        transparent 0%,
                        #35D0BA 50%,
                        transparent 100%
                    );
                    background-size: 200% 100%;
                    animation: flow-sweep 6s ease-in-out infinite;
                }
                @keyframes flow-sweep {
                    0% { background-position: 200% 0; }
                    100% { background-position: -200% 0; }
                }
                @media (prefers-reduced-motion: reduce) {
                    .flow-line { animation: none; background-position: 0 0; }
                }
            `}</style>
        </header>
    );
};

export default Header;