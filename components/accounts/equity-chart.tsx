// components/accounts/equity-chart.tsx
'use client';

import { type Trade } from '@/lib/types/trade';

export function EquityChart({ initialBalance, trades }: { initialBalance: number; trades: Trade[] }) {
    // Only closed trades with a real pnl_amount count toward the curve —
    // an open trade or one where the user hasn't entered pnl_amount yet
    // can't contribute to a REALIZED equity number without making one up.
    const closedTrades = trades
        .filter((t) => t.closed_at && t.pnl_amount != null)
        .sort((a, b) => new Date(a.closed_at!).getTime() - new Date(b.closed_at!).getTime());

    if (closedTrades.length === 0) {
        return (
            <div className="rounded-lg border border-glass-border bg-white/5 p-8 text-center">
                <p className="text-text-muted text-sm">
                    No closed trades with a recorded P&amp;L yet — the equity curve fills in as trades close.
                </p>
            </div>
        );
    }

    // Build cumulative equity points, starting from initial_balance.
    let running = initialBalance;
    const points = [{ label: 'Start', equity: running }];
    for (const t of closedTrades) {
        running += t.pnl_amount!;
        points.push({ label: t.symbol, equity: running });
    }

    const values = points.map((p) => p.equity);
    const min = Math.min(...values);
    const max = Math.max(...values);
    const range = max - min || 1; // avoid divide-by-zero if every point is identical

    const width = 600;
    const height = 200;
    const padding = 20;

    const coords = points.map((p, i) => {
        const x = padding + (i / (points.length - 1)) * (width - padding * 2);
        const y = height - padding - ((p.equity - min) / range) * (height - padding * 2);
        return { x, y, equity: p.equity };
    });

    const pathD = coords.map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x} ${c.y}`).join(' ');
    const isUp = running >= initialBalance;

    return (
        <div className="rounded-lg border border-glass-border bg-white/5 p-4">
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto" preserveAspectRatio="none">
                <path
                    d={pathD}
                    fill="none"
                    stroke={isUp ? '#4FB77D' : '#E8555A'}
                    strokeWidth="2"
                    vectorEffect="non-scaling-stroke"
                />
                {coords.map((c, i) => (
                    <circle key={i} cx={c.x} cy={c.y} r="2.5" fill={isUp ? '#4FB77D' : '#E8555A'} />
                ))}
            </svg>
            <div className="flex justify-between mt-2 text-xs text-text-dim">
                <span>Start: ${initialBalance.toLocaleString()}</span>
                <span className={isUp ? 'text-[#4FB77D]' : 'text-[#E8555A]'}>
          Current: ${running.toLocaleString()}
        </span>
            </div>
        </div>
    );
}