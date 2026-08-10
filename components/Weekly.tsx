import {GlassPanel} from "@/components/GlassPanel";

interface WeeklyStats {
    label: string;
    values: string;
}

const statsData: WeeklyStats[] = [
    { label: "Trades logged", values: "24" },
    { label: "Rule breaches", values: "0" },
    { label: "Win rate", values: "61%" },
    { label: "Avg R-multiple", values: "2.2R" },
];

interface WeeklyStatsCardProps {
    title: string;
    stats: WeeklyStats[];
}

const getValueColor = (label: string, value: string): string => {
    const numericValue = parseFloat(value);

    // Check specific label condition before returning default
    if (label === "Rule breaches") {
        return numericValue > 0 ? "text-red-500" : "text-text-muted";
    }

    return numericValue < 0 ? "text-red-500/10" : "text-white";
};
const rule =(label:String,value :number) => {



}

export default function WeeklyStatsCard({
                                            title = "This week",
                                            stats,
                                        }: WeeklyStatsCardProps) {
    return (
        <GlassPanel className="border-glass-border bg-bg-elevated p-6">
            <p className="text-xs font-display tracking-[0.15em] text-white/40 uppercase mb-5">
                {title}
            </p>
            <div className="flex-1 flex flex-col justify-center divide-y divide-white/0.06">
                {stats.map(({ label, values }) => (
                    <div
                        key={label}
                        className="flex items-center justify-between py-3 first:pt-0 last:pb-0"
                    >
                        <span className="text-[15px] font-body text-text-primary">{label}</span>
                        <span
                            className={`text-[15px] font-medium tabular-nums ${getValueColor(label,values)} $ `}
                        >
              {values}
            </span>
                    </div>
                ))}
            </div>
        </GlassPanel>
    );
}