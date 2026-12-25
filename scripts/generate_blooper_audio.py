"""Generate Gemini TTS audio + exact timing/mouth-envelopes for S2 Blooper Tim 39% Parkiran,
with energy-based trim (preserving opening 'Ehem'/'Eh'), script-aligned captions, and
separate overlapping Scene 4 tracks for Ijal & Pak Hendra.
"""
import base64
import hashlib
import json
import math
import os
import struct
import tempfile
import wave
from typing import Any

from dotenv import load_dotenv
from mutagen.mp3 import MP3

import generate_audio as ga


def compute_energy_trim_bounds(wav_path: str, threshold_norm: float = 0.015) -> tuple[int, int]:
    """Find first and last active audio bounds in ms without clipping opening throat-clears/interjections."""
    with wave.open(wav_path, "rb") as wf:
        sr = wf.getframerate()
        nc = wf.getnchannels()
        sw = wf.getsampwidth()
        nf = wf.getnframes()
        raw = wf.readframes(nf)
    if sw != 2 or nf == 0:
        return 0, 1000
    samples = struct.unpack(f"<{nf * nc}h", raw)
    mono = [abs(samples[i * nc]) / 32768.0 for i in range(nf)]
    win = max(1, int(sr * 0.015))
    first_ms = 0
    last_ms = int((nf / sr) * 1000)

    for idx in range(0, nf, win):
        chunk = mono[idx : idx + win]
        rms = math.sqrt(sum(v * v for v in chunk) / len(chunk))
        if rms >= threshold_norm:
            first_ms = max(0, int((idx / sr) * 1000) - 45)
            break

    for idx in range(nf - win, -1, -win):
        chunk = mono[max(0, idx) : idx + win]
        rms = math.sqrt(sum(v * v for v in chunk) / len(chunk))
        if rms >= threshold_norm:
            last_ms = min(int((nf / sr) * 1000), int(((idx + win) / sr) * 1000) + 95)
            break

    return first_ms, max(first_ms + 180, last_ms)


def align_script_words_to_audio(
    script_text: str,
    raw_words: list[dict[str, Any]],
    total_ms: int,
) -> list[dict[str, Any]]:
    """Map exact Indonesian script tokens onto real transcribed speech span/timing."""
    tokens = [t for t in script_text.strip().split() if t]
    if not tokens:
        return []

    speech_start = max(0, raw_words[0]["startMs"] if raw_words else 20)
    if raw_words and raw_words[0]["startMs"] > 140:
        speech_start = 20
    speech_end = min(total_ms, max(speech_start + 150, raw_words[-1]["endMs"] if raw_words else total_ms - 60))

    if len(tokens) == len(raw_words):
        out: list[dict[str, Any]] = []
        for idx, (tok, rw) in enumerate(zip(tokens, raw_words)):
            s_ms = speech_start if idx == 0 else rw["startMs"]
            e_ms = max(s_ms + 70, rw["endMs"])
            out.append({"text": tok, "startMs": s_ms, "endMs": e_ms})
        return out

    span = max(150, speech_end - speech_start)
    weights = [max(2, len(t.strip(".,!?\"'")) + (3 if t.endswith((".", "!", "?", "...")) else 0)) for t in tokens]
    total_w = sum(weights)
    cursor = float(speech_start)
    out = []
    for tok, w in zip(tokens, weights):
        dur = (w / total_w) * span
        s_ms = round(cursor)
        e_ms = max(s_ms + 65, round(cursor + dur * 0.92))
        out.append({"text": tok, "startMs": s_ms, "endMs": min(total_ms, e_ms)})
        cursor += dur
    return out


def synthesize_blooper_line(
    text: str,
    tts_text: str,
    style: str,
    voice: str,
    tts_model: str,
    tmp_dir: str,
    tag: str,
    line_cache_dir: str,
    rpm_delay: float = 4.0,
) -> tuple[str, list[dict[str, Any]], str, float]:
    fp = hashlib.sha256(
        json.dumps({"tts_text": tts_text, "text": text, "style": style, "voice": voice, "v": 2}, sort_keys=True, ensure_ascii=False).encode("utf-8")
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
        try:
            return c.interactions.create(
                model=chosen_model,
                input=[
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
                ],
                response_format={"type": "audio"},
                generation_config={"speech_config": [{"voice": eff_voice}]},
            )
        except Exception as exc:
            err_s = str(exc)
            if eff_voice.startswith("voice_") and any(tok in err_s for tok in ("403", "404", "NOT_FOUND", "PERMISSION_DENIED", "not found")):
                eff_voice = ga.resolve_voice_for_key(key_idx, eff_voice)
                return c.interactions.create(
                    model=chosen_model,
                    input=[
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
                    ],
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

    start_ms, end_ms = compute_energy_trim_bounds(raw_wav)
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
    with wave.open(clean_wav, "rb") as wf:
        dur_sec = wf.getnframes() / float(wf.getframerate())
    clean_ms = round(dur_sec * 1000)

    aligned_words = align_script_words_to_audio(text, raw_words, clean_ms)

    os.makedirs(line_cache_dir, exist_ok=True)
    with open(clean_wav, "rb") as src_f, open(cached_wav, "wb") as dst_f:
        dst_f.write(src_f.read())
    with open(cached_meta, "w", encoding="utf-8") as mf:
        json.dump({"words": aligned_words, "tr_text": tr_text, "dur_sec": dur_sec}, mf, ensure_ascii=False)

    print(f"     {tag}: {dur_sec:.2f}s | heard: {tr_text}", flush=True)
    return cached_wav, aligned_words, tr_text, dur_sec


def build_standard_scene(
    episode_slug: str,
    scene: dict[str, Any],
    audio_dir: str,
    tmp_dir: str,
    line_cache_dir: str,
    rpm_delay: float,
) -> dict[str, Any]:
    if scene.get("silent"):
        dur_f = int(scene["duration_frames"])
        return {
            "id": scene["id"],
            "name": scene["name"],
            "audioFile": "",
            "durationSec": round(dur_f / ga.FPS, 4),
            "spokenSec": 0.0,
            "voDelayFrames": int(scene.get("vo_delay_frames", 0)),
            "voDurationFrames": 0,
            "tailPaddingFrames": dur_f,
            "durationInFrames": dur_f,
            "transitionAfterFrames": int(scene.get("transition_after_frames", 0)),
            "speakerTurns": [],
            "mouthEnvelopeBySpeaker": {},
            "captions": [],
        }

    final_mp3 = os.path.join(audio_dir, f"{scene['id']}.mp3")
    concat_list_path = os.path.join(tmp_dir, f"{scene['id']}_concat.txt")
    concat_entries: list[str] = []
    captions: list[dict[str, Any]] = []
    speaker_turns: list[dict[str, Any]] = []
    line_envelopes: dict[str, list[tuple[int, list[float]]]] = {}
    cursor_ms = 0

    lines = scene["lines"]
    for idx, line in enumerate(lines):
        speaker = line["speaker"]
        pause_after_ms = int(line.get("pause_after_ms", 0))
        tag = f"{scene['id']}_L{idx}"
        clean_wav, line_words, _, _ = synthesize_blooper_line(
            text=line["text"],
            tts_text=line.get("tts_text", line["text"]),
            style=line["style"],
            voice=line["voice"],
            tts_model=line.get("tts_model", "gemini-3.8-flash-tts"),
            tmp_dir=tmp_dir,
            tag=tag,
            line_cache_dir=line_cache_dir,
            rpm_delay=rpm_delay,
        )
        concat_entries.append(f"file '{clean_wav}'")
        env, line_sec = ga.compute_wav_mouth_envelope(clean_wav, ga.FPS)
        line_ms = round(line_sec * 1000)

        for w in line_words:
            s_ms = cursor_ms + w["startMs"]
            e_ms = cursor_ms + w["endMs"]
            captions.append(
                {
                    "text": w["text"] if len(captions) == 0 else f" {w['text']}",
                    "startMs": s_ms,
                    "endMs": e_ms,
                    "timestampMs": round((s_ms + e_ms) / 2),
                    "confidence": 1.0,
                    "speaker": speaker,
                }
            )

        start_frame = scene["vo_delay_frames"] + math.floor((cursor_ms / 1000.0) * ga.FPS)
        end_frame = scene["vo_delay_frames"] + math.ceil(((cursor_ms + line_ms) / 1000.0) * ga.FPS)
        speaker_turns.append(
            {
                "speaker": speaker,
                "startMs": cursor_ms,
                "endMs": cursor_ms + line_ms,
                "startFrame": start_frame,
                "endFrame": end_frame,
            }
        )
        line_envelopes.setdefault(speaker, []).append((start_frame, env))
        cursor_ms += line_ms

        if pause_after_ms > 0 and idx < len(lines) - 1:
            sil_wav = os.path.join(tmp_dir, f"{tag}_sil.wav")
            ga.generate_silence_wav(sil_wav, pause_after_ms)
            concat_entries.append(f"file '{sil_wav}'")
            cursor_ms += pause_after_ms

    with open(concat_list_path, "w", encoding="utf-8") as cf:
        cf.write("\n".join(concat_entries) + "\n")

    ga.run_ffmpeg([
        "-f", "concat",
        "-safe", "0",
        "-i", concat_list_path,
        "-ar", "44100", "-ac", "2",
        "-c:a", "libmp3lame", "-b:a", "192k",
        final_mp3,
    ])

    duration_sec = float(MP3(final_mp3).info.length)
    last_spoken_sec = max((c["endMs"] for c in captions), default=0) / 1000.0
    vo_duration_frames = math.ceil(max(duration_sec, last_spoken_sec) * ga.FPS)
    total_scene_frames = scene["vo_delay_frames"] + vo_duration_frames + scene["tail_padding_frames"]

    mouth_envelope_by_speaker: dict[str, list[float]] = {}
    for spk, segments in line_envelopes.items():
        track = [0.0] * total_scene_frames
        for seg_start, env in segments:
            for j, val in enumerate(env):
                target_idx = seg_start + j
                if 0 <= target_idx < total_scene_frames:
                    track[target_idx] = max(track[target_idx], val)
        mouth_envelope_by_speaker[spk] = track

    print(f"[{episode_slug}/{scene['id']}] mp3={duration_sec:.2f}s ({vo_duration_frames}f) total={total_scene_frames}f", flush=True)
    return {
        "id": scene["id"],
        "name": scene["name"],
        "audioFile": f"episodes/{episode_slug}/audio/{scene['id']}.mp3",
        "durationSec": round(duration_sec, 4),
        "spokenSec": round(last_spoken_sec, 4),
        "voDelayFrames": scene["vo_delay_frames"],
        "voDurationFrames": vo_duration_frames,
        "tailPaddingFrames": scene["tail_padding_frames"],
        "durationInFrames": total_scene_frames,
        "transitionAfterFrames": scene["transition_after_frames"],
        "speakerTurns": speaker_turns,
        "mouthEnvelopeBySpeaker": mouth_envelope_by_speaker,
        "captions": captions,
    }


def build_scene4_overlap(
    episode_slug: str,
    scene: dict[str, Any],
    audio_dir: str,
    tmp_dir: str,
    line_cache_dir: str,
    rpm_delay: float,
) -> dict[str, Any]:
    vo_delay = int(scene["vo_delay_frames"])
    tail_pad = int(scene["tail_padding_frames"])
    overlap_offset_frames = int(scene.get("overlap_offset_frames", 2))
    pause_before_overlap_ms = int(scene.get("pause_before_overlap_ms", 180))

    def to_mp3(wav_path: str, mp3_path: str) -> float:
        ga.run_ffmpeg(["-i", wav_path, "-ar", "44100", "-ac", "2", "-c:a", "libmp3lame", "-b:a", "192k", mp3_path])
        return float(MP3(mp3_path).info.length)

    bu_line = scene["bu_sinta_line"]
    ijal_line, hendra_line = scene["overlap_lines"]

    bu_wav, bu_words, _, _ = synthesize_blooper_line(
        bu_line["text"], bu_line.get("tts_text", bu_line["text"]),
        bu_line["style"], bu_line["voice"], bu_line.get("tts_model", "gemini-3.8-flash-tts"),
        tmp_dir, "s4_bu_sinta", line_cache_dir, rpm_delay,
    )
    ijal_wav, ijal_words, _, _ = synthesize_blooper_line(
        ijal_line["text"], ijal_line.get("tts_text", ijal_line["text"]),
        ijal_line["style"], ijal_line["voice"], ijal_line.get("tts_model", "gemini-3.8-flash-tts"),
        tmp_dir, "s4_overlap_ijal", line_cache_dir, rpm_delay,
    )
    hendra_wav, hendra_words, _, _ = synthesize_blooper_line(
        hendra_line["text"], hendra_line.get("tts_text", hendra_line["text"]),
        hendra_line["style"], hendra_line["voice"], hendra_line.get("tts_model", "gemini-3.8-flash-tts"),
        tmp_dir, "s4_overlap_hendra", line_cache_dir, rpm_delay,
    )

    bu_sec = to_mp3(bu_wav, os.path.join(audio_dir, "s4_bu_sinta.mp3"))
    ijal_sec = to_mp3(ijal_wav, os.path.join(audio_dir, "s4_overlap_ijal.mp3"))
    hendra_sec = to_mp3(hendra_wav, os.path.join(audio_dir, "s4_overlap_hendra.mp3"))

    bu_env, _ = ga.compute_wav_mouth_envelope(bu_wav, ga.FPS)
    ijal_env, _ = ga.compute_wav_mouth_envelope(ijal_wav, ga.FPS)
    hendra_env, _ = ga.compute_wav_mouth_envelope(hendra_wav, ga.FPS)

    bu_ms = round(bu_sec * 1000)
    bu_frames = math.ceil(bu_sec * ga.FPS)
    pause_frames = math.ceil((pause_before_overlap_ms / 1000.0) * ga.FPS)

    overlap_rel_ms = round((bu_frames + pause_frames) / ga.FPS * 1000)
    overlap_start_frame = vo_delay + bu_frames + pause_frames
    hendra_start_frame = overlap_start_frame + overlap_offset_frames

    ijal_frames = math.ceil(ijal_sec * ga.FPS)
    hendra_frames = math.ceil(hendra_sec * ga.FPS)
    overlap_span_frames = max(ijal_frames, hendra_frames + overlap_offset_frames)

    vo_duration_frames = bu_frames + pause_frames + overlap_span_frames
    total_scene_frames = vo_delay + vo_duration_frames + tail_pad

    captions: list[dict[str, Any]] = []
    for w in bu_words:
        captions.append({
            "text": w["text"] if len(captions) == 0 else f" {w['text']}",
            "startMs": w["startMs"],
            "endMs": w["endMs"],
            "timestampMs": round((w["startMs"] + w["endMs"]) / 2),
            "confidence": 1.0,
            "speaker": "Bu Sinta",
        })

    primary_words = ijal_words if ijal_sec >= hendra_sec else hendra_words
    for w in primary_words:
        s_ms = overlap_rel_ms + w["startMs"]
        e_ms = overlap_rel_ms + w["endMs"]
        captions.append({
            "text": f" {w['text']}",
            "startMs": s_ms,
            "endMs": e_ms,
            "timestampMs": round((s_ms + e_ms) / 2),
            "confidence": 1.0,
            "speaker": "Ijal & Pak Hendra",
        })

    speaker_turns = [
        {"speaker": "Bu Sinta", "startMs": 0, "endMs": bu_ms, "startFrame": vo_delay, "endFrame": vo_delay + bu_frames},
        {"speaker": "Ijal", "startMs": overlap_rel_ms, "endMs": overlap_rel_ms + round(ijal_sec * 1000), "startFrame": overlap_start_frame, "endFrame": overlap_start_frame + ijal_frames},
        {"speaker": "Pak Hendra", "startMs": overlap_rel_ms + round((overlap_offset_frames / ga.FPS) * 1000), "endMs": overlap_rel_ms + round((overlap_offset_frames / ga.FPS + hendra_sec) * 1000), "startFrame": hendra_start_frame, "endFrame": hendra_start_frame + hendra_frames},
    ]

    def build_track(start_f: int, env: list[float]) -> list[float]:
        track = [0.0] * total_scene_frames
        for j, val in enumerate(env):
            idx = start_f + j
            if 0 <= idx < total_scene_frames:
                track[idx] = max(track[idx], val)
        return track

    mouth_envelope_by_speaker = {
        "Bu Sinta": build_track(vo_delay, bu_env),
        "Ijal": build_track(overlap_start_frame, ijal_env),
        "Pak Hendra": build_track(hendra_start_frame, hendra_env),
    }

    last_spoken_sec = max((c["endMs"] for c in captions), default=0) / 1000.0
    print(f"[{episode_slug}/{scene['id']}] total={total_scene_frames}f (bu={bu_frames}f, ijal={ijal_frames}f, hendra={hendra_frames}f +{overlap_offset_frames}f)", flush=True)
    return {
        "id": scene["id"],
        "name": scene["name"],
        "audioFile": f"episodes/{episode_slug}/audio/s4_bu_sinta.mp3",
        "overlapAudioFiles": {
            "ijal": f"episodes/{episode_slug}/audio/s4_overlap_ijal.mp3",
            "hendra": f"episodes/{episode_slug}/audio/s4_overlap_hendra.mp3",
            "overlapStartFrame": overlap_start_frame,
            "hendraOffsetFrames": overlap_offset_frames,
        },
        "durationSec": round(vo_duration_frames / ga.FPS, 4),
        "spokenSec": round(last_spoken_sec, 4),
        "voDelayFrames": vo_delay,
        "voDurationFrames": vo_duration_frames,
        "tailPaddingFrames": tail_pad,
        "durationInFrames": total_scene_frames,
        "transitionAfterFrames": int(scene.get("transition_after_frames", 0)),
        "speakerTurns": speaker_turns,
        "mouthEnvelopeBySpeaker": mouth_envelope_by_speaker,
        "captions": captions,
    }


def main() -> None:
    episode_slug = "s2-blooper-tim39-parkiran"
    root_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
    load_dotenv(os.path.join(root_dir, ".env"))
    ga._API_KEYS = ga.load_api_keys()
    assert ga._API_KEYS, "GEMINI_API_KEY missing in .env"

    episode_dir = os.path.join(root_dir, "src", "episodes", episode_slug)
    with open(os.path.join(episode_dir, "script.json"), "r", encoding="utf-8") as f:
        scenes = json.load(f)

    audio_dir = os.path.join(root_dir, "public", "episodes", episode_slug, "audio")
    line_cache_dir = os.path.join(episode_dir, ".audio-cache", "lines")
    os.makedirs(audio_dir, exist_ok=True)
    os.makedirs(line_cache_dir, exist_ok=True)

    results: list[dict[str, Any]] = []
    with tempfile.TemporaryDirectory() as tmp_dir:
        for s in scenes:
            if s["id"] == "s4_terciduk_bu_sinta":
                results.append(build_scene4_overlap(episode_slug, s, audio_dir, tmp_dir, line_cache_dir, 18.0))
            else:
                results.append(build_standard_scene(episode_slug, s, audio_dir, tmp_dir, line_cache_dir, 18.0))

    total_frames = sum(s["durationInFrames"] for s in results) - sum(s["transitionAfterFrames"] for s in results)
    payload = {
        "fps": ga.FPS,
        "totalDurationInFrames": total_frames,
        "totalDurationSec": round(total_frames / ga.FPS, 2),
        "scenes": results,
    }
    with open(os.path.join(episode_dir, "timing.json"), "w", encoding="utf-8") as f:
        json.dump(payload, f, indent=2, ensure_ascii=False)
    print(f"\nDONE [{episode_slug}]! Total video duration: {total_frames} frames ({total_frames / ga.FPS:.2f}s)")


if __name__ == "__main__":
    main()
