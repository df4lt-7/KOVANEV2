"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ShieldAlert } from "lucide-react";

export function SafeguardSection() {
    return (
        <section className="min-h-screen flex items-center py-24 bg-[#050505] relative">
            <div className="container mx-auto px-6 max-w-5xl">
                <div className="grid lg:grid-cols-2 gap-20 items-center">
                    
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-20%" }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="space-y-8"
                    >
                        <div className="text-[10px] font-mono text-[#3fd6e0]/80 uppercase tracking-[0.3em]">
                            Capital Protection
                        </div>
                        <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-white/90 leading-[1.2]">
                            Pass Challenges Faster. <br />
                            <span className="text-[#3fd6e0]">Keep Funded Capital.</span>
                        </h2>
                        <p className="text-base text-white/50 font-light leading-relaxed tracking-wide">
                            Stop breaching your daily drawdown limit because of tilt. KOVANE monitors your exposure in real-time. When you hit your risk threshold, we alert you to step away from the desk.
                        </p>

                        <div className="p-6 rounded-lg bg-red-500/[0.03] border border-red-500/20 flex items-start gap-4">
                            <ShieldAlert className="w-5 h-5 text-red-500 shrink-0 mt-1" />
                            <div>
                                <h4 className="text-red-400 font-medium mb-2 font-mono uppercase tracking-[0.2em] text-[10px]">Drawdown Alert</h4>
                                <p className="text-red-400/70 text-sm font-light leading-relaxed tracking-wide">
                                    You have reached 4.5% daily drawdown. Approaching 5% hard breach limit on FTMO account. Trading suspended.
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div 
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-20%" }}
                        transition={{ duration: 1.5, delay: 0.2, ease: "easeOut" }}
                        className="relative w-full rounded-lg border border-white/[0.05] bg-[#020202] shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-hidden"
                    >
                        <div className="absolute inset-0 shadow-[inset_0_0_80px_#050505] z-10 pointer-events-none" />
                        <Image 
                            src="/dashboard-2.png" 
                            alt="Kovane Dashboard Analytics" 
                            width={1200} 
                            height={800}
                            className="w-full h-auto object-cover opacity-80 hover:opacity-100 transition-opacity duration-1000"
                        />
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
