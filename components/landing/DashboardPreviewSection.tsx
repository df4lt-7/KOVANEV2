"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";

export function DashboardPreviewSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
    const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

    // 3D Tilt Effect
    const x = useMotionValue(0);
    const yRotation = useMotionValue(0);
    
    const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
    const mouseYSpring = useSpring(yRotation, { stiffness: 150, damping: 20 });
    
    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;
        x.set(xPct);
        yRotation.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        yRotation.set(0);
    };

    return (
        <section ref={sectionRef} className="relative py-32 bg-[#050709] overflow-hidden -mt-20 perspective-[2000px]">
            <div className="container mx-auto px-6">
                <motion.div
                    style={{ y, opacity, rotateX, rotateY }}
                    onMouseMove={handleMouseMove}
                    onMouseLeave={handleMouseLeave}
                    className="relative max-w-6xl mx-auto transform-gpu"
                >
                    <div className="absolute inset-0 bg-[#3fd6e0]/10 blur-[120px] rounded-full mix-blend-screen" />
                    
                    <div className="relative rounded-2xl border border-[#f4f7f9]/[0.08] bg-[#0d1117] overflow-hidden shadow-[0_30px_100px_-20px_rgba(0,0,0,1)] ring-1 ring-white/5">
                        <div className="h-10 bg-[#0a0c10] border-b border-[#f4f7f9]/[0.05] flex items-center px-5 gap-2.5">
                            <div className="w-3 h-3 rounded-full bg-[#f4f7f9]/20 hover:bg-[#ff5f56] transition-colors" />
                            <div className="w-3 h-3 rounded-full bg-[#f4f7f9]/20 hover:bg-[#ffbd2e] transition-colors" />
                            <div className="w-3 h-3 rounded-full bg-[#f4f7f9]/20 hover:bg-[#27c93f] transition-colors" />
                        </div>
                        <div className="relative w-full overflow-hidden">
                            {/* Inner glass highlight */}
                            <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent z-10" />
                            <img
                                src="/dashboard.png"
                                alt="Kovane Dashboard Preview"
                                className="w-full h-auto object-cover opacity-95"
                            />
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
