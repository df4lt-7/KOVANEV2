"use client";

import React, { useState, useMemo } from "react";
import { GlassPanel } from "@/components/usages/GlassPanel";
import {
    Calendar,
    TrendingUp,
    TrendingDown,
    Target,
    Activity,
    BarChart2,
    PieChart,
    Info,
    Brain,
    Shield,
    Clock,
    Zap,
    Scale,
    Layers,
    UserCheck,
    WalletCards,
    BookOpen
} from "lucide-react";
import Link from "next/link";

type ScopeType = "trader" | "account" | "plan";

export default function PerformancePage() {
    const [scope, setScope] = useState<ScopeType>("trader");
    const [selectedAccount, setSelectedAccount] = useState("FTMO — Phase 2");
    const [selectedPlan, setSelectedPlan] = useState("ICT Silver Bullet");
    const [timeframe, setTimeframe] = useState("All Time");

    // Dynamic stats depending on selected scope
    const scopeData = useMemo(() => {
        if (scope === "account") {
            return {
                netPnl: "$2,850.00",
                profitFactor: "2.85",
                winRate: "72.0%",
                expectancy: "$45.20",
                tradesCount: "48",
                reflectionRate: "91%",
                sqn: "3.8",
                sharpe: "2.1",
                sortino: "2.9",
                maxDd: "-$650.00",
                avgWin: "$780.00",
                avgLoss: "-$273.00",
            };
        }
        if (scope === "plan") {
            return {
                netPnl: "$3,400.00",
                profitFactor: "3.10",
                winRate: "75.0%",
                expectancy: "$58.00",
                tradesCount: "36",
                reflectionRate: "94%",
                sqn: "4.2",
                sharpe: "2.4",
                sortino: "3.4",
                maxDd: "-$420.00",
                avgWin: "$920.00",
                avgLoss: "-$296.00",
            };
        }
        // Overall Trader (Default)
        return {
            netPnl: "$4,520.00",
            profitFactor: "2.40",
            winRate: "68.5%",
            expectancy: "$31.83",
            tradesCount: "142",
            reflectionRate: "87%",
            sqn: "3.4",
            sharpe: "1.9",
            sortino: "2.6",
            maxDd: "-$1,200.00",
            avgWin: "$850.00",
            avgLoss: "-$350.00",
        };
    }, [scope, selectedAccount, selectedPlan]);

    const coreCalculations = [
        {
            label: "Net Profit / Loss",
            value: scopeData.netPnl,
            color: "text-[#35D0BA]",
            subtext: "Gross Gains − Losses",
            tooltip: "Total financial result: sum of all winning trade profits minus sum of all losing trade losses.",
            formula: "Σ(Gross Profits) − Σ(Gross Losses) − Commissions"
        },
        {
            label: "Profit Factor",
            value: scopeData.profitFactor,
            color: "text-[#4FB77D]",
            subtext: "System Robustness",
            tooltip: "The ratio of gross profit over gross loss. A number > 2.0 indicates an elite expectancy profile.",
            formula: "Total Gross Profits ÷ Total Gross Losses"
        },
        {
            label: "Win Rate",
            value: scopeData.winRate,
            color: "text-white",
            subtext: "Execution Accuracy",
            tooltip: "Percentage of logged trades that closed above breakeven price.",
            formula: "(Winning Trades ÷ Total Executed Trades) × 100"
        },
        {
            label: "Trade Expectancy",
            value: scopeData.expectancy,
            color: "text-[#5EC8D8]",
            subtext: "Per-Trade Mathematical Edge",
            tooltip: "The average dollar gain expected each time an execution is triggered.",
            formula: "(Win % × Avg Win) − (Loss % × Avg Loss)"
        },
        {
            label: "Reflection Discipline Rate",
            value: scopeData.reflectionRate,
            color: "text-[#E8A33D]",
            subtext: "Behavioral Integrity Score",
            tooltip: "Tracks completion of pre-trade entry thesis and on-time 3-hour post-trade exit reviews.",
            formula: "(Valid Entry + On-Time Exit Reflections) ÷ (2 × Total Closed Trades)"
        },
        {
            label: "System Quality Number (SQN)",
            value: scopeData.sqn,
            color: "text-white",
            subtext: "Van Tharp Quality Score",
            tooltip: "Scores system edge and consistency. Scores above 3.0 denote an exceptional trading system.",
            formula: "(Expectancy in R ÷ Std Deviation of R) × √N"
        },
        {
            label: "Sharpe Ratio",
            value: scopeData.sharpe,
            color: "text-white",
            subtext: "Risk-Adjusted Yield",
            tooltip: "Measures excess return relative to total volatility (both upside and downside variance).",
            formula: "(Mean Portfolio Return − Risk Free Rate) ÷ Standard Deviation"
        },
        {
            label: "Sortino Ratio",
            value: scopeData.sortino,
            color: "text-[#4FB77D]",
            subtext: "Downside Volatility Adjusted",
            tooltip: "Similar to Sharpe, but only penalizes downside volatility, ignoring beneficial upside runs.",
            formula: "(Portfolio Return − Target Return) ÷ Downside Deviation"
        },
    ];

    const behavioralStats = [
        { label: "Total Completed Reflections", value: "124 / 142", sub: "87.3% Adherence" },
        { label: "Missed Entry Theses", value: "11 Trades", sub: "Closed without hypothesis" },
        { label: "Late Exit Reviews (> 3h)", value: "7 Trades", sub: "Reviewed past window" },
        { label: "Average Risk/Reward Achieved", value: "1.85 R", sub: "Target was 2.0 R" },
        { label: "Max Consecutive Wins", value: "6 Trades", sub: "+$4,800 Run" },
        { label: "Max Consecutive Losses", value: "3 Trades", sub: "-$950 Controlled" },
    ];

    // Calendar simulation
    const calendarDays = useMemo(() => {
        return Array.from({ length: 31 }, (_, i) => {
            const dayNum = i + 1;
            const isTradeDay = (dayNum % 7 !== 0 && dayNum % 7 !== 6) && (dayNum % 3 !== 0);
            const isWin = dayNum % 5 !== 0;
            const pnl = isTradeDay ? (isWin ? Math.floor(250 + (dayNum * 42)) : -Math.floor(180 + (dayNum * 12))) : 0;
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
            {/* Header & Filter Scope */}
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-2">
                <div>
                    <h1 className="text-3xl font-display text-white">In-Depth Performance Analytics</h1>
                    <p className="text-text-muted mt-1">
                        Quantitative metrics, behavioral reflection audits, and statistical distributions.
                    </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                    <select
                        value={timeframe}
                        onChange={e => setTimeframe(e.target.value)}
                        className="bg-[#12151A] border border-glass-border text-xs rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#35D0BA]"
                    >
                        <option>All Time</option>
                        <option>Current Month (July 2024)</option>
                        <option>Last 30 Days</option>
                        <option>Q2 2024</option>
                    </select>
                </div>
            </header>

            {/* Scope Switcher Tabs */}
            <GlassPanel className="p-2 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => setScope("trader")}
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-medium transition-all ${
                            scope === "trader"
                                ? "bg-[#35D0BA] text-[#0A0B0D] shadow-lg shadow-[#35D0BA]/20 font-semibold"
                                : "text-text-muted hover:text-white hover:bg-white/5"
                        }`}
                    >
                        <UserCheck className="w-3.5 h-3.5" />
                        Trader Overall (Default)
                    </button>

                    <button
                        onClick={() => setScope("account")}
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-medium transition-all ${
                            scope === "account"
                                ? "bg-[#35D0BA] text-[#0A0B0D] shadow-lg shadow-[#35D0BA]/20 font-semibold"
                                : "text-text-muted hover:text-white hover:bg-white/5"
                        }`}
                    >
                        <WalletCards className="w-3.5 h-3.5" />
                        By Account
                    </button>

                    <button
                        onClick={() => setScope("plan")}
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-medium transition-all ${
                            scope === "plan"
                                ? "bg-[#35D0BA] text-[#0A0B0D] shadow-lg shadow-[#35D0BA]/20 font-semibold"
                                : "text-text-muted hover:text-white hover:bg-white/5"
                        }`}
                    >
                        <BookOpen className="w-3.5 h-3.5" />
                        By Trading Plan
                    </button>
                </div>

                {/* Sub-selectors */}
                {scope === "account" && (
                    <div className="flex items-center gap-2 pr-2">
                        <span className="text-xs text-text-dim font-mono">Account:</span>
                        <select
                            value={selectedAccount}
                            onChange={e => setSelectedAccount(e.target.value)}
                            className="bg-[#0B0E11] border border-glass-border text-xs rounded-lg px-3 py-1.5 text-[#35D0BA] focus:outline-none"
                        >
                            <option>FTMO — Phase 2</option>
                            <option>MyFundedFX Main</option>
                            <option>Apex — Phase 1</option>
                        </select>
                    </div>
                )}

                {scope === "plan" && (
                    <div className="flex items-center gap-2 pr-2">
                        <span className="text-xs text-text-dim font-mono">Plan:</span>
                        <select
                            value={selectedPlan}
                            onChange={e => setSelectedPlan(e.target.value)}
                            className="bg-[#0B0E11] border border-glass-border text-xs rounded-lg px-3 py-1.5 text-[#35D0BA] focus:outline-none"
                        >
                            <option>ICT Silver Bullet</option>
                            <option>London Session Scalp</option>
                        </select>
                    </div>
                )}
            </GlassPanel>

            {/* 8-Card Quantitative Deep-Dive Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {coreCalculations.map((metric, idx) => (
                    <GlassPanel
                        key={idx}
                        className="p-5 flex flex-col justify-between hover:border-[#35D0BA]/30 transition-all group relative overflow-visible"
                    >
                        <div>
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-xs font-mono text-text-muted">{metric.label}</span>
                                <div className="relative group/tip cursor-help">
                                    <Info className="w-3.5 h-3.5 text-text-dim hover:text-[#35D0BA] transition-colors" />
                                    {/* Hover Calculation Formula Box */}
                                    <div className="absolute right-0 top-full mt-2 w-64 p-3 bg-[#12151A]/95 backdrop-blur-xl border border-glass-border rounded-xl shadow-2xl z-50 opacity-0 group-hover/tip:opacity-100 pointer-events-none transition-all duration-200">
                                        <p className="text-xs text-white leading-relaxed mb-2 font-body">{metric.tooltip}</p>
                                        {/* Removed 'absolute' from the className below */}
                                        <div className="pt-2 border-t border-glass-border/50 text-[11px] font-mono text-[#35D0BA]">
                                            <span className="text-text-dim block mb-0.5">Formula:</span>
                                            {metric.formula}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className={`text-2xl font-mono font-bold tracking-tight ${metric.color}`}>
                                {metric.value}
                            </div>
                        </div>
                        <div className="mt-3 pt-2 border-t border-glass-border/40 text-xs text-text-dim font-mono truncate">
                            {metric.subtext}
                        </div>
                    </GlassPanel>
                ))}
            </div>

            {/* Middle Section: PnL Calendar & Behavioral Discipline Engine */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* PnL Calendar (7 cols) */}
                <GlassPanel className="lg:col-span-7 p-6">
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <h3 className="text-lg font-display text-white">Execution Day-by-Day Calendar</h3>
                            <p className="text-xs text-text-muted mt-0.5">Tap any day to inspect full journal breakdown.</p>
                        </div>
                        <Calendar className="text-[#35D0BA] w-5 h-5" />
                    </div>

                    <div className="grid grid-cols-7 gap-2">
                        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                            <div key={day} className="text-center text-xs text-text-dim font-mono font-semibold py-1">
                                {day}
                            </div>
                        ))}
                        {/* Offset */}
                        <div className="hidden sm:block"></div>
                        <div className="hidden sm:block"></div>
                        {calendarDays.map((day, idx) => (
                            day.isTradeDay ? (
                                <Link
                                    key={idx}
                                    href={`/journal?date=${day.dateStr}`}
                                    className={`aspect-square rounded-xl border flex flex-col items-center justify-center p-1 transition-all hover:scale-105 hover:shadow-lg cursor-pointer ${
                                        day.pnl > 0
                                            ? 'bg-[#4FB77D]/10 border-[#4FB77D]/25 hover:border-[#4FB77D]/70'
                                            : 'bg-[#E8A33D]/10 border-[#E8A33D]/25 hover:border-[#E8A33D]/70'
                                    }`}
                                    title={`View trades logged on ${day.dateStr}`}
                                >
                                    <span className="text-xs text-text-dim mb-0.5">{day.day}</span>
                                    <span className={`text-[10px] sm:text-xs font-mono font-bold ${day.pnl > 0 ? 'text-[#4FB77D]' : 'text-[#E8A33D]'}`}>
                                        {day.pnl > 0 ? '+' : ''}${day.pnl}
                                    </span>
                                </Link>
                            ) : (
                                <div
                                    key={idx}
                                    className="aspect-square rounded-xl border border-glass-border/40 bg-white/[0.02] flex flex-col items-center justify-center p-1 opacity-50"
                                >
                                    <span className="text-xs text-text-dim">{day.day}</span>
                                </div>
                            )
                        ))}
                    </div>
                </GlassPanel>

                {/* Behavioral & Reflection Integrity Engine (5 cols) */}
                <GlassPanel className="lg:col-span-5 p-6 flex flex-col justify-between">
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <h3 className="text-lg font-display text-white">Reflection & Discipline Audit</h3>
                                <p className="text-xs text-text-muted mt-0.5">Tracking cognitive process adherence.</p>
                            </div>
                            <Brain className="w-5 h-5 text-[#E8A33D]" />
                        </div>

                        <div className="space-y-3.5 mt-4">
                            {behavioralStats.map((stat, idx) => (
                                <div
                                    key={idx}
                                    className="flex justify-between items-center p-3 rounded-xl bg-white/[0.03] border border-glass-border/60"
                                >
                                    <div>
                                        <div className="text-xs text-text-muted font-medium">{stat.label}</div>
                                        <div className="text-[11px] text-text-dim font-mono">{stat.sub}</div>
                                    </div>
                                    <span className="text-sm font-mono font-semibold text-white">
                                        {stat.value}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-glass-border flex items-center justify-between text-xs text-text-muted">
                        <span className="flex items-center gap-1.5">
                            <Shield className="w-4 h-4 text-[#35D0BA]" />
                            Strict Gatekeeping Active
                        </span>
                        <span className="text-[#35D0BA] font-mono">11 Entries Locked</span>
                    </div>
                </GlassPanel>
            </div>

            {/* Bottom Breakdown: Edge by Setup & Session Windows */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <GlassPanel className="p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-display text-white">Setup Win Rate & Profitability</h3>
                        <PieChart className="w-5 h-5 text-text-muted" />
                    </div>
                    <div className="space-y-5">
                        {[
                            { name: "ICT Fair Value Gap (FVG)", win: 76, pnl: "+$2,850", count: 42, color: "from-[#35D0BA] to-[#1D7A8C]" },
                            { name: "Order Block Reversal", win: 62, pnl: "+$1,200", count: 34, color: "from-[#4FB77D] to-[#2C8F5C]" },
                            { name: "Liquidity Sweep Scalp", win: 58, pnl: "+$680", count: 28, color: "from-[#5EC8D8] to-[#1D7A8C]" },
                            { name: "Asian High/Low Breakout", win: 41, pnl: "-$210", count: 18, color: "from-[#E8A33D] to-[#B9761A]" },
                        ].map((setup, idx) => (
                            <div key={idx} className="space-y-1.5">
                                <div className="flex justify-between text-xs">
                                    <span className="text-white font-medium">{setup.name}</span>
                                    <span className="text-text-muted font-mono">{setup.pnl} • {setup.win}% ({setup.count} trades)</span>
                                </div>
                                <div className="w-full bg-[#0B0E11] rounded-full h-2.5 border border-glass-border overflow-hidden">
                                    <div
                                        className={`bg-gradient-to-r ${setup.color} h-full rounded-full transition-all duration-500`}
                                        style={{ width: `${setup.win}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </GlassPanel>

                <GlassPanel className="p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-display text-white">Execution by Session Window</h3>
                        <Clock className="w-5 h-5 text-text-muted" />
                    </div>
                    <div className="space-y-5">
                        {[
                            { name: "New York AM (09:30 - 11:30 EST)", win: 74, pnl: "+$3,120", count: 52, color: "from-[#35D0BA] to-[#4FB77D]" },
                            { name: "London Open (02:00 - 05:00 EST)", win: 68, pnl: "+$1,650", count: 38, color: "from-[#5EC8D8] to-[#35D0BA]" },
                            { name: "New York PM (13:30 - 16:00 EST)", win: 51, pnl: "+$180", count: 26, color: "from-[#E8A33D] to-[#B9761A]" },
                            { name: "Asian Session (20:00 - 00:00 EST)", win: 36, pnl: "-$430", count: 26, color: "from-red-500 to-red-800" },
                        ].map((session, idx) => (
                            <div key={idx} className="space-y-1.5">
                                <div className="flex justify-between text-xs">
                                    <span className="text-white font-medium">{session.name}</span>
                                    <span className="text-text-muted font-mono">{session.pnl} • {session.win}% ({session.count} trades)</span>
                                </div>
                                <div className="w-full bg-[#0B0E11] rounded-full h-2.5 border border-glass-border overflow-hidden">
                                    <div
                                        className={`bg-gradient-to-r ${session.color} h-full rounded-full transition-all duration-500`}
                                        style={{ width: `${session.win}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </GlassPanel>
            </div>
        </div>
    );
}