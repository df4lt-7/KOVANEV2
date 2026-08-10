"use client";

import { useEffect, useState } from "react";
import { GlassPanel } from "@/components/GlassPanel";
import { getTdsStatus } from "@/lib/getTdsStatus";

interface TdsScoreCardProps {
    score: number; // 0-100
    maxScore?: number;
    label?: string;
    headline?: string; // optional override — defaults to score-based statement
    subtext?: string;
    accentColor?: string; // optional override — defaults to score-based color
}

export default function TdsScoreCard({
                                         score,
                                         maxScore = 100,
                                         label = "Overall TDS",
                                         headline,
                                         subtext = "Live across all connected accounts.",
                                         accentColor,
                                     }: TdsScoreCardProps) {
    const [animatedScore, setAnimatedScore] = useState(0);

    // Derive headline + color from score unless explicitly overridden
    const status = getTdsStatus(score);
    const resolvedHeadline = headline ?? status.headline;
    const resolvedAccentColor = accentColor ?? status.accentColor;

    // Animate the ring filling in on mount / when score changes
    useEffect(() => {
        const frame = requestAnimationFrame(() => setAnimatedScore(score));
        return () => cancelAnimationFrame(frame);
    }, [score]);

    const radius = 70;
    const stroke = 10;
    const normalizedRadius = radius - stroke / 2;
    const circumference = normalizedRadius * 2 * Math.PI;
    const pct = Math.max(0, Math.min(1, animatedScore / maxScore));
    const dashOffset = circumference * (1 - pct);

    return (
        <GlassPanel className="flex items-center justify-center border-glass-border justify-items-center-safe bg-bg-elevated p-6">
            <div className="relative flex items-center gap-8">
                {/* Ring */}
                <div className="relative shrink-0" style={{ width: radius * 2, height: radius * 2 }}>
                    <svg width={radius * 2} height={radius * 2} className="-rotate-90">
                        {/* track */}
                        <circle
                            cx={radius}
                            cy={radius}
                            r={normalizedRadius}
                            fill="none"
                            stroke="rgba(255,255,255,0.08)"
                            strokeWidth={stroke}
                        />
                        {/* glow layer (blurred duplicate) */}
                        <circle
                            cx={radius}
                            cy={radius}
                            r={normalizedRadius}
                            fill="none"
                            stroke={resolvedAccentColor}
                            strokeWidth={stroke}
                            strokeLinecap="round"
                            strokeDasharray={circumference}
                            strokeDashoffset={dashOffset}
                            style={{
                                opacity: 0.7,
                                transition:
                                    "stroke-dashoffset 1s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.4s ease",
                            }}
                            className="blur-xs"
                        />
                        {/* crisp progress stroke */}
                        <circle
                            cx={radius}
                            cy={radius}
                            r={normalizedRadius}
                            fill="none"
                            stroke={resolvedAccentColor}
                            strokeWidth={stroke}
                            strokeLinecap="round"
                            strokeDasharray={circumference}
                            strokeDashoffset={dashOffset}
                            style={{
                                transition:
                                    "stroke-dashoffset 1s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.4s ease",
                            }}
                        />
                    </svg>

                    {/* center label */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-4xl font-semibold text-white tabular-nums">
                            {Math.round(animatedScore)}
                        </span>
                        <span className="text-xs text-white/40 -mt-1">/{maxScore}</span>
                    </div>
                </div>

                {/* Copy */}
                <div className="flex-1 min-w-0">
                    <p className="text-text-muted font-body tracking-[0.15em] uppercase mb-2">
                        {label}
                    </p>
                    <h3 className="font-display text-text-primary text-lg leading-snug mb-2">
                        {resolvedHeadline}
                    </h3>
                    <p className="text-text-dim font-mono text-xs">{subtext}</p>
                </div>
            </div>
        </GlassPanel>
    );
}