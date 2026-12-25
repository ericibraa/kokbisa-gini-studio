"""Generate gentle, intimate Gemini TTS voiceover lines + word-level timestamps
for IGStory-HariIbu-Ijal, reusing Ijal's canonical voice (voice_8mhh7inxn16e).
"""
import base64
import hashlib
import json
import os
import sys
import tempfile
import wave
from typing import Any

from dotenv import load_dotenv

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
if SCRIPT_DIR not in sys.path:
    sys.path.insert(0, SCRIPT_DIR)

import generate_audio as ga  # noqa: E402
import generate_blooper_audio as gba  # noqa: E402

EPISODE_SLUG = "igstory-hari-ibu-ijal"


def synthesize_line_cached(
    line: dict[str, Any],
    tmp_dir: str,
    cache_dir: str,
    rpm_delay: float = 2.0,
) -> tuple[str, list[dict[str, Any]], str, float]:
    tag = line["id"]
    text = line["text"]
    tts_text = line.get("tts_text", text)
    style = line["style"]
    voice = line["voice"]
    tts_model = line.get("tts_model", "gemini-3.8-flash-tts")
    cache_v = int(line.get("cache_v", 1))

    fp_payload: dict[str, Any] = {"text": text, "style": style, "voice": voice, "model": tts_model, "v": cache_v}
    if tts_text != text:
        fp_payload["tts_text"] = tts_text
    fp = hashlib.sha256(
        json.dumps(fp_payload, sort_keys=True, ensure_ascii=False).encode("utf-8")
    ).hexdigest()[:12]

    cached_wav = os.path.join(cache_dir, f"{tag}_{fp}.wav")
    cached_meta = os.path.join(cache_dir, f"{tag}_{fp}.json")
    if os.path.isfile(cached_wav) and os.path.getsize(cached_wav) > 1000 and os.path.isfile(cached_meta):
        with open(cached_meta, "r", encoding="utf-8") as mf:
            meta = json.load(mf)
        print(f"  [CACHE] Reusing {tag} ({fp}) dur={meta['dur_sec']:.2f}s", flush=True)
        return cached_wav, meta["words"], meta["tr_text"], meta["dur_sec"]

    raw_wav = os.path.join(tmp_dir, f"{tag}_raw.wav")
    clean_wav = os.path.join(tmp_dir, f"{tag}_clean.wav")

    def _do_tts(chosen_model: str, key_idx: int) -> Any:
        c = ga.make_client(key_idx, timeout_ms=85000)
        eff_voice = voice
        payload = [
            {
                "type": "user_input",
                "content": [
                    {
                        "type": "text",
                        "text": tts_text,
                        "annotations": [{"type": "speech_metadata", "style": style}],
                    }
                ],
            }
        ]
        try:
            return c.interactions.create(
                model=chosen_model,
                input=payload,
                response_format={"type": "audio"},
                generation_config={"speech_config": [{"voice": eff_voice}]},
            )
        except Exception as exc:
            err_s = str(exc)
            if eff_voice.startswith("voice_") and any(
                tok in err_s for tok in ("403", "404", "NOT_FOUND", "PERMISSION_DENIED", "not found")
            ):
                eff_voice = ga.resolve_voice_for_key(key_idx, eff_voice)
                return c.interactions.create(
                    model=chosen_model,
                    input=payload,
                    response_format={"type": "audio"},
                    generation_config={"speech_config": [{"voice": eff_voice}]},
                )
            raise

    print(f"  -> Synthesizing {tag} (model={tts_model}, voice={voice})...", flush=True)
    alt_model = "gemini-3.8-flash-lite-tts" if tts_model == "gemini-3.8-flash-tts" else "gemini-3.8-flash-tts"
    try:
        inter = ga.call_with_retry(f"{tag} TTS", tts_model, rpm_delay, lambda k: _do_tts(tts_model, k))
    except Exception as exc:
        if ga.is_key_switchable_error(str(exc)) or "exhausted" in str(exc) or isinstance(exc, TimeoutError):
            print(f"  [FALLBACK] {tag} switching to {alt_model}", flush=True)
            inter = ga.call_with_retry(f"{tag} TTS fallback", alt_model, rpm_delay, lambda k: _do_tts(alt_model, k))
        else:
            raise

    with open(raw_wav, "wb") as wf:
        wf.write(base64.b64decode(inter.output_audio.data))

    start_ms, end_ms = gba.compute_energy_trim_bounds(raw_wav)
    # Keep tiny soft breath margins for intimate monologue feel
    start_ms = max(0, start_ms - 40)
    with wave.open(raw_wav, "rb") as rwf:
        raw_total_ms = int((rwf.getnframes() / float(rwf.getframerate())) * 1000)
    end_ms = min(raw_total_ms, end_ms + 90)
    dur_ms = max(250, end_ms - start_ms)
    fade_out_start = max(0.0, (dur_ms / 1000.0) - 0.06)

    # Gentle intimate voice mastering: slight warm low-end rolloff, soft leveling (-17 LUFS), clean fade
    ga.run_ffmpeg([
        "-i", raw_wav,
        "-ss", f"{start_ms / 1000.0:.3f}",
        "-t", f"{dur_ms / 1000.0:.3f}",
        "-af", f"highpass=f=70,loudnorm=I=-17:TP=-1.8:LRA=10,afade=t=in:st=0:d=0.03,afade=t=out:st={fade_out_start:.3f}:d=0.06",
        "-ar", "44100", "-ac", "1",
        clean_wav,
    ])

    raw_words, tr_text = ga.transcribe_wav(clean_wav, tag, rpm_delay=rpm_delay)
    with wave.open(clean_wav, "rb") as wf:
        dur_sec = wf.getnframes() / float(wf.getframerate())
    clean_ms = round(dur_sec * 1000)

    aligned_words = gba.align_script_words_to_audio(text, raw_words, clean_ms)

    os.makedirs(cache_dir, exist_ok=True)
    with open(clean_wav, "rb") as src, open(cached_wav, "wb") as dst:
        dst.write(src.read())
    with open(cached_meta, "w", encoding="utf-8") as mf:
        json.dump(
            {"words": aligned_words, "raw_words": raw_words, "tr_text": tr_text, "dur_sec": dur_sec},
            mf,
            indent=2,
            ensure_ascii=False,
        )

    print(f"     {tag}: raw_clean={dur_sec:.2f}s | heard: {tr_text}", flush=True)
    return cached_wav, aligned_words, tr_text, dur_sec


def compact_long_silences(
    in_wav: str,
    out_wav: str,
    max_sil_sec: float = 0.24,
    rms_thresh: float = 0.012,
    crossfade_ms: int = 18,
) -> tuple[bool, float]:
    """Shorten overly long internal dead-air pauses smoothly (preserving natural voice speed)."""
    import math
    import struct

    with wave.open(in_wav, "rb") as wf:
        sr = wf.getframerate()
        ch = wf.getnchannels()
        sw = wf.getsampwidth()
        n = wf.getnframes()
        raw = wf.readframes(n)
    if ch != 1 or sw != 2 or n == 0:
        return False, n / float(sr)

    samples = list(struct.unpack(f"<{n}h", raw))
    win = max(1, int(sr * 0.02))
    max_sil_frames = int(max_sil_sec * sr)
    keep_half = max_sil_frames // 2
    xfade = max(1, int((crossfade_ms / 1000.0) * sr))

    # Detect contiguous silent runs > max_sil_frames
    cut_ranges: list[tuple[int, int]] = []
    i = 0
    sil_start: int | None = None
    while i < n:
        end_i = min(n, i + win)
        chunk = samples[i:end_i]
        rms = math.sqrt(sum(s * s for s in chunk) / len(chunk)) / 32768.0
        if rms < rms_thresh:
            if sil_start is None:
                sil_start = i
        else:
            if sil_start is not None:
                sil_len = i - sil_start
                # Only compact strictly internal pauses (not leading/trailing)
                if sil_start > 0 and sil_len > max_sil_frames + xfade:
                    cut_s = sil_start + keep_half
                    cut_e = i - keep_half
                    if cut_e - cut_s > xfade:
                        cut_ranges.append((cut_s, cut_e))
                sil_start = None
        i = end_i

    if not cut_ranges:
        return False, n / float(sr)

    out_samples: list[int] = []
    cursor = 0
    for cut_s, cut_e in cut_ranges:
        out_samples.extend(samples[cursor:cut_s])
        # Smooth crossfade across splice boundary so zero clicks
        tail_len = min(xfade, len(out_samples), n - cut_e)
        if tail_len > 0:
            for k in range(tail_len):
                t = k / float(tail_len)
                a = out_samples[-tail_len + k]
                b = samples[cut_e + k]
                out_samples[-tail_len + k] = int(a * (1.0 - t) + b * t)
            cursor = cut_e + tail_len
        else:
            cursor = cut_e
    out_samples.extend(samples[cursor:])

    with wave.open(out_wav, "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(struct.pack(f"<{len(out_samples)}h", *out_samples))

    return True, len(out_samples) / float(sr)


def main() -> None:
    root_dir = os.path.abspath(os.path.join(SCRIPT_DIR, ".."))
    load_dotenv(os.path.join(root_dir, ".env"), override=True)
    ga._API_KEYS = ga.load_api_keys()
    assert ga._API_KEYS, "GEMINI_API_KEY missing in .env"
    print(f"[KEYS] Loaded {len(ga._API_KEYS)} Gemini API key(s).", flush=True)

    episode_dir = os.path.join(root_dir, "src", "episodes", EPISODE_SLUG)
    with open(os.path.join(episode_dir, "script.json"), "r", encoding="utf-8") as f:
        lines = json.load(f)

    audio_dir = os.path.join(root_dir, "public", "episodes", EPISODE_SLUG, "audio")
    cache_dir = os.path.join(episode_dir, ".audio-cache", "lines")
    os.makedirs(audio_dir, exist_ok=True)
    os.makedirs(cache_dir, exist_ok=True)

    timing_out: list[dict[str, Any]] = []

    with tempfile.TemporaryDirectory() as tmp_dir:
        for line in lines:
            wav_path, words, tr_text, dur_sec = synthesize_line_cached(line, tmp_dir, cache_dir, rpm_delay=2.0)
            target_dur = float(line["target_end_sec"]) - float(line["target_start_sec"])

            final_wav = wav_path
            applied_tempo = 1.0
            compacted = False

            # First: gently tighten excessive internal dead-air pauses if clip runs longer than target window
            if dur_sec > target_dur + 0.15:
                compacted_wav = os.path.join(tmp_dir, f"{line['id']}_compact.wav")
                did_compact, new_dur = compact_long_silences(
                    wav_path, compacted_wav, max_sil_sec=0.22, rms_thresh=0.012
                )
                if did_compact:
                    print(f"     [PAUSE] {line['id']}: compacted internal pauses {dur_sec:.2f}s -> {new_dur:.2f}s", flush=True)
                    final_wav = compacted_wav
                    dur_sec = new_dur
                    compacted = True

            # Second: only apply subtle pitch-preserving atempo (<= 1.12x max) if still longer than target
            if dur_sec > target_dur + 0.2:
                needed_tempo = min(1.12, dur_sec / target_dur)
                stretched = os.path.join(tmp_dir, f"{line['id']}_tempo.wav")
                ga.run_ffmpeg([
                    "-i", final_wav,
                    "-af", f"atempo={needed_tempo:.4f}",
                    "-ar", "44100", "-ac", "1",
                    stretched,
                ])
                final_wav = stretched
                applied_tempo = needed_tempo
                with wave.open(final_wav, "rb") as wf:
                    dur_sec = wf.getnframes() / float(wf.getframerate())
                print(f"     [TEMPO] {line['id']}: applied atempo={applied_tempo:.3f} -> {dur_sec:.2f}s (target {target_dur:.2f}s)", flush=True)

            # Re-transcribe final audio if compacted or tempo-adjusted so word timestamps are 100% millisecond-exact!
            if compacted or applied_tempo != 1.0:
                raw_words_final, tr_text_final = ga.transcribe_wav(final_wav, f"{line['id']}_final", rpm_delay=1.5)
                words = gba.align_script_words_to_audio(line["text"], raw_words_final, round(dur_sec * 1000))
                tr_text = tr_text_final

            out_mp3 = os.path.join(audio_dir, f"{line['id']}.mp3")
            ga.run_ffmpeg([
                "-i", final_wav,
                "-codec:a", "libmp3lame",
                "-q:a", "2",
                out_mp3,
            ])

            timing_out.append({
                "id": line["id"],
                "speaker": line["speaker"],
                "audioFile": f"episodes/{EPISODE_SLUG}/audio/{line['id']}.mp3",
                "text": line["text"],
                "heard": tr_text,
                "targetStartSec": float(line["target_start_sec"]),
                "targetEndSec": float(line["target_end_sec"]),
                "durationSec": round(dur_sec, 3),
                "durationFrames": round(dur_sec * 30),
                "appliedTempo": round(applied_tempo, 3),
                "words": words,
            })

    timing_path = os.path.join(episode_dir, "timing.json")
    with open(timing_path, "w", encoding="utf-8") as tf:
        json.dump(
            {
                "fps": 30,
                "totalDurationFrames": 840,
                "totalDurationSec": 28.0,
                "lines": timing_out,
            },
            tf,
            indent=2,
            ensure_ascii=False,
        )
    print(f"\n[DONE] Wrote {timing_path}", flush=True)
    for item in timing_out:
        print(f"  - {item['id']}: dur={item['durationSec']:.2f}s ({item['durationFrames']}f) target={item['targetStartSec']:.1f}..{item['targetEndSec']:.1f}s")
        print("    words:", " | ".join(f"{w['text']}({w['startMs']}ms)" for w in item["words"]))


if __name__ == "__main__":
    main()
