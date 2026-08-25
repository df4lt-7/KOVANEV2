"use client";

import { motion } from "framer-motion";
import { TrendingUp, ShieldCheck, Target } from "lucide-react";

export function ProofSection() {
    const cases = [
        {
            firm: "$100k FTMO Passed",
            trader: "Marcus T.",
            metric: "4.2% Drawdown Max",
            story: "Marcus failed 3 challenges before KOVANE. The Drawdown Alert system forced him to walk away during a revenge-trading tilt, saving the challenge. He passed 8 days later.",
            icon: <Target className="w-5 h-5 text-[#3fd6e0]" />
        },
        {
            firm: "$200k Funded Protected",
            trader: "Sarah L.",
            metric: "18 Months Funded",
            story: "Sarah uses the Trade Discipline Score to verify her execution. By focusing on her A-grade setups identified by KOVANE, she scaled her capital without breaching a single rule.",
            icon: <ShieldCheck className="w-5 h-5 text-[#3fd6e0]" />
        },
        {
            firm: "Consistent Payouts",
            trader: "David K.",
            metric: "8% Avg Monthly Return",
            story: "David replaced his spreadsheets with KOVANE's Speech-to-Text journal. The transparency revealed his edge was in London session breakouts, entirely changing his profitability.",
            icon: <TrendingUp className="w-5 h-5 text-[#3fd6e0]" />
        }
    ];

    return (
        <section id="proof" className="min-h-screen flex items-center py-32 bg-[#050505] relative border-t border-white/[0.02]">
            <div className="container mx-auto px-6 max-w-6xl">
                <div className="text-center max-w-3xl mx-auto mb-24">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-10%" }}
                        transition={{ duration: 1 }}
                        className="text-[10px] font-mono text-[#3fd6e0]/80 uppercase tracking-[0.3em] mb-6"
                    >
                        Backed By Proof
                    </motion.div>
                    <motion.h2 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-10%" }}
                        transition={{ duration: 1, delay: 0.1 }}
                        className="text-4xl md:text-5xl font-medium tracking-tight text-white/90 leading-[1.2]"
                    >
                        We Don&apos;t Sell Dreams. <br />
                        <span className="text-white/40">We Engineer Results.</span>
                    </motion.h2>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {cases.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-10%" }}
                            transition={{ duration: 1, delay: index * 0.2, ease: [0.16, 1, 0.3, 1] }}
                            className="relative group p-10 rounded-xl bg-[#020202] border border-white/[0.04] hover:border-[#3fd6e0]/30 transition-all duration-700 hover:shadow-[0_0_40px_rgba(63,214,224,0.05)]"
                        >
                            <div className="absolute top-0 left-10 w-20 h-[1px] bg-gradient-to-r from-transparent via-[#3fd6e0]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                            
                            <div className="flex items-center gap-4 mb-8">
                                <div className="w-12 h-12 rounded bg-[#3fd6e0]/10 flex items-center justify-center border border-[#3fd6e0]/20">
                                    {item.icon}
                                </div>
                                <div>
                                    <h4 className="text-white/90 font-medium tracking-wide">{item.trader}</h4>
                                    <div className="text-[#3fd6e0]/80 text-[10px] font-mono uppercase tracking-widest mt-1">{item.firm}</div>
                                </div>
                            </div>
                            
                            <p className="text-white/50 text-sm font-light leading-relaxed tracking-wide mb-6">
                                &quot;{item.story}&quot;
                            </p>
                            
                            <div className="pt-6 border-t border-white/[0.05] flex justify-between items-center">
                                <span className="text-[10px] font-mono text-white/30 uppercase tracking-[0.2em]">Key Metric</span>
                                <span className="text-[#3fd6e0] font-mono text-sm tracking-widest">{item.metric}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
