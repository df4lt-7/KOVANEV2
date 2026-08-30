// lib/types/account.ts

export type Account = {
    id: string;
    nickname: string | null;
    broker_name: string;
    type: 'challenge' | 'funded' | 'personal';
    platform: string | null;
    server: string | null;
    platform_login: string | null;
    initial_balance: number;
    current_equity: number | null;
    currency: string;
    last_synced_at: string | null;
};

export function formatBalance(amount: number, currency: string) {
    try {
        return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);
    } catch {
        // Falls back if `currency` ever holds something Intl doesn't recognize —
        // better than the whole page crashing on a bad 3-letter code.
        return `${currency} ${amount.toLocaleString()}`;
    }
}

export function timeAgo(isoString: string | null) {
    if (!isoString) return 'Never synced';
    const diffMs = Date.now() - new Date(isoString).getTime();
    const mins = Math.floor(diffMs / 60000);
    if (mins < 1) return 'Just now';
    if (mins < 60) return `${mins} min${mins === 1 ? '' : 's'} ago`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours} hour${hours === 1 ? '' : 's'} ago`;
    const days = Math.floor(hours / 24);
    return `${days} day${days === 1 ? '' : 's'} ago`;
}