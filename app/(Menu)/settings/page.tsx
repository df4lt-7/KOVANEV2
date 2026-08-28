"use client";

import React, { useState, useCallback } from "react";
import { GlassPanel } from "@/components/usages/GlassPanel";
import { Target, Bell, Shield, Palette, Save, Check } from "lucide-react";

/* ==========================================================================
   Toggle Switch
   ========================================================================== */

function Toggle({
    checked,
    onChange,
}: {
    checked: boolean;
    onChange: (val: boolean) => void;
}) {
    return (
        <button
            type="button"
            role="switch"
            aria-checked={checked}
            onClick={() => onChange(!checked)}
            className={`
                relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full
                border-2 border-transparent transition-colors duration-300 ease-in-out
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35D0BA]/50
                ${checked ? "bg-[#35D0BA]" : "bg-white/10"}
            `}
        >
            <span
                className={`
                    pointer-events-none inline-block h-5 w-5 rounded-full
                    shadow-lg transition-all duration-300 ease-in-out
                    ${checked
                        ? "translate-x-5 bg-white shadow-[0_0_8px_rgba(53,208,186,0.4)]"
                        : "translate-x-0 bg-white/60"
                    }
                `}
            />
        </button>
    );
}

/* ==========================================================================
   Number Input
   ========================================================================== */

function NumberInput({
    label,
    value,
    onChange,
    prefix,
    suffix,
    step,
    min,
}: {
    label: string;
    value: number;
    onChange: (val: number) => void;
    prefix?: string;
    suffix?: string;
    step?: number;
    min?: number;
}) {
    return (
        <div className="flex flex-col gap-2">
            <label className="text-sm text-text-muted">{label}</label>
            <div className="relative group">
                {prefix && (
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-dim text-sm font-mono">
                        {prefix}
                    </span>
                )}
                <input
                    type="number"
                    value={value}
                    onChange={(e) => onChange(Number(e.target.value))}
                    step={step ?? 1}
                    min={min ?? 0}
                    className={`
                        w-full bg-white/[0.04] border border-glass-border rounded-lg
                        py-2.5 text-white font-mono text-sm
                        focus:outline-none focus:border-[#35D0BA]/50 focus:bg-white/[0.06]
                        transition-all duration-200
                        hover:border-white/20
                        ${prefix ? "pl-8 pr-3" : "pl-3 pr-3"}
                        ${suffix ? "pr-10" : ""}
                        [appearance:textfield]
                        [&::-webkit-outer-spin-button]:appearance-none
                        [&::-webkit-inner-spin-button]:appearance-none
                    `}
                />
                {suffix && (
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-text-dim text-sm font-mono">
                        {suffix}
                    </span>
                )}
            </div>
        </div>
    );
}

/* ==========================================================================
   Select Dropdown
   ========================================================================== */

function SelectInput({
    label,
    value,
    onChange,
    options,
}: {
    label: string;
    value: string;
    onChange: (val: string) => void;
    options: { value: string; label: string }[];
}) {
    return (
        <div className="flex flex-col gap-2">
            <label className="text-sm text-text-muted">{label}</label>
            <select
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="
                    w-full bg-white/[0.04] border border-glass-border rounded-lg
                    py-2.5 px-3 text-white text-sm
                    focus:outline-none focus:border-[#35D0BA]/50 focus:bg-white/[0.06]
                    transition-all duration-200
                    hover:border-white/20
                    cursor-pointer appearance-none
                    bg-[url('data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%2212%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%238A9199%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')]
                    bg-no-repeat bg-[position:right_12px_center]
                    pr-10
                "
            >
                {options.map((opt) => (
                    <option key={opt.value} value={opt.value} className="bg-[#12151A] text-white">
                        {opt.label}
                    </option>
                ))}
            </select>
        </div>
    );
}

/* ==========================================================================
   Section Header
   ========================================================================== */

function SectionHeader({
    icon: Icon,
    title,
    description,
}: {
    icon: React.ElementType;
    title: string;
    description: string;
}) {
    return (
        <div className="flex items-start gap-3 mb-6">
            <div className="p-2 rounded-lg bg-[#35D0BA]/10 text-[#35D0BA] mt-0.5">
                <Icon className="w-5 h-5" />
            </div>
            <div>
                <h2 className="text-lg font-display text-white">{title}</h2>
                <p className="text-sm text-text-muted mt-0.5">{description}</p>
            </div>
        </div>
    );
}

/* ==========================================================================
   Toggle Row
   ========================================================================== */

function ToggleRow({
    label,
    description,
    checked,
    onChange,
}: {
    label: string;
    description?: string;
    checked: boolean;
    onChange: (val: boolean) => void;
}) {
    return (
        <div
            className="flex items-center justify-between py-3 group cursor-pointer"
            onClick={() => onChange(!checked)}
        >
            <div className="flex-1 mr-4">
                <span className="text-sm text-white group-hover:text-[#35D0BA] transition-colors duration-200">
                    {label}
                </span>
                {description && (
                    <p className="text-xs text-text-dim mt-0.5">{description}</p>
                )}
            </div>
            <Toggle checked={checked} onChange={onChange} />
        </div>
    );
}

/* ==========================================================================
   Settings Page
   ========================================================================== */

export default function SettingsPage() {
    // --- Trading Goals ---
    const [dailyProfitTarget, setDailyProfitTarget] = useState(500);
    const [weeklyProfitTarget, setWeeklyProfitTarget] = useState(2000);
    const [maxDailyLoss, setMaxDailyLoss] = useState(250);
    const [maxTradesPerDay, setMaxTradesPerDay] = useState(3);

    // --- Notification Preferences ---
    const [drawdownAlerts, setDrawdownAlerts] = useState(true);
    const [profitTargetAlerts, setProfitTargetAlerts] = useState(true);
    const [openTradeReminders, setOpenTradeReminders] = useState(true);
    const [entryReflection, setEntryReflection] = useState(true);
    const [exitReflection, setExitReflection] = useState(true);
    const [dailySummary, setDailySummary] = useState(false);

    // --- Risk Management ---
    const [defaultRisk, setDefaultRisk] = useState(1);
    const [defaultRR, setDefaultRR] = useState(2);
    const [maxOpenPositions, setMaxOpenPositions] = useState(2);

    // --- Display Preferences ---
    const [theme, setTheme] = useState("dark");
    const [currency, setCurrency] = useState("USD");
    const [dateFormat, setDateFormat] = useState("MM/DD/YYYY");

    // --- Save state ---
    const [isSaving, setIsSaving] = useState(false);
    const [saved, setSaved] = useState(false);

    const handleSave = useCallback(() => {
        setIsSaving(true);
        setSaved(false);
        // Simulate save
        setTimeout(() => {
            setIsSaving(false);
            setSaved(true);
            setTimeout(() => setSaved(false), 2500);
        }, 800);
    }, []);

    return (
        <div className="space-y-6 pb-28 w-full pt-4 max-w-4xl mx-auto">
            {/* Page Header */}
            <header className="mb-8">
                <h1 className="text-3xl font-display text-white">Settings</h1>
                <p className="text-text-muted mt-1">
                    Configure your trading preferences, goals, and notifications.
                </p>
            </header>

            {/* ================================================================
                Trading Goals
               ================================================================ */}
            <GlassPanel className="p-6">
                <SectionHeader
                    icon={Target}
                    title="Trading Goals"
                    description="Define your daily and weekly targets to stay disciplined."
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <NumberInput
                        label="Daily Profit Target"
                        value={dailyProfitTarget}
                        onChange={setDailyProfitTarget}
                        prefix="$"
                    />
                    <NumberInput
                        label="Weekly Profit Target"
                        value={weeklyProfitTarget}
                        onChange={setWeeklyProfitTarget}
                        prefix="$"
                    />
                    <NumberInput
                        label="Max Daily Loss"
                        value={maxDailyLoss}
                        onChange={setMaxDailyLoss}
                        prefix="$"
                    />
                    <NumberInput
                        label="Max Trades Per Day"
                        value={maxTradesPerDay}
                        onChange={setMaxTradesPerDay}
                    />
                </div>
            </GlassPanel>

            {/* ================================================================
                Notification Preferences
               ================================================================ */}
            <GlassPanel className="p-6">
                <SectionHeader
                    icon={Bell}
                    title="Notification Preferences"
                    description="Choose which alerts and reminders you want to receive."
                />
                <div className="divide-y divide-white/[0.06]">
                    <ToggleRow
                        label="Drawdown Alerts"
                        description="Get warned when you approach your max loss limit"
                        checked={drawdownAlerts}
                        onChange={setDrawdownAlerts}
                    />
                    <ToggleRow
                        label="Profit Target Alerts"
                        description="Celebrate when you hit your daily or weekly goals"
                        checked={profitTargetAlerts}
                        onChange={setProfitTargetAlerts}
                    />
                    <ToggleRow
                        label="Open Trade Reminders"
                        description="Periodic nudges while you have active positions"
                        checked={openTradeReminders}
                        onChange={setOpenTradeReminders}
                    />
                    <ToggleRow
                        label="Entry Reflection Reminders"
                        description="Prompt to journal your reasoning before entering"
                        checked={entryReflection}
                        onChange={setEntryReflection}
                    />
                    <ToggleRow
                        label="Exit Reflection Countdown"
                        description="Timer-based reflection prompt after closing a trade"
                        checked={exitReflection}
                        onChange={setExitReflection}
                    />
                    <ToggleRow
                        label="Daily Summary"
                        description="End-of-day recap of your trading performance"
                        checked={dailySummary}
                        onChange={setDailySummary}
                    />
                </div>
            </GlassPanel>

            {/* ================================================================
                Risk Management Defaults
               ================================================================ */}
            <GlassPanel className="p-6">
                <SectionHeader
                    icon={Shield}
                    title="Risk Management Defaults"
                    description="Set your default risk parameters for new trades."
                />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <NumberInput
                        label="Default Risk Per Trade"
                        value={defaultRisk}
                        onChange={setDefaultRisk}
                        suffix="%"
                        step={0.25}
                    />
                    <NumberInput
                        label="Default Risk-Reward Ratio"
                        value={defaultRR}
                        onChange={setDefaultRR}
                        step={0.5}
                        prefix="1:"
                    />
                    <NumberInput
                        label="Max Open Positions"
                        value={maxOpenPositions}
                        onChange={setMaxOpenPositions}
                    />
                </div>
            </GlassPanel>

            {/* ================================================================
                Display Preferences
               ================================================================ */}
            <GlassPanel className="p-6">
                <SectionHeader
                    icon={Palette}
                    title="Display Preferences"
                    description="Customize how information is displayed throughout the app."
                />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <SelectInput
                        label="Theme"
                        value={theme}
                        onChange={setTheme}
                        options={[
                            { value: "dark", label: "Dark" },
                            { value: "light", label: "Light" },
                            { value: "system", label: "System" },
                        ]}
                    />
                    <SelectInput
                        label="Currency Display"
                        value={currency}
                        onChange={setCurrency}
                        options={[
                            { value: "USD", label: "USD ($)" },
                            { value: "EUR", label: "EUR (€)" },
                            { value: "GBP", label: "GBP (£)" },
                        ]}
                    />
                    <SelectInput
                        label="Date Format"
                        value={dateFormat}
                        onChange={setDateFormat}
                        options={[
                            { value: "MM/DD/YYYY", label: "MM/DD/YYYY" },
                            { value: "DD/MM/YYYY", label: "DD/MM/YYYY" },
                        ]}
                    />
                </div>
            </GlassPanel>

            {/* ================================================================
                Sticky Save Button
               ================================================================ */}
            <div className="fixed bottom-0 left-0 right-0 z-50 pointer-events-none">
                <div className="max-w-4xl mx-auto px-4 pb-6">
                    <div className="flex justify-end pointer-events-auto">
                        <button
                            onClick={handleSave}
                            disabled={isSaving}
                            className={`
                                group flex items-center gap-2.5 px-8 py-3 rounded-xl
                                font-medium text-sm
                                transition-all duration-300 ease-out
                                shadow-[0_8px_32px_rgba(53,208,186,0.25)]
                                hover:shadow-[0_12px_40px_rgba(53,208,186,0.35)]
                                active:scale-[0.97] active:shadow-[0_4px_16px_rgba(53,208,186,0.2)]
                                disabled:opacity-70 disabled:cursor-not-allowed
                                ${saved
                                    ? "bg-[#4FB77D] text-white"
                                    : "bg-[#35D0BA] text-[#0B0E11] hover:bg-[#3de0c9]"
                                }
                            `}
                        >
                            {saved ? (
                                <>
                                    <Check className="w-4 h-4" />
                                    Saved
                                </>
                            ) : isSaving ? (
                                <>
                                    <div className="w-4 h-4 border-2 border-[#0B0E11]/30 border-t-[#0B0E11] rounded-full animate-spin" />
                                    Saving…
                                </>
                            ) : (
                                <>
                                    <Save className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" />
                                    Save Settings
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
