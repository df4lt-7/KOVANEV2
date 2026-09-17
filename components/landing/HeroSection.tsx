"use client";

import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

// Magnetic Button Component
const MagneticButton = ({ children, className }: { children: React.ReactNode, className?: string }) => {
    const buttonRef = useRef<HTMLButtonElement>(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });

    const handleMouse = (e: React.MouseEvent<HTMLButtonElement>) => {
        if (!buttonRef.current) return;
        const { clientX, clientY } = e;
        const { height, width, left, top } = buttonRef.current.getBoundingClientRect();
        const middleX = clientX - (left + width / 2);
        const middleY = clientY - (top + height / 2);
        setPosition({ x: middleX * 0.2, y: middleY * 0.2 });
    };

    const reset = () => setPosition({ x: 0, y: 0 });

    return (
        <motion.button
            ref={buttonRef}
            onMouseMove={handleMouse}
            onMouseLeave={reset}
            animate={{ x: position.x, y: position.y }}
            transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
            className={`group relative px-8 py-4 bg-[#3fd6e0]/10 hover:bg-[#3fd6e0]/20 transition-colors border border-[#3fd6e0]/30 overflow-hidden ${className}`}
        >
            <div className="absolute inset-0 bg-[#3fd6e0] opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
            {/* Glossy top edge highlight */}
            <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            <span className="relative text-[#3fd6e0] font-medium tracking-wide">
                {children}
            </span>
        </motion.button>
    );
};

export function HeroSection() {
    const text1 = "Stop failing prop-firm challenges".split(" ");
    const text2 = "because of a false journal.".split(" ");

    return (
        <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20 pb-32">
            {/* Global Noise Overlay for premium matte feel */}
            <div className="bg-noise absolute inset-0 z-0 pointer-events-none" />

            {/* Ambient background glow */}
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 0.15, scale: 1 }}
                transition={{ duration: 2, ease: "easeOut" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[#3fd6e0] blur-[150px] pointer-events-none"
            />

            <div className="relative z-10 container mx-auto px-6 text-center flex flex-col items-center">
                <h1 className="text-5xl md:text-7xl font-bold text-[#f4f7f9] tracking-[-0.04em] max-w-5xl leading-[1.1] mb-8 overflow-hidden pt-12">
                    <span className="inline-block overflow-hidden pb-2">
                        {text1.map((word, i) => (
                            <motion.span
                                key={`t1-${i}`}
                                initial={{ y: "100%" }}
                                animate={{ y: 0 }}
                                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: i * 0.05 }}
                                className="inline-block mr-3 md:mr-4"
                            >
                                {word}
                            </motion.span>
                        ))}
                    </span>
                    <br className="hidden md:block" />
                    <span className="inline-block overflow-hidden text-[#3fd6e0] pb-2">
                        {text2.map((word, i) => (
                            <motion.span
                                key={`t2-${i}`}
                                initial={{ y: "100%" }}
                                animate={{ y: 0 }}
                                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 + (i * 0.05) }}
                                className="inline-block mr-3 md:mr-4"
                            >
                                {word}
                            </motion.span>
                        ))}
                    </span>
                </h1>

                <motion.p
                    initial={{ opacity: 0, filter: "blur(10px)" }}
                    animate={{ opacity: 1, filter: "blur(0px)" }}
                    transition={{ duration: 1, delay: 0.8 }}
                    className="text-lg md:text-xl text-[#f4f7f9]/60 max-w-2xl mb-12 leading-relaxed"
                >
                    Most traders don't have a performance problem, they have an honesty problem.
                    Kovane reads every account and every trade directly. There's no field to fake.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 1, ease: [0.16, 1, 0.3, 1] }}
                >
                    <Link href="/sign-up">

                        <MagneticButton>
                            Become a Founding Member — $28/mo
                        </MagneticButton>
                    </Link>
                </motion.div>
                
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1.5, delay: 1.5 }}
                    className="mt-24 text-[#f4f7f9]/30 text-xs tracking-[0.2em] uppercase flex flex-col items-center gap-6"
                >
                    <span>Scroll to explore</span>
                    <motion.div 
                        animate={{ height: ["0%", "100%", "0%"], top: ["0%", "0%", "100%"] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        className="w-[1px] h-16 bg-[#f4f7f9]/30 relative overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-white w-full h-full" />
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
