"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useRouter, useParams } from "next/navigation";
import { GlassPanel } from "@/components/usages/GlassPanel";
import { ArrowLeft, Eye, Edit2, Trash2 } from "lucide-react";
import { type Account, formatBalance } from "@/lib/types/account";
import { type Trade } from "@/lib/types/trade";
import { EquityChart } from "@/components/accounts/equity-chart";
import { TradeHistoryList } from "@/components/accounts/trade-history-list";
import { RenameAccountModal } from "@/components/accounts/rename-account-modal";
import { DeleteAccountConfirmModal } from "@/components/accounts/delete-account-confirm-modal";

export default function AccountDetailPage() {
    const router = useRouter();
    const params = useParams();
    const accountId = params.id as string;

    const [account, setAccount] = useState<Account | null>(null);
    const [trades, setTrades] = useState<Trade[]>([]);
    const [ruleTemplate, setRuleTemplate] = useState<{ max_drawdown: number; daily_loss_limit: number; profit_target: number } | null>(null);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState<string | null>(null);

    const [showPassword, setShowPassword] = useState(false);
    const [password, setPassword] = useState<string | null>(null);
    const [revealing, setRevealing] = useState(false);
    const [revealError, setRevealError] = useState('');

    const [isRenaming, setIsRenaming] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    const fetchData = useCallback(async () => {
        setLoading(true);
        setLoadError(null);
        try {
            const [accountRes, tradesRes, ruleRes] = await Promise.all([
                fetch(`/api/accounts/${accountId}`),
                fetch(`/api/trades?account_id=${accountId}`),
                fetch(`/api/rule-templates?account_id=${accountId}`),
            ]);
            const accountResult = await accountRes.json();
            const tradesResult = await tradesRes.json();
            const ruleResult = await ruleRes.json();

            if (!accountRes.ok) {
                setLoadError(accountResult.error ?? 'Failed to load account');
                setLoading(false);
                return;
            }

            setAccount(accountResult.account);
            setTrades(tradesRes.ok ? tradesResult.trades : []);
            // No rule_template is a completely normal state (not every
            // account has rules set) — null just means the metrics/chart
            // thresholds below don't render, not an error.
            setRuleTemplate(ruleRes.ok ? ruleResult.rule_template : null);
        } catch (err) {
            console.error('[AccountDetailPage] fetch failed:', err);
            setLoadError('Network error — check your connection');
        }
        setLoading(false);
    }, [accountId]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    async function handleReveal() {
        setRevealing(true);
        setRevealError('');
        try {
            const res = await fetch(`/api/accounts/${accountId}/reveal-password`, { method: 'POST' });
            const result = await res.json();
            if (!res.ok) {
                setRevealError(result.error ?? 'Could not reveal password');
                setRevealing(false);
                return;
            }
            setPassword(result.password ?? null);
            setShowPassword(true);
        } catch (err) {
            console.error('[AccountDetailPage] reveal failed:', err);
            setRevealError('Network error — try again');
        }
        setRevealing(false);
    }

    if (loading) {
        return <p className="text-text-muted text-sm pt-8 max-w-4xl mx-auto">Loading account...</p>;
    }

    if (loadError || !account) {
        return (
            <div className="max-w-4xl mx-auto pt-8">
                <div className="rounded-lg bg-red-500/10 border border-red-500/20 px-4 py-3 text-sm text-red-400">
                    {loadError ?? 'Account not found'}
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6 pb-12 w-full pt-4 max-w-4xl mx-auto">
            <button
                onClick={() => router.push('/accounts')}
                className="flex items-center gap-2 text-text-muted hover:text-white transition-colors text-sm"
            >
                <ArrowLeft className="w-4 h-4" />
                Back to Accounts
            </button>

            <GlassPanel className="p-6">
                <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-[#35D0BA]/10 border border-[#35D0BA]/30 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(53,208,186,0.15)]">
                        <span className="font-display text-2xl text-[#35D0BA] font-bold">{account.broker_name[0]}</span>
                    </div>
                    <div className="flex-1">
                        <h1 className="text-2xl font-display text-white">{account.nickname || account.broker_name}</h1>
                        <p className="text-sm text-text-muted mt-1">
                            {account.broker_name} • {formatBalance(account.initial_balance, account.currency)} • <span className="capitalize">{account.type}</span>
                        </p>
                    </div>
                </div>

                {(account.server || account.platform_login || account.platform) && (
                    <div className="flex flex-wrap gap-x-6 gap-y-1 mt-4 pt-4 border-t border-glass-border text-[11px] uppercase tracking-wider text-text-dim">
                        {account.platform && <span>Platform: <span className="text-text-muted">{account.platform}</span></span>}
                        {account.server && <span>Server: <span className="text-text-muted">{account.server}</span></span>}
                        {account.platform_login && <span>Login: <span className="text-text-muted">{account.platform_login}</span></span>}
                        <span className="flex items-center gap-1.5">
                            Password:{' '}
                            {showPassword ? (
                                <span className="text-text-muted normal-case tracking-normal">{password ?? 'None saved'}</span>
                            ) : (
                                <button
                                    onClick={handleReveal}
                                    disabled={revealing}
                                    className="text-[#35D0BA] hover:text-[#1D7A8C] normal-case tracking-normal flex items-center gap-1 disabled:opacity-50"
                                >
                                    <Eye className="w-3 h-3" /> {revealing ? 'Revealing...' : 'Reveal'}
                                </button>
                            )}
                        </span>
                    </div>
                )}
                {revealError && <p className="text-xs text-[#E8A33D] mt-2">{revealError}</p>}
            </GlassPanel>

            {(() => {
                const closedTrades = trades.filter((t) => t.closed_at && t.pnl_amount != null);
                const totalPnl = closedTrades.reduce((sum, t) => sum + (t.pnl_amount ?? 0), 0);
                const wins = closedTrades.filter((t) => (t.pnl_amount ?? 0) > 0).length;
                const winRate = closedTrades.length > 0 ? ((wins / closedTrades.length) * 100).toFixed(1) : '0.0';

                return (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        <GlassPanel className="p-4">
                            <div className="text-xs text-text-muted font-mono mb-1">Total Account PnL</div>
                            <div className={`text-xl font-mono font-bold ${totalPnl >= 0 ? 'text-[#4FB77D]' : 'text-red-400'}`}>
                                {totalPnl >= 0 ? '+' : ''}${totalPnl.toLocaleString()}
                            </div>
                        </GlassPanel>
                        <GlassPanel className="p-4">
                            <div className="text-xs text-text-muted font-mono mb-1">Win Rate</div>
                            <div className="text-xl font-mono font-bold text-white">{winRate}%</div>
                        </GlassPanel>
                        {/* Daily Loss Limit shown as a real number here, deliberately NOT
                            as a line on the equity chart — it's a per-day reset rule, not
                            a running account-level floor, so a flat line would misrepresent it. */}
                        {ruleTemplate && (
                            <GlassPanel className="p-4">
                                <div className="text-xs text-text-muted font-mono mb-1">Daily Loss Limit</div>
                                <div className="text-xl font-mono font-bold text-[#E8A33D]">${ruleTemplate.daily_loss_limit.toLocaleString()}</div>
                            </GlassPanel>
                        )}
                        {ruleTemplate && (
                            <GlassPanel className="p-4">
                                <div className="text-xs text-text-muted font-mono mb-1">Profit Target Floor</div>
                                <div className="text-xl font-mono font-bold text-[#35D0BA]">${(account.initial_balance + ruleTemplate.profit_target).toLocaleString()}</div>
                            </GlassPanel>
                        )}
                    </div>
                );
            })()}

            <div>
                <h2 className="text-lg font-display text-white mb-3">Equity{ruleTemplate ? ' & Rule Thresholds' : ''}</h2>
                <EquityChart
                    initialBalance={account.initial_balance}
                    trades={trades}
                    maxDrawdown={ruleTemplate?.max_drawdown}
                    profitTarget={ruleTemplate?.profit_target}
                />
            </div>

            <div>
                <h2 className="text-lg font-display text-white mb-3">Trade History</h2>
                <TradeHistoryList trades={trades} />
            </div>

            <GlassPanel className="p-6">
                <h2 className="text-lg font-display text-white mb-4">Settings</h2>
                <div className="flex gap-3">
                    <button
                        onClick={() => setIsRenaming(true)}
                        className="flex items-center gap-2 bg-white/5 border border-glass-border hover:bg-white/10 text-white px-4 py-2.5 rounded-lg font-medium transition-colors"
                    >
                        <Edit2 className="w-4 h-4" />
                        Rename
                    </button>
                    <button
                        onClick={() => setIsDeleting(true)}
                        className="flex items-center gap-2 bg-red-500/10 border border-red-500/20 hover:bg-red-500/20 text-red-400 px-4 py-2.5 rounded-lg font-medium transition-colors"
                    >
                        <Trash2 className="w-4 h-4" />
                        Remove
                    </button>
                </div>
            </GlassPanel>

            {isRenaming && (
                <RenameAccountModal
                    accountId={account.id}
                    currentNickname={account.nickname || account.broker_name}
                    onClose={() => setIsRenaming(false)}
                    onRenamed={(newNickname) => {
                        setAccount({ ...account, nickname: newNickname });
                        setIsRenaming(false);
                    }}
                />
            )}

            {isDeleting && (
                <DeleteAccountConfirmModal
                    accountId={account.id}
                    accountName={account.nickname || account.broker_name}
                    onClose={() => setIsDeleting(false)}
                    onDeleted={() => router.push('/accounts')}
                />
            )}
        </div>
    );
}