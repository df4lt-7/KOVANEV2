"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { Layers, ShieldAlert, BookOpen, TrendingUp } from "lucide-react";

const deliverables = [
    {
        title: "Multi-Account Tracking",
        description: "Every prop-firm account in one view. No tabbing between five dashboards.",
        icon: Layers,
    },
    {
        title: "Real-Time Rule-Breach Monitoring",
        description: "Live tracking against drawdown thresholds. Flags breaches the moment they happen.",
        icon: ShieldAlert,
    },
    {
        title: "Automated Trade Journal",
        description: "Logs every trade against real account data. Nothing to skip on a losing day.",
        icon: BookOpen,
    },
    {
        title: "Cross-Account P&L",
        description: "Aggregated real numbers across every account, reflected instantly.",
        icon: TrendingUp,
    }
];

// Mouse-tracking glow card
const GlowCard = ({ children }: { children: React.ReactNode }) => {
    const ref = useRef<HTMLDivElement>(null);
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        mouseX.set(e.clientX - rect.left);
        mouseY.set(e.clientY - rect.top);
    };

    return (
        <div
            ref={ref}
            onMouseMove={handleMouseMove}
            className="group relative bg-[#0d1117]/80 backdrop-blur-xl border border-[#f4f7f9]/[0.08] p-8 md:p-12 shadow-2xl overflow-hidden rounded-2xl"
        >
            <motion.div
                className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition duration-500 group-hover:opacity-100"
                style={{
                    background: useTransform(
                        [mouseX, mouseY],
                        ([x, y]) => `radial-gradient(600px circle at ${x}px ${y}px, rgba(63,214,224,0.1), transparent 40%)`
                    ),
                }}
            />
            {/* Top edge highlight */}
            <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#3fd6e0]/30 to-transparent opacity-50" />
            
            <div className="relative z-10">
                {children}
            </div>
        </div>
    );
};

export function ValueStackSection() {
    return (
        <section className="relative py-32 bg-[#050709] border-t border-[#f4f7f9]/[0.07]">
            <div className="bg-noise absolute inset-0 z-0 opacity-30" />
            
            <div className="container mx-auto px-6 max-w-4xl relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-[#f4f7f9] tracking-[-0.03em]">
                        The Account Hub.
                    </h2>
                    <p className="text-[#f4f7f9]/60 mt-4 text-lg">
                        What you get when you become a Founding Member today.
                    </p>
                </motion.div>

                <GlowCard>
                    <h3 className="text-2xl text-[#f4f7f9] font-semibold mb-8 border-b border-[#f4f7f9]/[0.05] pb-4">
                        The Deliverables
                    </h3>
                    
                    <div className="space-y-8">
                        {deliverables.map((item, idx) => {
                            const Icon = item.icon;
                            return (
                                <motion.div
                                    key={item.title}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                                    className="flex items-start gap-5 group/item"
                                >
                                    <div className="mt-1 relative shrink-0">
                                        <div className="absolute inset-0 bg-[#3fd6e0] blur-md opacity-0 group-hover/item:opacity-50 transition-opacity" />
                                        <div className="relative w-10 h-10 rounded-xl bg-[#3fd6e0]/10 border border-[#3fd6e0]/20 flex items-center justify-center group-hover/item:bg-[#3fd6e0]/20 transition-colors">
                                            <Icon className="w-5 h-5 text-[#3fd6e0]" />
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className="text-[#f4f7f9] text-lg font-medium mb-1 group-hover/item:text-[#3fd6e0] transition-colors">{item.title}</h4>
                                        <p className="text-[#f4f7f9]/60">{item.description}</p>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </GlowCard>
            </div>
        </section>
    );
}
