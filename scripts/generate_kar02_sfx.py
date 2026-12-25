import math
import os
import random

from generate_sfx import SAMPLE_RATE, write_wav


def make_bgm1_tension_lofi(out_path: str, duration: float = 24.0) -> None:
    """Scene 1 light office lo-fi with subtle minor-seventh undertone during Lole's truth reveal."""
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n
    rng = random.Random(71)

    chord_len = 2.0
    beat_sec = 0.5
    chords = [
        [220.00, 261.63, 329.63, 392.00],  # Am7
        [196.00, 246.94, 293.66, 349.23],  # G6 / Em7 feel
        [174.61, 220.00, 261.63, 329.63],  # Fmaj7
        [164.81, 196.00, 246.94, 293.66],  # Em7
    ]
    basses = [110.00, 98.00, 87.31, 82.41]

    for i in range(n):
        t = i / SAMPLE_RATE
        c_idx = int(t / chord_len) % len(chords)
        c_pos = (t % chord_len) / chord_len
        env = min(1.0, c_pos / 0.04) * math.exp(-c_pos * 1.4)

        pad = 0.0
        for j, freq in enumerate(chords[c_idx]):
            det = 1.0 + (j - 1.5) * 0.0014
            pad += math.sin(2 * math.pi * freq * det * t) * 0.68
        pad = (pad / len(chords[c_idx])) * env * 0.38

        b_phase = t % (beat_sec * 2.0)
        bass = math.sin(2 * math.pi * basses[c_idx] * t) * min(1.0, b_phase / 0.025) * math.exp(-b_phase * 3.8) * 0.25

        hat_pos = t % (beat_sec * 0.5)
        hat = rng.uniform(-1, 1) * math.exp(-hat_pos * 60.0) * 0.018

        val = max(-0.85, min(0.85, (pad + bass + hat) * 0.72))
        l_buf[i] = val
        r_buf[i] = val * 0.96

    write_wav(out_path, l_buf, r_buf)


def make_bgm2_night_melancholy(out_path: str, duration: float = 36.0) -> None:
    """Scenes 2-3 slow, quiet lonely late-night Rhodes + warm pad for overtime montage."""
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n

    chord_len = 3.0
    chords = [
        [220.00, 261.63, 329.63, 440.00],  # Am
        [174.61, 220.00, 261.63, 392.00],  # Fmaj9
        [130.81, 196.00, 246.94, 329.63],  # Cmaj7
        [164.81, 196.00, 246.94, 329.63],  # Em7
    ]
    melody = [659.25, 523.25, 587.33, 440.00, 523.25, 493.88, 392.00, 440.00]

    for i in range(n):
        t = i / SAMPLE_RATE
        c_idx = int(t / chord_len) % len(chords)
        c_pos = (t % chord_len) / chord_len
        pad_env = min(1.0, c_pos / 0.12) * math.exp(-c_pos * 0.95)

        pad = sum(math.sin(2 * math.pi * f * t) for f in chords[c_idx]) / 4.0
        pad *= pad_env * 0.36

        # Sparse delicate felt-piano notes every 1.5s
        m_step = int(t / 1.5)
        m_pos = t % 1.5
        mf = melody[m_step % len(melody)]
        m_env = min(1.0, m_pos / 0.025) * math.exp(-m_pos * 2.4)
        note = (math.sin(2 * math.pi * mf * t) * 0.7 + math.sin(2 * math.pi * mf * 2.0 * t) * 0.1) * m_env * 0.16

        sub = math.sin(2 * math.pi * (chords[c_idx][0] * 0.5) * t) * pad_env * 0.14

        val_l = max(-0.85, min(0.85, (pad + note * 1.04 + sub) * 0.72))
        val_r = max(-0.85, min(0.85, (pad * 0.96 + note * 0.9 + sub) * 0.72))
        l_buf[i] = val_l
        r_buf[i] = val_r

    write_wav(out_path, l_buf, r_buf)


def make_bgm3_morning_optimistic(out_path: str, duration: float = 28.0) -> None:
    """Scenes 4-5 cheerful sunlit hopeful morning groove before Raka drops the bomb."""
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n
    rng = random.Random(83)

    chord_len = 2.0
    beat_sec = 0.45
    chords = [
        [293.66, 369.99, 440.00, 554.37],  # Dmaj7
        [246.94, 293.66, 369.99, 440.00],  # Bm7
        [392.00, 493.88, 587.33, 739.99],  # Gmaj7
        [440.00, 554.37, 659.25, 783.99],  # A7
    ]
    mel = [587.33, 739.99, 880.00, 739.99, 659.25, 587.33, 739.99, 880.00]

    for i in range(n):
        t = i / SAMPLE_RATE
        c_idx = int(t / chord_len) % len(chords)
        c_pos = (t % chord_len) / chord_len
        c_env = min(1.0, c_pos / 0.03) * math.exp(-c_pos * 1.55)

        pad = sum(math.sin(2 * math.pi * f * t) for f in chords[c_idx]) / 4.0 * c_env * 0.34
        m_step = int(t / beat_sec)
        m_pos = t % beat_sec
        mf = mel[m_step % len(mel)]
        plucks = math.sin(2 * math.pi * mf * t) * min(1.0, m_pos / 0.01) * math.exp(-m_pos * 7.5) * 0.2
        shaker = rng.uniform(-1, 1) * math.exp(-(t % (beat_sec * 0.5)) * 52.0) * 0.02

        v = max(-0.85, min(0.85, (pad + plucks + shaker) * 0.72))
        l_buf[i] = v
        r_buf[i] = v

    write_wav(out_path, l_buf, r_buf)


def make_notif_ting(out_path: str, duration: float = 0.85) -> None:
    """Clean crisp desktop/mobile chat notification 'TING!'."""
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n
    for i in range(n):
        t = i / SAMPLE_RATE
        p1 = min(1.0, t / 0.004) * math.exp(-t * 9.0) * math.sin(2 * math.pi * 1567.98 * t) * 0.55
        p2 = 0.0
        if t >= 0.08:
            t2 = t - 0.08
            p2 = min(1.0, t2 / 0.004) * math.exp(-t2 * 6.5) * math.sin(2 * math.pi * 2093.0 * t2) * 0.65
        v = max(-0.9, min(0.9, (p1 + p2) * 0.75))
        l_buf[i] = v
        r_buf[i] = v
    write_wav(out_path, l_buf, r_buf)


def make_mouse_click(out_path: str, duration: float = 0.22) -> None:
    """Short crisp physical office mouse click."""
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n
    rng = random.Random(91)
    for i in range(n):
        t = i / SAMPLE_RATE
        c1 = math.sin(2 * math.pi * 2200.0 * t) * math.exp(-t * 160.0) + rng.uniform(-0.3, 0.3) * math.exp(-t * 180.0)
        c2 = 0.0
        if t >= 0.065:
            t2 = t - 0.065
            c2 = math.sin(2 * math.pi * 1850.0 * t2) * math.exp(-t2 * 180.0) * 0.65
        v = max(-0.9, min(0.9, (c1 + c2) * 0.62))
        l_buf[i] = v
        r_buf[i] = v
    write_wav(out_path, l_buf, r_buf)


def make_dug_tinnitus(out_path: str, duration: float = 5.0) -> None:
    """Deep 'DUG!' sub-bass hit followed by eerie delicate tinnitus high-ring."""
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n
    for i in range(n):
        t = i / SAMPLE_RATE
        dug = 0.0
        if t >= 0.02:
            dt = t - 0.02
            dug_freq = 38.0 + 78.0 * math.exp(-dt * 12.0)
            dug = math.sin(2 * math.pi * dug_freq * dt) * min(1.0, dt / 0.008) * math.exp(-dt * 2.2) * 0.85

        # Subtle eerie ear ringing (tinnitus ~3.1kHz kept gentle on ears) + low dread rumble
        tin_env = min(1.0, max(0.0, t - 0.08) / 0.45) * min(1.0, (duration - t) / 0.15)
        tinnitus = math.sin(2 * math.pi * 2950.0 * t) * 0.095 * tin_env
        dread = math.sin(2 * math.pi * 58.0 * t) * 0.28 * tin_env

        v = max(-0.92, min(0.92, dug + tinnitus + dread))
        l_buf[i] = v
        r_buf[i] = v
    write_wav(out_path, l_buf, r_buf)


def make_endcard_impact(out_path: str, duration: float = 0.7) -> None:
    """Short sharp cut-to-black final thud impact with quick clean decay."""
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n
    for i in range(n):
        t = i / SAMPLE_RATE
        f = 40.0 + 110.0 * math.exp(-t * 16.0)
        v = math.sin(2 * math.pi * f * t) * min(1.0, t / 0.006) * math.exp(-t * 7.5) * 0.72
        l_buf[i] = v
        r_buf[i] = v
    write_wav(out_path, l_buf, r_buf)


def main() -> None:
    root = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
    out_dir = os.path.join(root, "public", "episodes", "kar02-lembur-janji", "sfx")
    os.makedirs(out_dir, exist_ok=True)

    make_bgm1_tension_lofi(os.path.join(out_dir, "bgm1-tension-lofi.wav"))
    make_bgm2_night_melancholy(os.path.join(out_dir, "bgm2-night-melancholy.wav"))
    make_bgm3_morning_optimistic(os.path.join(out_dir, "bgm3-morning-optimistic.wav"))
    make_notif_ting(os.path.join(out_dir, "sfx-notif-ting.wav"))
    make_mouse_click(os.path.join(out_dir, "sfx-mouse-click.wav"))
    make_dug_tinnitus(os.path.join(out_dir, "sfx-dug-tinnitus.wav"))
    make_endcard_impact(os.path.join(out_dir, "sfx-endcard-impact.wav"))
    print("Generated KAR Part 2 BGM & SFX in", out_dir)


if __name__ == "__main__":
    main()
