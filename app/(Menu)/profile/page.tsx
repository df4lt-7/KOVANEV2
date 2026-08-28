"use client";

import React, { useState, useRef, useEffect } from "react";
import { GlassPanel } from "@/components/usages/GlassPanel";
import {
    Camera,
    User,
    Mail,
    Globe,
    Award,
    LogOut,
    Save,
    Calendar,
    BarChart3,
    Brain,
    Link2,
    ChevronDown,
    Check,
    Pencil,
    FileText,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Timezone & Experience options                                      */
/* ------------------------------------------------------------------ */
const TIMEZONES = [
    { value: "UTC", label: "UTC — Coordinated Universal Time" },
    { value: "EST", label: "EST — Eastern Standard Time" },
    { value: "CST", label: "CST — Central Standard Time" },
    { value: "PST", label: "PST — Pacific Standard Time" },
    { value: "GMT", label: "GMT — Greenwich Mean Time" },
    { value: "WAT", label: "WAT — West Africa Time" },
    { value: "CET", label: "CET — Central European Time" },
    { value: "IST", label: "IST — India Standard Time" },
    { value: "JST", label: "JST — Japan Standard Time" },
    { value: "AEST", label: "AEST — Australian Eastern Time" },
];

const EXPERIENCE_LEVELS = [
    { value: "Beginner", label: "Beginner" },
    { value: "Intermediate", label: "Intermediate" },
    { value: "Advanced", label: "Advanced" },
];

/* ------------------------------------------------------------------ */
/*  Stats data                                                         */
/* ------------------------------------------------------------------ */
const STATS = [
    { label: "Member Since", value: "Jul 2024", icon: Calendar },
    { label: "Total Trades", value: "142", icon: BarChart3 },
    { label: "Reflection Rate", value: "87%", icon: Brain },
    { label: "Accounts Connected", value: "3", icon: Link2 },
];

/* ------------------------------------------------------------------ */
/*  Inline Select (dropdown) component                                 */
/* ------------------------------------------------------------------ */
function InlineSelect({
    value,
    options,
    onChange,
    icon: Icon,
    label,
}: {
    value: string;
    options: { value: string; label: string }[];
    onChange: (v: string) => void;
    icon: React.ElementType;
    label: string;
}) {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClick(e: MouseEvent) {
            if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
        }
        document.addEventListener("mousedown", handleClick);
        return () => document.removeEventListener("mousedown", handleClick);
    }, []);

    const selected = options.find((o) => o.value === value);

    return (
        <div ref={ref} className="relative">
            <label className="text-xs font-mono text-text-dim uppercase tracking-wider mb-1.5 block">
                {label}
            </label>
            <button
                onClick={() => setOpen(!open)}
                className="flex items-center gap-3 w-full bg-[#0B0E11]/60 border border-glass-border rounded-xl px-4 py-3 text-left group hover:border-[#35D0BA]/40 transition-colors focus:outline-none focus:border-[#35D0BA]"
            >
                <Icon className="w-4 h-4 text-text-muted group-hover:text-[#35D0BA] transition-colors shrink-0" />
                <span className="text-sm text-text-primary flex-1 truncate">
                    {selected?.label ?? value}
                </span>
                <ChevronDown
                    className={`w-4 h-4 text-text-muted transition-transform duration-200 ${open ? "rotate-180" : ""}`}
                />
            </button>

            {open && (
                <div className="absolute z-50 mt-2 w-full bg-[#12151A] border border-glass-border rounded-xl shadow-2xl shadow-black/40 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-150">
                    {options.map((opt) => (
                        <button
                            key={opt.value}
                            onClick={() => {
                                onChange(opt.value);
                                setOpen(false);
                            }}
                            className={`flex items-center gap-3 w-full px-4 py-2.5 text-sm text-left transition-colors ${
                                opt.value === value
                                    ? "text-[#35D0BA] bg-[#35D0BA]/8"
                                    : "text-text-muted hover:text-text-primary hover:bg-white/[0.04]"
                            }`}
                        >
                            <span className="flex-1">{opt.label}</span>
                            {opt.value === value && <Check className="w-3.5 h-3.5" />}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

/* ------------------------------------------------------------------ */
/*  Inline Text Field component                                        */
/* ------------------------------------------------------------------ */
function InlineTextField({
    value,
    onChange,
    icon: Icon,
    label,
    type = "text",
}: {
    value: string;
    onChange: (v: string) => void;
    icon: React.ElementType;
    label: string;
    type?: string;
}) {
    const [editing, setEditing] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (editing) inputRef.current?.focus();
    }, [editing]);

    return (
        <div>
            <label className="text-xs font-mono text-text-dim uppercase tracking-wider mb-1.5 block">
                {label}
            </label>
            <div
                className={`flex items-center gap-3 w-full bg-[#0B0E11]/60 border rounded-xl px-4 py-3 group transition-colors ${
                    editing
                        ? "border-[#35D0BA] shadow-[0_0_0_1px_rgba(53,208,186,0.15)]"
                        : "border-glass-border hover:border-[#35D0BA]/40"
                }`}
            >
                <Icon className="w-4 h-4 text-text-muted group-hover:text-[#35D0BA] transition-colors shrink-0" />
                {editing ? (
                    <input
                        ref={inputRef}
                        type={type}
                        value={value}
                        onChange={(e) => onChange(e.target.value)}
                        onBlur={() => setEditing(false)}
                        onKeyDown={(e) => e.key === "Enter" && setEditing(false)}
                        className="flex-1 bg-transparent text-sm text-text-primary outline-none"
                    />
                ) : (
                    <span className="flex-1 text-sm text-text-primary truncate">{value}</span>
                )}
                <button
                    onClick={() => setEditing(true)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-label={`Edit ${label}`}
                >
                    <Pencil className="w-3.5 h-3.5 text-text-muted hover:text-[#35D0BA] transition-colors" />
                </button>
            </div>
        </div>
    );
}

/* ------------------------------------------------------------------ */
/*  Inline Textarea component                                          */
/* ------------------------------------------------------------------ */
function InlineTextarea({
    value,
    onChange,
    label,
}: {
    value: string;
    onChange: (v: string) => void;
    label: string;
}) {
    const [editing, setEditing] = useState(false);
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    useEffect(() => {
        if (editing) textareaRef.current?.focus();
    }, [editing]);

    return (
        <div>
            <label className="text-xs font-mono text-text-dim uppercase tracking-wider mb-1.5 block">
                {label}
            </label>
            <div
                className={`flex items-start gap-3 w-full bg-[#0B0E11]/60 border rounded-xl px-4 py-3 group transition-colors ${
                    editing
                        ? "border-[#35D0BA] shadow-[0_0_0_1px_rgba(53,208,186,0.15)]"
                        : "border-glass-border hover:border-[#35D0BA]/40"
                }`}
            >
                <FileText className="w-4 h-4 text-text-muted group-hover:text-[#35D0BA] transition-colors shrink-0 mt-0.5" />
                {editing ? (
                    <textarea
                        ref={textareaRef}
                        value={value}
                        onChange={(e) => onChange(e.target.value)}
                        onBlur={() => setEditing(false)}
                        rows={3}
                        className="flex-1 bg-transparent text-sm text-text-primary outline-none resize-none leading-relaxed"
                    />
                ) : (
                    <span className="flex-1 text-sm text-text-primary leading-relaxed whitespace-pre-wrap">
                        {value || "No bio yet..."}
                    </span>
                )}
                <button
                    onClick={() => setEditing(true)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-label={`Edit ${label}`}
                >
                    <Pencil className="w-3.5 h-3.5 text-text-muted hover:text-[#35D0BA] transition-colors" />
                </button>
            </div>
        </div>
    );
}

/* ================================================================== */
/*  PROFILE PAGE                                                       */
/* ================================================================== */
export default function ProfilePage() {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
    const [avatarPop, setAvatarPop] = useState(false);

    const [displayName, setDisplayName] = useState("Hermes");
    const [email, setEmail] = useState("hermes@kovane.io");
    const [timezone, setTimezone] = useState("UTC");
    const [experience, setExperience] = useState("Intermediate");
    const [bio, setBio] = useState(
        "Intraday forex & indices trader focused on ICT concepts. Building consistency one trade at a time."
    );

    const [saved, setSaved] = useState(false);

    /* Avatar upload handler */
    function handleAvatarChange(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (!file) return;
        const url = URL.createObjectURL(file);
        setAvatarUrl(url);
        // Trigger pop animation
        setAvatarPop(true);
        setTimeout(() => setAvatarPop(false), 400);
    }

    /* Save handler */
    function handleSave() {
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    }

    return (
        <div className="space-y-6 pb-12 w-full pt-4 max-w-3xl mx-auto">
            {/* ── Header ───────────────────────────────────── */}
            <header className="mb-2">
                <h1 className="text-3xl font-display text-white">Profile</h1>
                <p className="text-text-muted mt-1">
                    Manage your account details and preferences.
                </p>
            </header>

            {/* ── Avatar Section ───────────────────────────── */}
            <GlassPanel className="p-8 flex flex-col items-center gap-4">
                {/* Hidden file input */}
                <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleAvatarChange}
                />

                {/* Avatar circle */}
                <button
                    onClick={() => fileInputRef.current?.click()}
                    className={`relative w-20 h-20 rounded-full overflow-hidden group cursor-pointer transition-transform duration-300 ease-out ${
                        avatarPop ? "scale-110" : "scale-100"
                    }`}
                    aria-label="Change profile picture"
                >
                    {avatarUrl ? (
                        <img
                            src={avatarUrl}
                            alt="Profile"
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <div className="w-full h-full bg-gradient-to-br from-[#35D0BA] to-[#4FB77D] flex items-center justify-center">
                            <span className="text-2xl font-display font-semibold text-white select-none">
                                H
                            </span>
                        </div>
                    )}
                    {/* Camera overlay */}
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        <Camera className="w-5 h-5 text-white" />
                    </div>
                </button>

                <div className="text-center">
                    <h2 className="text-lg font-display text-white">{displayName}</h2>
                    <p className="text-sm text-text-muted">{email}</p>
                </div>
            </GlassPanel>

            {/* ── User Info Fields ─────────────────────────── */}
            <GlassPanel className="p-6 space-y-5">
                <h3 className="text-sm font-mono text-text-muted uppercase tracking-wider flex items-center gap-2">
                    <User className="w-4 h-4" />
                    Personal Information
                </h3>

                <InlineTextField
                    label="Display Name"
                    value={displayName}
                    onChange={setDisplayName}
                    icon={User}
                />

                <InlineTextField
                    label="Email"
                    value={email}
                    onChange={setEmail}
                    icon={Mail}
                    type="email"
                />

                <InlineSelect
                    label="Timezone"
                    value={timezone}
                    onChange={setTimezone}
                    options={TIMEZONES}
                    icon={Globe}
                />

                <InlineSelect
                    label="Trading Experience"
                    value={experience}
                    onChange={setExperience}
                    options={EXPERIENCE_LEVELS}
                    icon={Award}
                />

                <InlineTextarea label="Bio" value={bio} onChange={setBio} />
            </GlassPanel>

            {/* ── Stats Section ────────────────────────────── */}
            <GlassPanel className="p-6">
                <h3 className="text-sm font-mono text-text-muted uppercase tracking-wider mb-5 flex items-center gap-2">
                    <BarChart3 className="w-4 h-4" />
                    Account Stats
                </h3>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {STATS.map((stat) => (
                        <div
                            key={stat.label}
                            className="bg-[#0B0E11]/60 border border-glass-border rounded-xl p-4 flex flex-col items-center gap-2 hover:border-[#35D0BA]/30 transition-colors group"
                        >
                            <stat.icon className="w-4.5 h-4.5 text-text-dim group-hover:text-[#35D0BA] transition-colors" />
                            <span className="text-xl font-display font-semibold text-white">
                                {stat.value}
                            </span>
                            <span className="text-xs font-mono text-text-dim text-center">
                                {stat.label}
                            </span>
                        </div>
                    ))}
                </div>
            </GlassPanel>

            {/* ── Actions ──────────────────────────────────── */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                {/* Save button */}
                <button
                    onClick={handleSave}
                    className={`flex-1 flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-all duration-300 ${
                        saved
                            ? "bg-[#4FB77D] text-white shadow-[0_0_24px_-4px_rgba(79,183,125,0.4)]"
                            : "bg-[#35D0BA] text-[#0B0E11] hover:shadow-[0_0_24px_-4px_rgba(53,208,186,0.4)] hover:brightness-110"
                    }`}
                >
                    {saved ? (
                        <>
                            <Check className="w-4 h-4" />
                            Saved!
                        </>
                    ) : (
                        <>
                            <Save className="w-4 h-4" />
                            Save Changes
                        </>
                    )}
                </button>

                {/* Log Out button — ghost / danger */}
                <button className="flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-red-400 border border-red-400/20 bg-transparent hover:bg-red-400/10 hover:border-red-400/40 transition-all duration-200">
                    <LogOut className="w-4 h-4" />
                    Log Out
                </button>
            </div>
        </div>
    );
}
