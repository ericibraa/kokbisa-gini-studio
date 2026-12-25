"""Assemble verified cached Gemini TTS tracks into final MP3s & frame-accurate timing.json
for S2 Blooper Tim 39% Parkiran, targeting ~29-30s (840-900 frames @ 30fps) with zero cut words.
"""
import json
import math
import os
import tempfile
import wave
from typing import Any

from mutagen.mp3 import MP3

import generate_audio as ga
import generate_blooper_audio as gba


def prepare_wav(
    src_wav: str,
    dst_wav: str,
    atempo: float = 1.0,
    fade_out_ms: int = 0,
) -> float:
    filters: list[str] = []
    if abs(atempo - 1.0) > 0.01:
        filters.append(f"atempo={atempo:.3f}")
    if fade_out_ms > 0:
        with wave.open(src_wav, "rb") as wf:
            src_dur = wf.getnframes() / float(wf.getframerate())
        eff_dur = src_dur / max(0.5, atempo)
        fade_sec = fade_out_ms / 1000.0
        fade_start = max(0.0, eff_dur - fade_sec)
        filters.append(f"afade=t=out:st={fade_start:.3f}:d={fade_sec:.3f}")

    if filters:
        ga.run_ffmpeg([
            "-i", src_wav,
            "-af", ",".join(filters),
            "-ar", "44100", "-ac", "1",
            dst_wav,
        ])
    else:
        ga.run_ffmpeg([
            "-i", src_wav,
            "-ar", "44100", "-ac", "1",
            dst_wav,
        ])
    with wave.open(dst_wav, "rb") as wf:
        return wf.getnframes() / float(wf.getframerate())


def scale_words(words: list[dict[str, Any]], atempo: float, total_ms: int) -> list[dict[str, Any]]:
    out: list[dict[str, Any]] = []
    for w in words:
        s_ms = min(total_ms - 50, max(0, round(w["startMs"] / atempo)))
        e_ms = min(total_ms, max(s_ms + 65, round(w["endMs"] / atempo)))
        out.append({"text": w["text"], "startMs": s_ms, "endMs": e_ms})
    return out


def main() -> None:
    root_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
    episode_slug = "s2-blooper-tim39-parkiran"
    episode_dir = os.path.join(root_dir, "src", "episodes", episode_slug)
    cache_lines = os.path.join(episode_dir, ".audio-cache", "lines")
    audio_dir = os.path.join(root_dir, "public", "episodes", episode_slug, "audio")
    os.makedirs(audio_dir, exist_ok=True)

    # Exact verified cached takes on disk
    takes = {
        "s1_L0": ("s1_setup_tripod_L0_5ceab653d374", 1.00, "Oke guys, mumpung polling-nya masih jalan dan tim gelud makin rame... kita turutin! Lole lagi manggilin Pak Hendra nih."),
        "s1_L1": ("s1_setup_tripod_L1_d651b5de7756", 1.00, "Jal! Udah dapet!"),
        "s2_L0": ("s2_kuda_kuda_sop_L0_85f0d6f5bf33", 1.00, "Ada apa, Jal? Jangan minta form lembur ya!"),
        "s2_L1": ("s2_kuda_kuda_sop_L1_4bde0e2c494d", 1.00, "Tenang Pak, nggak pake form. Pake helm dulu Pak, biar sesuai SOP!"),
        "s3_L0": ("s3_awan_debu_tripod_L0_e7df54f014ec", 1.04, "Woi kacamata gw! Ini buat uang cuti empat hari!"),
        "s3_L1": ("s3_awan_debu_tripod_L1_0c17fbe5e893", 1.00, "Aduh! Jangan tarik lanyard!"),
        "s4_bu": ("s4_bu_sinta_ddf9e7fc0ce5", 1.00, "Ehem... katanya diskusi transisi?"),
        "s4_ijal": ("s4_overlap_ijal_e036d8d79f0f", 1.00, "Eh Bu Sinta! Lagi briefing helm, Bu!"),
        "s4_hendra": ("s4_overlap_hendra_c53f1abfdd9c", 1.18, "Eh Bu Sinta! Lagi briefing helm, Bu!"),
    }

    with tempfile.TemporaryDirectory() as tmp_dir:
        def load_take(key: str) -> tuple[str, list[dict[str, Any]], float]:
            stem, tempo, script_text = takes[key]
            src_wav = os.path.join(cache_lines, f"{stem}.wav")
            src_meta = os.path.join(cache_lines, f"{stem}.json")
            out_wav = os.path.join(tmp_dir, f"{key}.wav")
            dur_sec = prepare_wav(src_wav, out_wav, tempo, fade_out_ms=25 if key == "s1_L0" else 0)
            dur_ms = round(dur_sec * 1000)
            with open(src_meta, "r", encoding="utf-8") as mf:
                meta = json.load(mf)
            if key == "s1_L0":
                # Verified RMS spans for Lole..nih (STT split 'Lole' -> 'Lo lihat' and omitted trailing 'nih.')
                prefix_tokens = script_text.split()[:13]
                words = [
                    {"text": tok, "startMs": rw["startMs"], "endMs": max(rw["startMs"] + 70, rw["endMs"])}
                    for tok, rw in zip(prefix_tokens, meta["words"][:13])
                ] + [
                    {"text": "Lole", "startMs": 4800, "endMs": 5020},
                    {"text": "lagi", "startMs": 5020, "endMs": 5200},
                    {"text": "manggilin", "startMs": 5200, "endMs": 5500},
                    {"text": "Pak", "startMs": 5500, "endMs": 5620},
                    {"text": "Hendra", "startMs": 5620, "endMs": 5780},
                    {"text": "nih.", "startMs": 5780, "endMs": min(dur_ms, 5910)},
                ]
            elif key == "s4_bu":
                # Verified RMS profile: 0..320ms 'Ehem...', 320..780ms pause, 780..2250ms 'katanya diskusi transisi?'
                words = [
                    {"text": "Ehem...", "startMs": 20, "endMs": 360},
                    {"text": "katanya", "startMs": 780, "endMs": 1220},
                    {"text": "diskusi", "startMs": 1240, "endMs": 1720},
                    {"text": "transisi?", "startMs": 1740, "endMs": min(dur_ms, 2240)},
                ]
            elif key == "s4_ijal":
                words = gba.align_script_words_to_audio(script_text, meta["words"], dur_ms)
            elif key == "s4_hendra":
                words = scale_words(meta["words"], tempo, dur_ms)
            else:
                # Re-align script words onto scaled timestamps
                scaled_raw = scale_words(meta["words"], tempo, dur_ms)
                words = gba.align_script_words_to_audio(script_text, scaled_raw, dur_ms)
            return out_wav, words, dur_sec

        def build_concat_scene(
            scene_id: str,
            name: str,
            vo_delay: int,
            tail_pad: int,
            items: list[tuple[str, str, int]],
        ) -> dict[str, Any]:
            concat_list = os.path.join(tmp_dir, f"{scene_id}_concat.txt")
            entries: list[str] = []
            captions: list[dict[str, Any]] = []
            turns: list[dict[str, Any]] = []
            envelopes: dict[str, list[tuple[int, list[float]]]] = {}
            cursor_ms = 0

            for idx, (speaker, take_key, pause_ms) in enumerate(items):
                wav_path, words, line_sec = load_take(take_key)
                entries.append(f"file '{wav_path}'")
                env, _ = ga.compute_wav_mouth_envelope(wav_path, ga.FPS)
                line_ms = round(line_sec * 1000)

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

                sf = vo_delay + math.floor((cursor_ms / 1000.0) * ga.FPS)
                ef = vo_delay + math.ceil(((cursor_ms + line_ms) / 1000.0) * ga.FPS)
                turns.append({
                    "speaker": speaker,
                    "startMs": cursor_ms,
                    "endMs": cursor_ms + line_ms,
                    "startFrame": sf,
                    "endFrame": ef,
                })
                envelopes.setdefault(speaker, []).append((sf, env))
                cursor_ms += line_ms

                if pause_ms > 0 and idx < len(items) - 1:
                    sil = os.path.join(tmp_dir, f"{scene_id}_{idx}_sil.wav")
                    ga.generate_silence_wav(sil, pause_ms)
                    entries.append(f"file '{sil}'")
                    cursor_ms += pause_ms

            with open(concat_list, "w", encoding="utf-8") as cf:
                cf.write("\n".join(entries) + "\n")

            out_mp3 = os.path.join(audio_dir, f"{scene_id}.mp3")
            ga.run_ffmpeg([
                "-f", "concat", "-safe", "0", "-i", concat_list,
                "-ar", "44100", "-ac", "2", "-c:a", "libmp3lame", "-b:a", "192k", out_mp3,
            ])

            dur_sec = float(MP3(out_mp3).info.length)
            last_spoken = max((c["endMs"] for c in captions), default=0) / 1000.0
            vo_frames = math.ceil(max(dur_sec, last_spoken) * ga.FPS)
            total_frames = vo_delay + vo_frames + tail_pad

            mouth_by_spk: dict[str, list[float]] = {}
            for spk, segs in envelopes.items():
                tr = [0.0] * total_frames
                for s_f, ev in segs:
                    for j, val in enumerate(ev):
                        ti = s_f + j
                        if 0 <= ti < total_frames:
                            tr[ti] = max(tr[ti], val)
                mouth_by_spk[spk] = tr

            print(f"[{scene_id}] mp3={dur_sec:.2f}s ({vo_frames}f) total={total_frames}f")
            return {
                "id": scene_id,
                "name": name,
                "audioFile": f"episodes/{episode_slug}/audio/{scene_id}.mp3",
                "durationSec": round(dur_sec, 4),
                "spokenSec": round(last_spoken, 4),
                "voDelayFrames": vo_delay,
                "voDurationFrames": vo_frames,
                "tailPaddingFrames": tail_pad,
                "durationInFrames": total_frames,
                "transitionAfterFrames": 0,
                "speakerTurns": turns,
                "mouthEnvelopeBySpeaker": mouth_by_spk,
                "captions": captions,
            }

        s1 = build_concat_scene(
            "s1_setup_tripod",
            "Scene 1 - Setup Tripod & Ngomong ke Kamera",
            vo_delay=10,
            tail_pad=8,
            items=[("Ijal", "s1_L0", 90), ("Lole", "s1_L1", 0)],
        )
        s2 = build_concat_scene(
            "s2_kuda_kuda_sop",
            "Scene 2 - Pak Hendra Datang & Kuda-Kuda SOP",
            vo_delay=12,
            tail_pad=32,
            items=[("Pak Hendra", "s2_L0", 80), ("Ijal", "s2_L1", 0)],
        )
        s3 = build_concat_scene(
            "s3_awan_debu_tripod",
            "Scene 3 - Awan Debu Gelud Komedi + Tripod Kesenggol",
            vo_delay=10,
            tail_pad=34,
            items=[("Ijal", "s3_L0", 60), ("Pak Hendra", "s3_L1", 0)],
        )

        # Scene 4: separate tracks + organic ~0.05s (2 frames @ 30fps) overlap offset
        bu_wav, bu_words, _ = load_take("s4_bu")
        ijal_wav, ijal_words, _ = load_take("s4_ijal")
        hendra_wav, _, _ = load_take("s4_hendra")

        def to_mp3(w_path: str, name: str) -> float:
            m_path = os.path.join(audio_dir, name)
            ga.run_ffmpeg(["-i", w_path, "-ar", "44100", "-ac", "2", "-c:a", "libmp3lame", "-b:a", "192k", m_path])
            return float(MP3(m_path).info.length)

        bu_sec = to_mp3(bu_wav, "s4_bu_sinta.mp3")
        ijal_sec = to_mp3(ijal_wav, "s4_overlap_ijal.mp3")
        hendra_sec = to_mp3(hendra_wav, "s4_overlap_hendra.mp3")

        bu_env, _ = ga.compute_wav_mouth_envelope(bu_wav, ga.FPS)
        ijal_env, _ = ga.compute_wav_mouth_envelope(ijal_wav, ga.FPS)
        hendra_env, _ = ga.compute_wav_mouth_envelope(hendra_wav, ga.FPS)

        s4_delay = 16
        s4_tail = 12
        pause_f = 4
        offset_f = 2  # 2 frames = ~0.067s (~0.05s organic overlap offset)
        bu_f = math.ceil(bu_sec * ga.FPS)
        overlap_start_f = s4_delay + bu_f + pause_f
        hendra_start_f = overlap_start_f + offset_f
        ijal_f = math.ceil(ijal_sec * ga.FPS)
        hendra_f = math.ceil(hendra_sec * ga.FPS)
        overlap_span_f = max(ijal_f, hendra_f + offset_f)
        vo_dur_s4 = bu_f + pause_f + overlap_span_f
        total_s4 = s4_delay + vo_dur_s4 + s4_tail

        overlap_rel_ms = round((bu_f + pause_f) / ga.FPS * 1000)
        s4_caps: list[dict[str, Any]] = []
        for w in bu_words:
            s4_caps.append({
                "text": w["text"] if len(s4_caps) == 0 else f" {w['text']}",
                "startMs": w["startMs"],
                "endMs": w["endMs"],
                "timestampMs": round((w["startMs"] + w["endMs"]) / 2),
                "confidence": 1.0,
                "speaker": "Bu Sinta",
            })
        for w in ijal_words:
            s4_caps.append({
                "text": f" {w['text']}",
                "startMs": overlap_rel_ms + w["startMs"],
                "endMs": overlap_rel_ms + w["endMs"],
                "timestampMs": round(overlap_rel_ms + (w["startMs"] + w["endMs"]) / 2),
                "confidence": 1.0,
                "speaker": "Ijal & Pak Hendra",
            })

        def pad_track(sf: int, ev: list[float]) -> list[float]:
            tr = [0.0] * total_s4
            for j, val in enumerate(ev):
                ti = sf + j
                if 0 <= ti < total_s4:
                    tr[ti] = max(tr[ti], val)
            return tr

        s4 = {
            "id": "s4_terciduk_bu_sinta",
            "name": "Scene 4 - Twist Terciduk Bu Sinta",
            "audioFile": f"episodes/{episode_slug}/audio/s4_bu_sinta.mp3",
            "overlapAudioFiles": {
                "ijal": f"episodes/{episode_slug}/audio/s4_overlap_ijal.mp3",
                "hendra": f"episodes/{episode_slug}/audio/s4_overlap_hendra.mp3",
                "overlapStartFrame": overlap_start_f,
                "hendraOffsetFrames": offset_f,
            },
            "durationSec": round(vo_dur_s4 / ga.FPS, 4),
            "spokenSec": round(max((c["endMs"] for c in s4_caps), default=0) / 1000.0, 4),
            "voDelayFrames": s4_delay,
            "voDurationFrames": vo_dur_s4,
            "tailPaddingFrames": s4_tail,
            "durationInFrames": total_s4,
            "transitionAfterFrames": 0,
            "speakerTurns": [
                {"speaker": "Bu Sinta", "startMs": 0, "endMs": round(bu_sec * 1000), "startFrame": s4_delay, "endFrame": s4_delay + bu_f},
                {"speaker": "Ijal", "startMs": overlap_rel_ms, "endMs": overlap_rel_ms + round(ijal_sec * 1000), "startFrame": overlap_start_f, "endFrame": overlap_start_f + ijal_f},
                {"speaker": "Pak Hendra", "startMs": overlap_rel_ms + round((offset_f / ga.FPS) * 1000), "endMs": overlap_rel_ms + round((offset_f / ga.FPS + hendra_sec) * 1000), "startFrame": hendra_start_f, "endFrame": hendra_start_f + hendra_f},
            ],
            "mouthEnvelopeBySpeaker": {
                "Bu Sinta": pad_track(s4_delay, bu_env),
                "Ijal": pad_track(overlap_start_f, ijal_env),
                "Pak Hendra": pad_track(hendra_start_f, hendra_env),
            },
            "captions": s4_caps,
        }
        print(f"[s4_terciduk_bu_sinta] bu={bu_f}f ijal={ijal_f}f hendra={hendra_f}f total={total_s4}f")

        s5_frames = 75
        s5 = {
            "id": "s5_outro_rec",
            "name": "Scene 5 - Panik Matiin REC & Outro",
            "audioFile": "",
            "durationSec": round(s5_frames / ga.FPS, 4),
            "spokenSec": 0.0,
            "voDelayFrames": 0,
            "voDurationFrames": 0,
            "tailPaddingFrames": s5_frames,
            "durationInFrames": s5_frames,
            "transitionAfterFrames": 0,
            "speakerTurns": [],
            "mouthEnvelopeBySpeaker": {},
            "captions": [],
        }

        scenes = [s1, s2, s3, s4, s5]
        total_frames = sum(x["durationInFrames"] for x in scenes)
        payload = {
            "fps": ga.FPS,
            "totalDurationInFrames": total_frames,
            "totalDurationSec": round(total_frames / ga.FPS, 2),
            "scenes": scenes,
        }
        with open(os.path.join(episode_dir, "timing.json"), "w", encoding="utf-8") as f:
            json.dump(payload, f, indent=2, ensure_ascii=False)
        print(f"\nDONE! Total duration: {total_frames} frames ({total_frames / ga.FPS:.2f}s)")


if __name__ == "__main__":
    main()
