import TdsScoreCard from "@/components/TDS";
import {GlassPanel} from "@/components/GlassPanel";
import TradeLogTable from "@/components/TradeLogTable";
import QuickActions from "@/components/quickAction";
import WeeklyStatsCard from "@/components/Weekly";
import GreetingHeader from "@/components/Greetings";
import AlertBanner from "@/components/AlertBanner";
import MultiEquityChart from "@/components/equityChart";

export default async function PerformancePage() {
    // Mock data for now since getAccountEquityHistory wasn't imported
    const recentTrades = [
        {date: "Jul 23", account: "FTMO — Phase 2", symbol: "EURUSD", r: 1.8, setup: "Trend continuation", grade: "A"},
        {date: "Jul 23", account: "MyFundedFX", symbol: "XAUUSD", r: -1.0, setup: "Breakout", grade: "B"},
        {date: "Jul 22", account: "Apex — Phase 1", symbol: "NAS100", r: 2.1, setup: "Reversal", grade: "A"},
        {date: "Jul 22", account: "FTMO — Phase 2", symbol: "GBPUSD", r: -0.5, setup: "Liquidity sweep", grade: "C"},
        {date: "Jul 21", account: "Apex — Phase 1", symbol: "US30", r: 1.2, setup: "Order block", grade: "B"},
        {date: "Jul 21", account: "MyFundedFX", symbol: "USDJPY", r: 0.9, setup: "Trend continuation", grade: "A"},
        {date: "Jul 20", account: "FTMO — Phase 2", symbol: "XAUUSD", r: -1.4, setup: "Breakout", grade: "C"},
        {date: "Jul 19", account: "Apex — Phase 1", symbol: "EURUSD", r: 2.6, setup: "Reversal", grade: "A"},
    ];
    
    const statsData = [
        {label: "Trades logged", values: "14"},
        {label: "Rule breaches", values: "1"},
        {label: "Win rate", values: "61%"},
        {label: "Avg R-multiple", values: "1.4R"},
    ];

    const mockAccounts = [
        { name: "FTMO", data: [100000, 101000, 100500, 102000] },
        {name: "GFT",data:[100000,103000,105000,100000]},
        {name: "funding pips" ,data:[100000,100030,105000,110000]}

    ];

    return (
        <div className="px-7 py-6 space-y-6">
            <GreetingHeader name="Hermes" accountsConnected={3} lastSyncedMinutesAgo={2}/>

            <AlertBanner
                label="Apex — Phase 1"
                message="is at 82% of its daily loss limit"
                cta="Review account"
            />

            <div className=" sm:flex-col grid grid-cols-[1.1fr_1.3fr_1fr] gap-4">
                <TdsScoreCard score={35}/>
                <WeeklyStatsCard title="This Week" stats={statsData}/>
                <GlassPanel className="border-glass-border bg-bg-elevated p-6">
                    <QuickActions/>
                </GlassPanel>
            </div>
            <div>
                <MultiEquityChart
                    series={mockAccounts}
                    yAxisFormat="currency"
                    xAxisLabels={mockAccounts[0]?.data.map((_, i) => `${i}`)}
                />
            </div>
            <section>
                <GlassPanel className="border-glass-border bg-bg-elevated">
                    <TradeLogTable trades={recentTrades}/>
                </GlassPanel>
            </section>
        </div>
    );
}
