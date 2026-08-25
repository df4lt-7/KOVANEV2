"use client";

import React, { useState, useEffect, useMemo } from "react";
import { GlassPanel } from "@/components/usages/GlassPanel";
import { Search, Filter, Image as ImageIcon, X } from "lucide-react";
import { useSearchParams } from "next/navigation";

// Mock trades
const TRADES = [
    { id: 1, date: "2024-07-23", displayDate: "Jul 23, 2024", account: "FTMO — Phase 2", symbol: "EURUSD", type: "Long", r: 1.8, pnl: "$1,800.00", setup: "Trend continuation", grade: "A", notes: "Waited for 15m structural shift and entered on the 5m FVG. Price hit 2R perfectly before reversing." },
    { id: 2, date: "2024-07-23", displayDate: "Jul 23, 2024", account: "MyFundedFX", symbol: "XAUUSD", type: "Short", r: -1.0, pnl: "-$500.00", setup: "Breakout", grade: "B", notes: "Got stopped out on a liquidity sweep before the actual move. Entry was a bit premature." },
    { id: 3, date: "2024-07-22", displayDate: "Jul 22, 2024", account: "Apex — Phase 1", symbol: "NAS100", type: "Long", r: 2.1, pnl: "$1,050.00", setup: "Reversal", grade: "A", notes: "Perfect bounce off daily support. Held through NY session chop." },
    { id: 4, date: "2024-07-22", displayDate: "Jul 22, 2024", account: "FTMO — Phase 2", symbol: "GBPUSD", type: "Short", r: -0.5, pnl: "-$500.00", setup: "Liquidity sweep", grade: "C", notes: "Manually closed early as it started consolidating too long." },
    { id: 5, date: "2024-07-21", displayDate: "Jul 21, 2024", account: "Apex — Phase 1", symbol: "US30", type: "Long", r: 1.2, pnl: "$600.00", setup: "Order block", grade: "B", notes: "Decent trade, took partials at 1R." },
    { id: 6, date: "2024-07-21", displayDate: "Jul 21, 2024", account: "MyFundedFX", symbol: "USDJPY", type: "Short", r: 0.9, pnl: "$450.00", setup: "Trend continuation", grade: "A", notes: "Clean intraday setup following Asian session." },
];

export default function JournalPage() {
    const [selectedTrade, setSelectedTrade] = useState<typeof TRADES[0] | null>(null);
    const searchParams = useSearchParams();
    const dateQuery = searchParams.get("date");

    const groupedTrades = useMemo(() => {
        const groups: Record<string, typeof TRADES> = {};
        TRADES.forEach(trade => {
            if (!groups[trade.date]) groups[trade.date] = [];
            groups[trade.date].push(trade);
        });
        return groups;
    }, []);

    useEffect(() => {
        if (dateQuery) {
            const element = document.getElementById(dateQuery);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                // Optional highlight effect
                element.classList.add('text-[#35D0BA]');
                setTimeout(() => element.classList.remove('text-[#35D0BA]'), 2000);
            }
        }
    }, [dateQuery]);

    return (
        <div className="space-y-6 pb-12 w-full pt-4 max-w-7xl mx-auto">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-display text-white">Trading Journal</h1>
                    <p className="text-text-muted mt-1">Review your past trades and screenshots.</p>
                </div>
                <div className="flex gap-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted w-4 h-4" />
                        <input 
                            type="text" 
                            placeholder="Search trades..." 
                            className="bg-[#12151A] border border-glass-border text-sm rounded-lg pl-9 pr-4 py-2 text-white focus:outline-none focus:border-[#35D0BA] w-64 transition-colors"
                        />
                    </div>
                    <button className="flex items-center gap-2 bg-[#12151A] border border-glass-border rounded-lg px-4 py-2 text-sm text-text-muted hover:text-white transition-colors">
                        <Filter className="w-4 h-4" />
                        Filter
                    </button>
                </div>
            </header>

            <div className="space-y-12">
                {Object.entries(groupedTrades).map(([date, trades]) => (
                    <div key={date} className="relative">
                        {/* Day Barrier / Header */}
                        <div className="flex items-center gap-4 mb-6 sticky top-20 z-30 bg-bg-primary/90 backdrop-blur-sm py-2">
                            <h2 id={date} className="text-xl font-display text-white whitespace-nowrap transition-colors duration-500">
                                {trades[0].displayDate}
                            </h2>
                            <div className="h-px bg-glass-border w-full flex-1"></div>
                            <span className="text-xs text-text-muted whitespace-nowrap font-mono">{trades.length} trades</span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {trades.map((trade) => (
                                <GlassPanel 
                                    key={trade.id} 
                                    className="overflow-hidden cursor-pointer group hover:border-[#35D0BA]/30 transition-all duration-300 transform hover:-translate-y-1"
                                    onClick={() => setSelectedTrade(trade)}
                                >
                                    {/* Thumbnail Placeholder */}
                                    <div className="h-40 bg-[#0A0B0D] relative flex items-center justify-center border-b border-glass-border overflow-hidden">
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#12151A] to-transparent z-10 opacity-60" />
                                        <ImageIcon className="w-8 h-8 text-white/10 group-hover:scale-110 transition-transform duration-500" />
                                        {/* Decorative mock chart line */}
                                        <svg className="absolute w-full h-full opacity-20" preserveAspectRatio="none" viewBox="0 0 100 100">
                                            <path d="M0 80 Q 20 20, 50 50 T 100 10" fill="none" stroke={trade.r >= 0 ? "#4FB77D" : "#E8A33D"} strokeWidth="2" />
                                        </svg>
                                        <div className="absolute bottom-3 left-3 z-20 flex gap-2">
                                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${trade.r >= 0 ? 'bg-[#4FB77D]/20 text-[#4FB77D]' : 'bg-[#E8A33D]/20 text-[#E8A33D]'}`}>
                                                {trade.r >= 0 ? 'WIN' : 'LOSS'}
                                            </span>
                                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-white/10 text-white/70 uppercase tracking-wider">
                                                Grade {trade.grade}
                                            </span>
                                        </div>
                                    </div>
                                    
                                    {/* Details */}
                                    <div className="p-4">
                                        <div className="flex justify-between items-start mb-2">
                                            <div>
                                                <h3 className="font-medium text-white text-lg">{trade.symbol}</h3>
                                                <p className="text-xs text-text-muted">{trade.type}</p>
                                            </div>
                                            <div className="text-right">
                                                <div className={`font-mono font-medium ${trade.r >= 0 ? 'text-[#4FB77D]' : 'text-[#E8A33D]'}`}>
                                                    {trade.r >= 0 ? '+' : ''}{trade.r}R
                                                </div>
                                                <div className="text-xs text-text-muted font-mono">{trade.pnl}</div>
                                            </div>
                                        </div>
                                        <div className="mt-3 text-sm text-text-dim truncate">
                                            {trade.account} • {trade.setup}
                                        </div>
                                    </div>
                                </GlassPanel>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* Modal */}
            {selectedTrade && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div 
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
                        onClick={() => setSelectedTrade(null)} 
                    />
                    
                    <GlassPanel className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col md:flex-row bg-[#0A0B0D]/95 border-white/20 shadow-2xl">
                        <button 
                            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/50 text-white hover:bg-white/10 transition-colors"
                            onClick={() => setSelectedTrade(null)}
                        >
                            <X className="w-5 h-5" />
                        </button>

                        {/* Screenshot section */}
                        <div className="flex-1 bg-[#050608] relative min-h-[300px] flex items-center justify-center border-r border-glass-border">
                            <ImageIcon className="w-16 h-16 text-white/5" />
                            <div className="absolute inset-0 flex items-center justify-center opacity-30">
                                 <svg className="w-full h-1/2" preserveAspectRatio="none" viewBox="0 0 100 100">
                                    <path d="M0 80 Q 20 20, 50 50 T 100 10" fill="none" stroke={selectedTrade.r >= 0 ? "#4FB77D" : "#E8A33D"} strokeWidth="1" />
                                </svg>
                            </div>
                            <div className="absolute bottom-4 left-4 text-white/50 text-sm font-mono">
                                Screenshot Placeholder
                            </div>
                        </div>

                        {/* Info section */}
                        <div className="w-full md:w-[400px] p-6 flex flex-col overflow-y-auto">
                            <div className="mb-6">
                                <div className="flex justify-between items-start">
                                    <h2 className="text-2xl font-display text-white">{selectedTrade.symbol}</h2>
                                    <div className={`text-xl font-mono ${selectedTrade.r >= 0 ? 'text-[#4FB77D]' : 'text-[#E8A33D]'}`}>
                                        {selectedTrade.r >= 0 ? '+' : ''}{selectedTrade.r}R
                                    </div>
                                </div>
                                <p className="text-sm text-text-muted mt-1">{selectedTrade.displayDate} • {selectedTrade.type} • {selectedTrade.account}</p>
                            </div>

                            <div className="space-y-6 flex-1">
                                <div>
                                    <h4 className="text-xs uppercase tracking-wider text-text-dim mb-2 font-semibold">Setup</h4>
                                    <div className="bg-white/5 border border-glass-border rounded p-3 text-sm text-white">
                                        {selectedTrade.setup}
                                    </div>
                                </div>
                                
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <h4 className="text-xs uppercase tracking-wider text-text-dim mb-2 font-semibold">Grade</h4>
                                        <div className="bg-white/5 border border-glass-border rounded p-3 text-sm text-white font-mono text-center">
                                            {selectedTrade.grade}
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className="text-xs uppercase tracking-wider text-text-dim mb-2 font-semibold">Gross PnL</h4>
                                        <div className="bg-white/5 border border-glass-border rounded p-3 text-sm text-white font-mono text-center">
                                            {selectedTrade.pnl}
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <h4 className="text-xs uppercase tracking-wider text-text-dim mb-2 font-semibold">Notes</h4>
                                    <div className="bg-white/5 border border-glass-border rounded p-4 text-sm text-text-muted leading-relaxed min-h-[120px]">
                                        {selectedTrade.notes}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </GlassPanel>
                </div>
            )}
        </div>
    );
}
