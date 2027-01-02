# `script.json` & TTS Reference (`scripts/generate_audio.py`)

This reference documents the exact schema read by `scripts/generate_audio.py` (`FPS = 30`, default voice `id-id-podcaster-1`, default TTS model `gemini-3.8-flash-lite-tts`).

## 1. Supported Scene Schemas

### A. Single-Speaker Schema (Edutainment / Explainer Monolog)
```json
[
  {
    "id": "scene1",
    "name": "Hook — ...",
    "text": "Spoken Indonesian text here.",
    "style": "Curious, slightly dramatic 28-year-old Jakarta Indonesian storyteller, conversational pacing",
    "vo_delay_frames": 24,
    "tail_padding_frames": 16,
    "transition_after_frames": 12
  }
]
```
- Can also include `"speaker"` and `"voice"` at the scene level if overriding the default `Narator` / `id-id-podcaster-1`.

### B. Multi-Speaker Schema (Drama / Dialogue Episodes)
```json
[
  {
    "id": "s1_momen_jujur",
    "name": "Scene 1 - ...",
    "vo_delay_frames": 12,
    "tail_padding_frames": 75,
    "transition_after_frames": 0,
    "lines": [
      {
        "speaker": "Ijal",
        "voice": "voice_8mhh7inxn16e",
        "tts_model": "gemini-3.8-flash-lite-tts",
        "style": "Calm, warm, friendly young Indonesian office coworker",
        "text": "Iya, Le.",
        "pause_after_ms": 160
      }
    ]
  }
]
```

### C. Silent Scene Schema (Visual-Only Beats)
```json
{
  "id": "s4_transisi",
  "name": "Silent Reaction Beat",
  "silent": true,
  "duration_frames": 45,
  "vo_delay_frames": 0,
  "transition_after_frames": 0
}
```

## 2. Verified Character Voices (Single Source of Truth: `src/episodes/kar-voice-canon.json`)

All canon voice IDs, canon genders, and strict model locks are defined in `src/episodes/kar-voice-canon.json` (kept aligned with `src/episodes/kar-voices.json` and `src/episodes/kar-voice-locks.json`). **Never guess an unlisted character's gender from their name.**

| Speaker | Canon Gender | Voice ID | Strict Model Lock | Typical Register |
|---|---|---|---|---|
| `Narator` | `male` | `id-id-podcaster-1` | — | Warm Indonesian storyteller / lighthearted Dunia Ijal observer |
| `Ijal` | `male` | `voice_8mhh7inxn16e` | — | Relatable young coworker (`"gua/lu"` to peers, polite `"saya"` to bosses) |
| `Lole` | `male` | `id-id-assistant-1` | — | Close buddy, dry witty humor (canon **male** — never write `woman`/`female` in `style`) |
| `Raka` | `male` | `voice_e48gckywmef2` | — | Nervous/awkward/ambitious coworker |
| `Mas Dimas` | `male` | `voice_n7za1a7s4hqu` | — | Relaxed, supportive team lead |
| `Pak Hendra` | `male` | `voice_r2coi3z0snvd` | — | Formal, authoritative manager/HRD |
| `Bu Sinta` | `female` | `voice_hrda1aespbf7` | — | Professional HR/senior figure |
| `Direktur` | `male` | `voice_blku18o959lr` | — | Executive / upper management |
| `Klien` | `male` | `voice_qgihk780suux` | — | External client / Audit voice |
| `Sari` | `female` | `Sulafat` | `gemini-3.8-flash-tts` | Warm, gentle, softly assertive friend (strict lock, no fallback) |
| `Mira` | `female` | `Kore` | `gemini-3.8-flash-tts` | Crisp, confident, playful friend (strict lock, no fallback) |

## 3. Practical TTS Writing Rules

- **Which field does TTS read?**
  - `scripts/generate_audio.py` (used by `epXX` and `s2-epXX`) reads `line["text"]` directly — so write TTS-safe spelling right inside `text`.
  - `scripts/generate_story_weekend_audio.py` and `scripts/generate_blooper_audio.py` read `line.get("tts_text", line["text"])`, allowing phonetic `tts_text` (`"tiga D"`) separate from caption display `text` (`"3D"`).
- **Numbers, slang & abbreviations:** write `"gua"` instead of `"gw"`, `"tiga D"` instead of `"3D"`, and spell out tricky numbers (`"dua puluh empat jam"`, `"ketujuh puluh dua"`, `"seratus persen"`, `"persen"` instead of `%`, `"tiga kali lipat"` instead of `"3x"`).
- **Pause & beat control (Season 2 calibrated):**
  - `...` inside `text` creates a natural hesitation or breath beat (`"Ini... makasih ya..."`, `"Ja... Jall?"`).
  - `pause_after_ms` adds explicit silence between lines in multi-speaker scenes:
    - `100–260ms`: quick banter or snappy dialogue exchanges (e.g. Lole/Ijal/Raka in `s2-ep01`, `s2-ep05`).
    - `400–600ms`: awkward emotional beat or realization.
    - `950–1350ms`: reflective narrator pauses or dramatic scene shifts (`s2-ep05`).
    - `3400ms`: long mid-VO plot-twist pause so a diegetic UI/SFX event (such as incoming WA notification in `s2-ep01` Cold Open) lands before the second half of the narration.
  - `vo_delay_frames` (`10–36` frames at 30fps) lets the camera or silent opening beat establish before speech starts. Keep visual motion or UI action visible from frame `0` so swipe-away doesn't trigger during `vo_delay_frames`.
- **Style & model direction:** write `style` in descriptive English focused on **acting, emotion, intonation, pacing, and word emphasis** (e.g. `Dry comedic beat before 'dua ekor', playful Jakarta cadence`). **Do not manually hardcode conflicting gender cues** — `scripts/generate_audio.py` automatically composes the canon gender anchor from `src/episodes/kar-voice-canon.json` and rejects gender contradictions, voice/model mismatches, or silent fallback attempts in preflight before spending any TTS quota.
- **Audio pipeline & preflight reminder:**
  - Always run offline preflight first (0 API quota): `.venv/bin/python scripts/generate_audio.py --episode <slug> --preflight-only` and `.venv/bin/python scripts/validate_voice_locks.py`.
  - Generate timing via `.venv/bin/python scripts/generate_audio.py --episode <slug> --use-cache`.
  - **Legacy isolation:** never edit or regenerate approved existing episodes/manifests/caches; new rules apply strictly to upcoming productions (`--legacy-metadata` exists only for archived legacy inspection).
