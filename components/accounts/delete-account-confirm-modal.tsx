// components/accounts/delete-account-confirm-modal.tsx
'use client';

import { useState } from 'react';
import { GlassPanel } from '@/components/usages/GlassPanel';
import { X, AlertTriangle } from 'lucide-react';

export function DeleteAccountConfirmModal({
                                              accountId,
                                              accountName,
                                              onClose,
                                              onDeleted,
                                          }: {
    accountId: string;
    accountName: string;
    onClose: () => void;
    onDeleted: () => void;
}) {
    const [confirmText, setConfirmText] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');

    // Exact match required, case-sensitive — this is a deliberate friction
    // point. A checkbox is too easy to click without reading; typing the
    // real name forces the user to actually see what they're about to lose.
    const canDelete = confirmText === accountName;

    async function handleDelete() {
        if (!canDelete) return;
        setSubmitting(true);
        setError('');

        try {
            const res = await fetch(`/api/accounts/${accountId}`, { method: 'DELETE' });

            if (!res.ok) {
                const result = await res.json();
                setError(result.error ?? 'Something went wrong');
                setSubmitting(false);
                return;
            }

            onDeleted();
        } catch (err) {
            console.error('[DeleteAccountConfirmModal] request failed:', err);
            setError('Network error — check your connection and try again');
            setSubmitting(false);
        }
    }

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

            <GlassPanel className="relative z-10 w-full max-w-sm p-6 bg-[#0A0B0D]/95 border-red-500/20 shadow-2xl">
                <button
                    className="absolute top-4 right-4 text-text-muted hover:text-white transition-colors p-1 bg-white/5 rounded-full hover:bg-white/10"
                    onClick={onClose}
                >
                    <X className="w-5 h-5" />
                </button>

                <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle className="w-5 h-5 text-red-400" />
                    <h2 className="text-xl font-display text-white">Remove Account</h2>
                </div>
                <p className="text-sm text-text-muted mb-4">
                    This permanently deletes <span className="text-white font-medium">{accountName}</span> and every
                    trade, reflection, and rule set tied to it. This cannot be undone.
                </p>

                {error && (
                    <div className="mb-4 rounded-lg bg-red-500/10 border border-red-500/20 px-4 py-2.5 text-sm text-red-400">
                        {error}
                    </div>
                )}

                <label className="block text-xs text-text-muted uppercase tracking-wider mb-2">
                    Type <span className="text-white">{accountName}</span> to confirm
                </label>
                <input
                    value={confirmText}
                    onChange={(e) => setConfirmText(e.target.value)}
                    type="text"
                    autoFocus
                    className="w-full bg-[#12151A] border border-glass-border text-sm rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-400/50 transition-colors mb-4"
                />

                <button
                    onClick={handleDelete}
                    disabled={!canDelete || submitting}
                    className="w-full bg-red-500 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-red-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                    {submitting ? 'Removing...' : 'Remove this account'}
                </button>
            </GlassPanel>
        </div>
    );
}