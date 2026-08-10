"use client";

import React from "react";
import { motion } from "framer-motion";

export function AboutSection() {
    return (
        <section className="relative py-32 bg-[#050709] border-t border-[#f4f7f9]/[0.07]">
            <div className="container mx-auto px-6 max-w-4xl text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-[#f4f7f9] tracking-[-0.03em] mb-8">
                        The philosophy behind Kovane.
                    </h2>
                    
                    <div className="space-y-6 text-[#f4f7f9]/60 leading-relaxed text-lg max-w-3xl mx-auto text-left md:text-center">
                        <p>
                            Kovane was built for a very specific type of trader. 
                            The kind who values hard data over ego. 
                            The kind who understands that prop firms don't care about your excuses—they only care about your drawdown limits.
                        </p>
                        <p>
                            Originally conceived as a concept called TradeFlow, Kovane is the evolution of that vision into a multi-module SaaS platform. 
                            We aren't building a social network. We aren't building a place to flex. 
                            We are building an automated intelligence engine that tells you exactly what you did, so you can stop lying to yourself and start getting funded.
                        </p>
                    </div>
                    
                    <div className="mt-16 w-12 h-[1px] bg-[#3fd6e0] mx-auto opacity-50" />
                </motion.div>
            </div>
        </section>
    );
}
