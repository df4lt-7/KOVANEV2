"use client";

import { motion } from "framer-motion";

export function IntegrationSection() {
    const platforms = ["cTrader", "MetaTrader 4", "MetaTrader 5", "Match-Trader", "DXtrade"];

    return (
        <section className="min-h-[60vh] flex flex-col justify-center py-24 bg-[#050505] relative overflow-hidden">
            <div className="container mx-auto px-6 max-w-4xl text-center">
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-20%" }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="mb-16 space-y-6"
                >
                    <div className="text-[10px] font-mono text-[#3fd6e0]/80 uppercase tracking-[0.3em]">
                        Native Integrations
                    </div>
                    <h2 className="text-2xl md:text-4xl font-medium tracking-tight text-white/90 leading-[1.3]">
                        Plug Into Any Major Terminal <br className="hidden md:block" /> in Seconds.
                    </h2>
                    <p className="text-sm md:text-base text-white/50 font-light tracking-wide max-w-xl mx-auto">
                        Zero manual upload. We sync directly via read-only APIs. Your capital stays untouchable.
                    </p>
                </motion.div>

                <div className="flex flex-wrap justify-center gap-4 md:gap-8 opacity-60">
                    {platforms.map((platform, i) => (
                        <motion.div
                            key={platform}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: i * 0.15, ease: "easeOut" }}
                            className="px-6 py-3 rounded-full border border-white/5 bg-[#020202] font-mono text-[10px] text-white uppercase tracking-[0.2em] hover:border-[#3fd6e0]/50 hover:text-[#3fd6e0] transition-colors"
                        >
                            {platform}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
