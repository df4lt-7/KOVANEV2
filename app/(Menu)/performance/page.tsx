"use client";

import React, { useMemo } from "react";
import { GlassPanel } from "@/components/usages/GlassPanel";
import { Calendar, TrendingUp, TrendingDown, Target, Activity, BarChart2, PieChart, Info } from "lucide-react";
import Link from "next/link";

// Deterministic pseudo-random generator (mulberry32). Same seed always
// produces the same output, on the server and on the client — unlike
// Math.random(), which differs between the two and breaks hydration.
function seededRandom(seed: number): number {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

export default function PerformancePage() {
    const summaryStats = [
        { label: "Total Net PnL", value: "$4,520.00", icon: Activity, color: "text-[#35D0BA]", tooltip: "Gross profits minus gross losses and commissions." },
        { label: "Profit Factor", value: "2.4", icon: TrendingUp, color: "text-[#4FB77D]", tooltip: "Gross Profit divided by Gross Loss. Values > 1 indicate a profitable system." },
        { label: "Win Rate", value: "68.5%", icon: Target, color: "text-white", tooltip: "Percentage of total trades that were profitable." },
        { label: "Expectancy", value: "$31.83", icon: BarChart2, color: "text-text-muted", tooltip: "Average expected return per trade (Win% × AvgWin) - (Loss% × AvgLoss)." },
    ];

    const advancedStats = [
        { label: "Average Win", value: "$850.00", subtext: "1.5R", tooltip: "Average monetary gain of all winning trades." },
        { label: "Average Loss", value: "-$350.00", subtext: "-0.8R", tooltip: "Average monetary loss of all losing trades." },
        { label: "Max Drawdown", value: "-$1,200.00", subtext: "-2.4%", tooltip: "Largest peak-to-trough drop in account equity." },
        { label: "Consecutive Wins", value: "6", subtext: "Current: 2", tooltip: "Longest streak of winning trades without a loss." },
        { label: "Consecutive Losses", value: "3", subtext: "Max", tooltip: "Longest streak of losing trades without a win." },
        { label: "Avg R-Multiple", value: "1.2R", subtext: "Net R", tooltip: "Average risk-to-reward ratio achieved across all trades." },
        { label: "Kelly Criterion", value: "18.2%", subtext: "Recommended", tooltip: "Optimal fraction of account size to risk per trade to maximize long-term growth." },
        { label: "System Quality Number (SQN)", value: "3.4", subtext: "Excellent", tooltip: "Measures the robustness of your trading system. (Expectancy / Standard Deviation) × √N" },
    ];

    // Mock calendar days — deterministic, so no SSR/client mismatch.
    const calendarDays = useMemo(() => {
        return Array.from({ length: 30 }, (_, i) => {
            const isTradeDay = seededRandom(i) > 0.3;
            const isWin = seededRandom(i + 1000) > 0.4;
            const pnl = isTradeDay
                ? isWin
                    ? Math.floor(seededRandom(i + 2000) * 1000)
                    : -Math.floor(seededRandom(i + 3000) * 500)
                : 0;
            // mock generating dates in July 2024 for the journal mapping
            const dayNum = i + 1;
            const dateStr = `2024-07-${dayNum.toString().padStart(2, '0')}`;
            return {
                day: dayNum,
                dateStr,
                isTradeDay,
                isWin,
                pnl
            };
        });
    }, []);

    return (
        <div className="space-y-6 pb-12 w-full pt-4 max-w-7xl mx-auto">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
                <div>
                    <h1 className="text-3xl font-display text-white">Performance Overview</h1>
                    <p className="text-text-muted mt-1">Deep dive into your trading metrics and Trade Discipline Score.</p>
                </div>
                <div className="flex gap-3">
                    <select className="bg-[#12151A] border border-glass-border text-sm rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#35D0BA] transition-colors">
                        <option>Last 30 Days</option>
                        <option>This Month</option>
                        <option>All Time</option>
                    </select>
                </div>
            </header>

            {/* Top Level Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {summaryStats.map((stat, idx) => (
                    <GlassPanel key={idx} className="p-5 flex items-center justify-between hover:border-white/20 transition-all group/stat relative overflow-visible">
                        <div>
                            <div className="flex items-center gap-1.5 mb-1 cursor-help">
                                <p className="text-sm text-text-muted">{stat.label}</p>
                                <Info className="w-3 h-3 text-text-dim" />
                                {/* Tooltip */}
                                <div className="absolute bottom-full left-0 mb-2 w-48 p-2 bg-[#12151A] border border-glass-border rounded text-xs text-text-muted opacity-0 group-hover/stat:opacity-100 transition-opacity pointer-events-none z-50 shadow-xl">
                                    {stat.tooltip}
                                </div>
                            </div>
                            <h3 className={`text-2xl font-mono font-bold ${stat.color}`}>{stat.value}</h3>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-white/5 border border-glass-border flex items-center justify-center shrink-0">
                            <stat.icon className={`w-5 h-5 ${stat.color}`} />
                        </div>
                    </GlassPanel>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Advanced Metrics */}
                <div className="lg:col-span-1 space-y-6">
                    <GlassPanel className="p-6">
                        <h3 className="text-lg font-display text-white mb-4">Detailed Metrics</h3>
                        <div className="space-y-4">
                            {advancedStats.map((stat, idx) => (
                                <div key={idx} className="flex justify-between items-center pb-3 border-b border-glass-border/50 last:border-0 last:pb-0 group/row relative">
                                    <div className="flex items-center gap-1.5 cursor-help">
                                        <span className="text-sm text-text-muted">{stat.label}</span>
                                        <Info className="w-3 h-3 text-text-dim opacity-0 group-hover/row:opacity-100 transition-opacity" />
                                    </div>
                                    <div className="text-right">
                                        <div className="text-sm text-white font-mono">{stat.value}</div>
                                        <div className="text-xs text-text-dim">{stat.subtext}</div>
                                    </div>
                                    {/* Tooltip */}
                                    <div className="absolute top-full left-0 mt-1 w-full p-2 bg-[#12151A] border border-glass-border rounded text-xs text-text-muted opacity-0 group-hover/row:opacity-100 transition-opacity pointer-events-none z-50 shadow-xl">
                                        {stat.tooltip}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </GlassPanel>

                    <GlassPanel className="p-6 flex flex-col justify-center items-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-b from-[#35D0BA]/10 to-transparent pointer-events-none" />
                        <h3 className="text-lg font-display text-white mb-2 w-full text-left relative z-10">TDS Change</h3>
                        <div className="relative w-40 h-40 flex items-center justify-center z-10">
                            <svg viewBox="0 0 36 36" className="w-full h-full transform -rotate-90">
                                <path
                                    className="text-white/5 stroke-current"
                                    strokeWidth="3"
                                    fill="none"
                                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                />
                                <path
                                    className="text-[#35D0BA] stroke-current"
                                    strokeWidth="3"
                                    strokeDasharray="85, 100"
                                    fill="none"
                                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                />
                            </svg>
                            <div className="absolute flex flex-col items-center">
                                <span className="text-3xl font-display text-white">85</span>
                                <span className="text-xs text-[#35D0BA] font-medium">+12 this week</span>
                            </div>
                        </div>
                    </GlassPanel>
                </div>

                {/* Calendar & Equity Section */}
                <div className="lg:col-span-2 space-y-6">
                    <GlassPanel className="p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-display text-white">PnL Calendar</h3>
                            <Calendar className="text-text-muted w-5 h-5" />
                        </div>
                        <div className="grid grid-cols-7 gap-2">
                            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                                <div key={day} className="text-center text-xs text-text-dim mb-2 font-medium">{day}</div>
                            ))}
                            {/* Empty days for offset */}
                            <div className="hidden sm:block"></div>
                            <div className="hidden sm:block"></div>
                            {calendarDays.map((day, idx) => (
                                day.isTradeDay ? (
                                    <Link
                                        key={idx}
                                        href={`/journal?date=${day.dateStr}`}
                                        className={`
                                            aspect-square rounded-lg border flex flex-col items-center justify-center p-1 transition-all hover:scale-105 cursor-pointer
                                            ${day.pnl > 0 ? 'bg-[#4FB77D]/10 border-[#4FB77D]/20 hover:border-[#4FB77D]/50' : 'bg-[#E8A33D]/10 border-[#E8A33D]/20 hover:border-[#E8A33D]/50'}
                                        `}
                                        title={`View trades for ${day.dateStr}`}
                                    >
                                        <span className="text-xs text-text-dim mb-1">{day.day}</span>
                                        <span className={`text-[10px] sm:text-xs font-mono font-medium ${day.pnl > 0 ? 'text-[#4FB77D]' : 'text-[#E8A33D]'}`}>
                                            {day.pnl > 0 ? '+' : ''}{day.pnl}
                                        </span>
                                    </Link>
                                ) : (
                                    <div
                                        key={idx}
                                        className="aspect-square rounded-lg border flex flex-col items-center justify-center p-1 transition-all hover:scale-105 cursor-pointer bg-white/5 border-glass-border/50 hover:bg-white/10"
                                        title="No trades this day"
                                    >
                                        <span className="text-xs text-text-dim mb-1">{day.day}</span>
                                    </div>
                                )
                            ))}
                        </div>
                    </GlassPanel>

                    <GlassPanel className="p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-display text-white">Setup Win Rate</h3>
                            <PieChart className="text-text-muted w-5 h-5" />
                        </div>
                        <div className="space-y-4">
                            {[
                                { name: "Trend Continuation", win: 75, count: 42, color: "from-[#35D0BA] to-[#1D7A8C]" },
                                { name: "Reversal", win: 55, count: 28, color: "from-[#E8A33D] to-[#B9761A]" },
                                { name: "Breakout", win: 40, count: 15, color: "from-[#e83d63] to-[#8c1d35]" },
                            ].map((setup, idx) => (
                                <div key={idx}>
                                    <div className="flex justify-between text-sm mb-1">
                                        <span className="text-white">{setup.name}</span>
                                        <span className="text-text-muted font-mono">{setup.win}% ({setup.count} trades)</span>
                                    </div>
                                    <div className="w-full bg-[#12151A] rounded-full h-2 border border-glass-border">
                                        <div
                                            className={`bg-gradient-to-r ${setup.color} h-2 rounded-full`}
                                            style={{ width: `${setup.win}%` }}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </GlassPanel>
                </div>
            </div>
        </div>
    );
}