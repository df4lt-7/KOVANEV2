// lib/indexnano.ts
//
// Server-only. INDEXNANO_API_KEY must never have NEXT_PUBLIC_ prefix —
// this key authenticates Kovane's account with Indexnano, not any
// individual user, so it must never reach the browser.

const BASE_URL = 'https://api.indexnano.com'; // confirm against their current docs before first real use
const API_KEY = process.env.INDEXNANO_API_KEY!;

function headers() {
    return {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${API_KEY}`,
    };
}

export type IndexnanoOrder = {
    ticket: number;
    symbol: string;
    orderType: 'Buy' | 'Sell' | string;
    lots: number;
    openPrice: number;
    openTime: string;
    closePrice?: number;
    closeTime?: string;
    profit: number;
    commission: number;
    swap: number;
    state: string;
};

export type IndexnanoAccountSummary = {
    balance: number;
    equity: number;
    credit: number;
    profit: number;
    margin: number;
    freeMargin: number;
    marginLevel: number;
    leverage: number;
    currency: string;
};

// Opens a connection to a user's MT5 account. Returns a connection_id
// that identifies this specific session for all subsequent calls.
export async function connect(params: {
    account_number: string;
    password: string;
    server: string;
}): Promise<{ connection_id: string }> {
    const res = await fetch(`${BASE_URL}/v1/connect`, {
        method: 'POST',
        headers: headers(),
        body: JSON.stringify(params),
    });
    if (!res.ok) {
        const body = await res.text();
        throw new Error(`Indexnano connect failed (${res.status}): ${body}`);
    }
    return res.json();
}

// Confirms an existing connection_id is still live, so a sync can skip
// re-connecting (and re-billing the connection) if it already has one.
export async function checkConnect(connectionId: string): Promise<boolean> {
    const res = await fetch(`${BASE_URL}/v1/CheckConnect?id=${connectionId}`, {
        headers: headers(),
    });
    if (!res.ok) return false;
    const body = await res.text();
    return body.trim() === 'OK' || body.includes('OK');
}

// Pauses billing on a connection between syncs — matches Indexnano's
// "pay $0 for idle hours" model. Best-effort: failures here are logged,
// not thrown, since a failed pause shouldn't fail the whole sync that
// already succeeded.
export async function pauseDeployment(connectionId: string): Promise<void> {
    try {
        await fetch(`${BASE_URL}/v1/deployment?id=${connectionId}`, {
            method: 'POST',
            headers: headers(),
            body: JSON.stringify({ status: false }),
        });
    } catch (err) {
        console.error('[indexnano] pauseDeployment failed (non-fatal):', err);
    }
}

export async function getAccountSummary(connectionId: string): Promise<IndexnanoAccountSummary> {
    const res = await fetch(`${BASE_URL}/v1/AccountSummary?id=${connectionId}`, {
        headers: headers(),
    });
    if (!res.ok) throw new Error(`Indexnano AccountSummary failed (${res.status})`);
    return res.json();
}

export async function getOpenedOrders(connectionId: string): Promise<IndexnanoOrder[]> {
    const res = await fetch(`${BASE_URL}/v1/OpenedOrders?id=${connectionId}`, {
        headers: headers(),
    });
    if (!res.ok) throw new Error(`Indexnano OpenedOrders failed (${res.status})`);
    return res.json();
}

// Last 100 closed orders. Use getClosedOrdersPaginated for accounts
// with more history than that — not built yet, add if/when a real
// account actually needs it.
export async function getClosedOrders(connectionId: string): Promise<IndexnanoOrder[]> {
    const res = await fetch(`${BASE_URL}/v1/ClosedOrders?id=${connectionId}`, {
        headers: headers(),
    });
    if (!res.ok) throw new Error(`Indexnano ClosedOrders failed (${res.status})`);
    const data = await res.json();
    return data.orders ?? [];
}