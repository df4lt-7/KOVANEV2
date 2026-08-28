export interface TdsStatus {
    headline: string;
    accentColor: string;
    band:
        | "excellent"
        | "strong"
        | "good"
        | "fair"
        | "weak"
        | "poor"
        | "critical"
        | "severe";
}

/**
 * Maps a 0-100 TDS score to a headline statement, accent color, and band.
 * Bands are ordered highest-first; first match wins.
 */
export function getTdsStatus(score: number): TdsStatus {
    if (score >= 90) {
        return { headline: "Locked in. Full discipline.", accentColor: "#4DD9E8", band: "excellent" };
    }
    if (score >= 80) {
        return { headline: "Steady, in range.", accentColor: "#4DD9E8", band: "strong" };
    }
    if (score >= 70) {
        return { headline: "Solid, minor drift.", accentColor: "#8DD9A0", band: "good" };
    }
    if (score >= 60) {
        return { headline: "Holding, but slipping.", accentColor: "#E8D24D", band: "fair" };
    }
    if (score >= 50) {
        return { headline: "Discipline fading.", accentColor: "#E8B94D", band: "weak" };
    }
    if (score >= 35) {
        return { headline: "Off track. Review needed.", accentColor: "#E8834D", band: "poor" };
    }
    if (score >= 20) {
        return { headline: "Breach risk. Act now.", accentColor: "#E85D4D", band: "critical" };
    }
    return { headline: "Stop trading. Reset required.", accentColor: "#E84D4D", band: "severe" };
}
