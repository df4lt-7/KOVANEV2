"use client";

import { motion } from "framer-motion";
import { Terminal, Database } from "lucide-react";

export function AutomationSection() {
    return (
        <section className="min-h-screen flex items-center py-24 bg-[#020202]">
            <div className="container mx-auto px-6 max-w-5xl">
                <div className="text-center max-w-3xl mx-auto mb-24">
                    <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-20%" }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="text-[10px] font-mono text-[#3fd6e0]/80 uppercase tracking-[0.3em] mb-8"
                    >
                        Real-time Data
                    </motion.div>
                    <motion.h2 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-20%" }}
                        transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                        className="text-3xl md:text-5xl font-medium tracking-tight text-white/90 mb-8 leading-[1.2]"
                    >
                        You Execute. <br />
                        <span className="text-[#3fd6e0]">We Handle the Rest.</span>
                    </motion.h2>
                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-20%" }}
                        transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
                        className="text-base text-white/50 font-light leading-relaxed max-w-2xl mx-auto tracking-wide"
                    >
                        Execution to analytics in under 100 milliseconds. No spreadsheets. No end-of-day data entry. Instantly know if your trade adhered to your parameters.
                    </motion.p>
                </div>

                <motion.div 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, margin: "-20%" }}
                    transition={{ duration: 1.5, delay: 0.6, ease: "easeOut" }}
                    className="flex flex-col md:flex-row items-center gap-12 bg-[#050505] border border-white/[0.03] p-12 rounded-lg relative overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)]"
                >
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#3fd6e0]/[0.03] blur-[100px] rounded-full pointer-events-none" />

                    {/* Terminal Side */}
                    <div className="flex-1 w-full bg-[#020202] border border-[#3fd6e0]/10 rounded p-8 relative z-10">
                        <div className="flex items-center gap-4 mb-8 pb-6 border-b border-white/[0.05]">
                            <Terminal className="text-[#3fd6e0]/80 w-5 h-5" />
                            <span className="font-mono text-[10px] text-white/40 tracking-[0.2em] uppercase">Broker Terminal</span>
                        </div>
                        <div className="space-y-6 font-mono text-sm tracking-wide">
                            <motion.div 
                                initial={{ opacity: 0.3 }}
                                animate={{ opacity: [0.3, 0.8, 0.3] }}
                                transition={{ repeat: Infinity, duration: 3 }}
                                className="flex justify-between text-green-400 bg-green-400/[0.03] p-4 rounded border border-green-400/10"
                            >
                                <span>BUY 5.00 XAUUSD</span>
                                <span>@ 2341.50</span>
                            </motion.div>
                            <div className="flex justify-between text-white/30 p-4">
                                <span>SL PLACED</span>
                                <span>@ 2338.00</span>
                            </div>
                        </div>
                    </div>

                    {/* Connection Animation */}
                    <div className="hidden md:flex flex-col items-center justify-center px-4 relative z-10">
                        <div className="w-24 h-[1px] bg-white/[0.05] relative overflow-hidden">
                            <motion.div 
                                className="absolute top-0 w-8 h-[2px] bg-[#3fd6e0] shadow-[0_0_10px_#3fd6e0]"
                                animate={{ left: ["-100%", "200%"] }}
                                transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                            />
                        </div>
                        <span className="text-[10px] text-[#3fd6e0] font-mono mt-4 tracking-[0.3em]">&lt; 100ms</span>
                    </div>

                    {/* KOVANE Dashboard Side */}
                    <div className="flex-1 w-full bg-[#020202] border border-[#3fd6e0]/20 rounded p-8 relative z-10 shadow-[0_0_30px_rgba(63,214,224,0.05)]">
                        <div className="flex items-center gap-4 mb-8 pb-6 border-b border-white/[0.05]">
                            <Database className="text-[#3fd6e0] w-5 h-5" />
                            <span className="font-mono text-[10px] text-[#3fd6e0]/70 tracking-[0.2em] uppercase">Engine</span>
                        </div>
                        <div className="space-y-6">
                            <div className="h-12 bg-white/[0.02] rounded border border-white/[0.03] flex items-center px-6 justify-between relative overflow-hidden">
                                <motion.div 
                                    className="absolute inset-0 bg-[#3fd6e0]/10"
                                    initial={{ x: "-100%" }}
                                    animate={{ x: "0%" }}
                                    transition={{ repeat: Infinity, duration: 2.5, repeatDelay: 1, ease: "easeOut" }}
                                />
                                <span className="font-mono text-[10px] text-white/80 relative z-10 tracking-[0.2em]">SYNC SUCCESSFUL</span>
                                <span className="font-mono text-[10px] text-[#3fd6e0] relative z-10">Risk: 0.5%</span>
                            </div>
                            <div className="flex gap-4">
                                <div className="flex-1 h-20 bg-white/[0.02] rounded border border-white/[0.03] p-4 flex flex-col justify-between">
                                    <span className="text-[10px] text-white/40 font-mono tracking-[0.2em]">ENTRY</span>
                                    <span className="text-white/90 font-mono text-base tracking-tight">2341.50</span>
                                </div>
                                <div className="flex-1 h-20 bg-white/[0.02] rounded border border-white/[0.03] p-4 flex flex-col justify-between">
                                    <span className="text-[10px] text-white/40 font-mono tracking-[0.2em]">R-RISK</span>
                                    <span className="text-white/90 font-mono text-base tracking-tight">$1,250</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
