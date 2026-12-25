"""Procedural comedy slapstick SFX & action-comedy BGM for S2 Blooper Tim 39% Parkiran."""
import math
import os
import random

from generate_sfx import SAMPLE_RATE, write_wav


def make_sfx_bonk(out_path: str, duration: float = 0.42) -> None:
    """Cartoon hollow wooden/coconut slapstick bonk with pitch bounce."""
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n
    rng = random.Random(3901)
    phase1 = 0.0
    phase2 = 0.0

    for i in range(n):
        t = i / SAMPLE_RATE
        # Initial cartoon knock sweep upward then subtle spring wobble
        freq = 240.0 + 360.0 * math.exp(-t * 28.0) + 42.0 * math.sin(2 * math.pi * 16.0 * t) * math.exp(-t * 8.0)
        phase1 += 2 * math.pi * freq / SAMPLE_RATE
        phase2 += 2 * math.pi * (freq * 2.15) / SAMPLE_RATE
        env = min(1.0, t / 0.003) * math.exp(-t * 14.0)
        knock = (math.sin(phase1) * 0.72 + math.sin(phase2) * 0.28) * env
        pop = rng.uniform(-1.0, 1.0) * math.exp(-t * 95.0) * 0.35
        val = max(-0.92, min(0.92, (knock + pop) * 0.85))
        l_buf[i] = val
        r_buf[i] = val * 0.96

    write_wav(out_path, l_buf, r_buf)


def make_sfx_pan_clank(out_path: str, duration: float = 0.48) -> None:
    """Comedic cartoon metallic pot/pan clang for dust-cloud slapstick."""
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n
    rng = random.Random(3902)
    partials = [(615.0, 0.52), (945.0, 0.34), (1410.0, 0.26), (2180.0, 0.16)]

    for i in range(n):
        t = i / SAMPLE_RATE
        env = min(1.0, t / 0.002) * math.exp(-t * 10.5)
        ring = sum(math.sin(2 * math.pi * f * t) * amp for f, amp in partials) * env
        hit = rng.uniform(-1.0, 1.0) * math.exp(-t * 75.0) * 0.42
        val = max(-0.9, min(0.9, (ring + hit) * 0.68))
        l_buf[i] = val * 0.95
        r_buf[i] = val

    write_wav(out_path, l_buf, r_buf)


def make_sfx_tripod_thud(out_path: str, duration: float = 0.65) -> None:
    """Heavy slapstick camera tripod knock + aluminum leg rattle."""
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n
    rng = random.Random(3903)

    for i in range(n):
        t = i / SAMPLE_RATE
        thump_f = 135.0 * math.exp(-t * 11.0) + 46.0
        thump = math.sin(2 * math.pi * thump_f * t) * min(1.0, t / 0.004) * math.exp(-t * 9.5) * 0.85
        snap = rng.uniform(-1.0, 1.0) * math.exp(-t * 55.0) * 0.58
        # Secondary mini rattle at t=0.14s when tripod tilts onto stop
        rattle = 0.0
        if t >= 0.13:
            rt = t - 0.13
            rattle = (
                math.sin(2 * math.pi * 430.0 * rt) * 0.25
                + rng.uniform(-1.0, 1.0) * 0.22
            ) * math.exp(-rt * 22.0)
        val = max(-0.92, min(0.92, (thump + snap + rattle) * 0.85))
        l_buf[i] = val
        r_buf[i] = val * 0.94

    write_wav(out_path, l_buf, r_buf)


def make_sfx_record_scratch(out_path: str, duration: float = 0.52) -> None:
    """Classic vinyl DJ needle-rip scratch halt."""
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n
    rng = random.Random(3904)
    phase = 0.0
    lp = 0.0

    for i in range(n):
        t = i / SAMPLE_RATE
        p = t / duration
        # Rapid pitch zip up then harsh downward drag
        if p < 0.28:
            f = 320.0 + 1650.0 * (p / 0.28)
        else:
            f = 1970.0 * math.exp(-(p - 0.28) * 5.2) + 85.0
        phase += 2 * math.pi * f / SAMPLE_RATE
        env = min(1.0, t / 0.008) * math.exp(-max(0.0, t - 0.12) * 6.5)
        grit = rng.uniform(-1.0, 1.0)
        lp = lp + 0.35 * (grit - lp)
        # Sawtooth-like scratch harmonic texture + vinyl hiss
        scratch = (math.sin(phase) * 0.55 + math.sin(phase * 2.0) * 0.25 + math.sin(phase * 3.0) * 0.15)
        val = max(-0.92, min(0.92, (scratch * 0.72 + lp * 0.28) * env * 0.88))
        l_buf[i] = val
        r_buf[i] = val

    write_wav(out_path, l_buf, r_buf)


def make_sfx_cricket(out_path: str, duration: float = 0.85) -> None:
    """Subtle comedic evening cricket chirp (two rhythmic trills) for awkward freeze."""
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n

    bursts = [(0.06, 0.30), (0.42, 0.70)]
    for i in range(n):
        t = i / SAMPLE_RATE
        val = 0.0
        for b0, b1 in bursts:
            if b0 <= t <= b1:
                bt = t - b0
                b_dur = b1 - b0
                # 4 fast pulse syllables per chirp burst
                syllable = max(0.0, math.sin(2 * math.pi * 22.0 * bt)) ** 1.6
                env = min(1.0, bt / 0.02) * min(1.0, (b_dur - bt) / 0.04)
                carrier = math.sin(2 * math.pi * 4180.0 * t) * 0.65 + math.sin(2 * math.pi * 4320.0 * t) * 0.35
                val += carrier * syllable * env * 0.42
        l_buf[i] = val * 0.9
        r_buf[i] = val

    write_wav(out_path, l_buf, r_buf)


def make_bgm_comedy_action(out_path: str, duration: float = 12.0) -> None:
    """Upbeat slapstick spy/action comedy chase groove (140 BPM, pizzicato bass, rimshots, cheeky stabs)."""
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n
    rng = random.Random(3905)

    step_sec = 60.0 / 140.0 / 2.0  # eighth-note step (~0.2143s)
    bass_pattern = [146.83, 0, 174.61, 196.00, 220.00, 0, 196.00, 174.61,
                    146.83, 0, 220.00, 207.65, 196.00, 174.61, 164.81, 130.81]
    lead_pattern = [587.33, 0, 698.46, 0, 880.00, 783.99, 698.46, 0,
                    587.33, 659.25, 698.46, 880.00, 1046.50, 0, 880.00, 783.99]

    for i in range(n):
        t = i / SAMPLE_RATE
        step_idx = int(t / step_sec)
        pos = t % step_sec

        bf = bass_pattern[step_idx % len(bass_pattern)]
        bass = 0.0
        if bf > 0:
            b_env = min(1.0, pos / 0.006) * math.exp(-pos * 14.0)
            bass = (math.sin(2 * math.pi * bf * t) + 0.35 * math.sin(4 * math.pi * bf * t)) * b_env * 0.34

        lf = lead_pattern[step_idx % len(lead_pattern)]
        lead = 0.0
        if lf > 0:
            l_env = min(1.0, pos / 0.005) * math.exp(-pos * 16.0)
            lead = (
                math.sin(2 * math.pi * lf * t) * 0.65
                + math.sin(2 * math.pi * lf * 2.0 * t) * 0.22
                + math.sin(2 * math.pi * lf * 3.0 * t) * 0.1
            ) * l_env * 0.24

        # Snappy comedic kick on beats 0, 4, 8, 12 + cheeky woodblock/rim on offbeats
        kick = 0.0
        if step_idx % 4 == 0:
            kf = 55.0 + 130.0 * math.exp(-pos * 40.0)
            kick = math.sin(2 * math.pi * kf * pos) * math.exp(-pos * 24.0) * 0.32
        rim = 0.0
        if step_idx % 4 == 2:
            rim = (
                math.sin(2 * math.pi * 1120.0 * pos) * 0.4
                + rng.uniform(-1.0, 1.0) * 0.35
            ) * math.exp(-pos * 55.0) * 0.24

        shaker = rng.uniform(-1.0, 1.0) * math.exp(-pos * 65.0) * 0.045
        fade = min(1.0, t / 0.05) * min(1.0, max(0.0, (duration - t) / 0.05))
        val = max(-0.88, min(0.88, (bass + lead + kick + rim + shaker) * fade * 0.85))
        l_buf[i] = val
        r_buf[i] = val * 0.96

    write_wav(out_path, l_buf, r_buf)


def main() -> None:
    root_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
    sfx_dir = os.path.join(root_dir, "public", "episodes", "s2-blooper-tim39-parkiran", "sfx")
    os.makedirs(sfx_dir, exist_ok=True)

    make_sfx_bonk(os.path.join(sfx_dir, "sfx_bonk.wav"))
    make_sfx_pan_clank(os.path.join(sfx_dir, "sfx_pan_clank.wav"))
    make_sfx_tripod_thud(os.path.join(sfx_dir, "sfx_tripod_thud.wav"))
    make_sfx_record_scratch(os.path.join(sfx_dir, "sfx_record_scratch.wav"))
    make_sfx_cricket(os.path.join(sfx_dir, "sfx_cricket.wav"))
    make_bgm_comedy_action(os.path.join(sfx_dir, "bgm_comedy_action.wav"))
    print("Generated all S2 Blooper SFX & BGM in", sfx_dir)


if __name__ == "__main__":
    main()
