"""Generate clean animatic placeholder timing.json for REELS-IjalMenjawab before final 15:00 WIB TTS."""
import json
import math
import os
import re

FPS = 30
ROOT = os.path.join(os.path.dirname(__file__), "..")
SCRIPT_PATH = os.path.join(ROOT, "src", "episodes", "reels-ijal-qna", "script.json")
TIMING_PATH = os.path.join(ROOT, "src", "episodes", "reels-ijal-qna", "timing.json")


def estimate_word_ms(word: str) -> int:
    clean = re.sub(r"[^a-zA-Z0-9]", "", word)
    base = 175 + len(clean) * 32
    extra = 0
    if word.endswith("..."):
        extra = 260
    elif word.endswith((".", "!", "?")):
        extra = 210
    elif word.endswith(","):
        extra = 120
    elif word.endswith("—"):
        extra = 140
    return max(190, min(680, base)) + extra


def build_animatic_timing() -> None:
    with open(SCRIPT_PATH, encoding="utf-8") as f:
        scenes = json.load(f)
    scene = scenes[0]

    vo_delay = int(scene["vo_delay_frames"])
    tail_pad = int(scene["tail_padding_frames"])
    cursor_ms = 0

    captions = []
    speaker_turns = []
    speech_windows = []  # (speaker, abs_start_ms, abs_end_ms, intensity)

    for idx, line in enumerate(scene["lines"]):
        spk = line["speaker"]
        pause_after = int(line.get("pause_after_ms", 0))
        words = line["text"].split()

        line_start_ms = cursor_ms
        for raw_w in words:
            slot_ms = estimate_word_ms(raw_w)
            punct_pause = 0
            if raw_w.endswith("..."):
                punct_pause = 220
            elif raw_w.endswith((".", "!", "?")):
                punct_pause = 170
            elif raw_w.endswith(","):
                punct_pause = 95

            spoken_ms = max(140, slot_ms - punct_pause)
            w_start = cursor_ms
            w_end = cursor_ms + spoken_ms

            captions.append(
                {
                    "text": raw_w if len(captions) == 0 else f" {raw_w}",
                    "startMs": w_start,
                    "endMs": w_end,
                    "timestampMs": round((w_start + w_end) / 2),
                    "confidence": 1.0,
                    "speaker": spk,
                }
            )
            speech_windows.append((spk, w_start, w_end))
            cursor_ms += slot_ms

        line_end_ms = cursor_ms
        s_frame = vo_delay + math.floor((line_start_ms / 1000.0) * FPS)
        e_frame = vo_delay + math.ceil((line_end_ms / 1000.0) * FPS)
        speaker_turns.append(
            {
                "speaker": spk,
                "startMs": line_start_ms,
                "endMs": line_end_ms,
                "startFrame": s_frame,
                "endFrame": e_frame,
            }
        )

        if idx < len(scene["lines"]) - 1 and pause_after > 0:
            cursor_ms += pause_after

    vo_sec = cursor_ms / 1000.0
    vo_duration_frames = math.ceil(vo_sec * FPS)
    total_frames = vo_delay + vo_duration_frames + tail_pad

    # Synthesize realistic syllabic mouth movement for every frame in [0..total_frames-1]
    mouth_by_speaker = {"Ijal": [0.0] * total_frames, "Lole": [0.0] * total_frames}
    for spk, w_start, w_end in speech_windows:
        track = mouth_by_speaker.setdefault(spk, [0.0] * total_frames)
        f0 = vo_delay + math.floor((w_start / 1000.0) * FPS)
        f1 = vo_delay + math.ceil((w_end / 1000.0) * FPS)
        span = max(1, f1 - f0)
        for fi in range(max(0, f0), min(total_frames, f1)):
            u = (fi - f0) / span
            syllable_pulse = 0.5 + 0.5 * math.sin((fi - f0) * 1.15 + 0.4)
            env = math.sin(math.pi * min(1.0, max(0.0, u))) * (0.35 + 0.55 * syllable_pulse)
            track[fi] = max(track[fi], round(min(0.9, env), 3))

    out = {
        "fps": FPS,
        "totalDurationInFrames": total_frames,
        "totalDurationSec": round(total_frames / FPS, 2),
        "scenes": [
            {
                "id": scene["id"],
                "name": scene["name"],
                "audioFile": "",
                "durationSec": round(vo_sec, 4),
                "spokenSec": round(vo_sec, 4),
                "voDelayFrames": vo_delay,
                "voDurationFrames": vo_duration_frames,
                "tailPaddingFrames": tail_pad,
                "durationInFrames": total_frames,
                "transitionAfterFrames": 0,
                "speakerTurns": speaker_turns,
                "mouthEnvelopeBySpeaker": mouth_by_speaker,
                "captions": captions,
            }
        ],
    }

    with open(TIMING_PATH, "w", encoding="utf-8") as f:
        json.dump(out, f, indent=2, ensure_ascii=False)
        f.write("\n")

    print(
        f"Built animatic timing: {total_frames}f ({total_frames / FPS:.2f}s), "
        f"{len(speaker_turns)} turns, {len(captions)} words."
    )
    for idx, t in enumerate(speaker_turns):
        print(f"  turn[{idx}] {t['speaker']:4s}: {t['startFrame']}..{t['endFrame']}f")


if __name__ == "__main__":
    build_animatic_timing()
