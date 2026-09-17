// lib/types/trade.ts
// ADDED: entry_screenshot_url, exit_screenshot_url — both nullable, both optional at
// every stage. Everything else unchanged from the version you already have.

export type Trade = {
    id: string;
    account_id: string;
    trading_plan_id: string | null;
    trade_group_id?: string | null;
    source?: string;
    is_manual?: boolean;

    symbol: string;

    direction: 'long' | 'short';
    entry_price: number;
    exit_price: number | null;
    stop_loss: number | null;
    lot_size: number;
    r_result: number | null;
    pnl_amount: number | null;
    opened_at: string;
    closed_at: string | null;

    entry_screenshot_url: string | null;
    exit_screenshot_url: string | null;
};