// components/accounts/equity-chart.tsx
'use client';

import { type Trade } from '@/lib/types/trade';

export function EquityChart({
                                initialBalance,
                                trades,
                                maxDrawdown,
                                profitTarget,
                            }: {
    initialBalance: number;
    trades: Trade[];
    // Both are raw rule values from rule_templates (a dollar AMOUNT of
    // allowed drawdown / target gain) — the chart converts them into
    // actual equity levels itself. Omit either (or both) when the
    // account has no rule_template set; no fabricated thresholds are
    // ever drawn.
    maxDrawdown?: number | null;
    profitTarget?: number | null;
}) {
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

    // Threshold LEVELS (not raw rule amounts) — a max drawdown of $10,000
    // means the account fails if equity drops to (initialBalance -
    // $10,000); a profit target of $5,000 means success at (initialBalance
    // + $5,000). These are genuine fixed account-level thresholds, unlike
    // a daily loss limit, which resets every day and can't honestly be
    // drawn as one flat line on a multi-day curve — that one stays out of
    // this chart entirely and belongs in a plain metrics card instead.
    const maxDrawdownLevel = maxDrawdown != null ? initialBalance - maxDrawdown : null;
    const profitTargetLevel = profitTarget != null ? initialBalance + profitTarget : null;

    const values = [
        ...points.map((p) => p.equity),
        ...(maxDrawdownLevel != null ? [maxDrawdownLevel] : []),
        ...(profitTargetLevel != null ? [profitTargetLevel] : []),
    ];
    const min = Math.min(...values);
    const max = Math.max(...values);
    const range = max - min || 1; // avoid divide-by-zero if every point is identical

    const width = 600;
    const height = 200;
    const padding = 20;

    const yFor = (equity: number) => height - padding - ((equity - min) / range) * (height - padding * 2);

    const coords = points.map((p, i) => {
        const x = padding + (i / (points.length - 1)) * (width - padding * 2);
        return { x, y: yFor(p.equity), equity: p.equity };
    });

    const pathD = coords.map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x} ${c.y}`).join(' ');
    const isUp = running >= initialBalance;

    return (
        <div className="rounded-lg border border-glass-border bg-white/5 p-4">
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto" preserveAspectRatio="none">
                {maxDrawdownLevel != null && (
                    <>
                        <line
                            x1={padding} x2={width - padding}
                            y1={yFor(maxDrawdownLevel)} y2={yFor(maxDrawdownLevel)}
                            stroke="#E8555A" strokeWidth="1" strokeDasharray="4 4" vectorEffect="non-scaling-stroke"
                        />
                        <text x={padding} y={yFor(maxDrawdownLevel) - 4} fill="#E8555A" fontSize="9">
                            Max Drawdown Floor
                        </text>
                    </>
                )}
                {profitTargetLevel != null && (
                    <>
                        <line
                            x1={padding} x2={width - padding}
                            y1={yFor(profitTargetLevel)} y2={yFor(profitTargetLevel)}
                            stroke="#35D0BA" strokeWidth="1" strokeDasharray="4 4" vectorEffect="non-scaling-stroke"
                        />
                        <text x={padding} y={yFor(profitTargetLevel) - 4} fill="#35D0BA" fontSize="9">
                            Profit Target
                        </text>
                    </>
                )}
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