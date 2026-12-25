# Audio, Gemini TTS & Caption Sync Pipeline

Reference implementation:
- `/home/hotds-eric/Documents/Projects/animasi-kue-putu/scripts/generate_audio.py`
- `/home/hotds-eric/Documents/Projects/animasi-kue-putu/scripts/generate_sfx.py`

## 1. Python Environment

Create a local `.venv` (gitignored) with:
```bash
uv pip install google-genai python-dotenv imageio-ffmpeg mutagen
```
Load `GEMINI_API_KEY` from `.env` via `load_dotenv()`. Never echo or commit `.env`.

## 2. Natural Indonesian Voiceover (`gemini-3.8-flash-tts`)

- **Default Voice:** `VOICE = "id-id-podcaster-1"` (warm, natural Jakarta conversational delivery).
- **Script Guidelines:**
  - Always address viewers as `"kamu"` (e.g., *"Kamu tahu nggak..."*, *"Selamat, kamu berhasil..."*).
  - Use short punchy sentences with natural conversational connectors (*"Nah, ini kuncinya."*, *"Kok bisa?"*, *"Gampang kan?"*).
  - Pass per-scene acting cues in `annotations` as `{"type": "speech_metadata", "style": "..."}` describing pace, smile, emphasis words, and storytelling warmth.
- **API Call Pattern:**
  ```python
  inter = client.interactions.create(
      model="gemini-3.8-flash-tts",
      input=[{
          "type": "user_input",
          "content": [{
              "type": "text",
              "text": scene["text"],
              "annotations": [{"type": "speech_metadata", "style": scene["style"]}],
          }],
      }],
      response_format={"type": "audio"},
      generation_config={"speech_config": [{"voice": VOICE}]},
  )
  ```

## 3. Exact Word Timestamps & Loudness Normalization

1. Upload the raw WAV via `up = client.files.upload(file=raw_wav)`.
2. **Critical MIME Type Rule:** Pass `"mime_type": up.mime_type` (which may be `audio/x-wav`), NOT hardcoded `"audio/wav"`, to `gemini-3.5-transcribe`:
   ```python
   tr = client.interactions.create(
       model="gemini-3.5-transcribe",
       input=[{"type": "audio", "uri": up.uri, "mime_type": up.mime_type}],
       generation_config={
           "transcription_config": {
               "mode": {"type": "verbatim", "timestamp_granularities": ["word"]}
           }
       },
   )
   ```
3. Compute `trim_start_ms = max(0, raw_words[0]["startMs"] - 60)` and `last_end_ms = raw_words[-1]["endMs"] + 120` so leading/trailing dead air is removed without clipping breaths.
4. Normalize & export stereo `192k` MP3 using FFmpeg:
   `-af "highpass=f=80,loudnorm=I=-16:TP=-1.5:LRA=11" -ar 44100 -ac 2 -c:a libmp3lame -b:a 192k`.
5. Shift all caption timestamps by `-trim_start_ms`, add a leading space to tokens after index `0`, and compute exact `voDurationFrames`, `durationInFrames = voDelayFrames + voDurationFrames + tailPaddingFrames`, and `totalDurationInFrames = sum(scene.durationInFrames) - sum(scene.transitionAfterFrames)`.

## 4. SFX & BGM Mix Rules

- Generate crisp procedural WAV SFX in `public/sfx/` (`sfx-whoosh.wav`, `sfx-pop.wav`, `sfx-chime-win.wav`, plus topic-specific Foley like `sfx-putu-whistle.wav`, `sfx-steam-hiss.wav`, `sfx-sprinkle.wav`) and background music (`bgm-cozy-marimba.wav`).
- Mount `<Audio>` from `@remotion/media` inside scenes at exact word-aligned `from` frames (`0.45–0.65` for pops/whooshes, `~0.18` for ambient loops).
- In the master composition (`<Track name="Background Music">`), play `bgm-cozy-marimba.wav` on `loop` at `0.12` base volume, ducking to `0.05` under Scene 1 hook audio (`f=0..95`) and fading smoothly to `0` over the final `48` frames.
