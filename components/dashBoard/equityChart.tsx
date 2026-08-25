"use client";

import { useMemo } from "react";
import { GlassPanel } from "@/components/usages/GlassPanel";

interface Series {
    id: string;
    name: string;
    color?: string;
    data: number[];
}

type YAxisFormat = "currency" | "number" | "percent";

interface MultiEquityChartProps {
    series: Series[];
    width?: number;
    height?: number;
    yAxisFormat?: YAxisFormat;
    xAxisLabels?: string[];
    xTickCount?: number;
    yTickCount?: number;
}

function getAccountColor(index: number, total: number): string {
    const hue = (index * (360 / Math.max(total, 1)) + 200) % 360;
    return `hsl(${hue}, 80%, 60%)`;
}

function formatY(value: number, format: YAxisFormat): string {
    switch (format) {
        case "currency":
            return `$${value.toLocaleString(undefined, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
            })}`;
        case "percent":
            return `${value.toFixed(1)}%`;
        default:
            return value.toLocaleString();
    }
}

export default function MultiEquityChart({
                                             series,
                                             width = 1200,
                                             height = 340,
                                             yAxisFormat = "currency",
                                             xAxisLabels,
                                             xTickCount = 8,
                                             yTickCount = 5,
                                         }: MultiEquityChartProps) {
    const padLeft = 90;
    const padRight = 20;
    const padTop = 20;
    const padBottom = 30;

    const { linePaths, yTicks, xTicks } = useMemo(() => {
        if (!series || series.length === 0) {
            return { linePaths: [], yTicks: [], xTicks: [] };
        }

        const allValues = series.flatMap((s) => s.data);
        const rawMin = Math.min(...allValues);
        const rawMax = Math.max(...allValues);
        const buffer = (rawMax - rawMin) * 0.08 || rawMax * 0.05;
        const minY = rawMin - buffer;
        const maxY = rawMax + buffer;
        const range = maxY - minY || 1;
        const maxLen = Math.max(...series.map((s) => s.data.length));

        const plotW = width - padLeft - padRight;
        const plotH = height - padTop - padBottom;

        const linePaths = series.map((s, si) => {
            const color = s.color || getAccountColor(si, series.length);
            const d = s.data
                .map((v, i) => {
                    const x = padLeft + (i / Math.max(maxLen - 1, 1)) * plotW;
                    const y = padTop + (1 - (v - minY) / range) * plotH;
                    return `${i === 0 ? "M" : "L"} ${x.toFixed(2)} ${y.toFixed(2)}`;
                })
                .join(" ");
            return {
                id: s.id,
                d,
                color,
                name: s.name,
            };
        });

        const yTicks = Array.from({ length: yTickCount }, (_, i) => {
            const value = minY + (range * i) / (yTickCount - 1);
            const y = padTop + (1 - (value - minY) / range) * plotH;
            return { value, y };
        }).reverse();

        const xTicks = Array.from({ length: xTickCount }, (_, i) => {
            const index = Math.round((i / (xTickCount - 1)) * (maxLen - 1));
            const x = padLeft + (index / Math.max(maxLen - 1, 1)) * plotW;
            const label = xAxisLabels?.[index] ?? `${index}`;
            return { index, x, label };
        });

        return { linePaths, yTicks, xTicks };
    }, [series, width, height, yTickCount, xTickCount, xAxisLabels]);

    return (
        <div>
            <style jsx>{`
                @keyframes drawLine {
                    from {
                        stroke-dashoffset: 2000;
                    }
                    to {
                        stroke-dashoffset: 0;
                    }
                }
                @keyframes fadeIn {
                    from {
                        opacity: 0;
                        transform: translateY(4px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                .animate-chart-line {
                    stroke-dasharray: 2000;
                    stroke-dashoffset: 2000;
                    animation: drawLine 1.2s ease-out forwards;
                }
                .animate-fade-in {
                    animation: fadeIn 0.4s ease-out forwards;
                }
            `}</style>

            <div className="relative w-full" style={{ aspectRatio: `${width} / ${height}` }}>
                <svg
                    viewBox={`0 0 ${width} ${height}`}
                    className="w-full h-full overflow-visible"
                    preserveAspectRatio="none"
                >
                    {yTicks.map((tick, i) => (
                        <g key={i}>
                            <line
                                x1={padLeft}
                                x2={width - padRight}
                                y1={tick.y}
                                y2={tick.y}
                                stroke="rgba(255,255,255,0.08)"
                                strokeDasharray="4 4"
                                strokeWidth={1}
                            />
                            <text
                                x={padLeft - 12}
                                y={tick.y}
                                textAnchor="end"
                                dominantBaseline="middle"
                                fill="rgba(255,255,255,0.4)"
                                fontSize={11}
                                fontFamily="var(--font-mono, monospace)"
                            >
                                {formatY(tick.value, yAxisFormat)}
                            </text>
                        </g>
                    ))}

                    {xTicks.map((tick, i) => (
                        <text
                            key={i}
                            x={tick.x}
                            y={height - 8}
                            textAnchor="middle"
                            fill="rgba(255,255,255,0.4)"
                            fontSize={11}
                            fontFamily="var(--font-mono, monospace)"
                        >
                            {tick.label}
                        </text>
                    ))}

                    {linePaths.map((line, idx) => (
                        <path
                            key={line.id}
                            d={line.d}
                            fill="none"
                            stroke={line.color}
                            strokeWidth={1.5}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            opacity={0.9}
                            className="animate-chart-line"
                            style={{ animationDelay: `${idx * 150}ms` }}
                        />
                    ))}
                </svg>
            </div>

            {/* Animated Bottom Legend */}
            {linePaths.length > 0 && (
                <div className="flex flex-wrap items-center gap-4 mt-4 pt-2 border-t border-white/5">
                    {linePaths.map((line, idx) => (
                        <div
                            key={line.id}
                            className="flex items-center gap-2 animate-fade-in"
                            style={{ animationDelay: `${idx * 100 + 400}ms` }}
                        >
                            <span
                                className="w-3 h-3 rounded-full shrink-0 transition-transform hover:scale-125"
                                style={{ backgroundColor: line.color }}
                            />
                            <span className="text-text-dim font-mono text-xs font-medium">
                                {line.name}
                            </span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}