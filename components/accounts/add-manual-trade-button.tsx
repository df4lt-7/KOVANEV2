"use client";
// CHANGES IN THIS VERSION (on top of the previously fixed version):
//   Added entry/exit screenshot upload. Flow: user picks a file -> uploaded directly
//   to Cloudinary from the browser (signed via POST /api/cloudinary/signature) -> the
//   returned secure_url is what actually gets sent in the trade payload, not the file
//   itself. The trade record only ever stores a URL string.
//
// Everything from the previous fix pass (trading plan dropdown, required stop loss,
// opened_at/closed_at/pnl_amount, server-computed r_result) is unchanged below —
// only the image upload pieces are new, marked accordingly.

import React, { useState, useEffect, useCallback, useRef } from "react";
import { GlassPanel } from "@/components/usages/GlassPanel";
import { type Trade } from "@/lib/types/trade";
import {
    X,
    PlusCircle,
    DollarSign,
    Target,
    ShieldAlert,
    Layers,
    Wallet,
    BookOpen,
    Loader2,
    Plus,
    Calendar,
    ClipboardList,
    ImagePlus,
    ImageOff,
} from "lucide-react";

export interface AccountOption {
    id: string;
    nickname?: string | null;
    broker_name: string;
}

export interface TradingPlanOption {
    id: string;
    name: string;
}

export interface AddManualTradeButtonProps {
    accounts?: AccountOption[];
    defaultAccountId?: string;
    buttonText?: string;
    buttonClassName?: string;
    variant?: "primary" | "secondary" | "glass" | "outline";
    icon?: React.ReactNode;
    children?: React.ReactNode;
    disabled?: boolean;
    onTradeAdded?: (newTrade: Trade) => void;
}

function toDatetimeLocalValue(date: Date): string {
    const pad = (n: number) => String(n).padStart(2, "0");
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

// NEW — uploads a single file directly to Cloudinary using a signature fetched from
// our own backend. Throws on failure so callers can catch and show a real error
// instead of silently losing the image.
async function uploadScreenshotToCloudinary(file: File): Promise<string> {
    const sigRes = await fetch("/api/cloudinary/signature", { method: "POST" });
    if (!sigRes.ok) throw new Error("Could not get upload authorization");
    const sig = await sigRes.json();

    const formData = new FormData();
    formData.append("file", file);
    formData.append("api_key", sig.api_key);
    formData.append("timestamp", String(sig.timestamp));
    formData.append("signature", sig.signature);
    formData.append("folder", sig.folder);

    const uploadRes = await fetch(`https://api.cloudinary.com/v1_1/${sig.cloud_name}/image/upload`, {
        method: "POST",
        body: formData,
    });
    const uploadData = await uploadRes.json();
    if (!uploadRes.ok) {
        throw new Error(uploadData?.error?.message ?? "Image upload failed");
    }
    return uploadData.secure_url as string;
}

// NEW — small reusable screenshot picker: shows an upload button, a spinner while
// uploading, a thumbnail preview once done, and a remove (x) button.
function ScreenshotField({
                             label,
                             url,
                             uploading,
                             error,
                             onSelectFile,
                             onRemove,
                         }: {
    label: string;
    url: string | null;
    uploading: boolean;
    error: string | null;
    onSelectFile: (file: File) => void;
    onRemove: () => void;
}) {
    const inputRef = useRef<HTMLInputElement>(null);

    return (
        <div>
            <label className="block text-[11px] font-mono text-zinc-400 mb-1 uppercase tracking-wider">
                {label}
            </label>
            <input
                ref={inputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) onSelectFile(file);
                    e.target.value = ""; // allow re-selecting the same file later
                }}
            />

            {url ? (
                <div className="relative w-full rounded-xl overflow-hidden border border-white/10 group">
                    {/* eslint-disable-next-line @next/next/no-img-element -- Cloudinary URL, not a local/static asset */}
                    <img src={url} alt={label} className="w-full h-28 object-cover" />
                    <button
                        type="button"
                        onClick={onRemove}
                        className="absolute top-1.5 right-1.5 bg-black/70 hover:bg-black/90 text-white rounded-lg p-1 transition-colors"
                    >
                        <ImageOff className="w-3.5 h-3.5" />
                    </button>
                </div>
            ) : (
                <button
                    type="button"
                    onClick={() => inputRef.current?.click()}
                    disabled={uploading}
                    className="w-full h-16 rounded-xl border border-dashed border-white/15 bg-white/5 hover:bg-white/10 flex items-center justify-center gap-2 text-xs text-zinc-400 hover:text-white transition-colors disabled:opacity-50"
                >
                    {uploading ? (
                        <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin text-[#35D0BA]" />
                            Uploading...
                        </>
                    ) : (
                        <>
                            <ImagePlus className="w-3.5 h-3.5" />
                            Add screenshot
                        </>
                    )}
                </button>
            )}
            {error && <p className="mt-1 text-[11px] text-red-400">{error}</p>}
        </div>
    );
}

export function AddManualTradeButton({
                                         accounts: propAccounts,
                                         defaultAccountId,
                                         buttonText = "Log Manual Trade",
                                         buttonClassName,
                                         variant = "primary",
                                         icon,
                                         children,
                                         disabled = false,
                                         onTradeAdded,
                                     }: AddManualTradeButtonProps) {
    const [isOpen, setIsOpen] = useState(false);

    const [fetchedAccounts, setFetchedAccounts] = useState<AccountOption[]>([]);
    const [loadingAccounts, setLoadingAccounts] = useState(false);
    const [accountsError, setAccountsError] = useState<string | null>(null);
    const accounts = propAccounts ?? fetchedAccounts;

    const [tradingPlans, setTradingPlans] = useState<TradingPlanOption[]>([]);
    const [loadingPlans, setLoadingPlans] = useState(false);
    const [plansError, setPlansError] = useState<string | null>(null);

    const [selectedAccountId, setSelectedAccountId] = useState(defaultAccountId ?? "");
    const [selectedTradingPlanId, setSelectedTradingPlanId] = useState("");
    const [symbol, setSymbol] = useState("");
    const [direction, setDirection] = useState<"long" | "short">("long");
    const [openedAt, setOpenedAt] = useState(() => toDatetimeLocalValue(new Date()));
    const [closedAt, setClosedAt] = useState("");
    const [entryPrice, setEntryPrice] = useState("");
    const [exitPrice, setExitPrice] = useState("");
    const [stopLoss, setStopLoss] = useState("");
    const [lotSize, setLotSize] = useState("");
    const [pnlAmount, setPnlAmount] = useState("");
    const [setup, setSetup] = useState("");
    const [entryReflection, setEntryReflection] = useState("");
    const [exitReflection, setExitReflection] = useState("");

    // NEW — screenshot state
    const [entryScreenshotUrl, setEntryScreenshotUrl] = useState<string | null>(null);
    const [exitScreenshotUrl, setExitScreenshotUrl] = useState<string | null>(null);
    const [uploadingEntryImage, setUploadingEntryImage] = useState(false);
    const [uploadingExitImage, setUploadingExitImage] = useState(false);
    const [entryImageError, setEntryImageError] = useState<string | null>(null);
    const [exitImageError, setExitImageError] = useState<string | null>(null);

    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const loadAccounts = useCallback(async () => {
        if (propAccounts && propAccounts.length > 0) return;
        setLoadingAccounts(true);
        setAccountsError(null);
        try {
            const res = await fetch("/api/accounts");
            const data = await res.json();
            if (res.ok && Array.isArray(data.accounts)) {
                setFetchedAccounts(data.accounts);
                if (data.accounts.length > 0 && !selectedAccountId) {
                    setSelectedAccountId(data.accounts[0].id);
                }
            } else {
                setAccountsError(data.error ?? "Failed to load accounts");
            }
        } catch (err) {
            console.error("[AddManualTradeButton] Failed to fetch accounts:", err);
            setAccountsError("Network error fetching accounts");
        } finally {
            setLoadingAccounts(false);
        }
    }, [propAccounts, selectedAccountId]);

    const loadTradingPlans = useCallback(async () => {
        setLoadingPlans(true);
        setPlansError(null);
        try {
            const res = await fetch("/api/trading-plans");
            const data = await res.json();
            if (res.ok && Array.isArray(data.trading_plans)) {
                setTradingPlans(data.trading_plans);
            } else {
                setPlansError(data.error ?? "Failed to load trading plans");
            }
        } catch (err) {
            console.error("[AddManualTradeButton] Failed to fetch trading plans:", err);
            setPlansError("Network error fetching trading plans");
        } finally {
            setLoadingPlans(false);
        }
    }, []);

    useEffect(() => {
        if (isOpen && (!propAccounts || propAccounts.length === 0)) loadAccounts();
        if (isOpen) loadTradingPlans();
    }, [isOpen, propAccounts, loadAccounts, loadTradingPlans]);

    useEffect(() => {
        if (accounts.length > 0 && !selectedAccountId) {
            setSelectedAccountId(defaultAccountId ?? accounts[0].id);
        }
    }, [accounts, selectedAccountId, defaultAccountId]);

    useEffect(() => {
        if (!isOpen) return;
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape" && !submitting) handleClose();
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isOpen, submitting]);

    const resetForm = () => {
        setSelectedTradingPlanId("");
        setSymbol("");
        setDirection("long");
        setOpenedAt(toDatetimeLocalValue(new Date()));
        setClosedAt("");
        setEntryPrice("");
        setExitPrice("");
        setStopLoss("");
        setLotSize("");
        setPnlAmount("");
        setSetup("");
        setEntryReflection("");
        setExitReflection("");
        setEntryScreenshotUrl(null);
        setExitScreenshotUrl(null);
        setEntryImageError(null);
        setExitImageError(null);
        setError(null);
    };

    const handleOpen = () => {
        resetForm();
        setIsOpen(true);
    };

    const handleClose = () => {
        if (submitting || uploadingEntryImage || uploadingExitImage) return;
        setIsOpen(false);
        resetForm();
    };

    // NEW — shared upload handler for both screenshot slots
    const handleScreenshotSelect = async (
        file: File,
        slot: "entry" | "exit"
    ) => {
        const setUploading = slot === "entry" ? setUploadingEntryImage : setUploadingExitImage;
        const setUrl = slot === "entry" ? setEntryScreenshotUrl : setExitScreenshotUrl;
        const setImgError = slot === "entry" ? setEntryImageError : setExitImageError;

        setImgError(null);
        setUploading(true);
        try {
            const url = await uploadScreenshotToCloudinary(file);
            setUrl(url);
        } catch (err) {
            console.error(`[AddManualTradeButton] ${slot} screenshot upload failed:`, err);
            setImgError(err instanceof Error ? err.message : "Upload failed — try again");
        } finally {
            setUploading(false);
        }
    };

    const validateForm = (): boolean => {
        if (!selectedAccountId) {
            setError("Please select a trading account.");
            return false;
        }
        if (!selectedTradingPlanId) {
            setError("Please select a trading plan — grading and insights can't run against a trade with no plan attached.");
            return false;
        }
        if (!symbol.trim()) {
            setError("Symbol/Ticker is required.");
            return false;
        }
        if (!openedAt) {
            setError("Opened At is required.");
            return false;
        }

        const parsedEntry = parseFloat(entryPrice);
        if (isNaN(parsedEntry) || parsedEntry <= 0) {
            setError("Entry price must be a valid positive number.");
            return false;
        }
        const parsedLot = parseFloat(lotSize);
        if (isNaN(parsedLot) || parsedLot <= 0) {
            setError("Lot size / volume must be a valid positive number.");
            return false;
        }

        const parsedSL = parseFloat(stopLoss);
        if (isNaN(parsedSL) || parsedSL <= 0) {
            setError("Stop Loss is required and must be a valid positive number.");
            return false;
        }
        if (parsedSL === parsedEntry) {
            setError("Stop Loss cannot equal entry price.");
            return false;
        }
        if (direction === "long" && parsedSL >= parsedEntry) {
            setError("For long positions, Stop Loss must be below Entry Price.");
            return false;
        }
        if (direction === "short" && parsedSL <= parsedEntry) {
            setError("For short positions, Stop Loss must be above Entry Price.");
            return false;
        }

        if (exitPrice) {
            const parsedExit = parseFloat(exitPrice);
            if (isNaN(parsedExit) || parsedExit <= 0) {
                setError("Exit Price must be a valid positive number.");
                return false;
            }
            if (!closedAt) {
                setError("Closed At is required once an Exit Price is entered.");
                return false;
            }
            if (new Date(closedAt).getTime() < new Date(openedAt).getTime()) {
                setError("Closed At cannot be before Opened At.");
                return false;
            }
            if (pnlAmount.trim() === "" || isNaN(parseFloat(pnlAmount))) {
                setError("PnL Amount is required once an Exit Price is entered — enter the real dollar result.");
                return false;
            }
        }

        // NEW — don't let a submit go through mid-upload; the user would lose the image silently otherwise
        if (uploadingEntryImage || uploadingExitImage) {
            setError("Please wait for the screenshot upload to finish.");
            return false;
        }

        return true;
    };

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError(null);

        if (!validateForm()) return;

        setSubmitting(true);

        try {
            const payload = {
                account_id: selectedAccountId,
                trading_plan_id: selectedTradingPlanId,
                source: "manual",
                symbol: symbol.trim().toUpperCase(),
                direction,
                opened_at: new Date(openedAt).toISOString(),
                closed_at: closedAt ? new Date(closedAt).toISOString() : null,
                entry_price: parseFloat(entryPrice),
                exit_price: exitPrice ? parseFloat(exitPrice) : null,
                stop_loss: parseFloat(stopLoss),
                lot_size: parseFloat(lotSize),
                pnl_amount: pnlAmount.trim() !== "" ? parseFloat(pnlAmount) : null,
                setup: setup.trim() || null,
                entry_reflection: entryReflection.trim() || null,
                exit_reflection: exitReflection.trim() || null,
                entry_screenshot_url: entryScreenshotUrl, // NEW
                exit_screenshot_url: exitScreenshotUrl,   // NEW
            };

            const res = await fetch("/api/trades", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            const result = await res.json();

            if (!res.ok) {
                const message =
                    typeof result.error === "string"
                        ? result.error
                        : result.details
                            ? JSON.stringify(result.details)
                            : "Failed to record manual trade";
                setError(message);
                setSubmitting(false);
                return;
            }

            const newTrade: Trade = result.trade;

            if (newTrade?.id) {
                if (entryReflection.trim()) {
                    fetch("/api/narrative-summaries", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            trade_id: newTrade.id,
                            type: "entry",
                            transcript_text: entryReflection.trim(),
                        }),
                    }).catch((err) => console.error("[AddManualTradeButton] Entry reflection save error:", err));
                }
                if (exitPrice && exitReflection.trim()) {
                    fetch("/api/narrative-summaries", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            trade_id: newTrade.id,
                            type: "exit",
                            transcript_text: exitReflection.trim(),
                        }),
                    }).catch((err) => console.error("[AddManualTradeButton] Exit reflection save error:", err));
                }
            }

            onTradeAdded?.(newTrade);
            setIsOpen(false);
            resetForm();
        } catch (err) {
            console.error("[AddManualTradeButton] Submit Error:", err);
            setError("Network error — please try again");
        } finally {
            setSubmitting(false);
        }
    }

    const getVariantClasses = () => {
        if (buttonClassName) return buttonClassName;
        switch (variant) {
            case "secondary":
                return "bg-white/10 text-white hover:bg-white/15 border border-white/10 px-4 py-2.5 rounded-xl font-medium text-sm flex items-center gap-2 transition-all";
            case "glass":
                return "bg-[#35D0BA]/10 text-[#35D0BA] hover:bg-[#35D0BA]/20 border border-[#35D0BA]/30 px-4 py-2.5 rounded-xl font-medium text-sm flex items-center gap-2 transition-all backdrop-blur-sm";
            case "outline":
                return "bg-transparent text-white hover:bg-white/5 border border-white/20 px-4 py-2.5 rounded-xl font-medium text-sm flex items-center gap-2 transition-all";
            case "primary":
            default:
                return "bg-[#35D0BA] text-[#0A0B0D] hover:bg-[#1D7A8C] hover:text-white font-semibold text-sm px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all shadow-md";
        }
    };

    return (
        <>
            <button type="button" onClick={handleOpen} disabled={disabled} className={getVariantClasses()}>
                {children ?? (
                    <>
                        {icon ?? <Plus className="w-4 h-4" />}
                        <span>{buttonText}</span>
                    </>
                )}
            </button>

            {isOpen && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
                    onClick={(e) => {
                        if (e.target === e.currentTarget) handleClose();
                    }}
                >
                    <GlassPanel className="w-full max-w-xl p-4 sm:p-6 relative shadow-2xl overflow-hidden max-h-[92vh] sm:max-h-[90vh] flex flex-col bg-[#0A0B0D] border-white/10">
                        <div className="flex items-center justify-between pb-4 border-b border-white/10 shrink-0">
                            <div className="flex items-center gap-3">
                                <div className="w-9 h-9 rounded-xl bg-[#35D0BA]/10 border border-[#35D0BA]/30 flex items-center justify-center text-[#35D0BA]">
                                    <PlusCircle className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-display text-white">Log Manual Position</h3>
                                    <p className="text-xs text-zinc-400">Record a trade and capture execution narrative</p>
                                </div>
                            </div>
                            <button
                                type="button"
                                onClick={handleClose}
                                disabled={submitting}
                                className="text-zinc-400 hover:text-white p-1 rounded-lg hover:bg-white/5 transition-colors disabled:opacity-50"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {error && (
                            <div className="mt-4 rounded-lg bg-red-500/10 border border-red-500/20 px-4 py-2.5 text-xs text-red-400 shrink-0">
                                {error}
                            </div>
                        )}
                        {accountsError && (
                            <div className="mt-4 rounded-lg bg-red-500/10 border border-red-500/20 px-4 py-2.5 text-xs text-red-400 shrink-0">
                                {accountsError}
                            </div>
                        )}
                        {plansError && (
                            <div className="mt-4 rounded-lg bg-red-500/10 border border-red-500/20 px-4 py-2.5 text-xs text-red-400 shrink-0">
                                {plansError}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-4 pt-4 overflow-y-auto pr-1">
                            <div>
                                <label className="block text-[11px] font-mono text-zinc-400 mb-1 uppercase tracking-wider">
                                    Account
                                </label>
                                <div className="relative">
                                    <Wallet className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                                    {loadingAccounts ? (
                                        <div className="w-full bg-[#12151A] border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs text-zinc-400 flex items-center gap-2">
                                            <Loader2 className="w-3.5 h-3.5 animate-spin text-[#35D0BA]" />
                                            Loading accounts...
                                        </div>
                                    ) : accounts.length === 0 ? (
                                        <div className="w-full bg-red-500/10 border border-red-500/20 rounded-xl px-3 py-2 text-xs text-red-400">
                                            No accounts found. Please create a trading account first.
                                        </div>
                                    ) : (
                                        <select
                                            value={selectedAccountId}
                                            onChange={(e) => setSelectedAccountId(e.target.value)}
                                            className="w-full bg-[#12151A] border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-[#35D0BA]/50 transition-colors"
                                        >
                                            {accounts.map((acc) => (
                                                <option key={acc.id} value={acc.id}>
                                                    {acc.nickname ? `${acc.nickname} (${acc.broker_name})` : acc.broker_name}
                                                </option>
                                            ))}
                                        </select>
                                    )}
                                </div>
                            </div>

                            <div>
                                <label className="block text-[11px] font-mono text-zinc-400 mb-1 uppercase tracking-wider">
                                    Trading Plan
                                </label>
                                <div className="relative">
                                    <ClipboardList className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                                    {loadingPlans ? (
                                        <div className="w-full bg-[#12151A] border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs text-zinc-400 flex items-center gap-2">
                                            <Loader2 className="w-3.5 h-3.5 animate-spin text-[#35D0BA]" />
                                            Loading trading plans...
                                        </div>
                                    ) : tradingPlans.length === 0 ? (
                                        <div className="w-full bg-amber-500/10 border border-amber-500/20 rounded-xl px-3 py-2 text-xs text-amber-400">
                                            No trading plans found. Create one first — grading needs a plan to check against.
                                        </div>
                                    ) : (
                                        <select
                                            value={selectedTradingPlanId}
                                            onChange={(e) => setSelectedTradingPlanId(e.target.value)}
                                            className="w-full bg-[#12151A] border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-[#35D0BA]/50 transition-colors"
                                        >
                                            <option value="">Select a plan...</option>
                                            {tradingPlans.map((plan) => (
                                                <option key={plan.id} value={plan.id}>
                                                    {plan.name}
                                                </option>
                                            ))}
                                        </select>
                                    )}
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-[11px] font-mono text-zinc-400 mb-1 uppercase tracking-wider">
                                        Ticker / Symbol
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={symbol}
                                        onChange={(e) => setSymbol(e.target.value.toUpperCase())}
                                        placeholder="EURUSD, XAUUSD..."
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white uppercase placeholder:text-zinc-600 focus:outline-none focus:border-[#35D0BA]/50 transition-colors font-mono"
                                    />
                                </div>
                                <div>
                                    <label className="block text-[11px] font-mono text-zinc-400 mb-1 uppercase tracking-wider">
                                        Direction
                                    </label>
                                    <div className="grid grid-cols-2 gap-1.5">
                                        <button
                                            type="button"
                                            onClick={() => setDirection("long")}
                                            className={`py-2 rounded-xl text-xs font-medium border transition-colors ${
                                                direction === "long"
                                                    ? "bg-[#4FB77D]/20 border-[#4FB77D] text-[#4FB77D]"
                                                    : "bg-white/5 border-white/10 text-zinc-400 hover:text-white"
                                            }`}
                                        >
                                            Long
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setDirection("short")}
                                            className={`py-2 rounded-xl text-xs font-medium border transition-colors ${
                                                direction === "short"
                                                    ? "bg-red-500/20 border-red-500 text-red-400"
                                                    : "bg-white/5 border-white/10 text-zinc-400 hover:text-white"
                                            }`}
                                        >
                                            Short
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label className="block text-[11px] font-mono text-zinc-400 mb-1 uppercase tracking-wider">
                                    Opened At
                                </label>
                                <div className="relative">
                                    <Calendar className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                                    <input
                                        type="datetime-local"
                                        required
                                        value={openedAt}
                                        onChange={(e) => setOpenedAt(e.target.value)}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs text-white font-mono placeholder:text-zinc-600 focus:outline-none focus:border-[#35D0BA]/50 transition-colors"
                                    />
                                </div>
                            </div>

                            {/* NEW — entry screenshot, always available */}
                            <ScreenshotField
                                label="Entry Screenshot (Optional)"
                                url={entryScreenshotUrl}
                                uploading={uploadingEntryImage}
                                error={entryImageError}
                                onSelectFile={(file) => handleScreenshotSelect(file, "entry")}
                                onRemove={() => setEntryScreenshotUrl(null)}
                            />

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-[11px] font-mono text-zinc-400 mb-1 uppercase tracking-wider">
                                        Entry Price
                                    </label>
                                    <div className="relative">
                                        <DollarSign className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                                        <input
                                            type="number"
                                            step="any"
                                            required
                                            value={entryPrice}
                                            onChange={(e) => setEntryPrice(e.target.value)}
                                            placeholder="1.08500"
                                            className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs text-white font-mono placeholder:text-zinc-600 focus:outline-none focus:border-[#35D0BA]/50 transition-colors"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-[11px] font-mono text-zinc-400 mb-1 uppercase tracking-wider">
                                        Lot Size / Volume
                                    </label>
                                    <div className="relative">
                                        <Layers className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                                        <input
                                            type="number"
                                            step="any"
                                            required
                                            value={lotSize}
                                            onChange={(e) => setLotSize(e.target.value)}
                                            placeholder="1.00"
                                            className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs text-white font-mono placeholder:text-zinc-600 focus:outline-none focus:border-[#35D0BA]/50 transition-colors"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-[11px] font-mono text-zinc-400 mb-1 uppercase tracking-wider">
                                        Stop Loss
                                    </label>
                                    <div className="relative">
                                        <ShieldAlert className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                                        <input
                                            type="number"
                                            step="any"
                                            required
                                            value={stopLoss}
                                            onChange={(e) => setStopLoss(e.target.value)}
                                            placeholder="1.08100"
                                            className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs text-white font-mono placeholder:text-zinc-600 focus:outline-none focus:border-[#35D0BA]/50 transition-colors"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-[11px] font-mono text-zinc-400 mb-1 uppercase tracking-wider">
                                        Exit Price (Optional)
                                    </label>
                                    <div className="relative">
                                        <Target className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                                        <input
                                            type="number"
                                            step="any"
                                            value={exitPrice}
                                            onChange={(e) => setExitPrice(e.target.value)}
                                            placeholder="1.09200"
                                            className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs text-white font-mono placeholder:text-zinc-600 focus:outline-none focus:border-[#35D0BA]/50 transition-colors"
                                        />
                                    </div>
                                </div>
                            </div>

                            {exitPrice && (
                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <label className="block text-[11px] font-mono text-zinc-400 mb-1 uppercase tracking-wider">
                                            Closed At
                                        </label>
                                        <div className="relative">
                                            <Calendar className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                                            <input
                                                type="datetime-local"
                                                required
                                                value={closedAt}
                                                onChange={(e) => setClosedAt(e.target.value)}
                                                className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs text-white font-mono placeholder:text-zinc-600 focus:outline-none focus:border-[#35D0BA]/50 transition-colors"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-[11px] font-mono text-zinc-400 mb-1 uppercase tracking-wider">
                                            PnL Amount ($)
                                        </label>
                                        <div className="relative">
                                            <DollarSign className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                                            <input
                                                type="number"
                                                step="any"
                                                required
                                                value={pnlAmount}
                                                onChange={(e) => setPnlAmount(e.target.value)}
                                                placeholder="e.g. -45.00 or 120.50"
                                                className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs text-white font-mono placeholder:text-zinc-600 focus:outline-none focus:border-[#35D0BA]/50 transition-colors"
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* NEW — exit screenshot, only once the trade is being closed */}
                            {exitPrice && (
                                <ScreenshotField
                                    label="Exit Screenshot (Optional)"
                                    url={exitScreenshotUrl}
                                    uploading={uploadingExitImage}
                                    error={exitImageError}
                                    onSelectFile={(file) => handleScreenshotSelect(file, "exit")}
                                    onRemove={() => setExitScreenshotUrl(null)}
                                />
                            )}

                            <div>
                                <label className="block text-[11px] font-mono text-zinc-400 mb-1 uppercase tracking-wider">
                                    Setup / Playbook Model (Optional)
                                </label>
                                <div className="relative">
                                    <BookOpen className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                                    <input
                                        type="text"
                                        value={setup}
                                        onChange={(e) => setSetup(e.target.value)}
                                        placeholder="e.g., HTF Supply Sweep, Liquidity Grab"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#35D0BA]/50 transition-colors"
                                    />
                                </div>
                            </div>

                            <div className="pt-3 border-t border-white/10 space-y-3">
                                <div>
                                    <label className="block text-[11px] font-mono text-zinc-400 mb-1 uppercase tracking-wider">
                                        Entry Reflection (Setup Logic & State)
                                    </label>
                                    <textarea
                                        rows={2}
                                        value={entryReflection}
                                        onChange={(e) => setEntryReflection(e.target.value)}
                                        placeholder="Why did you take this entry? Confluences, HTF bias, discipline..."
                                        className="w-full bg-white/5 border border-white/10 rounded-xl p-2.5 text-xs text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#35D0BA]/50 transition-colors resize-none"
                                    />
                                </div>
                                {exitPrice && (
                                    <div>
                                        <label className="block text-[11px] font-mono text-zinc-400 mb-1 uppercase tracking-wider">
                                            Exit Reflection (Execution Review)
                                        </label>
                                        <textarea
                                            rows={2}
                                            value={exitReflection}
                                            onChange={(e) => setExitReflection(e.target.value)}
                                            placeholder="Did you execute according to your plan? Trailed stop, hit target..."
                                            className="w-full bg-white/5 border border-white/10 rounded-xl p-2.5 text-xs text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#35D0BA]/50 transition-colors resize-none"
                                        />
                                    </div>
                                )}
                            </div>

                            <div className="flex gap-3 pt-3 shrink-0">
                                <button
                                    type="button"
                                    onClick={handleClose}
                                    disabled={submitting}
                                    className="flex-1 bg-white/5 border border-white/10 hover:bg-white/10 text-white py-2 rounded-xl text-xs font-medium transition-colors disabled:opacity-50"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={submitting || accounts.length === 0 || uploadingEntryImage || uploadingExitImage}
                                    className="flex-1 bg-[#35D0BA] hover:bg-[#1D7A8C] text-[#0A0B0D] hover:text-white py-2 rounded-xl text-xs font-semibold transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                                >
                                    {submitting ? (
                                        <>
                                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                            <span>Saving...</span>
                                        </>
                                    ) : (
                                        <span>Log Trade</span>
                                    )}
                                </button>
                            </div>
                        </form>
                    </GlassPanel>
                </div>
            )}
        </>
    );
}

export const AddManualTradeButtonModal = AddManualTradeButton;
export const AddManualTrade = AddManualTradeButton;
export default AddManualTradeButton;