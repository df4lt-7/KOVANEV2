"use client";
// components/usages/VoiceReflectionInput.tsx
//
// Drop-in replacement for a plain reflection textarea. Record → auto-transcribe via
// Groq → the transcript lands in an editable textarea, NOT saved automatically as
// final. STT is never perfect, especially on trading jargon and ticker symbols —
// always let the trader review and fix the text before it's treated as their real
// reflection. This is also where the grading engine gets its input, so a garbled
// transcript silently accepted as-is would corrupt a grading call downstream.
//
// This does NOT persist the raw audio anywhere — it's sent to /api/transcribe,
// transcribed, and discarded after. If you want the original audio clip kept
// (narrative_summaries.audio_url is already a field for this), that's a separate
// decision — storage location isn't picked yet (Supabase Storage vs. Cloudinary's
// video/raw upload type). Flag that back to me when you're ready to build it; this
// component only produces the text.

import React from "react";
import { Mic, Square, Loader2, RotateCcw } from "lucide-react";
import { useAudioRecorder } from "@/lib/hooks/useAudioRecorder";

export interface VoiceReflectionInputProps {
    label: string;
    value: string;
    onChange: (text: string) => void;
    placeholder?: string;
}

export function VoiceReflectionInput({ label, value, onChange, placeholder }: VoiceReflectionInputProps) {
    const { status, audioBlob, error, elapsedSeconds, start, stop, reset } = useAudioRecorder();
    const [transcribing, setTranscribing] = React.useState(false);
    const [transcribeError, setTranscribeError] = React.useState<string | null>(null);

    // Once a recording finishes, immediately send it off for transcription —
    // no extra "confirm" click needed, the review step happens on the text itself.
    React.useEffect(() => {
        if (status !== "stopped" || !audioBlob) return;

        (async () => {
            setTranscribing(true);
            setTranscribeError(null);
            try {
                const formData = new FormData();
                formData.append("audio", audioBlob, "reflection.webm");
                const res = await fetch("/api/transcribe", { method: "POST", body: formData });
                const data = await res.json();
                if (!res.ok) throw new Error(data.error ?? "Transcription failed");

                // Append rather than overwrite — lets a trader record a follow-up
                // thought without losing what they already typed or said.
                onChange(value ? `${value} ${data.transcript}` : data.transcript);
            } catch (err) {
                console.error("[VoiceReflectionInput] Transcription failed:", err);
                setTranscribeError(err instanceof Error ? err.message : "Transcription failed — try again");
            } finally {
                setTranscribing(false);
                reset();
            }
        })();
        // eslint-disable-next-line react-hooks/exhaustive-deps -- reset/onChange/value intentionally not in deps, this should only fire once per completed recording
    }, [status, audioBlob]);

    const formatElapsed = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

    return (
        <div>
            <div className="flex items-center justify-between mb-1">
                <label className="block text-[11px] font-mono text-zinc-400 uppercase tracking-wider">{label}</label>
                <div className="flex items-center gap-2">
                    {status === "recording" && (
                        <span className="text-[11px] font-mono text-red-400 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
                            {formatElapsed(elapsedSeconds)}
                        </span>
                    )}
                    {transcribing && (
                        <span className="text-[11px] font-mono text-[#35D0BA] flex items-center gap-1">
                            <Loader2 className="w-3 h-3 animate-spin" />
                            Transcribing...
                        </span>
                    )}
                    <button
                        type="button"
                        onClick={status === "recording" ? stop : start}
                        disabled={transcribing}
                        className={`p-1.5 rounded-lg transition-colors disabled:opacity-50 ${
                            status === "recording"
                                ? "bg-red-500/20 text-red-400 hover:bg-red-500/30"
                                : "bg-[#35D0BA]/10 text-[#35D0BA] hover:bg-[#35D0BA]/20"
                        }`}
                        title={status === "recording" ? "Stop recording" : "Record reflection"}
                    >
                        {status === "recording" ? <Square className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                    </button>
                </div>
            </div>

            <textarea
                rows={2}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className="w-full bg-white/5 border border-white/10 rounded-xl p-2.5 text-xs text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#35D0BA]/50 transition-colors resize-none"
            />

            {(error || transcribeError) && (
                <p className="mt-1 text-[11px] text-red-400 flex items-center gap-1">
                    {error || transcribeError}
                    <button
                        type="button"
                        onClick={reset}
                        className="ml-1 underline hover:text-red-300 flex items-center gap-0.5"
                    >
                        <RotateCcw className="w-2.5 h-2.5" /> retry
                    </button>
                </p>
            )}
        </div>
    );
}