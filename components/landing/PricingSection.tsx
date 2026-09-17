"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";

export function PricingSection() {
    return (
        <section className="relative py-32 bg-[#050709] border-t border-[#f4f7f9]/[0.07] overflow-hidden">
            {/* Ambient glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[#3fd6e0]/5 blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-6 max-w-4xl relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-[#f4f7f9] tracking-[-0.03em] mb-4">
                        The Founding Offer.
                    </h2>
                    <p className="text-[#f4f7f9]/60 text-lg mb-12 max-w-2xl mx-auto">
                        Kovane is a four-module platform. We are currently shipping module one. 
                        Join now, and your price will never increase when the rest of the platform launches.
                    </p>
                    
                    <div className="bg-[#0d1117]/80 backdrop-blur-md border border-[#f4f7f9]/[0.12] rounded-2xl p-12 max-w-lg mx-auto shadow-2xl relative group mb-8">
                        <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#3fd6e0]/50 to-transparent opacity-50" />
                        
                        <div className="text-sm text-[#3fd6e0] tracking-wider uppercase mb-6 font-semibold">
                            Founding Member
                        </div>
                        
                        <div className="flex items-center justify-center gap-2 mb-6">
                            <span className="text-[#f4f7f9] text-6xl font-bold tracking-[-0.04em]">$28</span>
                            <span className="text-[#f4f7f9]/60 text-xl self-end mb-2">/mo</span>
                            <span className='text-text-muted text-xs'>Locked for the first 100 members</span>
                        </div>
                        
                        <ul className="text-left space-y-4 mb-10 text-[#f4f7f9]/80 border-t border-b border-[#f4f7f9]/[0.05] py-6">
                            <li className="flex items-center gap-3">
                                <div className="w-1.5 h-1.5 rounded-full bg-[#3fd6e0]" />
                                Full Account Hub Access
                            </li>
                            <li className="flex items-center gap-3">
                                <div className="w-1.5 h-1.5 rounded-full bg-[#3fd6e0]" />
                                Unlimited Connected Accounts
                            </li>
                            <li className="flex items-center gap-3">
                                <div className="w-1.5 h-1.5 rounded-full bg-[#3fd6e0]" />
                                Price locked for life (while subscribed)
                            </li>
                        </ul>
                        
                        <Link href="/sign-up" className="block w-full relative px-8 py-4 bg-[#f4f7f9] hover:bg-white text-[#050709] font-semibold transition-colors mb-4 text-center">

                            Claim Founding Price
                        </Link>

                        <p className="text-xs text-[#f4f7f9]/40 uppercase tracking-wide">
                            Cancel Anytime. No Contracts. No Lock-in.
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
