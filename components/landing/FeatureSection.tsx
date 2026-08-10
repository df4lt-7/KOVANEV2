"use client";

import React from "react";
import { motion } from "framer-motion";

const features = [
    {
        title: "Multi-Account Tracking",
        description: "Every prop-firm account in one view. No tabbing between five dashboards.",
    },
    {
        title: "Rule-Breach Monitoring",
        description: "Real-time tracking against drawdown thresholds. Flags breaches the moment they happen.",
    },
    {
        title: "Automated Trade Journal",
        description: "Logs every trade against real account data. No manual entry, nothing to skip on a losing day.",
    },
    {
        title: "Cross-Account P&L",
        description: "Aggregated real numbers across every account, reflected instantly.",
    }
];

export function FeatureSection() {
    return (
        <section className="relative py-32 bg-[#050709] border-t border-[#f4f7f9]/[0.07]">
            <div className="container mx-auto px-6 max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-center mb-20"
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-[#f4f7f9] tracking-[-0.03em]">
                        Account Hub.
                    </h2>
                    <p className="text-[#f4f7f9]/60 mt-4 text-lg">
                        The first module. Complete clarity, zero falsifiable input fields.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-6">
                    {features.map((feature, idx) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.8, ease: "easeOut", delay: idx * 0.1 }}
                            className="bg-[#0d1117] border border-[#f4f7f9]/[0.08] p-8 backdrop-blur-md relative overflow-hidden group"
                        >
                            <h3 className="text-[#f4f7f9] text-xl font-semibold mb-3">{feature.title}</h3>
                            <p className="text-[#f4f7f9]/60 leading-relaxed">
                                {feature.description}
                            </p>
                            
                            {/* Subtle interaction glow */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-[#3fd6e0]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
