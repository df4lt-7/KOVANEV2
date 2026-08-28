'use client'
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
    const formattedDate = getFormattedDate();
    const activeSession = getActiveSession();

    return (
        <div className="mb-6">
            <h1 className="font-display text-white mb-2 text-2xl">
                {greeting()} , {name}.
            </h1>
            <p className="text-sm text-white/40">
                {formattedDate}. {activeSession}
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
    const month = date.toLocaleDateString("en-US", { month: "long" });
    const year = date.getFullYear();

    return `${dayOfWeek} ${day}${getOrdinalSuffix(day)} ${month} ${year}`;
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
const greeting =()=>{
    const date = new Date().getHours();
    if (date >= 4 && date < 12) return"Good Morning"
    if (date >= 12 && date < 20) return"Good Afternoon"
    return "Good Evening"
}