"use client";

import { motion } from "framer-motion";

export function AboutSection() {
    return (
        <section className="min-h-screen flex items-center justify-center py-24 bg-[#020202] relative">
            <div className="container mx-auto px-6 max-w-4xl text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-20%" }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                >
                    <div className="text-[10px] font-mono text-[#3fd6e0]/80 uppercase tracking-[0.3em] mb-12">
                        About KOVANE
                    </div>
                    <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-white/90 mb-12 leading-[1.2]">
                        Built by Traders. <br />
                        <span className="text-[#3fd6e0]">Engineered for Precision.</span>
                    </h2>
                    <div className="space-y-6">
                        <p className="text-base md:text-lg text-white/50 font-light leading-relaxed max-w-2xl mx-auto tracking-wide">
                            We built KOVANE because we were sick of the manual friction and emotional execution gaps that stop traders from scaling prop firm capital. We couldn&apos;t find a tool that measured execution discipline rather than just outcome. 
                        </p>
                        <p className="text-base md:text-lg text-white/50 font-light leading-relaxed max-w-2xl mx-auto tracking-wide">
                            So we solved our own problem. Now, we&apos;re giving it to you.
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
