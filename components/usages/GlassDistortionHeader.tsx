import React from "react"

interface GlassDistortionProps {
    children?: React.ReactNode
    blur?: number
    distortionScale?: number
    frequency?: number
    className?: string
}

export const GlassDistortionHeader: React.FC<GlassDistortionProps> = ({
                                                                          children,
                                                                          blur = 12,
                                                                          distortionScale = 30,
                                                                          frequency = 0.015,
                                                                          className = "",
                                                                      }) => {
    return (
        <div className={`relative ${className}`}>
            {/* Embedded Inline SVG Distortion Filter */}
            <svg className="pointer-events-none absolute height-0 width-0 overflow-hidden" aria-hidden="true">
                <defs>
                    <filter id="glass-distortion" x="-20%" y="-20%" width="140%" height="140%">
                        {/* Generate Procedural Surface Ripples */}
                        <feTurbulence
                            type="fractalNoise"
                            baseFrequency={frequency}
                            numOctaves="2"
                            result="noise"
                        />
                        {/* Map Noise to Pixel Displacement (X/Y Offsets) */}
                        <feDisplacementMap
                            in="SourceGraphic"
                            in2="noise"
                            scale={distortionScale}
                            xChannelSelector="R"
                            yChannelSelector="G"
                            result="displaced"
                        />
                        {/* Smooth Sharp Edges */}
                        <feGaussianBlur in="displaced" stdDeviation={blur / 4} />
                    </filter>
                </defs>
            </svg>

            {/* Glass Overlay Element applying the SVG Displacement */}
            <div
                className="w-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 shadow-2xl transition-all"
                style={{
                    backdropFilter: `url(#glass-distortion) blur(${blur}px)`,
                    WebkitBackdropFilter: `url(#glass-distortion) blur(${blur}px)`,
                }}
            >
                {children}
            </div>
        </div>
    )
}