"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function ProblemSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
    const y2 = useTransform(scrollYProgress, [0, 1], [-100, 100]);

    return (
        <section ref={containerRef} className="relative bg-[#050709] border-t border-[#f4f7f9]/[0.07] overflow-hidden">
            <div className="bg-noise absolute inset-0 z-0 opacity-50" />
            
            <div className="container mx-auto px-6 max-w-7xl relative z-10 py-32 lg:py-0">
                <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
                    {/* Left Sticky Content */}
                    <div className="lg:w-1/2 lg:h-screen lg:sticky lg:top-0 flex flex-col justify-center">
                        <motion.h2 
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                            className="text-4xl md:text-6xl font-bold text-[#f4f7f9] tracking-[-0.04em] leading-tight mb-8"
                        >
                            The <br/>Spreadsheet <br/><span className="text-[#3fd6e0] italic tracking-tight">Trap.</span>
                        </motion.h2>
                        <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: "3rem" }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: 0.4 }}
                            className="h-[1px] bg-[#3fd6e0] mb-8" 
                        />
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                            className="space-y-6 text-[#f4f7f9]/60 leading-relaxed text-lg max-w-md"
                        >
                            <p>
                                You take a trade that violates your rules. You close it at a loss. 
                                When you open your spreadsheet, you round the loss down. Or worse, you don't log it at all.
                            </p>
                            <p>
                                Spreadsheets get edited. Screenshots get cropped. Memory is selective. 
                                If your journal requires manual entry, you are leaving the door open to lie to yourself.
                            </p>
                            <p className="text-[#f4f7f9] text-xl font-medium pt-4">
                                Kovane connects directly to your accounts. <br/>
                                <span className="text-[#3fd6e0]">There's no field to fake.</span>
                            </p>
                        </motion.div>
                    </div>

                    {/* Right Scrolling Visuals */}
                    <div className="lg:w-1/2 lg:py-[30vh] flex flex-col gap-24">
                        <motion.div style={{ y: y1 }} className="relative group">
                            <div className="absolute inset-0 bg-red-500/5 blur-[50px] rounded-full transition-opacity duration-500 opacity-0 group-hover:opacity-100" />
                            <div className="relative rounded-2xl overflow-hidden bg-[#0d1117]/80 backdrop-blur-xl border border-[#f4f7f9]/[0.08] p-8 shadow-2xl transition-all duration-500 hover:border-red-500/30 hover:shadow-red-500/10">
                                <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                                <h3 className="text-[#f4f7f9] font-medium mb-4 text-sm uppercase tracking-widest text-[#f4f7f9]/40 border-b border-[#f4f7f9]/10 pb-4">Manual Journal</h3>
                                <div className="space-y-4 font-mono text-sm">
                                    <div className="flex justify-between text-[#f4f7f9]/40"><span>Logged</span> <span className="line-through">-0.5R</span></div>
                                    <div className="flex justify-between text-[#f4f7f9]/40"><span>Breach</span> <span className="line-through">None</span></div>
                                    <div className="flex justify-between text-[#f4f7f9]/40"><span>Fee</span> <span className="line-through">Skipped</span></div>
                                </div>
                                <div className="mt-8 pt-4 border-t border-[#f4f7f9]/10">
                                    <p className="text-xs text-red-400/80">Result: False confidence. Eventual blown account.</p>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div style={{ y: y2 }} className="relative group">
                            <div className="absolute inset-0 bg-[#3fd6e0]/5 blur-[50px] rounded-full transition-opacity duration-500 opacity-0 group-hover:opacity-100" />
                            <div className="relative rounded-2xl overflow-hidden bg-[#0d1117]/80 backdrop-blur-xl border border-[#f4f7f9]/[0.08] p-8 shadow-2xl transition-all duration-500 hover:border-[#3fd6e0]/30 hover:shadow-[#3fd6e0]/10">
                                <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                                <h3 className="text-[#3fd6e0] font-medium mb-4 text-sm uppercase tracking-widest border-b border-[#f4f7f9]/10 pb-4">Kovane Intelligence</h3>
                                <div className="space-y-4 font-mono text-sm">
                                    <div className="flex justify-between text-[#e8a33d]"><span>Actual</span> <span>-1.2R</span></div>
                                    <div className="flex justify-between text-[#e8a33d]"><span>Breach</span> <span>Daily Loss Hit</span></div>
                                    <div className="flex justify-between text-[#4fb77d]"><span>Fee</span> <span>Calculated</span></div>
                                </div>
                                <div className="mt-8 pt-4 border-t border-[#f4f7f9]/10">
                                    <p className="text-xs text-[#3fd6e0]/80">Result: Hard truth. Iteration. Funding.</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
