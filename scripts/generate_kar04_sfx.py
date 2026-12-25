import math
import os
import random

from generate_sfx import SAMPLE_RATE, write_wav


def make_bgm_office_chill(out_path: str, duration: float = 34.0) -> None:
    """Scenes 1-2: relaxed bright marimba & lo-fi Rhodes chill groove as Ijal quietly coasts."""
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n
    rng = random.Random(401)
    chords = [
        [261.63, 329.63, 392.00, 493.88],  # Cmaj7
        [293.66, 349.23, 440.00, 523.25],  # Dm7
        [246.94, 293.66, 392.00, 440.00],  # G6
        [220.00, 261.63, 329.63, 392.00],  # Am7
    ]
    plucks = [523.25, 659.25, 587.33, 523.25, 440.00, 493.88, 392.00, 523.25]
    for i in range(n):
        t = i / SAMPLE_RATE
        c_idx = int(t / 2.0) % len(chords)
        c_pos = (t % 2.0) / 2.0
        pad_env = min(1.0, c_pos / 0.08) * math.exp(-c_pos * 1.05)
        pad = sum(math.sin(2 * math.pi * f * t) for f in chords[c_idx]) / 4.0 * pad_env * 0.28

        step = int(t / 0.45)
        p_pos = t % 0.45
        pf = plucks[step % len(plucks)]
        p_env = min(1.0, p_pos / 0.01) * math.exp(-p_pos * 5.8)
        pluck = (math.sin(2 * math.pi * pf * t) + math.sin(2 * math.pi * pf * 2 * t) * 0.14) * p_env * 0.17

        shaker_pos = t % 0.225
        shaker = rng.uniform(-1, 1) * math.exp(-shaker_pos * 55.0) * 0.016

        val = max(-0.85, min(0.85, pad + pluck + shaker))
        l_buf[i] = val * 0.98
        r_buf[i] = val
    write_wav(out_path, l_buf, r_buf)


def make_bgm_tension_build(out_path: str, duration: float = 64.0) -> None:
    """Scenes 3-5: ticking corporate crisis pulse rising smoothly into emergency meeting slam."""
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n
    rng = random.Random(404)
    pulse_notes = [220.00, 207.65, 196.00, 174.61]
    for i in range(n):
        t = i / SAMPLE_RATE
        prog = min(1.0, t / 52.0)
        c_idx = int(t / 3.0) % len(pulse_notes)
        root = pulse_notes[c_idx]

        beat = t % 0.65
        pulse_env = min(1.0, beat / 0.018) * math.exp(-beat * 3.5)
        low_pulse = math.sin(2 * math.pi * (root * 0.5) * t) * pulse_env * (0.24 + prog * 0.2)

        tick = math.sin(2 * math.pi * 880.0 * t) * math.exp(-(t % 0.325) * 48.0) * (0.04 + prog * 0.05)
        dissonance = math.sin(2 * math.pi * (root * 1.498) * t) * (0.03 + prog * 0.1)
        air = rng.uniform(-1, 1) * 0.006 * (0.35 + prog * 0.65)
        val = max(-0.85, min(0.85, low_pulse + tick + dissonance + air))
        l_buf[i] = val
        r_buf[i] = val * 0.96
    write_wav(out_path, l_buf, r_buf)


def make_sfx_wa_ting(out_path: str) -> None:
    dur = 0.55
    n = int(SAMPLE_RATE * dur)
    buf = []
    for i in range(n):
        t = i / SAMPLE_RATE
        tone1 = (math.sin(2 * math.pi * 1046.5 * t) + math.sin(2 * math.pi * 1567.98 * t) * 0.35) * math.exp(-t * 11.0) * 0.38
        tone2 = 0.0
        if t >= 0.09:
            dt = t - 0.09
            tone2 = (math.sin(2 * math.pi * 1318.5 * dt) + math.sin(2 * math.pi * 1975.5 * dt) * 0.3) * math.exp(-dt * 8.5) * 0.45
        buf.append(max(-0.9, min(0.9, tone1 + tone2)))
    write_wav(out_path, buf, buf)


def make_sfx_whoosh_cut(out_path: str) -> None:
    dur = 0.42
    n = int(SAMPLE_RATE * dur)
    rng = random.Random(412)
    l_buf = []
    r_buf = []
    lp = 0.0
    for i in range(n):
        t = i / SAMPLE_RATE
        p = t / dur
        env = math.sin(math.pi * p) ** 1.4
        noise = rng.uniform(-1, 1)
        alpha = 0.08 + 0.32 * math.sin(math.pi * p)
        lp = lp + alpha * (noise - lp)
        sub = math.sin(2 * math.pi * (160.0 - 95.0 * p) * t) * env * 0.25
        val = max(-0.9, min(0.9, (lp * env * 0.62 + sub)))
        l_buf.append(val)
        r_buf.append(val * 0.96)
    write_wav(out_path, l_buf, r_buf)


def make_sfx_zoom_leave(out_path: str) -> None:
    """Two-tone descending VoIP/Zoom participant-left notification chime."""
    dur = 0.65
    n = int(SAMPLE_RATE * dur)
    buf = []
    for i in range(n):
        t = i / SAMPLE_RATE
        n1 = 0.0
        if t < 0.28:
            e1 = min(1.0, t / 0.008) * math.exp(-t * 14.0)
            n1 = (math.sin(2 * math.pi * 659.25 * t) * 0.72 + math.sin(2 * math.pi * 1318.5 * t) * 0.18) * e1 * 0.48
        n2 = 0.0
        if t >= 0.14:
            dt = t - 0.14
            e2 = min(1.0, dt / 0.008) * math.exp(-dt * 9.5)
            n2 = (math.sin(2 * math.pi * 440.0 * dt) * 0.78 + math.sin(2 * math.pi * 880.0 * dt) * 0.16) * e2 * 0.52
        buf.append(max(-0.9, min(0.9, n1 + n2)))
    write_wav(out_path, buf, buf)


def make_sfx_table_slam(out_path: str) -> None:
    """Heavy visceral wooden conference desk slam + crack."""
    dur = 0.72
    n = int(SAMPLE_RATE * dur)
    rng = random.Random(425)
    buf = []
    for i in range(n):
        t = i / SAMPLE_RATE
        transient = rng.uniform(-1, 1) * math.exp(-t * 65.0) * 0.72
        wood = math.sin(2 * math.pi * (142.0 * math.exp(-t * 6.5) + 64.0) * t) * math.exp(-t * 12.0) * 0.72
        sub = math.sin(2 * math.pi * (88.0 * math.exp(-t * 4.5) + 42.0) * t) * math.exp(-t * 7.5) * 0.65
        res = rng.uniform(-1, 1) * math.exp(-t * 16.0) * 0.18
        buf.append(max(-0.92, min(0.92, transient + wood + sub + res)))
    write_wav(out_path, buf, buf)


def make_sfx_bass_drop(out_path: str) -> None:
    """Deep dramatic cliffhanger sub-bass impact cleanly tapered before end."""
    dur = 0.95
    n = int(SAMPLE_RATE * dur)
    buf = []
    for i in range(n):
        t = i / SAMPLE_RATE
        freq = 118.0 * math.exp(-t * 4.2) + 38.0
        env = min(1.0, t / 0.008) * math.exp(-t * 3.4) * min(1.0, max(0.0, (dur - t) / 0.05))
        sub = math.sin(2 * math.pi * freq * t) * env * 0.85
        harm = math.sin(2 * math.pi * freq * 2.0 * t) * env * 0.22
        buf.append(max(-0.92, min(0.92, sub + harm)))
    write_wav(out_path, buf, buf)


def main() -> None:
    root_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
    sfx_dir = os.path.join(root_dir, "public", "episodes", "kar04-bom-waktu", "sfx")
    os.makedirs(sfx_dir, exist_ok=True)

    make_bgm_office_chill(os.path.join(sfx_dir, "bgm_office_chill.wav"))
    make_bgm_tension_build(os.path.join(sfx_dir, "bgm_tension_build.wav"))
    make_sfx_wa_ting(os.path.join(sfx_dir, "sfx_wa_ting.wav"))
    make_sfx_whoosh_cut(os.path.join(sfx_dir, "sfx_whoosh_cut.wav"))
    make_sfx_zoom_leave(os.path.join(sfx_dir, "sfx_zoom_leave.wav"))
    make_sfx_table_slam(os.path.join(sfx_dir, "sfx_table_slam.wav"))
    make_sfx_bass_drop(os.path.join(sfx_dir, "sfx_bass_drop.wav"))
    print("Generated all Part 4 SFX & BGMs in", sfx_dir)


if __name__ == "__main__":
    main()
