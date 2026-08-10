'use client'
import React, { useId } from "react";
import { HTMLAttributes } from "react";
import clsx from "clsx";

/**
 * LiquidGlass
 */
interface LiquidGlassProps
    extends React.HTMLAttributes<HTMLDivElement> {
    radius?: number;
    depth?: number;
    blur?: number;
}
export function LiquidGlass({
                                children,
                                radius = 24,
                                depth = 20,
                                blur = 2,
                                className,
                                style,
                                ...props
                            }: LiquidGlassProps) {
    const uid = useId().replace(/:/g, "");
    const filterId = `lg-refraction-${uid}`;

    return (
        <div
            className={clsx("lg-wrap relative isolate", className)}
            style={{ borderRadius: radius, ...style }}
            {...props}
        >
            {/* Hidden SVG Filter */}
            <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
                <filter
                    id={filterId}
                    x="-20%"
                    y="-20%"
                    width="140%"
                    height="140%"
                    colorInterpolationFilters="sRGB"
                >
                    <feTurbulence
                        type="fractalNoise"
                        baseFrequency="0.008 0.012"
                        numOctaves="2"
                        seed="7"
                        result="noise"
                    />
                    <feGaussianBlur in="noise" stdDeviation="2" result="blurredNoise" />
                    <feDisplacementMap
                        in="SourceGraphic"
                        in2="blurredNoise"
                        scale={depth}
                        xChannelSelector="R"
                        yChannelSelector="G"
                    />
                </filter>
            </svg>

            {/* Layer 1: Refraction */}
            <div
                className="lg-refract absolute inset-0 pointer-events-none"
                style={{
                    borderRadius: radius,
                    backdropFilter: `url(#${filterId}) blur(${blur}px) saturate(180%)`,
                    WebkitBackdropFilter: `url(#${filterId}) blur(${blur}px) saturate(180%)`,
                }}
            />

            {/* Layer 2: Tint */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    borderRadius: radius,
                    background:
                        "linear-gradient(135deg, rgba(255,255,255,0.10), rgba(255,255,255,0.02))",
                }}
            />

            {/* Layer 3: Specular Rim */}
            <div
                className="lg-rim absolute inset-0 pointer-events-none"
                style={{ borderRadius: radius }}
            />

            {/* Layer 4: Content */}
            <div className="relative z-10 lg-content" style={{ borderRadius: radius }}>
                {children}
            </div>

            <style jsx>{`
        .lg-wrap {
          overflow: hidden;
        }
        .lg-rim {
          box-shadow:
            inset 0 1px 1px rgba(255, 255, 255, 0.55),
            inset 0 -1px 1px rgba(255, 255, 255, 0.12),
            inset 1px 0 1px rgba(255, 255, 255, 0.18),
            inset -1px 0 1px rgba(255, 255, 255, 0.08),
            0 8px 24px rgba(0, 0, 0, 0.25);
          border: 1px solid rgba(255, 255, 255, 0.35);
        }
        .lg-content {
          padding: 1.25rem 1.5rem;
        }
        @media (prefers-reduced-motion: reduce) {
          .lg-refract {
            backdrop-filter: blur(8px) !important;
            -webkit-backdrop-filter: blur(8px) !important;
          }
        }
      `}</style>
        </div>
    );
}

/**
 * GlassPanel
 */
interface GlassPanelProps extends HTMLAttributes<HTMLDivElement> {
    variant?: "default" | "risk";
}

export function GlassPanel({
                               children,
                               variant = "default",
                               className,
                               ...props
                           }: GlassPanelProps) {
    return (
        <div
            className={clsx(
                "rounded-2xl backdrop-blur-md",
                "bg-[rgba(18,21,26,0.6)]",
                "border shadow-[0_20px_50px_-20px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.04)]",
                variant === "default" && "border-white/10",
                variant === "risk" &&
                "border-[rgba(232,163,61,0.28)] bg-[rgba(232,163,61,0.06)] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.5),0_0_40px_-18px_rgba(232,163,61,0.35)]",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}