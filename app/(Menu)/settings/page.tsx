"use client";

import React, { useState } from "react";
import { GlassPanel } from "@/components/usages/GlassPanel";
import {
    Target,
    Bell,
    Shield,
    Palette,
    Save,
    Check,
    AlertCircle,
    DollarSign,
    Sliders,
    Sparkles
} from "lucide-react";

export default function SettingsPage() {
    const [saved, setSaved] = useState(false);

    // Goals State
    const [dailyProfitTarget, setDailyProfitTarget] = useState("500");
    const [weeklyProfitTarget, setWeeklyProfitTarget] = useState("2000");
    const [maxDailyLoss, setMaxDailyLoss] = useState("250");
    const [maxTradesPerDay, setMaxTradesPerDay] = useState("3");

    // Notification Preferences
    const [notifs, setNotifs] = useState({
        drawdownAlerts: true,
        profitTargetAlerts: true,
        openTradeReminders: true,
        entryReflectionReminders: true,
        exitReflectionCountdown: true,
        dailySummary: false,
    });

    // Risk Defaults
    const [defaultRiskPct, setDefaultRiskPct] = useState("1.0");
    const [defaultRR, setDefaultRR] = useState("2.0");
    const [maxOpenPositions, setMaxOpenPositions] = useState("2");

    // Display Preferences
    const [theme, setTheme] = useState("Dark");
    const [currency, setCurrency] = useState("USD ($)");
    const [dateFormat, setDateFormat] = useState("MM/DD/YYYY");

    const toggleNotif = (key: keyof typeof notifs) => {
        setNotifs(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        setSaved(true);
        setTimeout(() => setSaved(false), 2200);
    };

    return (
        <div className="space-y-6 pb-12 w-full pt-4 max-w-4xl mx-auto">
            {/* Header */}
            <header className="mb-2">
                <h1 className="text-3xl font-display text-white">Settings & Risk Engine</h1>
                <p className="text-text-muted mt-1">
                    Tune your discipline rules, notification guardrails, and profit targets.
                </p>
            </header>

            <form onSubmit={handleSave} className="space-y-6">
                {/* 1. Trading Goals */}
                <GlassPanel className="p-6 space-y-4">
                    <div className="flex items-center gap-2 pb-2 border-b border-glass-border">
                        <Target className="w-5 h-5 text-[#35D0BA]" />
                        <div>
                            <h3 className="text-base font-display text-white">Trading Goals & Limits</h3>
                            <p className="text-xs text-text-dim">Parameters used for live discipline tracking and dashboard progress.</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                        <div>
                            <label className="text-xs font-mono text-text-dim uppercase tracking-wider mb-1.5 block">
                                Daily Profit Target ($)
                            </label>
                            <div className="relative">
                                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-dim text-sm">$</span>
                                <input
                                    type="number"
                                    value={dailyProfitTarget}
                                    onChange={e => setDailyProfitTarget(e.target.value)}
                                    className="w-full bg-[#0B0E11]/70 border border-glass-border rounded-xl pl-8 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#35D0BA] font-mono"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="text-xs font-mono text-text-dim uppercase tracking-wider mb-1.5 block">
                                Weekly Profit Target ($)
                            </label>
                            <div className="relative">
                                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-dim text-sm">$</span>
                                <input
                                    type="number"
                                    value={weeklyProfitTarget}
                                    onChange={e => setWeeklyProfitTarget(e.target.value)}
                                    className="w-full bg-[#0B0E11]/70 border border-glass-border rounded-xl pl-8 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#35D0BA] font-mono"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="text-xs font-mono text-text-dim uppercase tracking-wider mb-1.5 block">
                                Max Daily Loss Threshold ($)
                            </label>
                            <div className="relative">
                                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-dim text-sm">$</span>
                                <input
                                    type="number"
                                    value={maxDailyLoss}
                                    onChange={e => setMaxDailyLoss(e.target.value)}
                                    className="w-full bg-[#0B0E11]/70 border border-glass-border rounded-xl pl-8 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E8A33D] font-mono"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="text-xs font-mono text-text-dim uppercase tracking-wider mb-1.5 block">
                                Max Executions / Day
                            </label>
                            <input
                                type="number"
                                value={maxTradesPerDay}
                                onChange={e => setMaxTradesPerDay(e.target.value)}
                                className="w-full bg-[#0B0E11]/70 border border-glass-border rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#35D0BA] font-mono"
                            />
                        </div>
                    </div>
                </GlassPanel>

                {/* 2. Notification Preferences */}
                <GlassPanel className="p-6 space-y-4">
                    <div className="flex items-center gap-2 pb-2 border-b border-glass-border">
                        <Bell className="w-5 h-5 text-[#35D0BA]" />
                        <div>
                            <h3 className="text-base font-display text-white">Psychological Guardrails & Notifications</h3>
                            <p className="text-xs text-text-dim">Smart triggers that keep you in your execution sweet spot.</p>
                        </div>
                    </div>

                    <div className="space-y-3 pt-2">
                        {[
                            { key: "drawdownAlerts", label: "Drawdown Warning Notifications", desc: "Notify immediately when any account reaches 80% of max daily or total loss." },
                            { key: "profitTargetAlerts", label: "Profit Target Milestones", desc: "Alert when approaching daily or challenge phase target to discourage over-trading." },
                            { key: "openTradeReminders", label: "Open Trade Reflection Prompt", desc: "Ping user to record entry thesis while the position is actively live." },
                            { key: "exitReflectionCountdown", label: "3-Hour Post-Trade Reflection Timer", desc: "Active countdown after position closes before marking reflection as late." },
                            { key: "dailySummary", label: "End-of-Day Performance Digest", desc: "Send daily TDS summary and review packet at market close." },
                        ].map(({ key, label, desc }) => {
                            const isChecked = notifs[key as keyof typeof notifs];
                            return (
                                <div
                                    key={key}
                                    onClick={() => toggleNotif(key as keyof typeof notifs)}
                                    className="flex items-center justify-between p-3.5 rounded-xl bg-[#0B0E11]/50 border border-glass-border/70 hover:border-[#35D0BA]/30 cursor-pointer transition-colors"
                                >
                                    <div className="space-y-0.5 pr-4">
                                        <div className="text-sm font-medium text-white">{label}</div>
                                        <div className="text-xs text-text-muted">{desc}</div>
                                    </div>
                                    <div className={`w-11 h-6 flex items-center rounded-full p-1 transition-colors shrink-0 ${isChecked ? 'bg-[#35D0BA]' : 'bg-[#1E2126]'}`}>
                                        <div className={`bg-[#0B0E11] w-4 h-4 rounded-full shadow-md transform transition-transform ${isChecked ? 'translate-x-5' : 'translate-x-0'}`} />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </GlassPanel>

                {/* 3. Risk Engine Defaults */}
                <GlassPanel className="p-6 space-y-4">
                    <div className="flex items-center gap-2 pb-2 border-b border-glass-border">
                        <Shield className="w-5 h-5 text-[#35D0BA]" />
                        <div>
                            <h3 className="text-base font-display text-white">Risk Engine Presets</h3>
                            <p className="text-xs text-text-dim">Baseline rules used to compute Trade Discipline Score (TDS).</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                        <div>
                            <label className="text-xs font-mono text-text-dim uppercase tracking-wider mb-1.5 block">
                                Default Risk / Trade (%)
                            </label>
                            <input
                                type="number"
                                step="0.1"
                                value={defaultRiskPct}
                                onChange={e => setDefaultRiskPct(e.target.value)}
                                className="w-full bg-[#0B0E11]/70 border border-glass-border rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#35D0BA] font-mono"
                            />
                        </div>

                        <div>
                            <label className="text-xs font-mono text-text-dim uppercase tracking-wider mb-1.5 block">
                                Minimum Setup R:R
                            </label>
                            <input
                                type="number"
                                step="0.1"
                                value={defaultRR}
                                onChange={e => setDefaultRR(e.target.value)}
                                className="w-full bg-[#0B0E11]/70 border border-glass-border rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#35D0BA] font-mono"
                            />
                        </div>

                        <div>
                            <label className="text-xs font-mono text-text-dim uppercase tracking-wider mb-1.5 block">
                                Max Simultaneous Positions
                            </label>
                            <input
                                type="number"
                                value={maxOpenPositions}
                                onChange={e => setMaxOpenPositions(e.target.value)}
                                className="w-full bg-[#0B0E11]/70 border border-glass-border rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#35D0BA] font-mono"
                            />
                        </div>
                    </div>
                </GlassPanel>

                {/* 4. Display Preferences */}
                <GlassPanel className="p-6 space-y-4">
                    <div className="flex items-center gap-2 pb-2 border-b border-glass-border">
                        <Palette className="w-5 h-5 text-[#35D0BA]" />
                        <div>
                            <h3 className="text-base font-display text-white">Display & Locale</h3>
                            <p className="text-xs text-text-dim">Visual presentation and formatting preferences.</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                        <div>
                            <label className="text-xs font-mono text-text-dim uppercase tracking-wider mb-1.5 block">
                                Theme
                            </label>
                            <select
                                value={theme}
                                onChange={e => setTheme(e.target.value)}
                                className="w-full bg-[#0B0E11]/70 border border-glass-border rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#35D0BA]"
                            >
                                <option>Dark (Default)</option>
                                <option>OLED Black</option>
                                <option>Liquid Glass</option>
                            </select>
                        </div>

                        <div>
                            <label className="text-xs font-mono text-text-dim uppercase tracking-wider mb-1.5 block">
                                Primary Currency
                            </label>
                            <select
                                value={currency}
                                onChange={e => setCurrency(e.target.value)}
                                className="w-full bg-[#0B0E11]/70 border border-glass-border rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#35D0BA]"
                            >
                                <option>USD ($)</option>
                                <option>EUR (€)</option>
                                <option>GBP (£)</option>
                            </select>
                        </div>

                        <div>
                            <label className="text-xs font-mono text-text-dim uppercase tracking-wider mb-1.5 block">
                                Date Format
                            </label>
                            <select
                                value={dateFormat}
                                onChange={e => setDateFormat(e.target.value)}
                                className="w-full bg-[#0B0E11]/70 border border-glass-border rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#35D0BA]"
                            >
                                <option>MM/DD/YYYY</option>
                                <option>DD/MM/YYYY</option>
                                <option>YYYY-MM-DD</option>
                            </select>
                        </div>
                    </div>
                </GlassPanel>

                {/* Submit button */}
                <div className="pt-2">
                    <button
                        type="submit"
                        className={`w-full flex items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-semibold transition-all duration-300 cursor-pointer ${
                            saved
                                ? "bg-[#4FB77D] text-white shadow-[0_0_24px_-4px_rgba(79,183,125,0.4)]"
                                : "bg-[#35D0BA] text-[#0B0E11] hover:shadow-[0_0_24px_-4px_rgba(53,208,186,0.4)] hover:brightness-110"
                        }`}
                    >
                        {saved ? (
                            <>
                                <Check className="w-4 h-4" />
                                Settings Saved Successfully!
                            </>
                        ) : (
                            <>
                                <Save className="w-4 h-4" />
                                Save Preferences
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
}
