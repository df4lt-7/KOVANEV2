"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import { GlassPanel } from "@/components/usages/GlassPanel";
import { Search, Filter, Image as ImageIcon, X, Mic, MicOff, ChevronDown, AlertTriangle, Clock, CheckCircle2 } from "lucide-react";
import { useSearchParams } from "next/navigation";
import {AddManualTradeButton} from "@/components/accounts/add-manual-trade-button"

type Trade = {
    id: number;
    date: string;
    displayDate: string;
    account: string;
    symbol: string;
    type: "Long" | "Short";
    r: number;
    pnl: string;
    setup: string;
    grade: string;
    notes: string;
    status: "Open" | "Closed";
    entryReflection: string | null;
    exitReflection: string | null;
    exitReflectionLate: boolean;
    closedAt: string | null;
};

const TRADES: Trade[] = [
    { id: 1, date: "2024-07-23", displayDate: "Jul 23, 2024", account: "FTMO — Phase 2", symbol: "EURUSD", type: "Long", r: 0, pnl: "$0.00", setup: "Trend continuation", grade: "-", notes: "", status: "Open", entryReflection: null, exitReflection: null, exitReflectionLate: false, closedAt: null },
    { id: 2, date: "2024-07-23", displayDate: "Jul 23, 2024", account: "MyFundedFX", symbol: "XAUUSD", type: "Short", r: -1.0, pnl: "-$500.00", setup: "Breakout", grade: "B", notes: "Got stopped out on a liquidity sweep before the actual move.", status: "Closed", entryReflection: "Saw the breakout forming on the 15m chart. Price was consolidating below a key level with volume drying up.", exitReflection: null, exitReflectionLate: false, closedAt: "2024-07-23T14:30:00Z" },
    { id: 3, date: "2024-07-22", displayDate: "Jul 22, 2024", account: "Apex — Phase 1", symbol: "NAS100", type: "Long", r: 2.1, pnl: "$1,050.00", setup: "Reversal", grade: "A", notes: "Perfect bounce off daily support. Held through NY session chop.", status: "Closed", entryReflection: "Daily support held perfectly. 15m showed a clear reversal pattern with volume confirmation.", exitReflection: "Took full TP at 2R. Could have held for more but stuck to the plan.", exitReflectionLate: false, closedAt: "2024-07-22T18:00:00Z" },
    { id: 4, date: "2024-07-22", displayDate: "Jul 22, 2024", account: "FTMO — Phase 2", symbol: "GBPUSD", type: "Short", r: -0.5, pnl: "-$500.00", setup: "Liquidity sweep", grade: "C", notes: "Manually closed early as it started consolidating too long.", status: "Closed", entryReflection: "Saw liquidity sweep above Asian highs. Entered short on the 5m rejection.", exitReflection: "Closed early out of impatience. Need to trust the setup more.", exitReflectionLate: true, closedAt: "2024-07-22T16:00:00Z" },
    { id: 5, date: "2024-07-21", displayDate: "Jul 21, 2024", account: "Apex — Phase 1", symbol: "US30", type: "Long", r: 1.2, pnl: "$600.00", setup: "Order block", grade: "B", notes: "Decent trade, took partials at 1R.", status: "Closed", entryReflection: "Price tapped into the 4h order block. Entered on the 5m confirmation candle.", exitReflection: "Took partials at 1R, let runner hit 1.5R. Solid execution.", exitReflectionLate: false, closedAt: "2024-07-21T19:00:00Z" },
    { id: 6, date: "2024-07-21", displayDate: "Jul 21, 2024", account: "MyFundedFX", symbol: "USDJPY", type: "Short", r: 0.9, pnl: "$450.00", setup: "Trend continuation", grade: "A", notes: "Clean intraday setup following Asian session.", status: "Closed", entryReflection: null, exitReflection: "Followed the plan perfectly. Asian session gave a clean setup.", exitReflectionLate: false, closedAt: "2024-07-21T15:00:00Z" },
];

function JournalContent() {
    const [selectedTrade, setSelectedTrade] = useState<Trade | null>(null);
    const [trades, setTrades] = useState<Trade[]>(TRADES);
    const searchParams = useSearchParams();
    const dateQuery = searchParams.get("date");
    const tradeIdQuery = searchParams.get("tradeId");

    // Filters
    const [showFilters, setShowFilters] = useState(false);
    const [filterStatus, setFilterStatus] = useState<"All" | "Open" | "Closed">("All");
    const [filterResult, setFilterResult] = useState<"All" | "Win" | "Loss" | "Breakeven">("All");
    const [filterSetup, setFilterSetup] = useState<string>("All");
    const [filterAccount, setFilterAccount] = useState<string>("All");
    const [filterGrade, setFilterGrade] = useState<string>("All");
    const [filterMinR, setFilterMinR] = useState<string>("");
    const [filterMaxR, setFilterMaxR] = useState<string>("");
    const [searchQuery, setSearchQuery] = useState("");

    // STT state
    const [isRecording, setIsRecording] = useState(false);
    const [recordingField, setRecordingField] = useState<"entry" | "exit" | null>(null);
    const [sttText, setSttText] = useState("");
    const sttIntervalRef = useRef<NodeJS.Timeout | null>(null);

    const mockSttPhrases = [
        "I noticed the market was trending strongly on the higher timeframe. ",
        "Price came into my zone of interest and I saw confirmation on the 5-minute chart. ",
        "I entered with a tight stop loss below the recent swing low. ",
        "My target was set at the next key resistance level. ",
        "I felt confident in this setup because it aligned with my trading plan. ",
    ];

    const startMockStt = (field: "entry" | "exit") => {
        setIsRecording(true);
        setRecordingField(field);
        let phraseIdx = 0;
        let charIdx = 0;
        const currentPhrase = mockSttPhrases[Math.floor(Math.random() * mockSttPhrases.length)];

        sttIntervalRef.current = setInterval(() => {
            if (charIdx < currentPhrase.length) {
                setSttText(prev => prev + currentPhrase[charIdx]);
                charIdx++;
            } else {
                stopMockStt();
            }
        }, 40);
    };

    const stopMockStt = () => {
        setIsRecording(false);
        setRecordingField(null);
        if (sttIntervalRef.current) {
            clearInterval(sttIntervalRef.current);
            sttIntervalRef.current = null;
        }
    };

    const saveReflection = (tradeId: number, field: "entry" | "exit", text: string) => {
        setTrades(prev => prev.map(t => {
            if (t.id === tradeId) {
                if (field === "entry") return { ...t, entryReflection: text };
                else {
                    const isLate = t.closedAt ? (Date.now() - new Date(t.closedAt).getTime()) > 3 * 60 * 60 * 1000 : false;
                    return { ...t, exitReflection: text, exitReflectionLate: isLate };
                }
            }
            return t;
        }));
        setSttText("");
    };

    // Unique values for filter dropdowns
    const uniqueSetups = [...new Set(TRADES.map(t => t.setup))];
    const uniqueAccounts = [...new Set(TRADES.map(t => t.account))];
    const uniqueGrades = [...new Set(TRADES.map(t => t.grade))];

    const filteredTrades = useMemo(() => {
        return trades.filter(trade => {
            if (filterStatus !== "All" && trade.status !== filterStatus) return false;
            if (filterResult === "Win" && trade.r <= 0) return false;
            if (filterResult === "Loss" && trade.r >= 0) return false;
            if (filterResult === "Breakeven" && trade.r !== 0) return false;
            if (filterSetup !== "All" && trade.setup !== filterSetup) return false;
            if (filterAccount !== "All" && trade.account !== filterAccount) return false;
            if (filterGrade !== "All" && trade.grade !== filterGrade) return false;
            if (filterMinR && trade.r < parseFloat(filterMinR)) return false;
            if (filterMaxR && trade.r > parseFloat(filterMaxR)) return false;
            if (searchQuery) {
                const q = searchQuery.toLowerCase();
                if (!trade.symbol.toLowerCase().includes(q) && !trade.account.toLowerCase().includes(q) && !trade.setup.toLowerCase().includes(q)) return false;
            }
            return true;
        });
    }, [trades, filterStatus, filterResult, filterSetup, filterAccount, filterGrade, filterMinR, filterMaxR, searchQuery]);

    const groupedTrades = useMemo(() => {
        const groups: Record<string, Trade[]> = {};
        filteredTrades.forEach(trade => {
            if (!groups[trade.date]) groups[trade.date] = [];
            groups[trade.date].push(trade);
        });
        return groups;
    }, [filteredTrades]);

    // Auto-open trade from notification
    useEffect(() => {
        if (tradeIdQuery) {
            const trade = trades.find(t => t.id === parseInt(tradeIdQuery));
            if (trade) setSelectedTrade(trade);
        }
    }, [tradeIdQuery, trades]);

    // Scroll to date from calendar
    useEffect(() => {
        if (dateQuery) {
            setTimeout(() => {
                const element = document.getElementById(dateQuery);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    element.classList.add('text-[#35D0BA]');
                    setTimeout(() => element.classList.remove('text-[#35D0BA]'), 2000);
                }
            }, 100);
        }
    }, [dateQuery]);

    const activeFilters = [filterStatus, filterResult, filterSetup, filterAccount, filterGrade].filter(f => f !== "All").length + (filterMinR ? 1 : 0) + (filterMaxR ? 1 : 0);

    const getReflectionStatus = (trade: Trade & { is_manual?: boolean; source?: string }) => {
        // Manual trades do not take reflection rate into account and are skipped
        if (trade.is_manual || trade.source === "manual") {
            return "complete";
        }
        if (trade.status === "Open") {
            return trade.entryReflection ? "entry-done" : "entry-needed";
        }
        if (!trade.entryReflection) return "entry-missed";
        if (!trade.exitReflection) return "exit-needed";
        if (trade.exitReflectionLate) return "exit-late";
        return "complete";
    };

    return (
        <div className="space-y-6 pb-12 w-full pt-4 max-w-7xl mx-auto">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
                <div>
                    <h1 className="text-3xl font-display text-white">Trading Journal</h1>
                    <p className="text-text-muted mt-1">Review your past trades, screenshots, and reflections.</p>
                </div>
                <div className="flex gap-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted w-4 h-4" />
                        <input
                            type="text"
                            placeholder="Search symbol, account..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="bg-[#12151A] border border-glass-border text-sm rounded-lg pl-9 pr-4 py-2 text-white focus:outline-none focus:border-[#35D0BA] w-64 transition-colors"
                        />
                    </div>
                    <button
                        onClick={() => setShowFilters(!showFilters)}
                        className={`flex items-center gap-2 border rounded-lg px-4 py-2 text-sm transition-colors ${showFilters || activeFilters > 0 ? 'bg-[#35D0BA]/10 border-[#35D0BA]/30 text-[#35D0BA]' : 'bg-[#12151A] border-glass-border text-text-muted hover:text-white'}`}
                    >
                        <Filter className="w-4 h-4" />
                        Filter{activeFilters > 0 && ` (${activeFilters})`}
                    </button>
                </div>
                <AddManualTradeButton buttonText="Log Trade" variant="glass" />
            </header>

            {/* Filter Panel */}
            {showFilters && (
                <GlassPanel className="p-5">
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
                        <div>
                            <label className="text-xs text-text-dim uppercase tracking-wider mb-1.5 block">Status</label>
                            <select value={filterStatus} onChange={e => setFilterStatus(e.target.value as any)} className="w-full bg-[#0A0B0D] border border-glass-border rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[#35D0BA]">
                                <option>All</option>
                                <option>Open</option>
                                <option>Closed</option>
                            </select>
                        </div>
                        <div>
                            <label className="text-xs text-text-dim uppercase tracking-wider mb-1.5 block">Result</label>
                            <select value={filterResult} onChange={e => setFilterResult(e.target.value as any)} className="w-full bg-[#0A0B0D] border border-glass-border rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[#35D0BA]">
                                <option>All</option>
                                <option>Win</option>
                                <option>Loss</option>
                                <option>Breakeven</option>
                            </select>
                        </div>
                        <div>
                            <label className="text-xs text-text-dim uppercase tracking-wider mb-1.5 block">Setup</label>
                            <select value={filterSetup} onChange={e => setFilterSetup(e.target.value)} className="w-full bg-[#0A0B0D] border border-glass-border rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[#35D0BA]">
                                <option>All</option>
                                {uniqueSetups.map(s => <option key={s}>{s}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="text-xs text-text-dim uppercase tracking-wider mb-1.5 block">Account</label>
                            <select value={filterAccount} onChange={e => setFilterAccount(e.target.value)} className="w-full bg-[#0A0B0D] border border-glass-border rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[#35D0BA]">
                                <option>All</option>
                                {uniqueAccounts.map(a => <option key={a}>{a}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="text-xs text-text-dim uppercase tracking-wider mb-1.5 block">Grade</label>
                            <select value={filterGrade} onChange={e => setFilterGrade(e.target.value)} className="w-full bg-[#0A0B0D] border border-glass-border rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[#35D0BA]">
                                <option>All</option>
                                {uniqueGrades.map(g => <option key={g}>{g}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="text-xs text-text-dim uppercase tracking-wider mb-1.5 block">Min R</label>
                            <input type="number" step="0.1" value={filterMinR} onChange={e => setFilterMinR(e.target.value)} placeholder="-∞" className="w-full bg-[#0A0B0D] border border-glass-border rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[#35D0BA]" />
                        </div>
                        <div>
                            <label className="text-xs text-text-dim uppercase tracking-wider mb-1.5 block">Max R</label>
                            <input type="number" step="0.1" value={filterMaxR} onChange={e => setFilterMaxR(e.target.value)} placeholder="+∞" className="w-full bg-[#0A0B0D] border border-glass-border rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[#35D0BA]" />
                        </div>
                    </div>
                    {activeFilters > 0 && (
                        <button onClick={() => { setFilterStatus("All"); setFilterResult("All"); setFilterSetup("All"); setFilterAccount("All"); setFilterGrade("All"); setFilterMinR(""); setFilterMaxR(""); }} className="mt-3 text-xs text-[#E8A33D] hover:text-white transition-colors">
                            Clear all filters
                        </button>
                    )}
                </GlassPanel>
            )}

            {/* Trades grouped by day */}
            <div className="space-y-10">
                {Object.entries(groupedTrades).map(([date, dayTrades]) => (
                    <div key={date} className="relative">
                        <div className="flex items-center gap-4 mb-6 sticky top-16 z-30 bg-bg-primary/90 backdrop-blur-sm py-2">
                            <h2 id={date} className="text-xl font-display text-white whitespace-nowrap transition-colors duration-500">
                                {dayTrades[0].displayDate}
                            </h2>
                            <div className="h-px bg-glass-border w-full flex-1"></div>
                            <span className="text-xs text-text-muted whitespace-nowrap font-mono">{dayTrades.length} trades</span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {dayTrades.map((trade) => {
                                const reflectionStatus = getReflectionStatus(trade);
                                return (
                                    <GlassPanel
                                        key={trade.id}
                                        className="overflow-hidden cursor-pointer group hover:border-[#35D0BA]/30 transition-all duration-300 transform hover:-translate-y-1 relative"
                                        onClick={() => { setSelectedTrade(trade); setSttText(""); }}
                                    >
                                        {/* Reflection badge */}
                                        {reflectionStatus !== "complete" && (
                                            <div className="absolute top-3 right-3 z-20">
                                                {reflectionStatus === "entry-needed" && (
                                                    <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-bold bg-[#E8A33D]/20 text-[#E8A33D] border border-[#E8A33D]/30 animate-pulse">
                                                        <Mic className="w-3 h-3" /> Entry needed
                                                    </span>
                                                )}
                                                {reflectionStatus === "entry-missed" && (
                                                    <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-bold bg-red-500/20 text-red-400 border border-red-500/30">
                                                        <AlertTriangle className="w-3 h-3" /> Entry missed
                                                    </span>
                                                )}
                                                {reflectionStatus === "exit-needed" && (
                                                    <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-bold bg-[#E8A33D]/20 text-[#E8A33D] border border-[#E8A33D]/30">
                                                        <Clock className="w-3 h-3" /> Exit pending
                                                    </span>
                                                )}
                                                {reflectionStatus === "exit-late" && (
                                                    <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-bold bg-red-500/20 text-red-400 border border-red-500/30">
                                                        <Clock className="w-3 h-3" /> Late
                                                    </span>
                                                )}
                                                {reflectionStatus === "entry-done" && (
                                                    <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-bold bg-[#4FB77D]/20 text-[#4FB77D] border border-[#4FB77D]/30">
                                                        <CheckCircle2 className="w-3 h-3" /> Reflected
                                                    </span>
                                                )}
                                            </div>
                                        )}

                                        {/* Thumbnail */}
                                        <div className="h-36 bg-[#0A0B0D] relative flex items-center justify-center border-b border-glass-border overflow-hidden">
                                            <div className="absolute inset-0 bg-gradient-to-t from-[#12151A] to-transparent z-10 opacity-60" />
                                            <ImageIcon className="w-8 h-8 text-white/10 group-hover:scale-110 transition-transform duration-500" />
                                            <svg className="absolute w-full h-full opacity-20" preserveAspectRatio="none" viewBox="0 0 100 100">
                                                <path d="M0 80 Q 20 20, 50 50 T 100 10" fill="none" stroke={trade.r >= 0 ? "#4FB77D" : "#E8A33D"} strokeWidth="2" />
                                            </svg>
                                            <div className="absolute bottom-3 left-3 z-20 flex gap-2">
                                                {trade.status === "Open" ? (
                                                    <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-[#35D0BA]/20 text-[#35D0BA] border border-[#35D0BA]/30">OPEN</span>
                                                ) : (
                                                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${trade.r >= 0 ? 'bg-[#4FB77D]/20 text-[#4FB77D]' : 'bg-[#E8A33D]/20 text-[#E8A33D]'}`}>
                                                        {trade.r > 0 ? 'WIN' : trade.r < 0 ? 'LOSS' : 'BE'}
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        <div className="p-4">
                                            <div className="flex justify-between items-start mb-2">
                                                <div>
                                                    <h3 className="font-medium text-white text-lg">{trade.symbol}</h3>
                                                    <p className="text-xs text-text-muted">{trade.type} • {trade.account}</p>
                                                </div>
                                                <div className="text-right">
                                                    <div className={`font-mono font-medium ${trade.r > 0 ? 'text-[#4FB77D]' : trade.r < 0 ? 'text-[#E8A33D]' : 'text-text-muted'}`}>
                                                        {trade.status === "Open" ? "—" : `${trade.r >= 0 ? '+' : ''}${trade.r}R`}
                                                    </div>
                                                    <div className="text-xs text-text-muted font-mono">{trade.pnl}</div>
                                                </div>
                                            </div>
                                            <div className="mt-2 text-sm text-text-dim truncate">{trade.setup}</div>
                                        </div>
                                    </GlassPanel>
                                );
                            })}
                        </div>
                    </div>
                ))}
                {Object.keys(groupedTrades).length === 0 && (
                    <div className="text-center py-16 text-text-muted">
                        <p className="text-lg mb-2">No trades match your filters.</p>
                        <button onClick={() => { setFilterStatus("All"); setFilterResult("All"); setFilterSetup("All"); setFilterAccount("All"); setFilterGrade("All"); setFilterMinR(""); setFilterMaxR(""); setSearchQuery(""); }} className="text-sm text-[#35D0BA] hover:underline">Clear filters</button>
                    </div>
                )}
            </div>

            {/* Trade Detail Modal */}
            {selectedTrade && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => { setSelectedTrade(null); stopMockStt(); }} />

                    <GlassPanel className="relative z-10 w-full max-w-5xl max-h-[90vh] overflow-hidden flex flex-col md:flex-row bg-[#0A0B0D]/95 border-white/20 shadow-2xl">
                        <button className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/50 text-white hover:bg-white/10 transition-colors" onClick={() => { setSelectedTrade(null); stopMockStt(); }}>
                            <X className="w-5 h-5" />
                        </button>

                        {/* Screenshot */}
                        <div className="w-full md:w-[45%] bg-[#050608] relative min-h-[280px] flex items-center justify-center border-r border-glass-border shrink-0">
                            <ImageIcon className="w-16 h-16 text-white/5" />
                            <svg className="absolute w-full h-1/2 opacity-30" preserveAspectRatio="none" viewBox="0 0 100 100">
                                <path d="M0 80 Q 20 20, 50 50 T 100 10" fill="none" stroke={selectedTrade.r >= 0 ? "#4FB77D" : "#E8A33D"} strokeWidth="1" />
                            </svg>
                        </div>

                        {/* Info */}
                        <div className="flex-1 p-6 overflow-y-auto max-h-[90vh]">
                            <div className="mb-5">
                                <div className="flex justify-between items-start">
                                    <h2 className="text-2xl font-display text-white">{selectedTrade.symbol}</h2>
                                    <div className={`text-xl font-mono ${selectedTrade.r > 0 ? 'text-[#4FB77D]' : selectedTrade.r < 0 ? 'text-[#E8A33D]' : 'text-text-muted'}`}>
                                        {selectedTrade.status === "Open" ? "Open" : `${selectedTrade.r >= 0 ? '+' : ''}${selectedTrade.r}R`}
                                    </div>
                                </div>
                                <p className="text-sm text-text-muted mt-1">{selectedTrade.displayDate} • {selectedTrade.type} • {selectedTrade.account}</p>
                            </div>

                            <div className="grid grid-cols-3 gap-3 mb-5">
                                <div className="bg-white/5 border border-glass-border rounded-lg p-3 text-center">
                                    <div className="text-xs text-text-dim mb-1">Setup</div>
                                    <div className="text-sm text-white">{selectedTrade.setup}</div>
                                </div>
                                <div className="bg-white/5 border border-glass-border rounded-lg p-3 text-center">
                                    <div className="text-xs text-text-dim mb-1">Grade</div>
                                    <div className="text-sm text-white font-mono">{selectedTrade.grade}</div>
                                </div>
                                <div className="bg-white/5 border border-glass-border rounded-lg p-3 text-center">
                                    <div className="text-xs text-text-dim mb-1">PnL</div>
                                    <div className="text-sm text-white font-mono">{selectedTrade.pnl}</div>
                                </div>
                            </div>

                            {/* Entry Reflection */}
                            <div className="mb-5">
                                <div className="flex items-center gap-2 mb-2">
                                    <h4 className="text-xs uppercase tracking-wider text-text-dim font-semibold">Entry Reflection</h4>
                                    {selectedTrade.status === "Closed" && !selectedTrade.entryReflection && (
                                        <span className="text-[9px] px-1.5 py-0.5 rounded bg-red-500/20 text-red-400 border border-red-500/30 font-bold">MISSED</span>
                                    )}
                                </div>
                                {selectedTrade.entryReflection ? (
                                    <div className="bg-white/5 border border-glass-border rounded-lg p-4 text-sm text-text-muted leading-relaxed">
                                        {selectedTrade.entryReflection}
                                    </div>
                                ) : selectedTrade.status === "Open" ? (
                                    <div className="bg-white/5 border border-[#35D0BA]/20 rounded-lg p-4 space-y-3">
                                        <textarea
                                            value={recordingField === "entry" ? sttText : sttText}
                                            onChange={(e) => setSttText(e.target.value)}
                                            placeholder="Describe your entry reasoning..."
                                            className="w-full bg-transparent text-sm text-white resize-none focus:outline-none min-h-[80px]"
                                        />
                                        <div className="flex items-center gap-3">
                                            <button
                                                onClick={() => isRecording ? stopMockStt() : startMockStt("entry")}
                                                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${isRecording && recordingField === "entry" ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'bg-[#35D0BA]/10 text-[#35D0BA] border border-[#35D0BA]/30 hover:bg-[#35D0BA]/20'}`}
                                            >
                                                {isRecording && recordingField === "entry" ? (
                                                    <><MicOff className="w-4 h-4" /> Stop</>
                                                ) : (
                                                    <><Mic className="w-4 h-4" /> Speak</>
                                                )}
                                            </button>
                                            {sttText && (
                                                <button onClick={() => { saveReflection(selectedTrade.id, "entry", sttText); setSelectedTrade({...selectedTrade, entryReflection: sttText}); }} className="px-4 py-2 rounded-lg text-sm font-medium bg-[#4FB77D]/20 text-[#4FB77D] border border-[#4FB77D]/30 hover:bg-[#4FB77D]/30 transition-all">
                                                    Save
                                                </button>
                                            )}
                                        </div>
                                        {isRecording && recordingField === "entry" && (
                                            <div className="flex items-center gap-2">
                                                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                                                <span className="text-xs text-red-400 animate-pulse">Listening...</span>
                                            </div>
                                        )}
                                    </div>
                                ) : (
                                    <div className="bg-red-500/5 border border-red-500/20 rounded-lg p-4 text-sm text-red-400/70 italic">
                                        Entry reflection was not recorded. This trade is now closed — entry reflections cannot be added retroactively.
                                    </div>
                                )}
                            </div>

                            {/* Exit Reflection */}
                            {selectedTrade.status === "Closed" && (
                                <div className="mb-5">
                                    <div className="flex items-center gap-2 mb-2">
                                        <h4 className="text-xs uppercase tracking-wider text-text-dim font-semibold">Exit Reflection</h4>
                                        {selectedTrade.exitReflectionLate && (
                                            <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#E8A33D]/20 text-[#E8A33D] border border-[#E8A33D]/30 font-bold">LATE</span>
                                        )}
                                    </div>
                                    {selectedTrade.exitReflection ? (
                                        <div className="bg-white/5 border border-glass-border rounded-lg p-4 text-sm text-text-muted leading-relaxed">
                                            {selectedTrade.exitReflection}
                                        </div>
                                    ) : (
                                        <div className="bg-white/5 border border-[#35D0BA]/20 rounded-lg p-4 space-y-3">
                                            <textarea
                                                value={recordingField === "exit" ? sttText : sttText}
                                                onChange={(e) => setSttText(e.target.value)}
                                                placeholder="Describe your exit reasoning..."
                                                className="w-full bg-transparent text-sm text-white resize-none focus:outline-none min-h-[80px]"
                                            />
                                            <div className="flex items-center gap-3">
                                                <button
                                                    onClick={() => isRecording ? stopMockStt() : startMockStt("exit")}
                                                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${isRecording && recordingField === "exit" ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'bg-[#35D0BA]/10 text-[#35D0BA] border border-[#35D0BA]/30 hover:bg-[#35D0BA]/20'}`}
                                                >
                                                    {isRecording && recordingField === "exit" ? (
                                                        <><MicOff className="w-4 h-4" /> Stop</>
                                                    ) : (
                                                        <><Mic className="w-4 h-4" /> Speak</>
                                                    )}
                                                </button>
                                                {sttText && (
                                                    <button onClick={() => { saveReflection(selectedTrade.id, "exit", sttText); setSelectedTrade({...selectedTrade, exitReflection: sttText}); }} className="px-4 py-2 rounded-lg text-sm font-medium bg-[#4FB77D]/20 text-[#4FB77D] border border-[#4FB77D]/30 hover:bg-[#4FB77D]/30 transition-all">
                                                        Save
                                                    </button>
                                                )}
                                            </div>
                                            {isRecording && recordingField === "exit" && (
                                                <div className="flex items-center gap-2">
                                                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                                                    <span className="text-xs text-red-400 animate-pulse">Listening...</span>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Notes */}
                            {selectedTrade.notes && (
                                <div>
                                    <h4 className="text-xs uppercase tracking-wider text-text-dim mb-2 font-semibold">Notes</h4>
                                    <div className="bg-white/5 border border-glass-border rounded-lg p-4 text-sm text-text-muted leading-relaxed">
                                        {selectedTrade.notes}
                                    </div>
                                </div>
                            )}
                        </div>
                    </GlassPanel>
                </div>
            )}
        </div>
    );
}

export default function JournalPage() {
    return (
        <React.Suspense fallback={<div className="text-text-muted p-8">Loading journal...</div>}>
            <JournalContent />
        </React.Suspense>
    );
}

