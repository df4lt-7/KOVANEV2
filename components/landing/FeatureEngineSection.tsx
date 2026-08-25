"use client";

import { motion } from "framer-motion";
import { Activity, Target, Zap } from "lucide-react";

export function FeatureEngineSection() {
    const features = [
        {
            title: "Trade Discipline Score",
            description: "A live algorithmic grade on your execution consistency. We highlight when you break your rules so you can stop the bleeding.",
            icon: <Target className="w-5 h-5 text-[#3fd6e0]" />,
        },
        {
            title: "Performance Tracker",
            description: "Net return, win rate, and average R-multiple front and center. No vanity metrics. Just the data you need to pass.",
            icon: <Activity className="w-5 h-5 text-[#3fd6e0]" />,
        },
        {
            title: "Zero-Touch Sync",
            description: "Sync entry prices, stop losses, and exit timestamps automatically. Manual data entry is for amateurs.",
            icon: <Zap className="w-5 h-5 text-[#3fd6e0]" />,
        }
    ];

    return (
        <section className="min-h-screen flex flex-col justify-center py-24 relative bg-[#020202]">
            <div className="container mx-auto px-6 max-w-5xl relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-24">
                    <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-20%" }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="text-[10px] font-mono text-[#3fd6e0]/80 uppercase tracking-[0.3em] mb-8"
                    >
                        The Core Engine
                    </motion.div>
                    <motion.h2 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-20%" }}
                        transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                        className="text-3xl md:text-5xl font-medium tracking-tight text-white/90 mb-8 leading-[1.2]"
                    >
                        The Infrastructure of a <br className="hidden md:block" />
                        <span className="text-[#3fd6e0]">Funded Trader.</span>
                    </motion.h2>
                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-20%" }}
                        transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
                        className="text-base text-white/50 font-light leading-relaxed max-w-2xl mx-auto tracking-wide"
                    >
                        While retail traders gamble on emotions, professionals rely on systems. KOVANE is the accountability system that prevents you from failing your prop firm challenges.
                    </motion.p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 md:gap-12">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-20%" }}
                            transition={{ duration: 1, delay: 0.4 + index * 0.1, ease: "easeOut" }}
                            className="group p-8 rounded-lg bg-[#050505] border border-white/[0.03] hover:border-[#3fd6e0]/30 hover:bg-[#3fd6e0]/[0.02] transition-all duration-700"
                        >
                            <div className="w-12 h-12 rounded bg-[#3fd6e0]/10 border border-[#3fd6e0]/20 flex items-center justify-center mb-8 group-hover:bg-[#3fd6e0]/20 transition-colors duration-700">
                                {feature.icon}
                            </div>
                            
                            <h3 className="text-xl font-medium text-white/90 mb-4 tracking-tight">
                                {feature.title}
                            </h3>
                            <p className="text-white/40 font-light leading-relaxed text-sm tracking-wide">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
