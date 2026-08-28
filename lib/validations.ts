// lib/validations.ts
// Single source of truth for input validation across all API routes.
// Install: npm install zod

import { z } from 'zod';

export const accountTypeEnum = z.enum(['challenge', 'verification', 'funded', 'personal']);
export const accountPlatformEnum = z.enum(['mt4', 'mt5', 'ctrader']);
export const narrativeTypeEnum = z.enum(['entry', 'exit']);

export const createAccountSchema = z.object({
    broker_name: z.string().trim().min(1, 'broker_name is required').max(100),
    type: accountTypeEnum,
    platform: accountPlatformEnum.nullable().optional(),
    initial_balance: z.number().positive('initial_balance must be greater than 0'),
    currency: z.string().trim().length(3).toUpperCase().optional(), // defaults to 'USD' in the DB if omitted
    rule_template_id: z.string().uuid().nullable().optional(),
});

export const createTradeSchema = z.object({
    account_id: z.string().uuid('account_id must be a valid UUID'),
    trading_plan_id: z.string().uuid('trading_plan_id must be a valid UUID'), // required — NOT NULL in the DB
    symbol: z.string().trim().min(1).max(20).toUpperCase(),
    direction: z.enum(['long', 'short']),
    entry_price: z.number().positive('entry_price must be greater than 0'),
    exit_price: z.number().positive().nullable().optional(),
    stop_loss: z.number().positive().nullable().optional(),
    lot_size: z.number().positive('lot_size must be greater than 0'),
});

export const updateTradeSchema = z.object({
    exit_price: z.number().positive().nullable().optional(),
    stop_loss: z.number().positive().nullable().optional(),
    r_result: z.number().nullable().optional(),
    closed_at: z.string().datetime().nullable().optional(), // real column name — not exit_time
}).strict();

export const createNarrativeSummarySchema = z.object({
    trade_id: z.string().uuid(),
    type: narrativeTypeEnum,
    audio_url: z.string().url().nullable().optional(),
    transcript_text: z.string().max(10000).nullable().optional(),
});

// Standard error shape every route returns — so the frontend always
// knows what to expect and never has to guess the response format.
export function errorResponse(message: string, status: number, details?: unknown) {
    return { error: message, ...(details ? { details } : {}) };
}