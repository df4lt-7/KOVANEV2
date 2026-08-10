import React from 'react'
import NavBar from "@/components/NavBar";
import Link from "next/link";
import {GlassPanel, LiquidGlass} from "@/components/GlassPanel";

const Header = () => {
    return (
        <header className="sticky top-0 z-50 w-full">
            <GlassPanel className="relative h-14 rounded-ee-lg w-full border-b border-[#1E2126] bg-[#0A0B0D]/80">
                <div className="flex h-14 w-full items-center px-3 gap-1 justify-between max-w-6xl mx-auto">

                    {/* Left: menu trigger */}
                    <div className="w-8 flex justify-start">

                    </div>

                    {/* Center: wordmark with signature flow-line */}
                    <div className="flex flex-col items-center justify-center">
                        <h1 className="font-display  text-text-primary text-3xl font-stretch-90%">Kovane</h1>
                        <span className="flow-line mt-1.5 h-px w-16" aria-hidden="true"/>
                        <p className="  brand-tagline text-xs text-shadow-text-muted font-body text-text-muted">Precision, before the move</p>

                    </div>

                    {/* Right: spacer matching left width, keeps logo optically centered */}
                    <div className="w-8 hidden md:block" >
                    <button>Login</button>
                    <button>Login </button>
                    </div>
                </div>


            </GlassPanel>

            <style>{`
                .flow-line {
                    background: linear-gradient(
                        90deg,
                        transparent 0%,
                        #35D0BA 50%,
                        transparent 100%
                    );
                    background-size: 200% 100%;
                    animation: flow-sweep 6s ease-in-out infinite;
                }
                @keyframes flow-sweep {
                    0% { background-position: 200% 0; }
                    100% { background-position: -200% 0; }
                }
                @media (prefers-reduced-motion: reduce) {
                    .flow-line { animation: none; background-position: 0 0; }
                }
            `}</style>
        </header>
    )
}

export default Header