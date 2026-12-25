"""Generate Gemini TTS audio + word/beat-accurate timing & mouth envelopes
for S2StoryCurhatWeekend, separating spoken tts_text ('tiga D') from displayed
captions ('3D!') and preserving exact beat frame spans for synchronized 2D/3D cues.
"""
import base64
import hashlib
import json
import math
import os
import tempfile
import wave
from typing import Any

from dotenv import load_dotenv
from mutagen.mp3 import MP3

import generate_audio as ga
import generate_blooper_audio as gba


def align_story_words(
    script_text: str,
    raw_words: list[dict[str, Any]],
    total_ms: int,
) -> list[dict[str, Any]]:
    """Map script tokens accurately onto transcribed speech timing, collapsing 'tiga D' -> '3D!'."""
    tokens = [t for t in script_text.strip().split() if t]
    if not tokens:
        return []

    merged_raw: list[dict[str, Any]] = []
    i = 0
    while i < len(raw_words):
        curr = raw_words[i]
        curr_norm = curr["text"].strip(".,!?\"'").lower()
        if i + 1 < len(raw_words):
            nxt = raw_words[i + 1]
            nxt_norm = nxt["text"].strip(".,!?\"'").lower()
            if curr_norm == "tiga" and nxt_norm in ("d", "di", "de"):
                merged_raw.append({
                    "text": "3D",
                    "startMs": curr["startMs"],
                    "endMs": max(curr["startMs"] + 80, nxt["endMs"]),
                })
                i += 2
                continue
        merged_raw.append(curr)
        i += 1

    if len(tokens) == len(merged_raw):
        out: list[dict[str, Any]] = []
        for idx, (tok, rw) in enumerate(zip(tokens, merged_raw)):
            s_ms = 20 if idx == 0 and rw["startMs"] > 140 else max(0, rw["startMs"])
            e_ms = min(total_ms, max(s_ms + 70, rw["endMs"]))
            out.append({"text": tok, "startMs": s_ms, "endMs": e_ms})
        return out

    return gba.align_script_words_to_audio(script_text, merged_raw, total_ms)


def synthesize_story_line(
    text: str,
    tts_text: str,
    style: str,
    voice: str,
    tts_model: str,
    tmp_dir: str,
    tag: str,
    line_cache_dir: str,
    rpm_delay: float = 5.0,
) -> tuple[str, list[dict[str, Any]], str, float]:
    fp = hashlib.sha256(
        json.dumps({"tts_text": tts_text, "text": text, "style": style, "voice": voice, "v": 1}, sort_keys=True, ensure_ascii=False).encode("utf-8")
    ).hexdigest()[:12]
    cached_wav = os.path.join(line_cache_dir, f"{tag}_{fp}.wav")
    cached_meta = os.path.join(line_cache_dir, f"{tag}_{fp}.json")
    if os.path.isfile(cached_wav) and os.path.getsize(cached_wav) > 1000 and os.path.isfile(cached_meta):
        with open(cached_meta, "r", encoding="utf-8") as mf:
            meta = json.load(mf)
        print(f"  [LINE CACHE] Reusing {tag} ({fp})", flush=True)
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
            if eff_voice.startswith("voice_") and any(tok in err_s for tok in ("403", "404", "NOT_FOUND", "PERMISSION_DENIED", "not found")):
                eff_voice = ga.resolve_voice_for_key(key_idx, eff_voice)
                return c.interactions.create(
                    model=chosen_model,
                    input=payload,
                    response_format={"type": "audio"},
                    generation_config={"speech_config": [{"voice": eff_voice}]},
                )
            raise

    print(f"  -> Synthesizing {tag} (model={tts_model}, voice={voice})...", flush=True)
    alt_model = "gemini-3.8-flash-tts" if tts_model == "gemini-3.8-flash-lite-tts" else "gemini-3.8-flash-lite-tts"
    try:
        inter = ga.call_with_retry(f"{tag} TTS", tts_model, rpm_delay, lambda k: _do_tts(tts_model, k))
    except Exception as exc:
        if ga.is_key_switchable_error(str(exc)) or "exhausted" in str(exc) or isinstance(exc, TimeoutError):
            print(f"  [Fallback] {tag} switching to {alt_model}", flush=True)
            inter = ga.call_with_retry(f"{tag} TTS fallback", alt_model, rpm_delay, lambda k: _do_tts(alt_model, k))
        else:
            raise

    with open(raw_wav, "wb") as f:
        f.write(base64.b64decode(inter.output_audio.data))

    start_ms, end_ms = gba.compute_energy_trim_bounds(raw_wav)
    dur_ms = max(180, end_ms - start_ms)
    fade_st = max(0.0, (dur_ms / 1000.0) - 0.025)

    ga.run_ffmpeg([
        "-i", raw_wav,
        "-ss", f"{start_ms / 1000.0:.3f}",
        "-t", f"{dur_ms / 1000.0:.3f}",
        "-af", f"highpass=f=80,loudnorm=I=-16:TP=-1.5:LRA=11,afade=t=out:st={fade_st:.3f}:d=0.025",
        "-ar", "44100", "-ac", "1",
        clean_wav,
    ])

    raw_words, tr_text = ga.transcribe_wav(clean_wav, tag, rpm_delay=rpm_delay)
    with wave.open(clean_wav, "rb") as wf:
        dur_sec = wf.getnframes() / float(wf.getframerate())
    clean_ms = round(dur_sec * 1000)

    aligned_words = align_story_words(text, raw_words, clean_ms)

    os.makedirs(line_cache_dir, exist_ok=True)
    with open(clean_wav, "rb") as src_f, open(cached_wav, "wb") as dst_f:
        dst_f.write(src_f.read())
    with open(cached_meta, "w", encoding="utf-8") as mf:
        json.dump(
            {"words": aligned_words, "raw_words": raw_words, "tr_text": tr_text, "dur_sec": dur_sec},
            mf,
            ensure_ascii=False,
        )

    print(f"     {tag}: {dur_sec:.2f}s | heard: {tr_text}", flush=True)
    return cached_wav, aligned_words, tr_text, dur_sec


def main() -> None:
    episode_slug = "s2-story-curhat-weekend"
    root_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
    load_dotenv(os.path.join(root_dir, ".env"), override=True)
    ga._API_KEYS = ga.load_api_keys()
    assert ga._API_KEYS, "GEMINI_API_KEY missing in .env"
    print(f"[KEYS] Loaded {len(ga._API_KEYS)} Gemini API key(s).", flush=True)

    episode_dir = os.path.join(root_dir, "src", "episodes", episode_slug)
    with open(os.path.join(episode_dir, "script.json"), "r", encoding="utf-8") as f:
        scene = json.load(f)[0]

    audio_dir = os.path.join(root_dir, "public", "episodes", episode_slug, "audio")
    line_cache_dir = os.path.join(episode_dir, ".audio-cache", "lines")
    os.makedirs(audio_dir, exist_ok=True)
    os.makedirs(line_cache_dir, exist_ok=True)

    vo_delay = int(scene["vo_delay_frames"])
    tail_pad = int(scene["tail_padding_frames"])
    final_mp3 = os.path.join(audio_dir, f"{scene['id']}.mp3")

    captions: list[dict[str, Any]] = []
    beat_turns: list[dict[str, Any]] = []
    envelopes: list[tuple[int, list[float]]] = []

    with tempfile.TemporaryDirectory() as tmp_dir:
        concat_list = os.path.join(tmp_dir, f"{scene['id']}_concat.txt")
        concat_entries: list[str] = []
        cursor_ms = 0

        for idx, line in enumerate(scene["lines"]):
            tag = f"{scene['id']}_B{idx + 1}"
            beat_id = line["beat_id"]
            speaker = line["speaker"]
            pause_ms = int(line.get("pause_after_ms", 0))
            max_end_ms = line.get("max_end_ms")

            clean_wav, words, tr_text, _ = synthesize_story_line(
                text=line["text"],
                tts_text=line.get("tts_text", line["text"]),
                style=line["style"],
                voice=line["voice"],
                tts_model=line.get("tts_model", "gemini-3.8-flash-tts"),
                tmp_dir=tmp_dir,
                tag=tag,
                line_cache_dir=line_cache_dir,
                rpm_delay=5.0,
            )

            use_wav = clean_wav
            if max_end_ms is not None:
                trimmed = os.path.join(tmp_dir, f"{tag}_trimmed.wav")
                ga.run_ffmpeg([
                    "-i", clean_wav,
                    "-t", f"{int(max_end_ms) / 1000.0:.3f}",
                    "-ar", "44100", "-ac", "1", trimmed,
                ])
                use_wav = trimmed

            concat_entries.append(f"file '{use_wav}'")
            env, wav_sec = ga.compute_wav_mouth_envelope(use_wav, ga.FPS)
            line_ms = round(wav_sec * 1000)

            for w in words:
                s_ms = cursor_ms + w["startMs"]
                e_ms = cursor_ms + w["endMs"]
                captions.append({
                    "text": w["text"] if len(captions) == 0 else f" {w['text']}",
                    "startMs": s_ms,
                    "endMs": e_ms,
                    "timestampMs": round((s_ms + e_ms) / 2),
                    "confidence": 1.0,
                    "speaker": speaker,
                })

            start_f = vo_delay + math.floor((cursor_ms / 1000.0) * ga.FPS)
            end_f = vo_delay + math.ceil(((cursor_ms + line_ms) / 1000.0) * ga.FPS)
            beat_turns.append({
                "beatId": beat_id,
                "speaker": speaker,
                "startMs": cursor_ms,
                "endMs": cursor_ms + line_ms,
                "startFrame": start_f,
                "endFrame": end_f,
                "heard": tr_text,
            })
            envelopes.append((start_f, env))
            cursor_ms += line_ms

            if pause_ms > 0 and idx < len(scene["lines"]) - 1:
                sil_wav = os.path.join(tmp_dir, f"{tag}_sil.wav")
                ga.generate_silence_wav(sil_wav, pause_ms)
                concat_entries.append(f"file '{sil_wav}'")
                cursor_ms += pause_ms

        with open(concat_list, "w", encoding="utf-8") as cf:
            cf.write("\n".join(concat_entries) + "\n")

        ga.run_ffmpeg([
            "-f", "concat", "-safe", "0", "-i", concat_list,
            "-ar", "44100", "-ac", "2", "-c:a", "libmp3lame", "-b:a", "192k", final_mp3,
        ])

    dur_sec = float(MP3(final_mp3).info.length)
    last_spoken_sec = max((c["endMs"] for c in captions), default=0) / 1000.0
    vo_frames = math.ceil(max(dur_sec, last_spoken_sec) * ga.FPS)
    total_frames = vo_delay + vo_frames + tail_pad

    mouth_track = [0.0] * total_frames
    for sf, ev in envelopes:
        for j, val in enumerate(ev):
            ti = sf + j
            if 0 <= ti < total_frames:
                mouth_track[ti] = max(mouth_track[ti], val)

    scene_out = {
        "id": scene["id"],
        "name": scene["name"],
        "audioFile": f"episodes/{episode_slug}/audio/{scene['id']}.mp3",
        "durationSec": round(dur_sec, 4),
        "spokenSec": round(last_spoken_sec, 4),
        "voDelayFrames": vo_delay,
        "voDurationFrames": vo_frames,
        "tailPaddingFrames": tail_pad,
        "durationInFrames": total_frames,
        "transitionAfterFrames": 0,
        "speakerTurns": [
            {
                "speaker": "Ijal",
                "startMs": beat_turns[0]["startMs"],
                "endMs": beat_turns[-1]["endMs"],
                "startFrame": beat_turns[0]["startFrame"],
                "endFrame": beat_turns[-1]["endFrame"],
            }
        ],
        "beatTurns": beat_turns,
        "mouthEnvelopeBySpeaker": {"Ijal": mouth_track},
        "captions": captions,
    }

    payload = {
        "fps": ga.FPS,
        "totalDurationInFrames": total_frames,
        "totalDurationSec": round(total_frames / ga.FPS, 2),
        "scenes": [scene_out],
    }
    with open(os.path.join(episode_dir, "timing.json"), "w", encoding="utf-8") as f:
        json.dump(payload, f, indent=2, ensure_ascii=False)

    print(
        f"\nDONE [{episode_slug}]! mp3={dur_sec:.2f}s ({vo_frames}f VO + {vo_delay}f delay + {tail_pad}f hold) "
        f"-> total={total_frames}f ({total_frames / ga.FPS:.2f}s)"
    )


if __name__ == "__main__":
    main()
