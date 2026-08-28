"use client";

import { motion } from "framer-motion";

export function MultiAccountSection() {
    return (
        <section className="min-h-screen flex items-center py-24 bg-[#050505] relative">
            <div className="container mx-auto px-6 max-w-5xl relative z-10">
                <div className="grid lg:grid-cols-2 gap-20 items-center">
                    
                    <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-20%" }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="space-y-8"
                    >
                        <div className="text-[10px] font-mono text-[#3fd6e0]/80 uppercase tracking-[0.3em]">
                            Global Oversight
                        </div>
                        <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-white/90 leading-[1.2]">
                            Manage 1 Account or 10. <br />
                            <span className="text-[#3fd6e0]">One Single Dashboard.</span>
                        </h2>
                        <p className="text-base text-white/50 font-light leading-relaxed tracking-wide">
                            Stop juggling browser tabs across prop accounts. Track your total exposure and equity trajectories side by side in real-time. If you manage multiple funding sources, you need central oversight.
                        </p>
                        
                        <ul className="space-y-4 pt-4 font-mono text-[10px] text-[#3fd6e0]/70 uppercase tracking-[0.2em]">
                            {['FTMO', 'Funding Pips', 'GFT'].map((firm) => (
                                <li key={firm} className="flex items-center gap-4">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#3fd6e0]" />
                                    {firm} Integration Live
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true, margin: "-20%" }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="relative"
                    >
                        {/* Cinematic Line Graph with Cyan */}
                        <div className="w-full aspect-[4/3] rounded-lg bg-[#020202] border border-white/[0.03] p-8 flex flex-col justify-between relative shadow-[0_0_40px_rgba(63,214,224,0.03)]">
                            
                            <div className="flex justify-between items-center z-10 border-b border-white/[0.05] pb-6">
                                <div className="text-white/40 font-mono text-[10px] tracking-[0.2em] uppercase">Total Prop Capital</div>
                                <div className="text-[#3fd6e0] font-mono text-xl tracking-tight">$1,250,000</div>
                            </div>

                            <div className="flex-1 relative mt-8">
                                {/* Ghost lines */}
                                <div className="absolute inset-0 flex flex-col justify-between">
                                    {[1,2,3,4].map(i => <div key={i} className="w-full h-[1px] bg-white/[0.02]" />)}
                                </div>
                                
                                {/* Sleek SVG Line */}
                                <svg viewBox="0 0 400 200" className="absolute inset-0 w-full h-full overflow-visible preserve-3d opacity-90" preserveAspectRatio="none">
                                    <defs>
                                        <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor="#3fd6e0" stopOpacity="0.15" />
                                            <stop offset="100%" stopColor="#3fd6e0" stopOpacity="0" />
                                        </linearGradient>
                                    </defs>
                                    
                                    <motion.path 
                                        initial={{ pathLength: 0, opacity: 0 }}
                                        whileInView={{ pathLength: 1, opacity: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 2, ease: "easeInOut" }}
                                        d="M 0 160 C 50 160, 80 120, 150 110 C 200 100, 250 130, 300 70 C 350 10, 380 40, 400 30"
                                        fill="none"
                                        stroke="#3fd6e0"
                                        strokeWidth="2"
                                        className="drop-shadow-[0_4px_12px_rgba(63,214,224,0.4)]"
                                    />
                                    <motion.path 
                                        initial={{ opacity: 0 }}
                                        whileInView={{ opacity: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 1.5, delay: 1 }}
                                        d="M 0 160 C 50 160, 80 120, 150 110 C 200 100, 250 130, 300 70 C 350 10, 380 40, 400 30 L 400 200 L 0 200 Z"
                                        fill="url(#lineGrad)"
                                    />
                                </svg>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
