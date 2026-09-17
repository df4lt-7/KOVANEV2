import TdsScoreCard from "@/components/usages/KDS";
import {GlassPanel} from "@/components/usages/GlassPanel";
import TradeLogTable from "@/components/dashboard/TradeLogTable";
import GreetingHeader from "@/components/dashboard/Greetings";
import AlertBanner from "@/components/dashboard/AlertBanner";
import MultiEquityChart from "@/components/dashboard/equityChart";
import { Activity, Target, AlertCircle, TrendingUp, Sparkles, ArrowRight } from "lucide-react";
import Link from "next/link";
import { AddManualTradeButton } from "@/components/accounts/add-manual-trade-button";

export default async function PerformancePage() {
    const recentTrades = [
        {date: "Jul 23", account: "FTMO — Phase 2", symbol: "EURUSD", r: 1.8, setup: "Trend continuation", grade: "A"},
        {date: "Jul 23", account: "MyFundedFX", symbol: "XAUUSD", r: -1.0, setup: "Breakout", grade: "B"},
        {date: "Jul 22", account: "Apex — Phase 1", symbol: "NAS100", r: 2.1, setup: "Reversal", grade: "A"},
        {date: "Jul 22", account: "FTMO — Phase 2", symbol: "GBPUSD", r: -0.5, setup: "Liquidity sweep", grade: "C"},
        {date: "Jul 21", account: "Apex — Phase 1", symbol: "US30", r: 1.2, setup: "Order block", grade: "B"},
    ];

    const mockAccounts = [
        {
            name: "FTMO",
            id: "#1042857",
            data: [
                100000, 100800, 101200, 100600, 101900, 102500, 103100, 102400,
                103800, 104600, 104100, 105200, 106000, 105400, 106800, 107500,
                106900, 108200, 109000, 108400, 109800, 110600, 110000, 111500,
            ],
        },
        {
            name: "GFT",
            id: "#2093714",
            data: [
                100000, 99400, 100100, 100800, 100200, 101500, 102300, 101800,
                103000, 103700, 103200, 104500, 105300, 104800, 106000, 106700,
                106200, 107500, 108300, 107800, 109000, 109800, 109300, 110800,
            ],
        }
    ];

    return (
        <div className="space-y-6 w-full max-w-7xl mx-auto">
            <header className="flex flex-col gap-2">
                <GreetingHeader name="Hermes" accountsConnected={3} lastSyncedMinutesAgo={2}/>
            </header>

            <AlertBanner
                label="Apex — Phase 1"
                message="is at 82% of its daily loss limit"
                cta="Review account"
            />

            {/* Top Level Quick Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">

                <GlassPanel className="p-4 flex items-center justify-between">
                    <div>
                        <p className="text-xs text-text-muted mb-1">Win Rate</p>
                        <h3 className="text-xl font-mono text-white">68.5%</h3>
                    </div>
                    <Target className="w-5 h-5 text-[#35D0BA]" />
                </GlassPanel>
                <GlassPanel className="p-4 flex items-center justify-between">
                    <div>
                        <p className="text-xs text-text-muted mb-1">Profit Factor</p>
                        <h3 className="text-xl font-mono text-white">2.4</h3>
                    </div>
                    <TrendingUp className="w-5 h-5 text-[#4FB77D]" />
                </GlassPanel>
                <GlassPanel className="p-4 flex items-center justify-between">
                    <div>
                        <p className="text-xs text-text-muted mb-1">Weekly PnL</p>
                        <h3 className="text-xl font-mono text-[#4FB77D]">+$1,240</h3>
                    </div>
                    <Activity className="w-5 h-5 text-white/50" />
                </GlassPanel>
                <GlassPanel className="p-4 flex items-center justify-between">
                    <div>
                        <p className="text-xs text-text-muted mb-1">Rule Breaches</p>
                        <h3 className="text-xl font-mono text-[#E8A33D]">2</h3>
                    </div>
                    <AlertCircle className="w-5 h-5 text-[#E8A33D]" />
                </GlassPanel>
            </div>

            {/* Middle Section: Chart and TDS */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <GlassPanel className="lg:col-span-2 p-5 flex flex-col h-[400px]">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-lg font-display text-white">Equity Curve</h2>
                        <select className="bg-[#12151A] border border-glass-border text-text-muted rounded-md px-3 py-1 text-sm focus:outline-none">
                            <option>All Accounts</option>
                            <option>FTMO</option>
                        </select>
                    </div>
                    <div className="flex-1 min-h-0">
                        <MultiEquityChart
                            series={mockAccounts}
                            yAxisFormat="currency"
                        />
                    </div>
                </GlassPanel>
                
                <GlassPanel className="lg:col-span-1 p-5 flex flex-col items-center justify-center relative overflow-hidden h-[400px]">
                     {/* Decorative background glow for TDS */}
                     <div className="absolute inset-0 bg-gradient-to-b from-[#35D0BA]/10 to-transparent pointer-events-none" />
                     <h2 className="text-lg font-display text-white mb-6 relative z-10 w-full text-center">Discipline Score</h2>
                     <div className="-mt-8 scale-90 relative z-10">
                        <TdsScoreCard score={85} headline="On track" subtext="You are following your edge."/>
                     </div>
                </GlassPanel>
            </div>

            {/* Bottom Section: AI Insights and Trades */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <GlassPanel className="lg:col-span-1 p-5 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Sparkles className="w-12 h-12 text-[#35D0BA]" />
                    </div>
                    <h2 className="text-lg font-display text-white mb-4 flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-[#35D0BA]" />
                        Kovane AI Insights
                    </h2>
                    <ul className="space-y-4 text-sm text-text-muted relative z-10">
                        <li className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#4FB77D] mt-1.5 shrink-0" />
                            <p>You have a <strong>75% win rate</strong> on Trend Continuation setups. Consider sizing up.</p>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#E8A33D] mt-1.5 shrink-0" />
                            <p>Your recent losses in Apex Phase 1 occurred during Asian session chop.</p>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-white/30 mt-1.5 shrink-0" />
                            <p>Average hold time is 45m. Trades held longer than 2h show declining R-multiple.</p>
                        </li>
                    </ul>
                    <button className="mt-6 text-sm text-[#35D0BA] flex items-center gap-1 hover:text-[#1D7A8C] transition-colors">
                        View full analysis <ArrowRight className="w-3 h-3" />
                    </button>
                </GlassPanel>

                <div className="lg:col-span-2">
                    <div className="mb-4 flex justify-between items-center">
                        <h2 className="text-lg font-display text-white">Recent Trades</h2>
                        <div className="flex items-center gap-3">
                            <AddManualTradeButton buttonText="Log Trade" variant="glass" />
                            <Link href="/journal" className="text-sm text-text-muted hover:text-white transition-colors flex items-center gap-1">
                                View Journal <ArrowRight className="w-3 h-3" />
                            </Link>
                        </div>
                    </div>
                    <GlassPanel className="overflow-hidden">
                        <TradeLogTable trades={recentTrades}/>
                    </GlassPanel>
                </div>
            </div>
        </div>
    );
}
