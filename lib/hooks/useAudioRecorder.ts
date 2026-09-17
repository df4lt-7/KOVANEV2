// lib/hooks/useAudioRecorder.ts
//
// Wraps the browser's MediaRecorder API. Produces a Blob when recording stops —
// that Blob is what gets sent to /api/transcribe. Nothing here talks to Groq or
// any backend; this hook's only job is turning the microphone into an audio file.

import { useRef, useState, useCallback } from "react";

export type RecorderStatus = "idle" | "recording" | "stopped" | "error";

export function useAudioRecorder() {
    const [status, setStatus] = useState<RecorderStatus>("idle");
    const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [elapsedSeconds, setElapsedSeconds] = useState(0);

    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const chunksRef = useRef<Blob[]>([]);
    const streamRef = useRef<MediaStream | null>(null);
    const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

    const start = useCallback(async () => {
        setError(null);
        setAudioBlob(null);
        setElapsedSeconds(0);
        chunksRef.current = [];

        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            streamRef.current = stream;

            // webm/opus — small file size, well supported, and Groq accepts it directly
            // (no client-side conversion needed before sending to /api/transcribe).
            const mimeType = MediaRecorder.isTypeSupported("audio/webm;codecs=opus")
                ? "audio/webm;codecs=opus"
                : "audio/webm";

            const recorder = new MediaRecorder(stream, { mimeType });
            mediaRecorderRef.current = recorder;

            recorder.ondataavailable = (e) => {
                if (e.data.size > 0) chunksRef.current.push(e.data);
            };

            recorder.onstop = () => {
                const blob = new Blob(chunksRef.current, { type: mimeType });
                setAudioBlob(blob);
                setStatus("stopped");
                stream.getTracks().forEach((track) => track.stop());
                if (timerRef.current) clearInterval(timerRef.current);
            };

            recorder.start();
            setStatus("recording");
            timerRef.current = setInterval(() => setElapsedSeconds((s) => s + 1), 1000);
        } catch (err) {
            console.error("[useAudioRecorder] Failed to start recording:", err);
            setError(
                err instanceof DOMException && err.name === "NotAllowedError"
                    ? "Microphone access was denied — check your browser permissions."
                    : "Could not access microphone."
            );
            setStatus("error");
        }
    }, []);

    const stop = useCallback(() => {
        mediaRecorderRef.current?.stop();
    }, []);

    const reset = useCallback(() => {
        setStatus("idle");
        setAudioBlob(null);
        setError(null);
        setElapsedSeconds(0);
        chunksRef.current = [];
    }, []);

    return { status, audioBlob, error, elapsedSeconds, start, stop, reset };
}