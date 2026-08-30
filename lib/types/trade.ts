// lib/types/trade.ts

export type Trade = {
    id: string;
    account_id: string;
    trading_plan_id: string;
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
};