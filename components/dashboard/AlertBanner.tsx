import {GlassPanel} from "@/components/usages/GlassPanel";

interface AlertBannerProps { label: string; message: string; cta: string; }

export default function AlertBanner({ label, message, cta }: AlertBannerProps) {
    return ( <GlassPanel >

        <div className="flex items-center justify-between rounded-xl border border-glass-border bg-bg-elevated px-5 py-4">

            <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-accent-risk" />
                <span className="text-accent-risk font-medium">{label}</span>
                <span className="text-text-muted">{message}</span>
            </div>
            <a href={"/account/[accountID]"} className="text-text-muted text-sm hover:underline focus:underline cursor-pointer">
                {cta} →
            </a>
        </div></GlassPanel>
    );
}