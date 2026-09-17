// lib/validations.ts
// Single source of truth for input validation across all API routes.
// Install: npm install zod
//
// Written for Zod 4: string formats (email/uuid/url/datetime) use the
// current top-level functions (z.email(), z.uuid(), etc.) instead of
// the deprecated z.string().email() chained form — same validation,
// no strikethrough, and won't break when the chained form is eventually
// removed in a future major version.

import { z } from 'zod';

export const accountTypeEnum = z.enum(['challenge', 'funded', 'personal']);
export const narrativeTypeEnum = z.enum(['entry', 'exit']);

export const createAccountSchema = z.object({
    nickname: z.string().trim().min(1).max(100).nullable().optional(), // e.g. "FTMO — Phase 2"
    broker_name: z.string().trim().min(1, 'broker_name is required').max(100),
    type: accountTypeEnum,
    platform: z.string().trim().max(50).nullable().optional(), // free text now — no longer a fixed enum
    server: z.string().trim().max(150).nullable().optional(), // reference info only — never used for a live connection
    platform_login: z.string().trim().max(100).nullable().optional(), // reference info only
    platform_password: z.string().min(1).max(500).nullable().optional(), // NEVER stored directly — routed through vault via set_account_platform_password()
    initial_balance: z.number().nonnegative('initial_balance must be 0 or greater').max(10_000_000, 'initial_balance must be 10,000,000 or less'),
    currency: z.string().trim().length(3).toUpperCase().optional(), // defaults to 'USD' in the DB if omitted
    rule_template_id: z.uuid().nullable().optional(),
});

export const updateTradeSchema = z.object({
    exit_price: z.number().positive().nullable().optional(),
    stop_loss: z.number().positive().nullable().optional(),
    r_result: z.number().nullable().optional(),
    pnl_amount: z.number().nullable().optional(), // real dollar P&L — always user-entered, never auto-calculated (no contract-size/pip-value data to compute it correctly from)
    closed_at: z.iso.datetime().nullable().optional(),
}).strict();

export const createNarrativeSummarySchema = z.object({
    trade_id: z.uuid().nullable().optional(),
    trade_group_id: z.uuid().nullable().optional(),
    type: narrativeTypeEnum,
    audio_url: z.url().nullable().optional(),
    transcript_text: z.string().max(10000).nullable().optional(),
});


export const createTradingPlanSchema = z.object({
    name: z.string().trim().min(1, 'name is required').max(150),
    rules_text: z.string().trim().max(20000).nullable().optional(),
});

// Base fields every account type sets manually, regardless of type.
// additional_rules is a flexible catch-all for anything prop-firm-specific
// that doesn't have its own dedicated column (news-trading restrictions,
// weekend holding rules, lot-size caps, etc.) — new rule types don't
// require a migration, they just go in here as key/value pairs.
const baseRuleFields = {
    max_drawdown: z.number().nonnegative('max_drawdown must be 0 or greater').max(10_000_000, 'max_drawdown must be 10,000,000 or less'),
    daily_loss_limit: z.number().nonnegative('daily_loss_limit must be 0 or greater').max(10_000_000, 'daily_loss_limit must be 10,000,000 or less'), // "daily drawdown" in product language
    profit_target: z.number().nonnegative('profit_target must be 0 or greater').max(10_000_000, 'profit_target must be 10,000,000 or less'),
    min_trading_days: z.number().int().positive().nullable().optional(),
    firm_name: z.string().trim().max(100).nullable().optional(), // optional label, e.g. "My FTMO Challenge"
    additional_rules: z.record(z.string(), z.union([z.string(), z.number(), z.boolean()])).nullable().optional(),
};
// Note: z.record() in Zod 4 requires two arguments (key schema, value
// schema) — z.record(valueSchema) alone was the Zod 3 form and no
// longer type-checks.

// challenge/funded accounts MAY have a consistency score —
// not every prop firm uses one, so it stays optional here too. The only
// real difference from personal accounts is that this field is even
// offered as a valid option at all.
export const createPropFirmRuleTemplateSchema = z.object({
    ...baseRuleFields,
    consistency_score: z.number().min(0).max(100, 'consistency_score must be between 0 and 100').nullable().optional(),
});

// personal/live accounts: consistency_score isn't offered as a field —
// it's a prop-firm evaluation concept, not something a live account is
// scored against. additional_rules is still available for anything else.
export const createPersonalRuleTemplateSchema = z.object(baseRuleFields);

// Trading goals — separate concept from rule_templates: personal targets
// evaluated against TOTAL capital across accounts, not one account's
// rules. All optional — a trader might only care about a daily loss cap
// and skip the rest.
export const updateTradingGoalsSchema = z.object({
    profit_target: z.number().positive().nullable().optional(),
    max_daily_loss: z.number().positive().nullable().optional(),
    max_trades_per_day: z.number().int().positive().nullable().optional(),
}).strict();

export const tradingExperienceEnum = z.enum(['beginner', 'intermediate', 'advanced', 'professional']);

export const updateProfileSchema = z.object({
    full_name: z.string().trim().min(1).max(100).nullable().optional(),
    timezone: z.string().trim().max(100).nullable().optional(), // e.g. "UTC", "America/New_York" — validate against Intl.supportedValuesOf('timeZone') client-side if you want a dropdown
    trading_experience: tradingExperienceEnum.nullable().optional(),
    bio: z.string().trim().max(1000).nullable().optional(),
}).strict();

export const signupSchema = z.object({
    full_name: z.string().trim().min(1, 'Name is required').max(100),
    email: z.email('Enter a valid email address').trim(),
    password: z.string().min(8, 'Password must be at least 8 characters'),
});

export const loginSchema = z.object({
    email: z.email('Enter a valid email address').trim(),
    password: z.string().min(1, 'Password is required'),
});

export const renameAccountSchema = z.object({
    nickname: z.string().trim().min(1, 'nickname is required').max(100),
}).strict();

// Standard error shape every route returns — so the frontend always
// knows what to expect and never has to guess the response format.
export function errorResponse(message: string, status: number, details?: unknown) {
    return { error: message, ...(details ? { details } : {}) };
}
export const updateAccountCredentialsSchema = z.object({
    nickname: z.string().trim().min(1).max(100).nullable().optional(),
    platform: z.string().trim().max(50).nullable().optional(),
    server: z.string().trim().max(150).nullable().optional(),
    platform_login: z.string().trim().max(100).nullable().optional(),
    password: z.string().min(1).max(500).nullable().optional(),
}).strict();

export const createTradeSchema = z
    .object({
        account_id: z.uuid('Invalid account selection'),
        trading_plan_id: z.uuid('Invalid trading plan').nullable().optional(),
        trade_group_id: z.uuid('Invalid trade group').nullable().optional(),
        source: z.enum(['manual', 'mt5_sync']).optional().default('manual'),

        symbol: z
            .string()
            .min(1, 'Symbol is required')
            .max(15, 'Symbol is too long')
            .transform((val) => val.trim().toUpperCase()),
        direction: z.enum(['long', 'short'], {
            message: 'Direction must be either long or short',
        }),

        opened_at: z.iso.datetime({ message: 'opened_at must be a valid ISO datetime' }),
        closed_at: z.iso.datetime({ message: 'closed_at must be a valid ISO datetime' }).nullable().optional(),

        entry_price: z
            .number({ message: 'Entry price must be a number' })
            .positive('Entry price must be greater than zero'),
        exit_price: z
            .number({ message: 'Exit price must be a number' })
            .positive('Exit price must be greater than zero')
            .nullable()
            .optional(),

        stop_loss: z
            .number({ message: 'Stop loss must be a number' })
            .positive('Stop loss must be greater than zero')
            .nullable()
            .optional(),
        // ^ back to nullable/optional at the schema level — required only for
        //   source: 'manual', enforced in the .refine() below.

        lot_size: z
            .number({ message: 'Lot size must be a number' })
            .positive('Lot size must be greater than zero'),

        pnl_amount: z
            .number({ message: 'PnL amount must be a number' })
            .nullable()
            .optional(),

        setup: z
            .string()
            .max(100, 'Setup name is too long')
            .nullable()
            .optional()
            .transform((val) => (val ? val.trim() : null)),
        entry_reflection: z
            .string()
            .max(2000, 'Entry reflection exceeds 2000 characters')
            .nullable()
            .optional()
            .transform((val) => (val ? val.trim() : null)),
        exit_reflection: z
            .string()
            .max(2000, 'Exit reflection exceeds 2000 characters')
            .nullable()
            .optional()
            .transform((val) => (val ? val.trim() : null)),

        entry_screenshot_url: z.url('entry_screenshot_url must be a valid URL').nullable().optional(),
        exit_screenshot_url: z.url('exit_screenshot_url must be a valid URL').nullable().optional(),
    })
    .refine(
        // NEW placement of the requirement — scoped to manual entry only
        (data) => {
            if (data.source === 'manual') return data.stop_loss != null;
            return true;
        },
        { message: 'Stop Loss is required for manually logged trades', path: ['stop_loss'] }
    )
    .refine(
        (data) => {
            if (data.stop_loss == null) return true; // nothing to check if no stop was given
            return data.stop_loss !== data.entry_price;
        },
        { message: 'Stop loss cannot be identical to entry price', path: ['stop_loss'] }
    )
    .refine(
        (data) => {
            if (data.stop_loss == null) return true;
            if (data.direction === 'long') return data.stop_loss < data.entry_price;
            return true;
        },
        { message: 'For long positions, Stop Loss must be below Entry Price', path: ['stop_loss'] }
    )
    .refine(
        (data) => {
            if (data.stop_loss == null) return true;
            if (data.direction === 'short') return data.stop_loss > data.entry_price;
            return true;
        },
        { message: 'For short positions, Stop Loss must be above Entry Price', path: ['stop_loss'] }
    )
    .refine(
        (data) => {
            if (!data.closed_at) return true;
            return new Date(data.closed_at).getTime() >= new Date(data.opened_at).getTime();
        },
        { message: 'closed_at cannot be before opened_at', path: ['closed_at'] }
    )
    .refine(
        (data) => {
            const hasExit = data.exit_price != null;
            const hasClosedAt = data.closed_at != null;
            const hasPnl = data.pnl_amount != null;
            return hasExit === hasClosedAt && hasClosedAt === hasPnl;
        },
        {
            message: 'exit_price, closed_at, and pnl_amount must all be provided together, or all omitted for a still-open trade',
            path: ['exit_price'],
        }
    );

export type CreateTradeInput = z.infer<typeof createTradeSchema>;
