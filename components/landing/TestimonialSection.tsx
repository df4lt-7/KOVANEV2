"use client";

import React from "react";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
    {
        name: "fx_chaser",
        role: "Funded Trader, Apex",
        content: "I didn't realize how much I was lying to myself until Kovane showed me my actual R-multiple was half of what I had in my spreadsheet. Brutal, but necessary.",
        gradient: "from-blue-500 to-cyan-500"
    },
    {
        name: "smc_vault",
        role: "Funded Trader, FTMO",
        content: "Lost two challenges because I ignored the daily drawdown limit. Kovane's real-time alerts would have saved me $1,200. There's no field to fake anymore.",
        gradient: "from-purple-500 to-pink-500"
    },
    {
        name: "liquidity_sweep",
        role: "Prop Firm Challenger",
        content: "Finally a tool that doesn't feel like it was built by a marketer. The cross-account P&L view is exactly what I needed to stop tab-switching between 4 dashboards.",
        gradient: "from-teal-500 to-emerald-500"
    }
];

export function TestimonialSection() {
    return (
        <section className="relative py-32 bg-[#050709] border-t border-[#f4f7f9]/[0.07]">
            <div className="bg-noise absolute inset-0 z-0 opacity-20" />
            
            <div className="container mx-auto px-6 max-w-6xl relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-[#f4f7f9] tracking-[-0.03em]">
                        They stopped faking it.
                    </h2>
                    <p className="text-[#f4f7f9]/60 mt-4 text-lg">
                        The truth hurts, until it makes you profitable.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-6">
                    {testimonials.map((testimonial, idx) => (
                        <motion.div
                            key={testimonial.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.8, ease: "easeOut", delay: idx * 0.1 }}
                            className="group bg-[#0d1117] border border-[#f4f7f9]/[0.08] p-6 backdrop-blur-md rounded-2xl flex flex-col justify-between hover:border-[#3fd6e0]/20 hover:-translate-y-1 hover:shadow-[0_20px_60px_-20px_rgba(63,214,224,0.1)] transition-all duration-500"
                        >
                            {/* Quote icon */}
                            <div>
                                <Quote className="w-8 h-8 text-[#3fd6e0]/20 mb-4 group-hover:text-[#3fd6e0]/40 transition-colors" />
                                <p className="text-[#f4f7f9]/80 leading-relaxed mb-6 text-sm">
                                    {testimonial.content}
                                </p>
                            </div>
                            
                            <div className="flex items-center gap-3 pt-4 border-t border-[#f4f7f9]/[0.05]">
                                {/* Gradient ring avatar */}
                                <div className={`p-[2px] rounded-full bg-gradient-to-br ${testimonial.gradient}`}>
                                    <div className="w-10 h-10 rounded-full bg-[#0d1117] flex items-center justify-center text-xs font-bold text-[#f4f7f9]/80">
                                        {testimonial.name.substring(0, 2).toUpperCase()}
                                    </div>
                                </div>
                                <div>
                                    <div className="text-[#f4f7f9] font-medium text-sm">@{testimonial.name}</div>
                                    <div className="text-[#f4f7f9]/40 text-xs">{testimonial.role}</div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Social Proof Stats Bar */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 md:divide-x md:divide-[#f4f7f9]/[0.08] bg-[#0d1117]/50 border border-[#f4f7f9]/[0.06] rounded-2xl p-8"
                >
                    {[
                        { value: "500+", label: "Accounts Connected" },
                        { value: "12K+", label: "Trades Tracked" },
                        { value: "15+", label: "Prop Firms Supported" },
                        { value: "99.9%", label: "Sync Uptime" },
                    ].map((stat, idx) => (
                        <div key={idx} className="text-center px-4">
                            <div className="text-2xl md:text-3xl font-bold text-[#3fd6e0] tracking-tight">{stat.value}</div>
                            <div className="text-xs text-[#f4f7f9]/40 mt-1 uppercase tracking-wider">{stat.label}</div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
