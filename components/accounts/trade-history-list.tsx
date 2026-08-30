// components/accounts/trade-history-list.tsx
'use client';

import { type Trade } from '@/lib/types/trade';

function formatDate(iso: string) {
    return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function TradeHistoryList({ trades }: { trades: Trade[] }) {
    if (trades.length === 0) {
        return (
            <div className="rounded-lg border border-glass-border bg-white/5 p-8 text-center">
                <p className="text-text-muted text-sm">No trades logged for this account yet.</p>
            </div>
        );
    }

    // Most recent first — opened_at is the reliable ordering column for
    // both open and closed trades (closed_at is null while a trade's open).
    const sorted = [...trades].sort(
        (a, b) => new Date(b.opened_at).getTime() - new Date(a.opened_at).getTime()
    );

    return (
        <div className="rounded-lg border border-glass-border overflow-hidden">
            <table className="w-full text-sm">
                <thead>
                <tr className="text-left text-xs text-text-dim uppercase tracking-wider bg-white/5">
                    <th className="px-4 py-3">Symbol</th>
                    <th className="px-4 py-3">Direction</th>
                    <th className="px-4 py-3">Opened</th>
                    <th className="px-4 py-3">R</th>
                    <th className="px-4 py-3">P&amp;L</th>
                    <th className="px-4 py-3">Status</th>
                </tr>
                </thead>
                <tbody>
                {sorted.map((trade) => (
                    <tr key={trade.id} className="border-t border-glass-border">
                        <td className="px-4 py-3 text-white font-medium">{trade.symbol}</td>
                        <td className="px-4 py-3 text-text-muted capitalize">{trade.direction}</td>
                        <td className="px-4 py-3 text-text-muted">{formatDate(trade.opened_at)}</td>
                        <td className="px-4 py-3">
                            {trade.r_result != null ? (
                                <span className={trade.r_result >= 0 ? 'text-[#4FB77D]' : 'text-[#E8555A]'}>
                    {trade.r_result >= 0 ? '+' : ''}{trade.r_result.toFixed(2)}R
                  </span>
                            ) : (
                                <span className="text-text-dim">—</span>
                            )}
                        </td>
                        <td className="px-4 py-3">
                            {trade.pnl_amount != null ? (
                                <span className={trade.pnl_amount >= 0 ? 'text-[#4FB77D]' : 'text-[#E8555A]'}>
                    {trade.pnl_amount >= 0 ? '+' : ''}${trade.pnl_amount.toLocaleString()}
                  </span>
                            ) : (
                                <span className="text-text-dim">—</span>
                            )}
                        </td>
                        <td className="px-4 py-3">
                <span
                    className={`text-xs px-2 py-0.5 rounded-full ${
                        trade.closed_at
                            ? 'bg-white/5 text-text-muted'
                            : 'bg-[#35D0BA]/10 text-[#35D0BA]'
                    }`}
                >
                  {trade.closed_at ? 'Closed' : 'Open'}
                </span>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}