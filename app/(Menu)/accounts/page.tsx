"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { GlassPanel } from "@/components/usages/GlassPanel";
import { Plus } from "lucide-react";
import { type Account, formatBalance, timeAgo } from "@/lib/types/account";
import { AddAccountModal } from "@/components/accounts/add-account-modal";

export default function AccountsPage() {
    const router = useRouter();
    const [accounts, setAccounts] = useState<Account[]>([]);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState<string | null>(null);

    const [isAddingAccount, setIsAddingAccount] = useState(false);

    const fetchAccounts = useCallback(async () => {
        setLoading(true);
        setLoadError(null);
        try {
            const res = await fetch('/api/accounts');
            const result = await res.json();
            if (!res.ok) {
                setLoadError(result.error ?? 'Failed to load accounts');
                setLoading(false);
                return;
            }
            setAccounts(result.accounts);
        } catch (err) {
            console.error('[AccountsPage] fetch failed:', err);
            setLoadError('Network error — check your connection');
        }
        setLoading(false);
    }, []);

    useEffect(() => {
        fetchAccounts();
    }, [fetchAccounts]);

    const handleCloseAddModal = () => {
        setIsAddingAccount(false);
    };

    const handleAccountCreated = () => {
        setIsAddingAccount(false);
        fetchAccounts(); // pulls the real new account in, replacing nothing fake
    };

    return (
        <div className="space-y-6 pb-12 w-full pt-4 max-w-7xl mx-auto">
            <header className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-display text-white">Accounts</h1>
                    <p className="text-text-muted mt-1">Manage your connected brokerage and prop firm accounts.</p>
                </div>
                <button
                    onClick={() => setIsAddingAccount(true)}
                    className="flex items-center gap-2 bg-[#35D0BA] text-[#0A0B0D] px-5 py-2.5 rounded-lg font-medium hover:bg-[#1D7A8C] hover:text-white transition-colors"
                >
                    <Plus className="w-5 h-5" />
                    Add Account
                </button>
            </header>

            {loading && (
                <p className="text-text-muted text-sm">Loading accounts...</p>
            )}

            {loadError && (
                <div className="rounded-lg bg-red-500/10 border border-red-500/20 px-4 py-3 text-sm text-red-400">
                    {loadError}
                </div>
            )}

            {!loading && !loadError && accounts.length === 0 && (
                <GlassPanel className="p-8 text-center">
                    <p className="text-text-muted">No accounts yet — add your first one to get started.</p>
                </GlassPanel>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {accounts.map((account) => (
                    <GlassPanel
                        key={account.id}
                        className="p-6 flex items-center justify-between group cursor-pointer hover:border-[#35D0BA]/30 transition-all transform hover:-translate-y-1"
                        onClick={() => router.push(`/accounts/${account.id}`)}
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-white/5 border border-glass-border flex items-center justify-center shrink-0 group-hover:bg-[#35D0BA]/10 transition-colors">
                                <span className="font-display text-lg text-white font-bold group-hover:text-[#35D0BA]">{account.broker_name[0]}</span>
                            </div>
                            <div>
                                <h3 className="text-lg font-medium text-white">{account.nickname || account.broker_name}</h3>
                                <div className="flex items-center gap-2 text-sm mt-1">
                                    <span className="text-white font-mono">{formatBalance(account.initial_balance, account.currency)}</span>
                                    <span className="text-text-dim">•</span>
                                    <span className="text-text-muted">{account.broker_name}</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col items-end">
                            <span className="text-xs text-text-dim">Sync: {timeAgo(account.last_synced_at)}</span>
                        </div>
                    </GlassPanel>
                ))}
            </div>

            {isAddingAccount && (
                <AddAccountModal onClose={handleCloseAddModal} onCreated={handleAccountCreated} />
            )}
        </div>
    );
}