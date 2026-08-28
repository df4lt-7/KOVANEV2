"use client";

import { motion } from "framer-motion";
import { MessageSquare, Users } from "lucide-react";

export function CommunitySection() {
    return (
        <section className="min-h-[80vh] flex items-center py-24 bg-[#020202] relative overflow-hidden">
            {/* Discord Blur Accent */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[#5865F2]/[0.03] blur-[150px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-6 max-w-5xl relative z-10">
                <div className="bg-[#050505] border border-white/[0.05] rounded-2xl p-12 md:p-20 shadow-[0_0_80px_rgba(0,0,0,0.8)] relative overflow-hidden">
                    
                    {/* Animated background lines */}
                    <div className="absolute inset-0 opacity-[0.03]">
                        <motion.div 
                            animate={{ backgroundPosition: ["0px 0px", "100px 100px"] }}
                            transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                            className="w-full h-full"
                            style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}
                        />
                    </div>

                    <div className="grid md:grid-cols-2 gap-16 items-center relative z-10">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-10%" }}
                            transition={{ duration: 1 }}
                            className="space-y-8"
                        >
                            <div className="inline-flex items-center gap-3 text-[10px] font-mono text-[#5865F2] uppercase tracking-[0.3em]">
                                <Users className="w-4 h-4" /> The Collective
                            </div>
                            <h2 className="text-4xl md:text-5xl font-medium tracking-tight text-white/90 leading-[1.2]">
                                Trading is PVP. <br />
                                <span className="text-white/40">Don&apos;t Play Alone.</span>
                            </h2>
                            <p className="text-base text-white/50 font-light leading-relaxed tracking-wide">
                                Join a private community of funded traders actively passing evaluations and scaling capital. Share transparent journals, discuss execution edge, and hold each other accountable to the rules.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true, margin: "-10%" }}
                            transition={{ duration: 1, delay: 0.2 }}
                            className="flex flex-col items-center justify-center space-y-8"
                        >
                            <div className="w-24 h-24 rounded-2xl bg-[#5865F2]/10 border border-[#5865F2]/30 flex items-center justify-center shadow-[0_0_40px_rgba(88,101,242,0.15)] relative group">
                                <div className="absolute inset-0 bg-[#5865F2] opacity-0 group-hover:opacity-20 transition-opacity rounded-2xl" />
                                <MessageSquare className="w-10 h-10 text-[#5865F2]" />
                            </div>
                            
                            <div className="text-center">
                                <div className="text-3xl font-medium text-white/90 tracking-tight mb-2">2,500+</div>
                                <div className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Active Funded Traders</div>
                            </div>

                            <a href="#" className="w-full sm:w-auto inline-flex items-center justify-center gap-4 px-8 py-4 bg-[#5865F2]/10 border border-[#5865F2]/40 text-[#5865F2] font-semibold text-sm rounded hover:bg-[#5865F2] hover:text-white transition-all duration-500 tracking-wide">
                                Join the Discord Server
                            </a>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
