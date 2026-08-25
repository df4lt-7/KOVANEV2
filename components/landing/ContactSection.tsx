"use client";

import { motion } from "framer-motion";
import { Send } from "lucide-react";

export function ContactSection() {
    return (
        <section className="min-h-screen flex items-center py-24 bg-[#050505] relative border-t border-white/[0.02]">
            <div className="container mx-auto px-6 max-w-5xl">
                <div className="grid md:grid-cols-2 gap-20 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-20%" }}
                        transition={{ duration: 1, ease: "easeOut" }}
                    >
                        <div className="text-[10px] font-mono text-[#3fd6e0]/80 uppercase tracking-[0.3em] mb-6">
                            Contact
                        </div>
                        <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-white/90 mb-6 leading-[1.2]">
                            Have Questions? <br />
                            <span className="text-[#3fd6e0]">Talk to the Founders.</span>
                        </h2>
                        <p className="text-base text-white/50 font-light mb-12 leading-relaxed tracking-wide max-w-sm">
                            No support bots. We are building this for traders like you, and we want your feedback to make KOVANE the ultimate execution engine.
                        </p>
                        
                        <div className="space-y-4">
                            <a href="mailto:support@kovane.com" className="flex items-center gap-6 p-6 rounded bg-[#020202] border border-white/[0.03] hover:border-[#3fd6e0]/30 transition-all duration-500 group">
                                <div className="w-10 h-10 flex items-center justify-center text-[#3fd6e0]/50 group-hover:text-[#3fd6e0] transition-colors duration-500">
                                    <Send className="w-4 h-4" />
                                </div>
                                <div>
                                    <div className="text-white/90 font-medium text-sm tracking-wide group-hover:text-[#3fd6e0] transition-colors duration-500">Email Support</div>
                                    <div className="text-[10px] text-white/40 font-mono mt-1 tracking-[0.1em]">support@kovane.com</div>
                                </div>
                            </a>
                            
                            <a href="https://twitter.com/kovane" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 p-6 rounded bg-[#020202] border border-white/[0.03] hover:border-[#1DA1F2]/30 transition-all duration-500 group">
                                <div className="w-10 h-10 flex items-center justify-center text-[#1DA1F2]/50 group-hover:text-[#1DA1F2] transition-colors duration-500">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                                    </svg>
                                </div>
                                <div>
                                    <div className="text-white/90 font-medium text-sm tracking-wide group-hover:text-[#1DA1F2] transition-colors duration-500">Follow on Twitter</div>
                                    <div className="text-[10px] text-white/40 font-mono mt-1 tracking-[0.1em]">@kovane</div>
                                </div>
                            </a>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-20%" }}
                        transition={{ duration: 1.5, delay: 0.2, ease: "easeOut" }}
                    >
                        <form className="space-y-6 bg-[#020202] border border-white/[0.03] p-10 rounded shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                            <h3 className="text-lg font-medium text-white/90 mb-8 tracking-tight">Send a Message</h3>
                            
                            <div className="space-y-2">
                                <label className="text-[10px] text-white/40 font-mono uppercase tracking-[0.2em]">Name</label>
                                <input type="text" className="w-full bg-[#050505] border border-white/[0.05] rounded px-4 py-3 text-sm text-white/80 font-light focus:outline-none focus:border-[#3fd6e0]/50 transition-colors" placeholder="John Doe" />
                            </div>
                            
                            <div className="space-y-2">
                                <label className="text-[10px] text-white/40 font-mono uppercase tracking-[0.2em]">Email</label>
                                <input type="email" className="w-full bg-[#050505] border border-white/[0.05] rounded px-4 py-3 text-sm text-white/80 font-light focus:outline-none focus:border-[#3fd6e0]/50 transition-colors" placeholder="john@example.com" />
                            </div>
                            
                            <div className="space-y-2">
                                <label className="text-[10px] text-white/40 font-mono uppercase tracking-[0.2em]">Message</label>
                                <textarea rows={4} className="w-full bg-[#050505] border border-white/[0.05] rounded px-4 py-3 text-sm text-white/80 font-light focus:outline-none focus:border-[#3fd6e0]/50 transition-colors resize-none" placeholder="How can we help?"></textarea>
                            </div>
                            
                            <button type="button" className="w-full py-4 bg-[#3fd6e0] border border-[#3fd6e0]/50 text-[#020202] font-semibold text-sm rounded mt-6 hover:bg-[#25a8b0] hover:scale-[1.02] active:scale-95 transition-all duration-500 tracking-wide shadow-[0_0_20px_rgba(63,214,224,0.15)]">
                                Submit Message
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
