"use client";

import { useMemo } from "react";
import { GlassPanel } from "@/components/GlassPanel";

interface Series {
    id: string;
    label: string;
    color: string;
    data: number[];
}

type YAxisFormat = "currency" | "number" | "percent";

interface MultiEquityChartProps {
    series: Series[];
    width?: number;
    height?: number;
    yAxisFormat?: YAxisFormat; // instead of a function
    xAxisLabels?: string[]; // instead of a function — precomputed labels, indexed same as data
    xTickCount?: number;
    yTickCount?: number;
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

    const { linePaths, yTicks, xTicks, maxLen } = useMemo(() => {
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

        const DEFAULT_COLORS = [
            // create a color generator
            "#3B82F6",
            "#EF4444",
            "#22C55E",
            "#F59E0B",
            "#A855F7",
            "#14B8A6",
            "#EC4899",
        ];

        const linePaths = series.map((s, si) => {
            const d = s.data
                .map((v, i) => {
                    const x = padLeft + (i / (maxLen - 1)) * plotW;
                    const y = padTop + (1 - (v - minY) / range) * plotH;
                    return `${i === 0 ? "M" : "L"} ${x.toFixed(2)} ${y.toFixed(2)}`;
                })
                .join(" ");
            return {
                id: s.id,
                d,
                color: s.color || DEFAULT_COLORS[si % DEFAULT_COLORS.length],
                label: s.label,
            };
        });

        const yTicks = Array.from({ length: yTickCount }, (_, i) => {
            const value = minY + (range * i) / (yTickCount - 1);
            const y = padTop + (1 - (value - minY) / range) * plotH;
            return { value, y };
        }).reverse();

        const xTicks = Array.from({ length: xTickCount }, (_, i) => {
            const index = Math.round((i / (xTickCount - 1)) * (maxLen - 1));
            const x = padLeft + (index / (maxLen - 1)) * plotW;
            const label = xAxisLabels?.[index] ?? `${index}`;
            return { index, x, label };
        });

        return { linePaths, yTicks, xTicks, maxLen };
    }, [series, width, height, yTickCount, xTickCount, xAxisLabels]);

    return (
        <GlassPanel className="border-glass-border bg-bg-elevated p-6">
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

                    {linePaths.map((line) => (
                        <path
                            key={line.id}
                            d={line.d}
                            fill="none"
                            stroke={line.color}
                            strokeWidth={1.5}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            opacity={0.9}
                        />
                    ))}
                </svg>
            </div>

            {series.length > 1 && (
                <div className="flex flex-wrap gap-4 mt-4">
                    {linePaths.map((line) => (
                        <div key={line.id} className="flex items-center gap-2">
                            <span
                                className="w-2.5 h-2.5 rounded-sm"
                                style={{ backgroundColor: line.color }}
                            /><p>{}</p>
                            <span className="text-text-dim font-mono text-xs">{line.label}</span>
                        </div>
                    ))}
                </div>
            )}
        </GlassPanel>
    );
}