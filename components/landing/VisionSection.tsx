"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function VisionSection() {
    return (
        <section className="min-h-[80vh] flex items-center justify-center relative bg-[#020202] overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#3fd6e0]/[0.02] blur-[150px] rounded-full pointer-events-none" />
            
            <div className="container mx-auto px-6 max-w-4xl text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-20%" }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="space-y-12"
                >
                    <h2 className="text-4xl md:text-6xl font-medium tracking-tight text-white/90 leading-[1.2]">
                        Keep Guessing. <br className="hidden md:block" />
                        <span className="text-[#3fd6e0]">Or Own Your Edge.</span>
                    </h2>
                    
                    <p className="text-base md:text-lg text-white/50 font-light max-w-2xl mx-auto leading-relaxed tracking-wide">
                        You can keep relying on gut feelings and hoping you don&apos;t tilt, or you can plug into the necessary infrastructure to scale from retail trading to institutional discipline.
                    </p>

                    <div className="pt-8 flex justify-center">
                        <button className="group relative inline-flex items-center justify-center gap-4 px-8 py-4 bg-[#3fd6e0] border border-[#3fd6e0]/50 text-[#020202] font-semibold text-sm rounded hover:bg-[#25a8b0] hover:scale-[1.02] active:scale-95 transition-all duration-500 tracking-wide shadow-[0_0_20px_rgba(63,214,224,0.15)]">
                            <span>Become a Founding Father</span>
                            <ArrowRight className="w-4 h-4 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-500" />
                        </button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
