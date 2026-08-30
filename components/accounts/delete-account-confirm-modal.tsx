// components/accounts/rename-account-modal.tsx
'use client';

import { useState } from 'react';
import { GlassPanel } from '@/components/usages/GlassPanel';
import { X } from 'lucide-react';

export function RenameAccountModal({
                                       accountId,
                                       currentNickname,
                                       onClose,
                                       onRenamed,
                                   }: {
    accountId: string;
    currentNickname: string;
    onClose: () => void;
    onRenamed: (newNickname: string) => void;
}) {
    const [nickname, setNickname] = useState(currentNickname);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setSubmitting(true);
        setError('');

        try {
            const res = await fetch(`/api/accounts/${accountId}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ nickname }),
            });
            const result = await res.json();

            if (!res.ok) {
                setError(result.error ?? 'Something went wrong');
                setSubmitting(false);
                return;
            }

            onRenamed(result.account.nickname);
        } catch (err) {
            console.error('[RenameAccountModal] request failed:', err);
            setError('Network error — check your connection and try again');
            setSubmitting(false);
        }
    }

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

            <GlassPanel className="relative z-10 w-full max-w-sm p-6 bg-[#0A0B0D]/95 border-white/20 shadow-2xl">
                <button
                    className="absolute top-4 right-4 text-text-muted hover:text-white transition-colors p-1 bg-white/5 rounded-full hover:bg-white/10"
                    onClick={onClose}
                >
                    <X className="w-5 h-5" />
                </button>

                <h2 className="text-xl font-display text-white mb-4">Rename Account</h2>

                {error && (
                    <div className="mb-4 rounded-lg bg-red-500/10 border border-red-500/20 px-4 py-2.5 text-sm text-red-400">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <input
                        value={nickname}
                        onChange={(e) => setNickname(e.target.value)}
                        type="text"
                        required
                        autoFocus
                        className="w-full bg-[#12151A] border border-glass-border text-sm rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#35D0BA] transition-colors mb-4"
                    />
                    <button
                        type="submit"
                        disabled={submitting || !nickname.trim()}
                        className="w-full bg-[#35D0BA] text-[#0A0B0D] px-5 py-2.5 rounded-lg font-medium hover:bg-[#1D7A8C] hover:text-white transition-colors disabled:opacity-50"
                    >
                        {submitting ? 'Saving...' : 'Save'}
                    </button>
                </form>
            </GlassPanel>
        </div>
    );
}