'use client'
import React, { useState, useEffect } from 'react'
import {LiquidSurface} from  "@/components/usages/GlassPanel";
import { NAV } from "@/lib/constants";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const NavBar = () => {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);

    const isActive = (path: string) => {
        if (path === '/') return pathname === '/';
        return pathname.startsWith(path);
    };

    useEffect(() => {
        if (!isOpen) return;
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setIsOpen(false);
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen]);

    useEffect(() => {
        document.body.style.overflow = isOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [isOpen]);

    return (
        <>
            {/* Trigger */}
            <button
                onClick={() => setIsOpen(true)}
                aria-label="Open menu"
                aria-expanded={isOpen}
                className="flex items-center justify-center h-8 w-8 rounded-md text-[#7C838C] transition-colors duration-200 hover:text-[#EDEEF0] hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#35D0BA] cursor-pointer"
            >
                <Menu size={18} strokeWidth={1.75} />
            </button>

            {/* Overlay */}
            {isOpen && (
                <div
                    onClick={() => setIsOpen(false)}
                    aria-hidden="true"
                    className="fixed inset-0 z-40 bg-black/60 backdrop-blur-[2px] transition-opacity duration-300"
                />
            )}

            {/* Drawer */}
            <div
                role="dialog"
                aria-modal="true"
                aria-label="Navigation menu"
                aria-hidden={!isOpen}
                className={`fixed top-0 left-0 z-50 h-dvh w-72 max-w-[80vw] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isOpen ? "translate-x-0" : "-translate-x-full"
                }`}
            >
                <LiquidSurface
                    className="h-full w-full p-6 flex flex-col justify-between border-r border-[#1E2126] bg-[#0A0B0D]/95 border-be-transparent"
                    radius={12}
                >
                    <div>
                        <div className="flex items-center justify-between mb-10">
                            <span className="font-mono text-[11px] tracking-widest text-[#7C838C] uppercase">
                                Menu
                            </span>
                            <button
                                onClick={() => setIsOpen(false)}
                                aria-label="Close menu"
                                className="flex items-center justify-center h-7 w-7 rounded-md text-[#7C838C] hover:text-[#EDEEF0] hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#35D0BA] cursor-pointer transition-colors duration-200"
                            >
                                <X size={16} strokeWidth={1.75} />
                            </button>
                        </div>

                        <ul className="flex flex-col">
                            {NAV.map(({ href, items }) => {
                                const active = isActive(href);
                                return (
                                    <li key={href} className="relative">
                                        {active && (
                                            <span
                                                className="absolute left-[-24px] top-1/2 -translate-y-1/2 h-4 w-[2px] bg-[#35D0BA]"
                                                aria-hidden="true"
                                            />
                                        )}
                                        <Link
                                            href={href}
                                            onClick={() => setIsOpen(false)}
                                            className={`block py-2.5 text-[15px] tracking-[-0.01em] transition-colors duration-200 focus-visible:outline-none focus-visible:text-[#35D0BA] ${
                                                active
                                                    ? "font-medium text-[#EDEEF0]"
                                                    : "text-[#7C838C] hover:text-[#EDEEF0]"
                                            }`}
                                        >
                                            {items}
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </LiquidSurface>
            </div>
        </>
    );
};

export default NavBar;