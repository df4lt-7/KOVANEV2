'use client';

import {LiquidGlass} from '@/components/GlassPanel';

interface NewTradeModalProps {
    open: boolean;
    onClose: () => void;
}

export function NewTradeModal({ open, onClose }: NewTradeModalProps) {
    if (!open) return null;

    return (
        <div
            className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
            onClick={onClose}
        >
            <div onClick={(e) => e.stopPropagation()}>
                <LiquidGlass radius={20} depth={16} blur={3}>
                    <h2 className="font-display text-white/90 text-xl mb-4">Log a trade</h2>
                    {/* your actual form fields go here */}
                </LiquidGlass>
            </div>
        </div>
    );
}