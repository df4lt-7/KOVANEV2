"use client";

import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import Image from "next/image";

export function HeroSection_V2() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2, delayChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [] as any } }
    };

    return (
        <section className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-12 overflow-hidden bg-[#020202]">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#3fd6e0]/[0.04] blur-[150px] rounded-full pointer-events-none" />

            <motion.div 
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="container relative z-10 mx-auto px-6 max-w-5xl flex flex-col items-center justify-center h-full"
            >
                <div className="text-center max-w-4xl mx-auto space-y-10 flex flex-col items-center">
                    
                    {/* Social Proof Badge */}
                    <motion.div variants={itemVariants} className="flex items-center gap-4 bg-white/[0.03] border border-white/[0.05] rounded-full px-5 py-2 backdrop-blur-md">
                        <div className="flex -space-x-2">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="w-6 h-6 rounded-full bg-[#0a0f14] border border-[#3fd6e0]/30 flex items-center justify-center overflow-hidden">
                                    <div className="w-full h-full bg-gradient-to-br from-[#3fd6e0]/40 to-transparent" />
                                </div>
                            ))}
                        </div>
                        <div className="flex items-center gap-2 text-xs font-mono text-white/60 uppercase tracking-widest">
                            <span className="flex text-[#3fd6e0]"><Star className="w-3 h-3 fill-current" /></span>
                            Protecting $10M+ in Funded Capital
                        </div>
                    </motion.div>

                    {/* Cinematic Hook */}
                    <motion.h1 variants={itemVariants} className="text-4xl md:text-6xl font-medium tracking-tight text-white/90 leading-[1.1]">
                        Pass Your Evaluations. <br className="hidden md:block" />
                        <span className="text-[#3fd6e0]">Keep Your Funded Accounts.</span>
                    </motion.h1>

                    <motion.p variants={itemVariants} className="text-base md:text-xl text-white/50 font-light max-w-2xl mx-auto leading-relaxed tracking-wide">
                        Stop failing challenges due to emotional tilt. KOVANE plugs into your terminal to enforce your rules, track your discipline, and give you the transparent journaling infrastructure needed to scale your edge.
                    </motion.p>

                    {/* CTAs */}
                    <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4 w-full sm:w-auto">
                        <button className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-4 px-10 py-5 bg-[#3fd6e0] border border-[#3fd6e0]/50 text-[#020202] font-bold text-base rounded hover:bg-[#25a8b0] transition-all duration-500 tracking-wide shadow-[0_0_30px_rgba(63,214,224,0.2)] overflow-hidden">
                            <span className="relative z-10">Start Passing Today</span>
                            <ArrowRight className="w-5 h-5 opacity-90 group-hover:translate-x-1 transition-all duration-500 relative z-10" />
                            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                        </button>
                        <a href="#proof" className="text-sm font-mono text-white/50 hover:text-[#3fd6e0] tracking-widest uppercase transition-colors">
                            See the Proof &darr;
                        </a>
                    </motion.div>
                </div>

                {/* Dashboard Image with floating animation */}
                <motion.div 
                    variants={itemVariants}
                    animate={{ y: [0, -15, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    className="mt-24 relative w-full max-w-5xl rounded-xl border border-white/[0.05] bg-[#050505] shadow-[0_0_80px_rgba(63,214,224,0.08)] overflow-hidden"
                >
                    <div className="absolute inset-0 shadow-[inset_0_0_150px_#020202] z-10 pointer-events-none" />
                    <Image 
                        src="/dashboard-1.png" 
                        alt="Kovane Dashboard Preview" 
                        width={1200} 
                        height={675}
                        className="w-full h-auto object-cover opacity-80"
                        priority
                    />
                </motion.div>
            </motion.div>
        </section>
    );
}
