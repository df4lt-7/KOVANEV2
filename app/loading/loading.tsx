"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Terminal } from "lucide-react";

export default function Loading() {
    const [progress, setProgress] = useState(0);
    const [status, setStatus] = useState("Initializing Core Engine...");

    useEffect(() => {
        const statuses = [
            "Connecting to terminal API...",
            "Authenticating read-only keys...",
            "Syncing execution data...",
            "Calculating Trade Discipline Score (TDS)...",
            "Finalizing dashboard...",
        ];
        
        let currentStatus = 0;
        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    return 100;
                }
                const newProgress = prev + Math.floor(Math.random() * 15) + 5;
                if (newProgress >= (currentStatus + 1) * 20 && currentStatus < statuses.length - 1) {
                    currentStatus++;
                    setStatus(statuses[currentStatus]);
                }
                return newProgress > 100 ? 100 : newProgress;
            });
        }, 300);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050709] text-[#f4f7f9] font-mono selection:bg-[#3fd6e0]/30 selection:text-white">
            {/* Background elements */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#3fd6e0]/5 via-[#050709] to-[#050709] opacity-70"></div>
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>

            <div className="relative z-10 flex flex-col items-center max-w-md w-full px-6">
                <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="mb-8 p-4 rounded-full bg-[#3fd6e0]/10 border border-[#3fd6e0]/20"
                >
                    <Terminal className="w-8 h-8 text-[#3fd6e0]" />
                </motion.div>
                
                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden mb-6 relative">
                    <motion.div 
                        className="absolute top-0 left-0 h-full bg-[#3fd6e0] shadow-[0_0_10px_#3fd6e0]"
                        initial={{ width: "0%" }}
                        animate={{ width: `${progress}%` }}
                        transition={{ ease: "linear" }}
                    />
                </div>
                
                <div className="flex justify-between w-full text-xs text-[#f4f7f9]/60 tracking-wider">
                    <motion.span
                        key={status}
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="uppercase"
                    >
                        {status}
                    </motion.span>
                    <span>{progress}%</span>
                </div>
                
                <div className="mt-12 text-center text-[#f4f7f9]/20 text-[10px] uppercase tracking-[0.2em]">
                    <span className="inline-block w-2 h-2 rounded-full bg-red-500 animate-pulse mr-2" />
                    Encrypted Connection
                </div>
            </div>
        </div>
    );
}
