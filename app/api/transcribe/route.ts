// app/api/transcribe/route.ts
//
// Accepts an audio file, forwards it to Groq's Whisper endpoint, returns the transcript
// as plain text. Groq's API is OpenAI-compatible — same request shape as OpenAI's
// /v1/audio/transcriptions, just a different base URL and model name.
//
// Env var required: GROQ_API_KEY (from console.groq.com — server-only, never sent to
// the client; this route is the only thing that ever sees it).
//
// Model choice: whisper-large-v3-turbo. It's Groq's fastest and cheapest Whisper
// variant (~$0.04/hr of audio) — the right choice here since reflections are short,
// single-speaker, non-adversarial audio (someone calmly narrating their own trade,
// not a noisy call center recording). If transcription quality on trading jargon
// (ticker symbols, "FVG", "liquidity sweep", etc.) turns out to be a real problem in
// practice, whisper-large-v3 (non-turbo) is a straightforward one-line model swap —
// slightly slower and pricier, generally a bit more accurate. Don't switch preemptively;
// only switch if you actually see it mis-transcribing the trading-specific terms.

import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { errorResponse } from '@/lib/validations';

const MAX_FILE_SIZE_BYTES = 25 * 1024 * 1024; // Groq's hard cap — reject before wasting a call

export async function POST(request: NextRequest) {
    const supabase = await createClient();

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
        return NextResponse.json(errorResponse('Not authenticated', 401), { status: 401 });
    }

    let incomingFormData: FormData;
    try {
        incomingFormData = await request.formData();
    } catch {
        return NextResponse.json(errorResponse('Invalid form data', 400), { status: 400 });
    }

    const audioFile = incomingFormData.get('audio');
    if (!(audioFile instanceof Blob)) {
        return NextResponse.json(errorResponse('audio field is required', 400), { status: 400 });
    }
    if (audioFile.size === 0) {
        return NextResponse.json(errorResponse('Audio file is empty', 400), { status: 400 });
    }
    if (audioFile.size > MAX_FILE_SIZE_BYTES) {
        return NextResponse.json(
            errorResponse('Audio file exceeds the 25MB limit — this should never happen for a short reflection clip, check the recorder', 400),
            { status: 400 }
        );
    }

    // Build the multipart request Groq expects. `file` is the field name their API
    // requires — not our choice, matches their (OpenAI-compatible) spec.
    const groqFormData = new FormData();
    groqFormData.append('file', audioFile, 'reflection.webm');
    groqFormData.append('model', 'whisper-large-v3-turbo');
    groqFormData.append('response_format', 'text');
    // language is intentionally NOT hardcoded — Whisper auto-detects, which matters
    // if you ever have non-English-speaking traders. Force `language: 'en'` here only
    // if you're certain every user will always speak English.

    let groqResponse: Response;
    try {
        groqResponse = await fetch('https://api.groq.com/openai/v1/audio/transcriptions', {
            method: 'POST',
            headers: { Authorization: `Bearer ${process.env.GROQ_API_KEY}` },
            body: groqFormData,
        });
    } catch (err) {
        console.error('[POST /api/transcribe] Network error calling Groq:', err);
        return NextResponse.json(errorResponse('Transcription service unreachable', 502), { status: 502 });
    }

    if (!groqResponse.ok) {
        const errorText = await groqResponse.text().catch(() => '');
        console.error('[POST /api/transcribe] Groq returned an error:', groqResponse.status, errorText);
        return NextResponse.json(errorResponse('Transcription failed', 502), { status: 502 });
    }

    // response_format: 'text' returns a raw text body, not JSON — read it as text.
    const transcript = (await groqResponse.text()).trim();

    return NextResponse.json({ transcript });
}