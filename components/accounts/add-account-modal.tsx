// components/accounts/add-account-modal.tsx
'use client';

import { useState } from 'react';
import { GlassPanel } from '@/components/usages/GlassPanel';
import { Plus, X } from 'lucide-react';
import { type Account } from '@/lib/types/account';

type FieldErrors = Record<string, string[]>;
type Step = 'account' | 'rules';

const ACCOUNT_TYPE_TABS: { value: Account['type']; label: string }[] = [
    { value: 'challenge', label: 'Challenge' },
    { value: 'funded', label: 'Funded' },
    { value: 'personal', label: 'Live' },
];

// Matches PROP_FIRM_TYPES in app/api/rule-templates/route.ts — keep these
// in sync. Decides whether the rules step even shows a consistency_score
// field at all.
const PROP_FIRM_TYPES: Account['type'][] = ['challenge', 'funded'];

export function AddAccountModal({ onClose, onCreated }: { onClose: () => void; onCreated: () => void }) {
    const [step, setStep] = useState<Step>('account');
    const [type, setType] = useState<Account['type']>('challenge');
    const [submitting, setSubmitting] = useState(false);
    const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
    const [formError, setFormError] = useState('');

    // Set once step 1 succeeds — step 2 needs the real account id to link
    // the rules to it, and reads `type` (already in state above) to decide
    // whether to show consistency_score.
    const [createdAccountId, setCreatedAccountId] = useState<string | null>(null);

    const isPropFirm = PROP_FIRM_TYPES.includes(type);

    async function handleAccountSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setSubmitting(true);
        setFieldErrors({});
        setFormError('');

        const formData = new FormData(e.currentTarget);
        const platform = formData.get('platform') as string;
        const server = formData.get('server') as string;
        const platformLogin = formData.get('platform_login') as string;
        const platformPassword = formData.get('platform_password') as string;
        const currency = formData.get('currency') as string;

        const payload = {
            type,
            broker_name: formData.get('broker_name') as string,
            nickname: (formData.get('nickname') as string) || null,
            initial_balance: Number(formData.get('initial_balance')),
            ...(platform ? { platform } : {}),
            ...(server ? { server } : {}),
            ...(platformLogin ? { platform_login: platformLogin } : {}),
            ...(platformPassword ? { platform_password: platformPassword } : {}),
            ...(currency ? { currency } : {}),
        };

        try {
            const res = await fetch('/api/accounts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });
            const result = await res.json();

            if (!res.ok) {
                setFormError(result.error ?? 'Something went wrong');
                if (result.details) setFieldErrors(result.details);
                setSubmitting(false);
                return;
            }

            // Account created — move straight into the rules step for THIS
            // account, instead of closing. onCreated() (which refreshes the
            // parent's list) only fires once rules are ALSO saved, below.
            setCreatedAccountId(result.account.id);
            setStep('rules');
            setSubmitting(false);
        } catch (err) {
            console.error('[AddAccountModal] account creation failed:', err);
            setFormError('Network error — check your connection and try again');
            setSubmitting(false);
        }
    }

    async function handleRulesSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (!createdAccountId) return; // guards against a stray render
        setSubmitting(true);
        setFieldErrors({});
        setFormError('');

        const formData = new FormData(e.currentTarget);
        const consistencyScore = formData.get('consistency_score') as string;
        const firmName = formData.get('firm_name') as string;
        const minTradingDays = formData.get('min_trading_days') as string;

        const payload = {
            account_id: createdAccountId,
            max_drawdown: Number(formData.get('max_drawdown')),
            daily_loss_limit: Number(formData.get('daily_loss_limit')),
            profit_target: Number(formData.get('profit_target')),
            ...(firmName ? { firm_name: firmName } : {}),
            ...(minTradingDays ? { min_trading_days: Number(minTradingDays) } : {}),
            // Only send consistency_score for prop-firm types — the personal
            // account schema on the server doesn't have this field at all, so
            // sending it would fail .strict() validation.
            ...(isPropFirm && consistencyScore ? { consistency_score: Number(consistencyScore) } : {}),
        };

        try {
            const res = await fetch('/api/rule-templates', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });
            const result = await res.json();

            if (!res.ok) {
                setFormError(result.error ?? 'Something went wrong');
                if (result.details) setFieldErrors(result.details);
                setSubmitting(false);
                return;
            }

            onCreated(); // NOW the parent refreshes — account + rules both exist
        } catch (err) {
            console.error('[AddAccountModal] rule template creation failed:', err);
            setFormError('Network error — check your connection and try again');
            setSubmitting(false);
        }
    }

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" onClick={onClose} />

            <GlassPanel className="relative z-10 w-full max-w-lg max-h-[85vh] flex flex-col p-6 sm:p-8 bg-[#0A0B0D]/95 border-[#35D0BA]/20 shadow-2xl overflow-hidden">
                <button
                    className="absolute top-4 right-4 z-20 text-text-muted hover:text-white transition-colors p-1 bg-white/5 rounded-full hover:bg-white/10"
                    onClick={onClose}
                >
                    <X className="w-5 h-5" />
                </button>

                <div className="flex-shrink-0">
                    <h2 className="text-2xl font-display text-white mb-1">
                        {step === 'account' ? 'Connect New Account' : 'Set Account Rules'}
                    </h2>
                    <p className="text-xs text-text-dim mb-4">
                        {step === 'account' ? 'Step 1 of 2' : 'Step 2 of 2 — almost done'}
                    </p>

                    {formError && (
                        <div className="mb-4 rounded-lg bg-red-500/10 border border-red-500/20 px-4 py-2 text-sm text-red-400">
                            {formError}
                        </div>
                    )}
                </div>

                {step === 'account' && (
                    <div className="flex-1 overflow-y-auto pr-1">
                        <p className="text-sm text-text-muted mb-4">
                            Server, login, and password are for your own reference only — Kovane doesn&apos;t connect to your broker automatically.
                        </p>

                        <div className="flex mb-4 bg-[#12151A] border border-glass-border rounded-lg p-1">
                            {ACCOUNT_TYPE_TABS.map((tab) => (
                                <button
                                    key={tab.value}
                                    type="button"
                                    onClick={() => setType(tab.value)}
                                    className={`flex-1 py-2 rounded-md text-sm font-medium transition-colors ${
                                        type === tab.value ? 'bg-[#35D0BA] text-[#0A0B0D]' : 'text-text-muted hover:text-white'
                                    }`}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>

                        <form className="space-y-4" onSubmit={handleAccountSubmit}>
                            <div>
                                <label className="block text-xs text-text-muted uppercase tracking-wider mb-1.5">Broker</label>
                                <input
                                    name="broker_name"
                                    type="text"
                                    required
                                    placeholder="e.g. FTMO, MyFundedFX"
                                    className="w-full bg-[#12151A] border border-glass-border text-sm rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#35D0BA] transition-colors"
                                />
                                {fieldErrors.broker_name && (
                                    <p className="text-xs text-[#E8A33D] mt-1">{fieldErrors.broker_name[0]}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-xs text-text-muted uppercase tracking-wider mb-1.5">Account Name</label>
                                <input
                                    name="nickname"
                                    type="text"
                                    placeholder="e.g. FTMO — Phase 2"
                                    className="w-full bg-[#12151A] border border-glass-border text-sm rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#35D0BA] transition-colors"
                                />
                                {fieldErrors.nickname && (
                                    <p className="text-xs text-[#E8A33D] mt-1">{fieldErrors.nickname[0]}</p>
                                )}
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs text-text-muted uppercase tracking-wider mb-1.5">Server</label>
                                    <input
                                        name="server"
                                        type="text"
                                        placeholder="Broker-Server"
                                        className="w-full bg-[#12151A] border border-glass-border text-sm rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#35D0BA] transition-colors"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs text-text-muted uppercase tracking-wider mb-1.5">Platform</label>
                                    <input
                                        name="platform"
                                        type="text"
                                        placeholder="e.g. MetaTrader 5"
                                        className="w-full bg-[#12151A] border border-glass-border text-sm rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#35D0BA] transition-colors"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs text-text-muted uppercase tracking-wider mb-1.5">Login ID</label>
                                    <input
                                        name="platform_login"
                                        type="text"
                                        placeholder="Account Number"
                                        className="w-full bg-[#12151A] border border-glass-border text-sm rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#35D0BA] transition-colors"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs text-text-muted uppercase tracking-wider mb-1.5">Password</label>
                                    <input
                                        name="platform_password"
                                        type="password"
                                        placeholder="••••••••"
                                        className="w-full bg-[#12151A] border border-glass-border text-sm rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#35D0BA] transition-colors"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs text-text-muted uppercase tracking-wider mb-1.5">Initial Balance</label>
                                    <input
                                        name="initial_balance"
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        required
                                        placeholder="100000"
                                        className="w-full bg-[#12151A] border border-glass-border text-sm rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#35D0BA] transition-colors"
                                    />
                                    {fieldErrors.initial_balance && (
                                        <p className="text-xs text-[#E8A33D] mt-1">{fieldErrors.initial_balance[0]}</p>
                                    )}
                                </div>
                                <div>
                                    <label className="block text-xs text-text-muted uppercase tracking-wider mb-1.5">Currency</label>
                                    <input
                                        name="currency"
                                        type="text"
                                        maxLength={3}
                                        placeholder="USD"
                                        className="w-full bg-[#12151A] border border-glass-border text-sm rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#35D0BA] transition-colors uppercase"
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={submitting}
                                className="w-full mt-4 flex items-center justify-center gap-2 bg-[#35D0BA] text-[#0A0B0D] px-5 py-3 rounded-lg font-medium hover:bg-[#1D7A8C] hover:text-white transition-colors disabled:opacity-50"
                            >
                                {submitting ? 'Connecting...' : 'Continue to rules'}
                            </button>
                        </form>
                    </div>
                )}

                {step === 'rules' && createdAccountId && (
                    <div className="flex-1 overflow-y-auto pr-1">
                        <form className="space-y-4" onSubmit={handleRulesSubmit}>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs text-text-muted uppercase tracking-wider mb-1.5">Max Drawdown</label>
                                    <input
                                        name="max_drawdown"
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        required
                                        placeholder="10000"
                                        className="w-full bg-[#12151A] border border-glass-border text-sm rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#35D0BA] transition-colors"
                                    />
                                    {fieldErrors.max_drawdown && (
                                        <p className="text-xs text-[#E8A33D] mt-1">{fieldErrors.max_drawdown[0]}</p>
                                    )}
                                </div>
                                <div>
                                    <label className="block text-xs text-text-muted uppercase tracking-wider mb-1.5">Daily Drawdown</label>
                                    <input
                                        name="daily_loss_limit"
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        required
                                        placeholder="5000"
                                        className="w-full bg-[#12151A] border border-glass-border text-sm rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#35D0BA] transition-colors"
                                    />
                                    {fieldErrors.daily_loss_limit && (
                                        <p className="text-xs text-[#E8A33D] mt-1">{fieldErrors.daily_loss_limit[0]}</p>
                                    )}
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs text-text-muted uppercase tracking-wider mb-1.5">Profit Target</label>
                                <input
                                    name="profit_target"
                                    type="number"
                                    step="0.01"
                                    min="0"
                                    required
                                    placeholder="10000"
                                    className="w-full bg-[#12151A] border border-glass-border text-sm rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#35D0BA] transition-colors"
                                />
                                {fieldErrors.profit_target && (
                                    <p className="text-xs text-[#E8A33D] mt-1">{fieldErrors.profit_target[0]}</p>
                                )}
                            </div>

                            {isPropFirm && (
                                <div>
                                    <label className="block text-xs text-text-muted uppercase tracking-wider mb-1.5">
                                        Consistency Score <span className="normal-case text-text-dim">(optional)</span>
                                    </label>
                                    <input
                                        name="consistency_score"
                                        type="number"
                                        step="1"
                                        min="0"
                                        max="100"
                                        placeholder="0–100"
                                        className="w-full bg-[#12151A] border border-glass-border text-sm rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#35D0BA] transition-colors"
                                    />
                                    {fieldErrors.consistency_score && (
                                        <p className="text-xs text-[#E8A33D] mt-1">{fieldErrors.consistency_score[0]}</p>
                                    )}
                                </div>
                            )}

                            <div>
                                <label className="block text-xs text-text-muted uppercase tracking-wider mb-1.5">
                                    Rule set label <span className="normal-case text-text-dim">(optional)</span>
                                </label>
                                <input
                                    name="firm_name"
                                    type="text"
                                    placeholder="e.g. My FTMO Challenge Rules"
                                    className="w-full bg-[#12151A] border border-glass-border text-sm rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#35D0BA] transition-colors"
                                />
                            </div>

                            <div>
                                <label className="block text-xs text-text-muted uppercase tracking-wider mb-1.5">
                                    Min Trading Days <span className="normal-case text-text-dim">(optional)</span>
                                </label>
                                <input
                                    name="min_trading_days"
                                    type="number"
                                    step="1"
                                    min="0"
                                    placeholder="e.g. 5"
                                    className="w-full bg-[#12151A] border border-glass-border text-sm rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#35D0BA] transition-colors"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={submitting}
                                className="w-full mt-4 flex items-center justify-center gap-2 bg-[#35D0BA] text-[#0A0B0D] px-5 py-3 rounded-lg font-medium hover:bg-[#1D7A8C] hover:text-white transition-colors disabled:opacity-50"
                            >
                                <Plus className="w-5 h-5" />
                                {submitting ? 'Saving...' : 'Save rules'}
                            </button>
                        </form>
                    </div>
                )}
            </GlassPanel>
        </div>
    );
}