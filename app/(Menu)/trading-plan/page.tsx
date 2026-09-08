"use client";

import React, { useState, useRef, useEffect } from "react";
import { GlassPanel } from "@/components/usages/GlassPanel";
import {
    Plus,
    Mic,
    MicOff,
    FileText,
    Sparkles,
    X,
    Check,
    Pencil,
    Trash2,
    Calendar,
    Target,
    Shield,
    Clock,
    Zap,
    BookOpen
} from "lucide-react";

interface TradingPlan {
    id: number;
    name: string;
    createdAt: string;
    description: string;
    marketBias: string;
    entryCriteria: string;
    exitCriteria: string;
    riskRules: string;
    sessionTimes: string;
    active: boolean;
}

const INITIAL_PLANS: TradingPlan[] = [
    {
        id: 1,
        name: "ICT Silver Bullet",
        createdAt: "Jul 15, 2024",
        description: "Intraday algorithmic time-and-price strategy targeting 1-minute Fair Value Gaps during NY AM liquidity run.",
        marketBias: "Look for higher timeframe liquidity sweeps during 10:00 AM NY local time.",
        entryCriteria: "Wait for market structure shift (MSS) with displacement on 1m chart. Enter on first test of newly created FVG.",
        exitCriteria: "Target opposing liquidity pool or minimum 2R. Move SL to breakeven once 1R is tagged.",
        riskRules: "Max 1% risk per trade. Max 2 executions per session window. Never average down.",
        sessionTimes: "10:00 AM - 11:00 AM EST (NY AM Session)",
        active: true,
    },
    {
        id: 2,
        name: "London Session Scalp",
        createdAt: "Jul 10, 2024",
        description: "Asian range breakout sweep reversal strategy on EURUSD and GBPUSD.",
        marketBias: "Identify Asian range high and low (00:00 - 06:00 GMT). Wait for false breakout (Judas swing).",
        entryCriteria: "3-minute order block mitigation following liquidity grab of Asian extremes.",
        exitCriteria: "50% off at Asian midpoint, full target at opposing Asian extreme.",
        riskRules: "0.5% risk. Stop trading if 2 consecutive losses in one session.",
        sessionTimes: "07:00 AM - 10:00 AM GMT (London Open)",
        active: false,
    }
];

const GUIDED_PROMPTS: Record<string, string[]> = {
    marketBias: [
        "I determine daily bias by checking if price swept yesterday's high or low during the Asian session. ",
        "If 4h structure is bullish, I only look for discount array entries.",
    ],
    entryCriteria: [
        "Wait for a 15-minute key level rejection, followed by a 1-minute market structure break with displacement. ",
        "Enter on the 50% equilibrium of the Fair Value Gap with stop below the displacement swing.",
    ],
    exitCriteria: [
        "Scale 50% at 2R multiple, trail remainder behind structural 5m pivots until opposing liquidity is reached.",
    ],
    riskRules: [
        "Risk exactly 1% per setup ($1,000 max risk on $100k account). Strict limit of 2 trades per trading day.",
    ],
    sessionTimes: [
        "Only trade between 09:30 AM and 11:30 AM Eastern Standard Time. No new entries after 11:00 AM.",
    ]
};

export default function TradingPlanPage() {
    const [plans, setPlans] = useState<TradingPlan[]>(INITIAL_PLANS);
    const [selectedPlan, setSelectedPlan] = useState<TradingPlan | null>(null);
    const [isCreating, setIsCreating] = useState(false);
    const [activeSection, setActiveSection] = useState<string>("marketBias");

    // Form state for creating/editing
    const [planName, setPlanName] = useState("");
    const [planDesc, setPlanDesc] = useState("");
    const [marketBias, setMarketBias] = useState("");
    const [entryCriteria, setEntryCriteria] = useState("");
    const [exitCriteria, setExitCriteria] = useState("");
    const [riskRules, setRiskRules] = useState("");
    const [sessionTimes, setSessionTimes] = useState("");

    // STT State
    const [isListening, setIsListening] = useState(false);
    const sttTimerRef = useRef<NodeJS.Timeout | null>(null);

    const startSTT = (sectionKey: string) => {
        setIsListening(true);
        setActiveSection(sectionKey);
        const samples = GUIDED_PROMPTS[sectionKey] || ["I execute strictly when my setup criteria are verified on live price action. "];
        const textToStream = samples[Math.floor(Math.random() * samples.length)];
        let charIdx = 0;

        sttTimerRef.current = setInterval(() => {
            if (charIdx < textToStream.length) {
                const nextChar = textToStream[charIdx];
                if (sectionKey === "marketBias") setMarketBias(prev => prev + nextChar);
                else if (sectionKey === "entryCriteria") setEntryCriteria(prev => prev + nextChar);
                else if (sectionKey === "exitCriteria") setExitCriteria(prev => prev + nextChar);
                else if (sectionKey === "riskRules") setRiskRules(prev => prev + nextChar);
                else if (sectionKey === "sessionTimes") setSessionTimes(prev => prev + nextChar);
                charIdx++;
            } else {
                stopSTT();
            }
        }, 35);
    };

    const stopSTT = () => {
        setIsListening(false);
        if (sttTimerRef.current) {
            clearInterval(sttTimerRef.current);
            sttTimerRef.current = null;
        }
    };

    const handleCreatePlan = (e: React.FormEvent) => {
        e.preventDefault();
        if (!planName.trim()) return;

        const newPlan: TradingPlan = {
            id: Date.now(),
            name: planName,
            createdAt: "Just now",
            description: planDesc || "Custom speech-to-text trading system.",
            marketBias: marketBias || "Higher timeframe confirmation required.",
            entryCriteria: entryCriteria || "Key level confirmation.",
            exitCriteria: exitCriteria || "1:2 Minimum Risk to Reward.",
            riskRules: riskRules || "Max 1% risk per trade.",
            sessionTimes: sessionTimes || "New York Morning Session",
            active: plans.length === 0,
        };

        setPlans([newPlan, ...plans]);
        resetForm();
        setIsCreating(false);
    };

    const resetForm = () => {
        setPlanName("");
        setPlanDesc("");
        setMarketBias("");
        setEntryCriteria("");
        setExitCriteria("");
        setRiskRules("");
        setSessionTimes("");
        stopSTT();
    };

    const handleDeletePlan = (id: number) => {
        setPlans(plans.filter(p => p.id !== id));
        if (selectedPlan?.id === id) setSelectedPlan(null);
    };

    const togglePlanActive = (id: number) => {
        setPlans(plans.map(p => ({
            ...p,
            active: p.id === id ? !p.active : false
        })));
    };

    return (
        <div className="space-y-6 pb-12 w-full pt-4 max-w-6xl mx-auto">
            {/* Header */}
            <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-2">
                <div>
                    <h1 className="text-3xl font-display text-white flex items-center gap-3">
                        Trading Plans
                        <span className="text-xs font-mono font-normal px-2.5 py-1 rounded-full bg-[#35D0BA]/10 text-[#35D0BA] border border-[#35D0BA]/20">
                            {plans.length} Built
                        </span>
                    </h1>
                    <p className="text-text-muted mt-1">
                        Dictate and codify your trading edge with voice intelligence.
                    </p>
                </div>
                <button
                    onClick={() => { resetForm(); setIsCreating(true); }}
                    className="flex items-center gap-2 bg-[#35D0BA] text-[#0A0B0D] px-5 py-2.5 rounded-xl font-medium hover:bg-[#1D7A8C] hover:text-white transition-all shadow-lg shadow-[#35D0BA]/10 cursor-pointer"
                >
                    <Plus className="w-5 h-5" />
                    New Plan
                </button>
            </header>

            {/* Plans Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {plans.map((plan) => (
                    <GlassPanel
                        key={plan.id}
                        onClick={() => setSelectedPlan(plan)}
                        className="p-6 cursor-pointer group hover:border-[#35D0BA]/30 transition-all duration-300 relative overflow-hidden flex flex-col justify-between"
                    >
                        <div className="space-y-4">
                            <div className="flex justify-between items-start">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-glass-border flex items-center justify-center text-[#35D0BA] group-hover:scale-105 transition-transform">
                                        <BookOpen className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-display text-white group-hover:text-[#35D0BA] transition-colors">
                                            {plan.name}
                                        </h3>
                                        <span className="text-xs text-text-dim flex items-center gap-1 mt-0.5">
                                            <Calendar className="w-3 h-3" /> {plan.createdAt}
                                        </span>
                                    </div>
                                </div>
                                {plan.active && (
                                    <span className="px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider font-bold bg-[#4FB77D]/15 text-[#4FB77D] border border-[#4FB77D]/30">
                                        Active
                                    </span>
                                )}
                            </div>

                            <p className="text-sm text-text-muted leading-relaxed line-clamp-2">
                                {plan.description}
                            </p>

                            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-glass-border/50">
                                <div className="flex items-center gap-1.5 text-xs text-text-dim">
                                    <Clock className="w-3.5 h-3.5 text-[#35D0BA]" />
                                    <span className="truncate">{plan.sessionTimes}</span>
                                </div>
                                <div className="flex items-center gap-1.5 text-xs text-text-dim">
                                    <Shield className="w-3.5 h-3.5 text-[#E8A33D]" />
                                    <span className="truncate">{plan.riskRules}</span>
                                </div>
                            </div>
                        </div>

                        <div className="mt-4 pt-3 flex justify-between items-center text-xs text-[#35D0BA] font-medium">
                            <span>Tap to review details</span>
                            <span className="group-hover:translate-x-1 transition-transform">→</span>
                        </div>
                    </GlassPanel>
                ))}
            </div>

            {/* Create Plan Modal (Speech-to-Text Driven) */}
            {isCreating && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div
                        className="absolute inset-0 bg-black/70 backdrop-blur-md transition-opacity"
                        onClick={() => { resetForm(); setIsCreating(false); }}
                    />

                    <GlassPanel className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto p-6 md:p-8 bg-[#0A0B0D]/95 border-[#35D0BA]/30 shadow-2xl">
                        <button
                            onClick={() => { resetForm(); setIsCreating(false); }}
                            className="absolute top-5 right-5 p-1.5 rounded-full bg-white/5 text-text-muted hover:text-white hover:bg-white/10 transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        <div className="mb-6">
                            <div className="flex items-center gap-2 text-[#35D0BA] text-xs font-mono uppercase tracking-widest mb-1">
                                <Sparkles className="w-3.5 h-3.5" />
                                Voice-Guided Blueprint
                            </div>
                            <h2 className="text-2xl font-display text-white">Create Trading Plan</h2>
                            <p className="text-xs text-text-muted mt-1">
                                Dictate your rules via the microphone or type manually.
                            </p>
                        </div>

                        <form onSubmit={handleCreatePlan} className="space-y-6">
                            {/* Plan Name & Summary */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="text-xs font-mono text-text-dim uppercase tracking-wider mb-1.5 block">
                                        Plan Name
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="e.g. ICT London Judas Scalp"
                                        value={planName}
                                        onChange={e => setPlanName(e.target.value)}
                                        className="w-full bg-[#12151A] border border-glass-border rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#35D0BA] transition-colors"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-mono text-text-dim uppercase tracking-wider mb-1.5 block">
                                        Short Description
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Quick summary of the edge"
                                        value={planDesc}
                                        onChange={e => setPlanDesc(e.target.value)}
                                        className="w-full bg-[#12151A] border border-glass-border rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#35D0BA] transition-colors"
                                    />
                                </div>
                            </div>

                            {/* Guided Voice-to-Text Sections */}
                            <div className="space-y-4 pt-2">
                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-mono text-text-dim uppercase tracking-wider">
                                        Plan Components
                                    </span>
                                    {isListening && (
                                        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/30">
                                            <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                                            <span className="text-xs text-red-400 font-mono animate-pulse">
                                                Recording Speech...
                                            </span>
                                        </div>
                                    )}
                                </div>

                                {/* Component 1: Market Bias */}
                                <div className="bg-[#12151A]/60 border border-glass-border rounded-xl p-4 space-y-2">
                                    <div className="flex justify-between items-center">
                                        <label className="text-xs font-medium text-white flex items-center gap-2">
                                            <Target className="w-4 h-4 text-[#35D0BA]" />
                                            1. Market Bias & Setup Premise
                                        </label>
                                        <button
                                            type="button"
                                            onClick={() => isListening && activeSection === "marketBias" ? stopSTT() : startSTT("marketBias")}
                                            className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono transition-all ${
                                                isListening && activeSection === "marketBias"
                                                    ? "bg-red-500/20 text-red-400 border border-red-500/40"
                                                    : "bg-[#35D0BA]/10 text-[#35D0BA] hover:bg-[#35D0BA]/20 border border-[#35D0BA]/20"
                                            }`}
                                        >
                                            {isListening && activeSection === "marketBias" ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                                            {isListening && activeSection === "marketBias" ? "Stop" : "Dictate"}
                                        </button>
                                    </div>
                                    <textarea
                                        rows={2}
                                        value={marketBias}
                                        onChange={e => setMarketBias(e.target.value)}
                                        placeholder="How do you determine directional bias for this strategy?"
                                        className="w-full bg-[#0B0E11]/80 border border-glass-border/70 rounded-lg p-3 text-sm text-text-primary focus:outline-none focus:border-[#35D0BA] resize-none"
                                    />
                                </div>

                                {/* Component 2: Entry Criteria */}
                                <div className="bg-[#12151A]/60 border border-glass-border rounded-xl p-4 space-y-2">
                                    <div className="flex justify-between items-center">
                                        <label className="text-xs font-medium text-white flex items-center gap-2">
                                            <Zap className="w-4 h-4 text-[#4FB77D]" />
                                            2. Precise Entry Criteria
                                        </label>
                                        <button
                                            type="button"
                                            onClick={() => isListening && activeSection === "entryCriteria" ? stopSTT() : startSTT("entryCriteria")}
                                            className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono transition-all ${
                                                isListening && activeSection === "entryCriteria"
                                                    ? "bg-red-500/20 text-red-400 border border-red-500/40"
                                                    : "bg-[#35D0BA]/10 text-[#35D0BA] hover:bg-[#35D0BA]/20 border border-[#35D0BA]/20"
                                            }`}
                                        >
                                            {isListening && activeSection === "entryCriteria" ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                                            {isListening && activeSection === "entryCriteria" ? "Stop" : "Dictate"}
                                        </button>
                                    </div>
                                    <textarea
                                        rows={2}
                                        value={entryCriteria}
                                        onChange={e => setEntryCriteria(e.target.value)}
                                        placeholder="What triggers the execution? (e.g. MSS + FVG, Orderblock)"
                                        className="w-full bg-[#0B0E11]/80 border border-glass-border/70 rounded-lg p-3 text-sm text-text-primary focus:outline-none focus:border-[#35D0BA] resize-none"
                                    />
                                </div>

                                {/* Component 3: Exit & Risk */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="bg-[#12151A]/60 border border-glass-border rounded-xl p-4 space-y-2">
                                        <div className="flex justify-between items-center">
                                            <label className="text-xs font-medium text-white flex items-center gap-2">
                                                <Shield className="w-4 h-4 text-[#E8A33D]" />
                                                3. Risk & Loss Rules
                                            </label>
                                            <button
                                                type="button"
                                                onClick={() => isListening && activeSection === "riskRules" ? stopSTT() : startSTT("riskRules")}
                                                className="px-2.5 py-1 rounded-lg text-xs font-mono bg-[#35D0BA]/10 text-[#35D0BA] hover:bg-[#35D0BA]/20 border border-[#35D0BA]/20"
                                            >
                                                <Mic className="w-3.5 h-3.5" />
                                            </button>
                                        </div>
                                        <textarea
                                            rows={2}
                                            value={riskRules}
                                            onChange={e => setRiskRules(e.target.value)}
                                            placeholder="Max % risk per trade, max loss per day..."
                                            className="w-full bg-[#0B0E11]/80 border border-glass-border/70 rounded-lg p-3 text-sm text-text-primary focus:outline-none focus:border-[#35D0BA] resize-none"
                                        />
                                    </div>

                                    <div className="bg-[#12151A]/60 border border-glass-border rounded-xl p-4 space-y-2">
                                        <div className="flex justify-between items-center">
                                            <label className="text-xs font-medium text-white flex items-center gap-2">
                                                <Clock className="w-4 h-4 text-[#5EC8D8]" />
                                                4. Session Times & Windows
                                            </label>
                                            <button
                                                type="button"
                                                onClick={() => isListening && activeSection === "sessionTimes" ? stopSTT() : startSTT("sessionTimes")}
                                                className="px-2.5 py-1 rounded-lg text-xs font-mono bg-[#35D0BA]/10 text-[#35D0BA] hover:bg-[#35D0BA]/20 border border-[#35D0BA]/20"
                                            >
                                                <Mic className="w-3.5 h-3.5" />
                                            </button>
                                        </div>
                                        <textarea
                                            rows={2}
                                            value={sessionTimes}
                                            onChange={e => setSessionTimes(e.target.value)}
                                            placeholder="Active trading hours (e.g. 09:30 - 11:30 AM EST)"
                                            className="w-full bg-[#0B0E11]/80 border border-glass-border/70 rounded-lg p-3 text-sm text-text-primary focus:outline-none focus:border-[#35D0BA] resize-none"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Submit */}
                            <div className="flex gap-3 pt-2">
                                <button
                                    type="button"
                                    onClick={() => { resetForm(); setIsCreating(false); }}
                                    className="flex-1 py-3 rounded-xl border border-glass-border text-sm text-text-muted hover:text-white hover:bg-white/5 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 py-3 rounded-xl bg-[#35D0BA] text-[#0A0B0D] font-semibold text-sm hover:bg-[#1D7A8C] hover:text-white transition-all shadow-lg shadow-[#35D0BA]/20"
                                >
                                    Save Trading Plan
                                </button>
                            </div>
                        </form>
                    </GlassPanel>
                </div>
            )}

            {/* View Plan Details Modal */}
            {selectedPlan && !isCreating && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div
                        className="absolute inset-0 bg-black/70 backdrop-blur-md transition-opacity"
                        onClick={() => setSelectedPlan(null)}
                    />

                    <GlassPanel className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 md:p-8 bg-[#0A0B0D]/95 border-white/20 shadow-2xl">
                        <button
                            onClick={() => setSelectedPlan(null)}
                            className="absolute top-5 right-5 p-1.5 rounded-full bg-white/5 text-text-muted hover:text-white hover:bg-white/10 transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <span className="text-xs font-mono text-[#35D0BA] uppercase tracking-wider">
                                    Trading System Blueprint
                                </span>
                                <h2 className="text-2xl font-display text-white mt-1">{selectedPlan.name}</h2>
                                <p className="text-xs text-text-dim mt-1">Created {selectedPlan.createdAt}</p>
                            </div>
                            <button
                                onClick={() => togglePlanActive(selectedPlan.id)}
                                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-colors ${
                                    selectedPlan.active
                                        ? "bg-[#4FB77D]/20 text-[#4FB77D] border border-[#4FB77D]/30"
                                        : "bg-white/5 text-text-muted hover:text-white border border-glass-border"
                                }`}
                            >
                                {selectedPlan.active ? "Active Rulebook" : "Set as Active"}
                            </button>
                        </div>

                        <div className="space-y-4 text-sm">
                            <div className="bg-white/5 border border-glass-border rounded-xl p-4">
                                <h4 className="text-xs font-mono text-text-dim uppercase tracking-wider mb-2">Description</h4>
                                <p className="text-text-primary leading-relaxed">{selectedPlan.description}</p>
                            </div>

                            <div className="bg-white/5 border border-glass-border rounded-xl p-4">
                                <h4 className="text-xs font-mono text-text-dim uppercase tracking-wider mb-2">Market Bias & Premise</h4>
                                <p className="text-text-primary leading-relaxed">{selectedPlan.marketBias}</p>
                            </div>

                            <div className="bg-white/5 border border-glass-border rounded-xl p-4">
                                <h4 className="text-xs font-mono text-text-dim uppercase tracking-wider mb-2">Entry Criteria</h4>
                                <p className="text-text-primary leading-relaxed">{selectedPlan.entryCriteria}</p>
                            </div>

                            <div className="bg-white/5 border border-glass-border rounded-xl p-4">
                                <h4 className="text-xs font-mono text-text-dim uppercase tracking-wider mb-2">Exit Rules</h4>
                                <p className="text-text-primary leading-relaxed">{selectedPlan.exitCriteria}</p>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="bg-white/5 border border-glass-border rounded-xl p-4">
                                    <h4 className="text-xs font-mono text-text-dim uppercase tracking-wider mb-2">Risk Rules</h4>
                                    <p className="text-text-primary leading-relaxed">{selectedPlan.riskRules}</p>
                                </div>
                                <div className="bg-white/5 border border-glass-border rounded-xl p-4">
                                    <h4 className="text-xs font-mono text-text-dim uppercase tracking-wider mb-2">Session Window</h4>
                                    <p className="text-text-primary leading-relaxed">{selectedPlan.sessionTimes}</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-between items-center mt-6 pt-4 border-t border-glass-border">
                            <button
                                onClick={() => handleDeletePlan(selectedPlan.id)}
                                className="flex items-center gap-1.5 text-xs text-red-400 hover:text-red-300 font-medium transition-colors"
                            >
                                <Trash2 className="w-4 h-4" />
                                Delete Plan
                            </button>
                            <button
                                onClick={() => setSelectedPlan(null)}
                                className="px-5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors"
                            >
                                Close
                            </button>
                        </div>
                    </GlassPanel>
                </div>
            )}
        </div>
    );
}
