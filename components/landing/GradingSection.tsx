"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

export function GradingSection() {
    return (
        <section className="min-h-screen flex items-center py-24 bg-[#020202] relative">
            <div className="container mx-auto px-6 max-w-5xl">
                <div className="grid lg:grid-cols-2 gap-20 items-center">
                    
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true, margin: "-20%" }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="order-2 lg:order-1"
                    >
                        {/* Cinematic Clean Grading UI with Brand Colors */}
                        <div className="bg-[#050505] border border-white/[0.03] rounded-lg p-10 shadow-[0_0_50px_rgba(0,0,0,0.8)] relative">
                            <div className="absolute top-8 right-8 text-green-400 font-mono text-sm tracking-[0.2em] uppercase bg-green-500/10 px-3 py-1 rounded">
                                GRADE: A
                            </div>
                            
                            <h4 className="text-white/90 font-medium mb-12 text-lg tracking-tight">Trade Review #1042</h4>
                            
                            <div className="space-y-8">
                                <div className="flex items-start gap-6 text-sm">
                                    <div className="w-6 h-6 flex items-center justify-center text-green-500 shrink-0 border border-green-500/20 bg-green-500/5 rounded-full">
                                        <Check className="w-3 h-3" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="text-white/80 text-sm mb-2 tracking-wide font-medium">Risk Limit Maintained</div>
                                        <div className="text-white/40 text-[10px] font-mono tracking-[0.1em] uppercase">Risked 0.5% (Max limit: 1%)</div>
                                    </div>
                                </div>
                                
                                <div className="flex items-start gap-6 text-sm">
                                    <div className="w-6 h-6 flex items-center justify-center text-green-500 shrink-0 border border-green-500/20 bg-green-500/5 rounded-full">
                                        <Check className="w-3 h-3" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="text-white/80 text-sm mb-2 tracking-wide font-medium">Stop Loss Respected</div>
                                        <div className="text-white/40 text-[10px] font-mono tracking-[0.1em] uppercase">SL not moved during drawdown</div>
                                    </div>
                                </div>
                                
                                <div className="flex items-start gap-6 text-sm">
                                    <div className="w-6 h-6 flex items-center justify-center text-red-500 shrink-0 border border-red-500/20 bg-red-500/5 rounded-full">
                                        <X className="w-3 h-3" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="text-white/60 text-sm mb-2 tracking-wide font-medium">Premature Exit</div>
                                        <div className="text-white/40 text-[10px] font-mono tracking-[0.1em] uppercase">Closed manually before 2R target</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-20%" }}
                        transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                        className="order-1 lg:order-2 space-y-8"
                    >
                        <div className="text-[10px] font-mono text-[#3fd6e0]/80 uppercase tracking-[0.3em]">
                            Objective Evaluation
                        </div>
                        <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-white/90 leading-[1.2]">
                            Grade Every Trade on <br />
                            <span className="text-[#3fd6e0]">Execution, Not Outcome.</span>
                        </h2>
                        <p className="text-base text-white/50 font-light leading-relaxed tracking-wide">
                            A winning trade with terrible risk management is still a bad trade. KOVANE evaluates your execution adherence to highlight your real edge. Outcome is a vanity metric; execution is how you keep your funded account.
                        </p>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
