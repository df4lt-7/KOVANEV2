"use client";

import { motion } from "framer-motion";
import { AlertTriangle, RefreshCw } from "lucide-react";
import { useEffect } from "react";

export default function ErrorPage({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        // Log the error to an error reporting service
        console.error("KOVANE System Error:", error);
    }, [error]);

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-[#050709] text-[#f4f7f9] font-mono relative overflow-hidden">
            {/* Glitch Background Effect */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-red-900/10 via-[#050709] to-[#050709]"></div>
            
            <div className="relative z-10 max-w-2xl w-full px-6 flex flex-col items-center text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="relative"
                >
                    <div className="absolute -inset-4 bg-red-500/20 blur-2xl rounded-full" />
                    <div className="p-6 rounded-2xl bg-red-500/10 border border-red-500/30 backdrop-blur-sm relative z-10">
                        <AlertTriangle className="w-16 h-16 text-red-500" />
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="mt-8 space-y-4"
                >
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white uppercase font-sans">
                        Margin Call
                    </h1>
                    <p className="text-xl text-red-400">
                        SYSTEM EXCEPTION: {error.message || "Execution engine encountered a fatal fault."}
                    </p>
                    <p className="text-sm text-[#f4f7f9]/50 max-w-md mx-auto">
                        The data stream was interrupted. This is either a local connection failure or an API rate limit breach. 
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                    className="mt-12 flex flex-col sm:flex-row gap-4"
                >
                    <button
                        onClick={() => reset()}
                        className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 bg-red-600 text-white font-semibold rounded-lg overflow-hidden transition-all hover:bg-red-500 hover:scale-[1.02] active:scale-95"
                    >
                        <RefreshCw className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
                        <span>Reboot Engine</span>
                    </button>
                    <button
                        onClick={() => window.location.href = '/'}
                        className="inline-flex items-center justify-center px-8 py-4 bg-white/5 border border-white/10 text-white font-semibold rounded-lg hover:bg-white/10 transition-colors"
                    >
                        Return to Dashboard
                    </button>
                </motion.div>
                
                {/* Decorative terminal text */}
                <div className="absolute bottom-10 left-0 right-0 flex justify-center opacity-20 pointer-events-none">
                    <pre className="text-[10px] leading-tight text-center">
                        {`ERR_CODE: 0x4F8A9B2C | TRACE_ID: KOV-742918\nDATA_STREAM_CORRUPTED = TRUE; LIQUIDATION_PREVENTED`}
                    </pre>
                </div>
            </div>
        </div>
    );
}
