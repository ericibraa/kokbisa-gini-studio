"""Generate SFX & chill afternoon acoustic lo-fi BGM for REELS-IjalMenjawab."""
import math
import os
import random
import shutil
import struct
import wave

SR = 44100
OUT_DIR = os.path.join(
    os.path.dirname(__file__), "..", "public", "episodes", "reels-ijal-qna", "sfx"
)
KAR05_SFX_DIR = os.path.join(
    os.path.dirname(__file__), "..", "public", "episodes", "kar05-ijal-bersuara", "sfx"
)


def write_wav(path: str, samples: list[float]) -> None:
    os.makedirs(os.path.dirname(path), exist_ok=True)
    peak = max((abs(s) for s in samples), default=1.0)
    scale = min(1.0, 0.92 / peak) if peak > 1e-6 else 1.0
    pcm = bytearray()
    for s in samples:
        v = max(-32767, min(32767, int(s * scale * 32767)))
        pcm.extend(struct.pack("<h", v))
    with wave.open(path, "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(bytes(pcm))


def make_record_bip(ascending: bool) -> list[float]:
    """Crisp glass tap followed by pleasant dual-tone smartphone camera shutter/record chime."""
    dur = 0.36
    n = int(SR * dur)
    f1, f2 = (880.0, 1174.66) if ascending else (1046.5, 659.25)
    out = [0.0] * n
    rng = random.Random(42 if ascending else 99)
    for i in range(n):
        t = i / SR
        # Glass finger tap at t=0..0.03s
        tap = 0.0
        if t < 0.035:
            tap_env = math.exp(-t * 140.0)
            tap = (math.sin(2 * math.pi * 240.0 * t) * 0.4 + (rng.random() * 2 - 1) * 0.15) * tap_env
        # Dual crisp chime starting at t=0.025s
        tone = 0.0
        if t >= 0.025:
            t1 = t - 0.025
            env1 = math.exp(-t1 * 18.0) * min(1.0, t1 / 0.004)
            tone += math.sin(2 * math.pi * f1 * t1) * 0.55 * env1
        if t >= 0.105:
            t2 = t - 0.105
            env2 = math.exp(-t2 * 14.0) * min(1.0, t2 / 0.004)
            tone += math.sin(2 * math.pi * f2 * t2) * 0.65 * env2
        out[i] = tap + tone
    return out


def make_chill_afternoon_lofi(duration_sec: float = 16.0) -> list[float]:
    """Warm sunny afternoon acoustic nylon/Rhodes lo-fi groove at ~90 BPM (seamless loop)."""
    n = int(SR * duration_sec)
    out = [0.0] * n
    # 4-bar chord progression (1 bar = 2.0s @ 120bpm/half-time feel, 4 bars = 8.0s -> 2 loops in 16s)
    chords = [
        [261.63, 329.63, 392.00, 493.88],  # Cmaj7
        [220.00, 261.63, 329.63, 392.00],  # Am7
        [174.61, 220.00, 261.63, 329.63],  # Fmaj7
        [196.00, 246.94, 293.66, 329.63],  # G6
    ]
    bar_sec = 2.0
    rng = random.Random(2026)

    for i in range(n):
        t = i / SR
        loop_t = t % (bar_sec * 4)
        bar_idx = int(loop_t // bar_sec) % 4
        beat_t = loop_t % bar_sec

        # Smooth strummed warm Rhodes/nylon pluck at beat start & upbeat
        chord = chords[bar_idx]
        pad = 0.0
        for ci, freq in enumerate(chord):
            strum_off = ci * 0.028
            lt = (beat_t - strum_off) if beat_t >= strum_off else (beat_t + bar_sec - strum_off)
            env = min(1.0, lt / 0.015) * math.exp(-lt * 1.35)
            wave_v = math.sin(2 * math.pi * freq * t) + 0.18 * math.sin(4 * math.pi * freq * t)
            pad += wave_v * env * 0.18

        # Gentle root bass warmth
        root_f = chord[0] * 0.5
        bass_env = min(1.0, beat_t / 0.02) * math.exp(-beat_t * 1.1)
        bass = math.sin(2 * math.pi * root_f * t) * bass_env * 0.28

        # Subtle organic brushed finger-snap / kick pulse at 0.0s & 1.0s
        sub_t = beat_t % 1.0
        kick_env = math.exp(-sub_t * 28.0)
        kick_f = 55.0 + 95.0 * math.exp(-sub_t * 45.0)
        kick = math.sin(2 * math.pi * kick_f * sub_t) * kick_env * 0.22 if (beat_t < 0.25 or 0.98 < beat_t < 1.25) else 0.0

        # Soft eighth-note shaker grain
        tick_t = beat_t % 0.5
        shaker = (rng.random() * 2 - 1) * math.exp(-tick_t * 70.0) * 0.045

        fade_edge = 1.0
        if t < 0.03:
            fade_edge = t / 0.03
        elif t > duration_sec - 0.03:
            fade_edge = (duration_sec - t) / 0.03

        out[i] = (pad + bass + kick + shaker) * fade_edge

    # Gentle warm 1-pole low-pass for smooth non-harsh chill lo-fi character
    filtered = [0.0] * n
    prev = 0.0
    alpha = 0.22
    for i, x in enumerate(out):
        prev = prev + alpha * (x - prev)
        filtered[i] = prev
    return filtered


def make_tripod_adjust() -> list[float]:
    """Tactile aluminum tripod slide + rubber feet scoot & phone mount click."""
    dur = 0.72
    n = int(SR * dur)
    out = [0.0] * n
    rng = random.Random(77)
    for i in range(n):
        t = i / SR
        # Soft plastic hand-grab bump at 0.04s
        grab = 0.0
        if 0.04 <= t <= 0.14:
            gt = t - 0.04
            grab = (
                math.sin(2 * math.pi * 165.0 * gt) * 0.45
                + (rng.random() * 2 - 1) * 0.18
            ) * math.exp(-gt * 38.0)
        # Asphalt tripod-feet slide friction sweep 0.16..0.52s
        slide = 0.0
        if 0.16 <= t <= 0.54:
            st = (t - 0.16) / 0.38
            s_env = math.sin(math.pi * st)
            scrape = (rng.random() * 2 - 1) * 0.24 + math.sin(2 * math.pi * 310.0 * t) * 0.12
            slide = scrape * s_env
        # Final crisp settle tap at 0.54s
        settle = 0.0
        if t >= 0.54:
            dt = t - 0.54
            settle = (math.sin(2 * math.pi * 220.0 * dt) * 0.48 + (rng.random() * 2 - 1) * 0.14) * math.exp(-dt * 42.0)
        out[i] = grab + slide + settle
    return out


def main() -> None:
    os.makedirs(OUT_DIR, exist_ok=True)
    write_wav(os.path.join(OUT_DIR, "sfx_record_start.wav"), make_record_bip(True))
    write_wav(os.path.join(OUT_DIR, "sfx_record_stop.wav"), make_record_bip(False))
    write_wav(os.path.join(OUT_DIR, "sfx_tripod_adjust.wav"), make_tripod_adjust())
    write_wav(os.path.join(OUT_DIR, "bgm_lofi_chill.wav"), make_chill_afternoon_lofi(16.0))

    reused_files = [
        "sfx_outdoor_breeze_city.wav",
        "sfx_footsteps_paving.wav",
        "sfx_glass_door_push.wav",
        "sfx_ui_pop.wav",
        "sfx_ding_ironic.wav",
        "sfx_sigh_relief.wav",
    ]
    for fname in reused_files:
        src = os.path.join(KAR05_SFX_DIR, fname)
        dst = os.path.join(OUT_DIR, fname)
        shutil.copy2(src, dst)
        print(f"Copied reused SFX -> {dst}")

    print("Generated Reels QnA SFX & BGM cleanly in:", OUT_DIR)


if __name__ == "__main__":
    main()
