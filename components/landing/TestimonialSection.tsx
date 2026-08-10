"use client";

import React from "react";
import { motion } from "framer-motion";

const testimonials = [
    {
        name: "fx_chaser",
        role: "Funded Trader, Apex",
        content: "I didn't realize how much I was lying to myself until I connected my accounts to Kovane. It showed me my actual R-multiple was half of what I had in my spreadsheet. Brutal, but necessary.",
        avatar: "bg-blue-900"
    },
    {
        name: "smc_vault",
        role: "Funded Trader, FTMO",
        content: "Lost two challenges last month because I ignored the daily drawdown limit. Kovane's real-time alerts would have saved me $1,200. There's literally no field to fake anymore.",
        avatar: "bg-purple-900"
    },
    {
        name: "liquidity_sweep",
        role: "Prop Firm Challenger",
        content: "Finally a tool that doesn't feel like it was built by a marketer. The cross-account P&L view is exactly what I needed to stop tab-switching between 4 different prop firm dashboards.",
        avatar: "bg-teal-900"
    }
];

export function TestimonialSection() {
    return (
        <section className="relative py-32 bg-[#050709] border-t border-[#f4f7f9]/[0.07]">
            <div className="container mx-auto px-6 max-w-6xl">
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
                            className="bg-[#0d1117] border border-[#f4f7f9]/[0.08] p-6 backdrop-blur-md rounded-lg flex flex-col justify-between"
                        >
                            <p className="text-[#f4f7f9]/80 leading-relaxed mb-6 text-sm">
                                "{testimonial.content}"
                            </p>
                            
                            <div className="flex items-center gap-3">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-white ${testimonial.avatar}`}>
                                    {testimonial.name.substring(0, 2).toUpperCase()}
                                </div>
                                <div>
                                    <div className="text-[#f4f7f9] font-medium text-sm">@{testimonial.name}</div>
                                    <div className="text-[#f4f7f9]/40 text-xs">{testimonial.role}</div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
