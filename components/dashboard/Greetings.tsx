'use client'

import { useState, useEffect } from "react";

interface GreetingHeaderProps {
    name: string;
    accountsConnected: number;
    lastSyncedMinutesAgo: number;
}

export default function GreetingHeader({
                                           name,
                                           accountsConnected,
                                           lastSyncedMinutesAgo,
                                       }: GreetingHeaderProps) {
    // greeting() and getFormattedDate() both read local time, which differs
    // between server and client — so we don't render their output until
    // after mount, to avoid a hydration mismatch.
    const [mounted, setMounted] = useState(false);
    useEffect(() => {
        setMounted(true);
    }, []);

    // UTC-based, so this is identical on server and client — safe pre-mount.
    const activeSession = getActiveSession();

    return (
        <div className="mb-6">
            <h1 className="font-display text-white mb-2 text-2xl">
                {mounted ? greeting() : "Welcome"} , {name}.
            </h1>
            <p className="text-sm text-white/40">
                {mounted ? getFormattedDate() : "\u00A0"}. {activeSession}
            </p>
        </div>
    );
}

// Helper to add "st", "nd", "rd", "th" to the day
function getOrdinalSuffix(day: number): string {
    if (day > 3 && day < 21) return "th";
    switch (day % 10) {
        case 1: return "st";
        case 2: return "nd";
        case 3: return "rd";
        default: return "th";
    }
}

// Formats as "Tuesday 4th July 2026"
function getFormattedDate(): string {
    const date = new Date();
    const dayOfWeek = date.toLocaleDateString("en-US", { weekday: "long" });
    const day = date.getDate();
    const suffix = getOrdinalSuffix(day);
    const month = date.toLocaleDateString("en-US", { month: "long" });
    const year = date.getFullYear();
    return `${dayOfWeek} ${day}${suffix} ${month} ${year}`;
}

// Calculates active market based strictly on UTC to avoid timezone differences
function getActiveSession(): string {
    const utcHour = new Date().getUTCHours();

    // Standard UTC operating hours for major sessions
    const isSydneyOpen = utcHour >= 21 || utcHour < 6;
    const isTokyoOpen = utcHour >= 0 && utcHour < 9;
    const isLondonOpen = utcHour >= 7 && utcHour < 16;
    const isNewYorkOpen = utcHour >= 12 && utcHour < 21;

    // Check overlaps first, as they are the highest volume periods
    if (isLondonOpen && isNewYorkOpen) return "London & New York Overlap";
    if (isTokyoOpen && isLondonOpen) return "Tokyo & London Overlap";
    if (isSydneyOpen && isTokyoOpen) return "Sydney & Tokyo Overlap";

    // Individual sessions
    if (isNewYorkOpen) return "New York open";
    if (isLondonOpen) return "London open";
    if (isTokyoOpen) return "Tokyo open";
    if (isSydneyOpen) return "Sydney open";

    return "Market Closed";
}

function greeting(): string {
    const hour = new Date().getHours();
    if (hour >= 4 && hour < 12) return "Good Morning";
    if (hour >= 12 && hour < 20) return "Good Afternoon";
    return "Good Evening";
}