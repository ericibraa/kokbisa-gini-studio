import math
import os
import random
import shutil

from generate_sfx import SAMPLE_RATE, write_wav


def make_mouse_click(out_path: str, duration: float = 0.24) -> None:
    """Crisp single laptop trackpad/mouse click for Version History hook."""
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n
    rng = random.Random(301)

    for click_t, pitch in [(0.02, 1850.0), (0.065, 1320.0)]:
        start_idx = int(click_t * SAMPLE_RATE)
        for j in range(int(0.03 * SAMPLE_RATE)):
            idx = start_idx + j
            if idx >= n:
                break
            lt = j / SAMPLE_RATE
            env = math.exp(-lt * 195.0)
            sig = (math.sin(2 * math.pi * pitch * lt) * 0.45 + rng.uniform(-1, 1) * 0.35) * env * 0.55
            l_buf[idx] += sig
            r_buf[idx] += sig

    write_wav(out_path, l_buf, r_buf)


def make_clock_tick(out_path: str, duration: float = 10.0) -> None:
    """Clean crisp office clock tick-tock every 1.0s for 17:55 -> 18:00 beats."""
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n
    rng = random.Random(302)

    for sec in range(int(duration)):
        freq = 1520.0 if sec % 2 == 0 else 1210.0
        start_idx = int(sec * SAMPLE_RATE)
        for j in range(int(0.055 * SAMPLE_RATE)):
            idx = start_idx + j
            if idx >= n:
                break
            lt = j / SAMPLE_RATE
            env = math.exp(-lt * 105.0)
            click = (math.sin(2 * math.pi * freq * lt) * 0.52 + rng.uniform(-1, 1) * 0.16) * env * 0.42
            l_buf[idx] += click
            r_buf[idx] += click

    write_wav(out_path, l_buf, r_buf)


def make_helmet_buckle(out_path: str, duration: float = 0.55) -> None:
    """Crisp helmet padding thud followed by plastic/metal chin-strap buckle snap."""
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n
    rng = random.Random(303)

    # Soft shell settle at 0.04s + crisp buckle snap at 0.24s
    for i in range(n):
        t = i / SAMPLE_RATE
        val = 0.0
        if t >= 0.04:
            dt = t - 0.04
            thud = math.sin(2 * math.pi * 135.0 * dt) * math.exp(-dt * 24.0) * 0.28
            val += thud
        if t >= 0.24:
            dt = t - 0.24
            snap = (
                math.sin(2 * math.pi * 2380.0 * dt) * 0.36
                + math.sin(2 * math.pi * 3420.0 * dt) * 0.18
                + rng.uniform(-1, 1) * 0.28
            ) * math.exp(-dt * 95.0)
            val += snap * 0.65
        val = max(-0.85, min(0.85, val))
        l_buf[i] = val
        r_buf[i] = val

    write_wav(out_path, l_buf, r_buf)


def make_outdoor_breeze_evening(out_path: str, duration: float = 12.0) -> None:
    """Gentle golden-hour evening breeze + subtle distant city hum (no harsh wind)."""
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n
    rng = random.Random(304)
    lp1 = 0.0
    lp2 = 0.0

    for i in range(n):
        t = i / SAMPLE_RATE
        gust = 0.65 + 0.35 * math.sin(2 * math.pi * 0.16 * t)
        n1 = rng.uniform(-1.0, 1.0)
        lp1 = lp1 + 0.018 * (n1 - lp1)
        lp2 = lp2 + 0.01 * (lp1 - lp2)
        fade = min(1.0, t / 0.35) * min(1.0, max(0.0, (duration - t) / 0.35))
        hum = math.sin(2 * math.pi * 92.0 * t) * 0.025
        val = max(-0.85, min(0.85, (lp2 * 0.42 * gust + hum) * fade))
        l_buf[i] = val * 0.96
        r_buf[i] = val

    write_wav(out_path, l_buf, r_buf)


def make_footsteps_paving(out_path: str, duration: float = 6.0) -> None:
    """Casual evening sneaker steps on paved office parking apron."""
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n
    rng = random.Random(305)
    lp = 0.0

    t_cur = 0.2
    step_idx = 0
    while t_cur < duration - 0.15:
        s_idx = int(t_cur * SAMPLE_RATE)
        pan = -0.18 if step_idx % 2 == 0 else 0.18
        for j in range(int(0.1 * SAMPLE_RATE)):
            if s_idx + j >= n:
                break
            dt = j / SAMPLE_RATE
            lp = lp + 0.24 * (rng.uniform(-1.0, 1.0) - lp)
            grit = lp * math.exp(-dt * 48.0) * 0.2
            sole = math.sin(2 * math.pi * (96.0 - 28.0 * dt) * dt) * math.exp(-dt * 34.0) * 0.24
            v = grit + sole
            l_buf[s_idx + j] = max(-0.85, min(0.85, l_buf[s_idx + j] + v * (1.0 - max(0.0, pan))))
            r_buf[s_idx + j] = max(-0.85, min(0.85, r_buf[s_idx + j] + v * (1.0 + min(0.0, pan))))
        t_cur += 0.54
        step_idx += 1

    write_wav(out_path, l_buf, r_buf)


def make_bgm_reflective_sunset(out_path: str, duration: float = 32.0) -> None:
    """Warm golden-hour Rhodes + gentle mellow bass for Ijal's reflective boundary-setting arc."""
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n
    rng = random.Random(306)

    chord_len = 2.0
    beat_sec = 0.5
    chords = [
        [261.63, 329.63, 392.00, 493.88],  # Cmaj7
        [220.00, 261.63, 329.63, 392.00],  # Am7
        [174.61, 220.00, 261.63, 329.63],  # Fmaj7
        [196.00, 246.94, 293.66, 349.23],  # G6
    ]
    basses = [130.81, 110.00, 87.31, 98.00]
    melody = [659.25, 587.33, 523.25, 392.00, 440.00, 523.25, 493.88, 392.00]

    for i in range(n):
        t = i / SAMPLE_RATE
        c_idx = int(t / chord_len) % len(chords)
        c_pos = (t % chord_len) / chord_len
        env = min(1.0, c_pos / 0.06) * math.exp(-c_pos * 1.15)

        pad = 0.0
        for j, freq in enumerate(chords[c_idx]):
            det = 1.0 + (j - 1.5) * 0.0012
            pad += math.sin(2 * math.pi * freq * det * t) * 0.65
        pad = (pad / len(chords[c_idx])) * env * 0.36

        b_phase = t % (beat_sec * 2.0)
        bass = math.sin(2 * math.pi * basses[c_idx] * t) * min(1.0, b_phase / 0.03) * math.exp(-b_phase * 3.2) * 0.22

        m_step = int(t / 1.0)
        m_pos = t % 1.0
        mf = melody[m_step % len(melody)]
        m_env = min(1.0, m_pos / 0.02) * math.exp(-m_pos * 3.0)
        note = math.sin(2 * math.pi * mf * t) * m_env * 0.14

        shaker = rng.uniform(-1.0, 1.0) * math.exp(-(t % beat_sec) * 65.0) * 0.012
        fade = min(1.0, t / 0.4) * min(1.0, max(0.0, (duration - t) / 0.4))

        l_val = max(-0.85, min(0.85, (pad + bass + note * 1.04 + shaker) * 0.72 * fade))
        r_val = max(-0.85, min(0.85, (pad * 0.96 + bass + note * 0.9 + shaker) * 0.72 * fade))
        l_buf[i] = l_val
        r_buf[i] = r_val

    write_wav(out_path, l_buf, r_buf)


def main() -> None:
    root_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
    sfx_dir = os.path.join(root_dir, "public", "episodes", "s2-ep03-seni-pulang-teng-go", "sfx")
    ep2_sfx = os.path.join(root_dir, "public", "episodes", "s2-ep02-cuti-rasa-kerja", "sfx")
    os.makedirs(sfx_dir, exist_ok=True)

    for shared_wav in [
        "sfx_bass_drop.wav",
        "sfx_office_ambience.wav",
        "sfx_phone_vibrate.wav",
        "sfx_room_tension.wav",
        "sfx_ui_pop.wav",
        "sfx_wa_incoming.wav",
        "sfx_wa_outgoing.wav",
    ]:
        src = os.path.join(ep2_sfx, shared_wav)
        if os.path.isfile(src):
            shutil.copy2(src, os.path.join(sfx_dir, shared_wav))

    make_mouse_click(os.path.join(sfx_dir, "sfx_mouse_click.wav"))
    make_clock_tick(os.path.join(sfx_dir, "sfx_clock_tick.wav"))
    make_helmet_buckle(os.path.join(sfx_dir, "sfx_helmet_buckle.wav"))
    make_outdoor_breeze_evening(os.path.join(sfx_dir, "sfx_outdoor_breeze_evening.wav"))
    make_footsteps_paving(os.path.join(sfx_dir, "sfx_footsteps_paving.wav"))
    make_bgm_reflective_sunset(os.path.join(sfx_dir, "bgm_reflective_sunset.wav"))
    print("Generated all S2 Ep 03 SFX & BGMs in", sfx_dir)


if __name__ == "__main__":
    main()
