"use client";

import { motion } from "framer-motion";
import { Mic } from "lucide-react";

export function SpeechToTextSection() {
    return (
        <section className="relative min-h-screen flex items-center py-24 bg-[#050505]">
            <div className="container mx-auto px-6 max-w-5xl">
                <div className="grid lg:grid-cols-2 gap-20 items-center">
                    
                    <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-20%" }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="space-y-8"
                    >
                        <div className="inline-flex items-center gap-3 text-[10px] font-mono text-[#3fd6e0]/80 uppercase tracking-[0.3em]">
                            <Mic className="w-3 h-3 opacity-80" /> 
                            <span>Seamless Journaling</span>
                        </div>
                        <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-white/90 leading-[1.2]">
                            Speak Your Mind. <br />
                            <span className="text-[#3fd6e0]">We Log The Trade.</span>
                        </h2>
                        <div className="space-y-6">
                            <p className="text-base text-white/50 font-light leading-relaxed tracking-wide">
                                Typing out trade narratives is friction. And friction is why you stop journaling. With KOVANE&apos;s seamless speech-to-text integration, you just hit record, explain your setup, and talk through your mental state. 
                            </p>
                            <p className="text-base text-white/50 font-light leading-relaxed tracking-wide">
                                Our engine instantly transcribes your summary, extracts the key context, and pairs it perfectly with your execution data. Minimal effort, maximum clarity.
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true, margin: "-20%" }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="relative flex justify-center"
                    >
                        {/* Cinematic Visualizer with Cyan */}
                        <div className="w-full max-w-sm aspect-square rounded-full border border-[#3fd6e0]/[0.05] bg-[#020202] flex flex-col items-center justify-center relative shadow-[0_0_60px_rgba(63,214,224,0.02)]">
                            <div className="absolute inset-0 rounded-full border border-[#3fd6e0]/10 animate-[ping_4s_ease-out_infinite]" />
                            <div className="absolute inset-8 rounded-full border border-[#3fd6e0]/5 animate-[ping_4s_ease-out_infinite_2s]" />
                            
                            <div className="w-20 h-20 rounded-full bg-[#3fd6e0]/10 flex items-center justify-center z-10 mb-8 border border-[#3fd6e0]/20">
                                <Mic className="w-8 h-8 text-[#3fd6e0]" />
                            </div>
                            
                            <div className="flex items-center gap-[2px] h-10 z-10 opacity-70">
                                {[1, 2, 3, 4, 3, 2, 1, 2, 4, 3, 2].map((height, i) => (
                                    <motion.div
                                        key={i}
                                        className="w-1 bg-[#3fd6e0] rounded-full"
                                        animate={{ height: [`${height * 6}px`, `${height * 12}px`, `${height * 6}px`] }}
                                        transition={{ repeat: Infinity, duration: 1.5 + (i % 3) * 0.3, ease: "easeInOut" }}
                                    />
                                ))}
                            </div>
                            
                            <div className="absolute bottom-12 text-[#3fd6e0]/40 font-mono text-[10px] tracking-widest z-10">
                                RECORDING
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
