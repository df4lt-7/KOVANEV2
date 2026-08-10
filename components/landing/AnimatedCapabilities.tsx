"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { AlertTriangle, TrendingUp, CheckCircle, Clock } from "lucide-react";

export function AnimatedCapabilities() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const yMove = useTransform(scrollYProgress, [0, 1], [50, -50]);

    return (
        <section ref={containerRef} className="relative bg-[#050709] border-t border-[#f4f7f9]/[0.07] overflow-hidden">
            <div className="bg-noise absolute inset-0 z-0 opacity-30" />
            
            <div className="container mx-auto px-6 max-w-7xl relative z-10 py-32">
                <div className="text-center mb-24">
                    <motion.h2 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-6xl font-bold text-[#f4f7f9] tracking-[-0.04em]"
                    >
                        See it in action.
                    </motion.h2>
                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-[#f4f7f9]/60 mt-6 text-xl max-w-2xl mx-auto"
                    >
                        We don't ask for your input. We pull the data straight from the broker.
                    </motion.p>
                </div>

                <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
                    {/* Left side: The features */}
                    <div className="space-y-16">
                        <motion.div 
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="flex gap-6 group"
                        >
                            <div className="mt-1 w-14 h-14 rounded-full bg-[#3fd6e0]/5 border border-[#3fd6e0]/20 flex items-center justify-center shrink-0 group-hover:bg-[#3fd6e0]/10 transition-colors">
                                <TrendingUp className="w-6 h-6 text-[#3fd6e0]" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-semibold text-[#f4f7f9] mb-3">Automated Trade Journaling</h3>
                                <p className="text-[#f4f7f9]/60 leading-relaxed text-lg">
                                    The moment you close a trade on MT4/MT5/DXTrade, Kovane logs the exact entry, exit, fees, and R-multiple.
                                </p>
                            </div>
                        </motion.div>

                        <motion.div 
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                            className="flex gap-6 group"
                        >
                            <div className="mt-1 w-14 h-14 rounded-full bg-[#e8a33d]/5 border border-[#e8a33d]/20 flex items-center justify-center shrink-0 group-hover:bg-[#e8a33d]/10 transition-colors">
                                <AlertTriangle className="w-6 h-6 text-[#e8a33d]" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-semibold text-[#f4f7f9] mb-3">Live Drawdown Monitoring</h3>
                                <p className="text-[#f4f7f9]/60 leading-relaxed text-lg">
                                    If you are nearing your 5% daily loss limit, Kovane flags it instantly so you don't blow the account by mistake.
                                </p>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right side: The animated UI mockup */}
                    <div className="relative h-[500px]">
                        <div className="absolute inset-0 bg-gradient-to-tr from-[#3fd6e0]/10 to-transparent blur-[80px] rounded-full" />
                        
                        <motion.div 
                            style={{ y: yMove }}
                            className="relative w-full h-full border border-[#f4f7f9]/[0.08] bg-[#0d1117]/80 backdrop-blur-xl rounded-2xl p-8 shadow-2xl flex flex-col gap-6 overflow-hidden"
                        >
                            {/* Inner highlight */}
                            <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent z-10" />

                            {/* Animated Trade Log */}
                            <motion.div 
                                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ delay: 0.4, duration: 0.6, type: "spring", bounce: 0.4 }}
                                className="bg-[#12151a] border border-[#f4f7f9]/[0.05] rounded-xl p-5 flex items-center justify-between shadow-lg relative overflow-hidden group"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.02] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                                <div className="flex items-center gap-4">
                                    <div className="bg-[#4fb77d]/10 p-2 rounded-full">
                                        <CheckCircle className="w-6 h-6 text-[#4fb77d]" />
                                    </div>
                                    <div>
                                        <div className="text-base font-medium text-[#f4f7f9]">EURUSD Short Closed</div>
                                        <div className="text-sm text-[#f4f7f9]/40 flex items-center gap-1.5 mt-0.5">
                                            <Clock className="w-3.5 h-3.5" /> Just now
                                        </div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="text-lg font-mono text-[#4fb77d]">+2.4R</div>
                                    <div className="text-xs text-[#f4f7f9]/40 mt-1">Synced automatically</div>
                                </div>
                            </motion.div>

                            {/* Animated Alert */}
                            <motion.div 
                                initial={{ opacity: 0, scale: 0.9, rotateX: 20 }}
                                whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ delay: 1, duration: 0.6, type: "spring", bounce: 0.5 }}
                                className="bg-[#e8a33d]/5 border border-[#e8a33d]/20 rounded-xl p-5 shadow-[0_0_30px_rgba(232,163,61,0.05)] mt-4 backdrop-blur-md"
                            >
                                <div className="flex items-start gap-4">
                                    <div className="bg-[#e8a33d]/10 p-2 rounded-full shrink-0">
                                        <AlertTriangle className="w-6 h-6 text-[#e8a33d]" />
                                    </div>
                                    <div>
                                        <div className="text-base font-medium text-[#e8a33d]">Drawdown Warning</div>
                                        <div className="text-base text-[#f4f7f9]/70 mt-2 leading-relaxed">
                                            Apex Phase 1 is at <span className="font-bold text-[#e8a33d] border-b border-[#e8a33d]/30 pb-0.5">82%</span> of its daily loss limit. Suggestion: Stop trading for the day.
                                        </div>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Scanning overlay effect */}
                            <motion.div 
                                animate={{ top: ["-10%", "110%", "-10%"] }}
                                transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                                className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#3fd6e0]/50 to-transparent shadow-[0_0_20px_#3fd6e0] z-20 pointer-events-none opacity-50"
                            />
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
