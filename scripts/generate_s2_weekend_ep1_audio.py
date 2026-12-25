"""Generate Gemini TTS audio, word-aligned captions, mouth envelopes, and
sample-accurate Opsi-1 censor cut ('di-ko—' + censor beep span) for
s2-weekend-ep01-rotasi-it.
"""
import argparse
import base64
import hashlib
import json
import math
import os
import re
import tempfile
import wave
from typing import Any

from dotenv import load_dotenv
from mutagen.mp3 import MP3

import generate_audio as ga
import generate_blooper_audio as gba


EPISODE_SLUG = "s2-weekend-ep01-rotasi-it"


def normalize_spoken_tokens(raw_words: list[dict[str, Any]]) -> list[dict[str, Any]]:
    """Collapse phonetic spellings ('ai ti', 'si si ti vi', 'di em') into display tokens."""
    merged: list[dict[str, Any]] = []
    i = 0
    while i < len(raw_words):
        w0 = raw_words[i]["text"].strip(".,!?\"'—-").lower()
        w1 = raw_words[i + 1]["text"].strip(".,!?\"'—-").lower() if i + 1 < len(raw_words) else ""
        w2 = raw_words[i + 2]["text"].strip(".,!?\"'—-").lower() if i + 2 < len(raw_words) else ""
        w3 = raw_words[i + 3]["text"].strip(".,!?\"'—-").lower() if i + 3 < len(raw_words) else ""

        if (w0, w1, w2, w3) == ("si", "si", "ti", "vi"):
            merged.append({
                "text": "CCTV",
                "startMs": raw_words[i]["startMs"],
                "endMs": max(raw_words[i]["startMs"] + 80, raw_words[i + 3]["endMs"]),
            })
            i += 4
            continue
        if (w0, w1) in (("ai", "ti"), ("i", "t"), ("i", "ti")):
            merged.append({
                "text": "IT",
                "startMs": raw_words[i]["startMs"],
                "endMs": max(raw_words[i]["startMs"] + 80, raw_words[i + 1]["endMs"]),
            })
            i += 2
            continue
        if (w0, w1) == ("di", "em"):
            merged.append({
                "text": "DM",
                "startMs": raw_words[i]["startMs"],
                "endMs": max(raw_words[i]["startMs"] + 80, raw_words[i + 1]["endMs"]),
            })
            i += 2
            continue
        merged.append(raw_words[i])
        i += 1
    return merged


def find_censor_cut_ms(raw_words: list[dict[str, Any]], target_word: str, ratio: float) -> int:
    """Locate target word in transcript and compute cut point right after 'di-ko'."""
    t_norm = target_word.lower()
    for idx, w in enumerate(raw_words):
        wn = re.sub(r"[^a-z]", "", w["text"].lower())
        if t_norm in wn or "korup" in wn:
            s_ms = int(w["startMs"])
            e_ms = int(w["endMs"])
            # If split as 'di' + 'korup', cut inside 'korup' after 'ko'
            if wn == "korup" and idx > 0 and re.sub(r"[^a-z]", "", raw_words[idx - 1]["text"].lower()) == "di":
                return round(s_ms + max(90, (e_ms - s_ms) * 0.42))
            return round(s_ms + max(130, (e_ms - s_ms) * ratio))
    # Fallback if target word wasn't transcribed explicitly: cut 280ms before speech ends
    last_end = int(raw_words[-1]["endMs"]) if raw_words else 1000
    return max(250, last_end - 280)


def synthesize_weekend_line(
    line: dict[str, Any],
    tmp_dir: str,
    tag: str,
    line_cache_dir: str,
    rpm_delay: float = 5.0,
) -> tuple[str, list[dict[str, Any]], str, float, tuple[int, int] | None]:
    text = line["text"]
    tts_text = line.get("tts_text", text)
    style = line["style"]
    voice = line["voice"]
    tts_model = line.get("tts_model", "gemini-3.8-flash-lite-tts")
    censor_target = line.get("censor_target_word")
    censor_ratio = float(line.get("censor_cut_ratio", 0.48))
    censor_beep_ms = int(line.get("censor_beep_ms", 420))

    fp = hashlib.sha256(
        json.dumps(
            {
                "tts_text": tts_text,
                "text": text,
                "style": style,
                "voice": voice,
                "censor": censor_target,
                "ratio": censor_ratio,
                "beep_ms": censor_beep_ms,
                "v": 1,
            },
            sort_keys=True,
            ensure_ascii=False,
        ).encode("utf-8")
    ).hexdigest()[:12]

    cached_wav = os.path.join(line_cache_dir, f"{tag}_{fp}.wav")
    cached_meta = os.path.join(line_cache_dir, f"{tag}_{fp}.json")
    if os.path.isfile(cached_wav) and os.path.getsize(cached_wav) > 1000 and os.path.isfile(cached_meta):
        with open(cached_meta, "r", encoding="utf-8") as mf:
            meta = json.load(mf)
        print(f"  [LINE CACHE] Reusing {tag} ({fp})", flush=True)
        cspan = tuple(meta["censor_span"]) if meta.get("censor_span") else None
        return cached_wav, meta["words"], meta["tr_text"], meta["dur_sec"], cspan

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

    ga.run_ffmpeg([
        "-i", raw_wav,
        "-ss", f"{start_ms / 1000.0:.3f}",
        "-t", f"{dur_ms / 1000.0:.3f}",
        "-af", "highpass=f=80,loudnorm=I=-16:TP=-1.5:LRA=11",
        "-ar", "44100", "-ac", "1",
        clean_wav,
    ])

    raw_words, tr_text = ga.transcribe_wav(clean_wav, tag, rpm_delay=rpm_delay)
    censor_span: tuple[int, int] | None = None

    if censor_target:
        cut_ms = find_censor_cut_ms(raw_words, censor_target, censor_ratio)
        speech_trimmed = os.path.join(tmp_dir, f"{tag}_censored_speech.wav")
        fade_st = max(0.0, (cut_ms / 1000.0) - 0.014)
        ga.run_ffmpeg([
            "-i", clean_wav,
            "-t", f"{cut_ms / 1000.0:.3f}",
            "-af", f"afade=t=out:st={fade_st:.3f}:d=0.014",
            "-ar", "44100", "-ac", "1",
            speech_trimmed,
        ])
        # Verify trimmed speech via transcribe so forbidden final syllable is confirmed absent
        trimmed_words, trimmed_tr = ga.transcribe_wav(speech_trimmed, f"{tag}_trimmed", rpm_delay=rpm_delay)
        print(f"     [CENSOR CHECK] cut_ms={cut_ms}ms | trimmed heard: {trimmed_tr}", flush=True)

        # Append silent window in voice track for exact censor beep duration
        beep_sil = os.path.join(tmp_dir, f"{tag}_beep_sil.wav")
        ga.generate_silence_wav(beep_sil, censor_beep_ms)
        joined_wav = os.path.join(tmp_dir, f"{tag}_censored_full.wav")
        clist = os.path.join(tmp_dir, f"{tag}_clist.txt")
        with open(clist, "w", encoding="utf-8") as cf:
            cf.write(f"file '{speech_trimmed}'\nfile '{beep_sil}'\n")
        ga.run_ffmpeg(["-f", "concat", "-safe", "0", "-i", clist, "-ar", "44100", "-ac", "1", joined_wav])
        os.replace(joined_wav, clean_wav)

        with wave.open(speech_trimmed, "rb") as wf:
            speech_ms = round((wf.getnframes() / float(wf.getframerate())) * 1000)
        with wave.open(clean_wav, "rb") as wf:
            dur_sec = wf.getnframes() / float(wf.getframerate())
        censor_span = (speech_ms, speech_ms + censor_beep_ms)

        norm_words = normalize_spoken_tokens(trimmed_words)
        aligned_words = gba.align_script_words_to_audio(text, norm_words, speech_ms)
        aligned_words.append({
            "text": "[SENSOR]",
            "startMs": speech_ms,
            "endMs": speech_ms + censor_beep_ms,
        })
        tr_text = f"{trimmed_tr} [SENSOR]"
    else:
        with wave.open(clean_wav, "rb") as wf:
            dur_sec = wf.getnframes() / float(wf.getframerate())
        clean_ms = round(dur_sec * 1000)
        norm_words = normalize_spoken_tokens(raw_words)
        aligned_words = gba.align_script_words_to_audio(text, norm_words, clean_ms)

    os.makedirs(line_cache_dir, exist_ok=True)
    with open(clean_wav, "rb") as src_f, open(cached_wav, "wb") as dst_f:
        dst_f.write(src_f.read())
    with open(cached_meta, "w", encoding="utf-8") as mf:
        json.dump(
            {
                "words": aligned_words,
                "tr_text": tr_text,
                "dur_sec": dur_sec,
                "censor_span": list(censor_span) if censor_span else None,
            },
            mf,
            ensure_ascii=False,
        )

    print(f"     {tag}: {dur_sec:.2f}s | heard: {tr_text}", flush=True)
    return cached_wav, aligned_words, tr_text, dur_sec, censor_span


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate audio & timing for s2-weekend-ep01-rotasi-it.")
    parser.add_argument("--rpm-delay", type=float, default=5.0, help="Min seconds between calls per model")
    args = parser.parse_args()

    root_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
    load_dotenv(os.path.join(root_dir, ".env"), override=True)
    ga._API_KEYS = ga.load_api_keys()
    assert ga._API_KEYS, "GEMINI_API_KEY missing in .env"
    print(f"[KEYS] Loaded {len(ga._API_KEYS)} Gemini API key(s).", flush=True)

    episode_dir = os.path.join(root_dir, "src", "episodes", EPISODE_SLUG)
    with open(os.path.join(episode_dir, "script.json"), "r", encoding="utf-8") as f:
        scenes = json.load(f)

    audio_dir = os.path.join(root_dir, "public", "episodes", EPISODE_SLUG, "audio")
    line_cache_dir = os.path.join(episode_dir, ".audio-cache", "lines")
    os.makedirs(audio_dir, exist_ok=True)
    os.makedirs(line_cache_dir, exist_ok=True)

    results: list[dict[str, Any]] = []
    with tempfile.TemporaryDirectory() as tmp_dir:
        for scene in scenes:
            sid = scene["id"]
            final_mp3 = os.path.join(audio_dir, f"{sid}.mp3")
            concat_list_path = os.path.join(tmp_dir, f"{sid}_concat.txt")
            concat_entries: list[str] = []
            captions: list[dict[str, Any]] = []
            speaker_turns: list[dict[str, Any]] = []
            beat_turns: list[dict[str, Any]] = []
            line_envelopes: dict[str, list[tuple[int, list[float]]]] = {}
            censor_events: list[dict[str, Any]] = []
            cursor_ms = 0
            vo_delay = int(scene["vo_delay_frames"])
            tail_pad = int(scene["tail_padding_frames"])

            for idx, line in enumerate(scene["lines"]):
                speaker = line["speaker"]
                beat_id = line["beat_id"]
                pause_ms = int(line.get("pause_after_ms", 0))
                tag = f"{sid}_L{idx}"

                clean_wav, line_words, tr_text, _, censor_span = synthesize_weekend_line(
                    line=line,
                    tmp_dir=tmp_dir,
                    tag=tag,
                    line_cache_dir=line_cache_dir,
                    rpm_delay=args.rpm_delay,
                )
                concat_entries.append(f"file '{clean_wav}'")
                env, wav_sec = ga.compute_wav_mouth_envelope(clean_wav, ga.FPS)
                line_ms = round(wav_sec * 1000)

                if censor_span:
                    c_start_ms = cursor_ms + censor_span[0]
                    c_end_ms = cursor_ms + censor_span[1]
                    censor_events.append({
                        "startMs": c_start_ms,
                        "endMs": c_end_ms,
                        "startFrame": vo_delay + math.floor((c_start_ms / 1000.0) * ga.FPS),
                        "endFrame": vo_delay + math.ceil((c_end_ms / 1000.0) * ga.FPS),
                    })

                for w in line_words:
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
                speaker_turns.append({
                    "speaker": speaker,
                    "startMs": cursor_ms,
                    "endMs": cursor_ms + line_ms,
                    "startFrame": start_f,
                    "endFrame": end_f,
                })
                beat_turns.append({
                    "beatId": beat_id,
                    "speaker": speaker,
                    "startMs": cursor_ms,
                    "endMs": cursor_ms + line_ms,
                    "startFrame": start_f,
                    "endFrame": end_f,
                    "heard": tr_text,
                })
                line_envelopes.setdefault(speaker, []).append((start_f, env))
                cursor_ms += line_ms

                if pause_ms > 0 and idx < len(scene["lines"]) - 1:
                    sil_wav = os.path.join(tmp_dir, f"{tag}_sil.wav")
                    ga.generate_silence_wav(sil_wav, pause_ms)
                    concat_entries.append(f"file '{sil_wav}'")
                    cursor_ms += pause_ms

            with open(concat_list_path, "w", encoding="utf-8") as cf:
                cf.write("\n".join(concat_entries) + "\n")

            ga.run_ffmpeg([
                "-f", "concat", "-safe", "0", "-i", concat_list_path,
                "-ar", "44100", "-ac", "2", "-c:a", "libmp3lame", "-b:a", "192k", final_mp3,
            ])

            mp3_info = MP3(final_mp3)
            duration_sec = float(mp3_info.info.length)
            last_spoken_sec = max((c["endMs"] for c in captions), default=0) / 1000.0
            vo_duration_frames = math.ceil(max(duration_sec, last_spoken_sec) * ga.FPS)
            total_scene_frames = vo_delay + vo_duration_frames + tail_pad

            mouth_envelope_by_speaker: dict[str, list[float]] = {}
            for spk, segments in line_envelopes.items():
                track = [0.0] * total_scene_frames
                for seg_start, seg_env in segments:
                    for j, val in enumerate(seg_env):
                        target_idx = seg_start + j
                        if 0 <= target_idx < total_scene_frames:
                            track[target_idx] = max(track[target_idx], val)
                mouth_envelope_by_speaker[spk] = track

            print(
                f"[{EPISODE_SLUG}/{sid}] mp3={duration_sec:.2f}s ({vo_duration_frames}f) "
                f"total={total_scene_frames}f beats={len(beat_turns)} censors={len(censor_events)}"
            )

            results.append({
                "id": sid,
                "name": scene["name"],
                "audioFile": f"episodes/{EPISODE_SLUG}/audio/{sid}.mp3",
                "durationSec": round(duration_sec, 4),
                "spokenSec": round(last_spoken_sec, 4),
                "voDelayFrames": vo_delay,
                "voDurationFrames": vo_duration_frames,
                "tailPaddingFrames": tail_pad,
                "durationInFrames": total_scene_frames,
                "transitionAfterFrames": int(scene["transition_after_frames"]),
                "speakerTurns": speaker_turns,
                "beatTurns": beat_turns,
                "censorEvents": censor_events,
                "mouthEnvelopeBySpeaker": mouth_envelope_by_speaker,
                "captions": captions,
            })

    total_frames = sum(s["durationInFrames"] for s in results) - sum(s["transitionAfterFrames"] for s in results)
    payload = {
        "fps": ga.FPS,
        "totalDurationInFrames": total_frames,
        "totalDurationSec": round(total_frames / ga.FPS, 2),
        "scenes": results,
    }
    out_json = os.path.join(episode_dir, "timing.json")
    with open(out_json, "w", encoding="utf-8") as f:
        json.dump(payload, f, indent=2, ensure_ascii=False)
    print(f"\nDONE [{EPISODE_SLUG}]! Total scenes audio: {total_frames} frames ({total_frames / ga.FPS:.2f}s)")


if __name__ == "__main__":
    main()
