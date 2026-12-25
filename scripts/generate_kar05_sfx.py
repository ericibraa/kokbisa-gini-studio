import math
import os
import random
import subprocess

import imageio_ffmpeg
from generate_sfx import SAMPLE_RATE, write_wav


def loudnorm_wav(raw_wav: str, out_wav: str, i_lufs: float = -15.0) -> None:
    ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
    subprocess.run(
        [
            ffmpeg, "-y", "-loglevel", "error",
            "-i", raw_wav,
            "-af", f"loudnorm=I={i_lufs}:TP=-1.5:LRA=9",
            "-ar", "44100", "-ac", "2", "-c:a", "pcm_s16le",
            out_wav,
        ],
        check=True,
    )
    os.remove(raw_wav)


def make_sfx_room_tension(out_path: str, duration: float = 65.0) -> None:
    """Thin ominous corporate boardroom sub-drone with subtle room pulse for Scenes 1-3."""
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n
    rng = random.Random(501)
    for i in range(n):
        t = i / SAMPLE_RATE
        drone = (
            math.sin(2 * math.pi * 65.41 * t) * 0.45
            + math.sin(2 * math.pi * 98.00 * t) * 0.25
            + math.sin(2 * math.pi * 130.81 * t) * 0.14
        )
        pulse = 0.65 + 0.35 * math.sin(2 * math.pi * 0.28 * t)
        air = rng.uniform(-1.0, 1.0) * 0.015
        val = max(-0.85, min(0.85, (drone * pulse * 0.32 + air)))
        l_buf[i] = val
        r_buf[i] = val * 0.96
    raw = out_path + ".raw.wav"
    write_wav(raw, l_buf, r_buf)
    loudnorm_wav(raw, out_path, -18.0)


def make_sfx_ui_pop(out_path: str) -> None:
    dur = 0.32
    n = int(SAMPLE_RATE * dur)
    buf = []
    for i in range(n):
        t = i / SAMPLE_RATE
        freq = 580.0 + 340.0 * min(1.0, t / 0.045)
        env = min(1.0, t / 0.008) * math.exp(-t * 18.0)
        tone = (math.sin(2 * math.pi * freq * t) + math.sin(2 * math.pi * freq * 2.0 * t) * 0.22) * env * 0.72
        buf.append(max(-0.9, min(0.9, tone)))
    write_wav(out_path, buf, buf)


def make_sfx_ding_ironic(out_path: str) -> None:
    """Crisp single desk/service bell ding callback to Part 1 when Hendra says 'evaluasi'."""
    dur = 0.78
    n = int(SAMPLE_RATE * dur)
    buf = []
    for i in range(n):
        t = i / SAMPLE_RATE
        env = min(1.0, t / 0.004) * math.exp(-t * 6.5)
        bell = (
            math.sin(2 * math.pi * 1567.98 * t) * 0.65
            + math.sin(2 * math.pi * 3135.96 * t) * 0.28
            + math.sin(2 * math.pi * 4703.94 * t) * 0.12
        ) * env * 0.68
        buf.append(max(-0.9, min(0.9, bell)))
    write_wav(out_path, buf, buf)


def make_sfx_paper_slide(out_path: str) -> None:
    """Crisp paper envelope sliding neatly across smooth wooden conference table."""
    dur = 0.65
    n = int(SAMPLE_RATE * dur)
    rng = random.Random(519)
    lp = 0.0
    l_buf = []
    for i in range(n):
        t = i / SAMPLE_RATE
        env = math.sin(math.pi * min(1.0, t / 0.52)) ** 1.6 if t < 0.52 else 0.0
        noise = rng.uniform(-1.0, 1.0)
        lp = lp + 0.18 * (noise - lp)
        hp = noise - lp * 0.85
        thump = math.sin(2 * math.pi * 92.0 * t) * math.exp(-t * 28.0) * 0.24
        l_buf.append(max(-0.9, min(0.9, hp * env * 0.55 + thump)))
    write_wav(out_path, l_buf, l_buf)


def make_sfx_footsteps_calm(out_path: str, duration: float = 4.2) -> None:
    """Measured calm indoor footsteps on office carpet/floor exiting meeting room."""
    n = int(SAMPLE_RATE * duration)
    buf = [0.0] * n
    rng = random.Random(522)
    step_times = [0.25, 0.82, 1.39, 1.96, 2.53, 3.10, 3.67]
    for st in step_times:
        s_idx = int(st * SAMPLE_RATE)
        for j in range(int(0.18 * SAMPLE_RATE)):
            if s_idx + j >= n:
                break
            dt = j / SAMPLE_RATE
            thud = math.sin(2 * math.pi * (88.0 - 30.0 * dt) * dt) * math.exp(-dt * 26.0) * 0.42
            tap = rng.uniform(-1.0, 1.0) * math.exp(-dt * 42.0) * 0.18
            buf[s_idx + j] = max(-0.9, min(0.9, buf[s_idx + j] + thud + tap))
    write_wav(out_path, buf, buf)


def make_bgm_outro_elegant(out_path: str, duration: float = 20.0) -> None:
    """Minimalist emotional piano + warm ambient strings swelling gracefully at QuoteEndCard."""
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n
    # Uplifting hopeful progression: Gmaj7 -> D/F# -> Em9 -> Cmaj9 (2.5s per chord = 10s cycle)
    chords = [
        [196.00, 293.66, 369.99, 493.88],
        [185.00, 293.66, 369.99, 440.00],
        [164.81, 246.94, 293.66, 392.00],
        [130.81, 246.94, 293.66, 392.00],
    ]
    arp = [587.33, 739.99, 587.33, 493.88, 587.33, 659.25, 493.88, 440.00]
    for i in range(n):
        t = i / SAMPLE_RATE
        c_idx = int(t / 2.5) % len(chords)
        c_pos = (t % 2.5) / 2.5

        pad_env = min(1.0, c_pos / 0.16) * math.exp(-c_pos * 0.45)
        pad = sum(math.sin(2 * math.pi * f * t) for f in chords[c_idx]) / len(chords[c_idx]) * pad_env * 0.36

        p_step = int(t / 0.625)
        p_pos = t % 0.625
        pf = arp[p_step % len(arp)]
        piano_env = min(1.0, p_pos / 0.012) * math.exp(-p_pos * 3.8)
        piano = (
            math.sin(2 * math.pi * pf * t) * 0.72
            + math.sin(2 * math.pi * pf * 2.0 * t) * 0.2
            + math.sin(2 * math.pi * pf * 3.0 * t) * 0.05
        ) * piano_env * 0.34

        fade_io = min(1.0, t / 0.25) * min(1.0, max(0.0, (duration - t) / 0.25))
        val = max(-0.9, min(0.9, (pad + piano) * fade_io))
        l_buf[i] = val * 0.98
        r_buf[i] = val
    raw = out_path + ".raw.wav"
    write_wav(raw, l_buf, r_buf)
    loudnorm_wav(raw, out_path, -15.0)


def make_sfx_glass_door_push(out_path: str) -> None:
    """Gentle tempered glass door latch click + smooth soft pneumatic swing-open air."""
    dur = 0.95
    n = int(SAMPLE_RATE * dur)
    rng = random.Random(530)
    lp = 0.0
    buf = []
    for i in range(n):
        t = i / SAMPLE_RATE
        latch = math.sin(2 * math.pi * 540.0 * t) * math.exp(-t * 42.0) * 0.24
        thump = math.sin(2 * math.pi * 115.0 * t) * math.exp(-t * 18.0) * 0.18
        noise = rng.uniform(-1.0, 1.0)
        lp = lp + 0.045 * (noise - lp)
        air_open = min(1.0, t / 0.18) * math.exp(-t * 2.2) * lp * 0.35
        buf.append(max(-0.85, min(0.85, latch + thump + air_open)))
    write_wav(out_path, buf, buf)


def make_sfx_outdoor_breeze_city(out_path: str, duration: float = 8.0) -> None:
    """Very gentle sunlit outdoor breeze + faint airy bird chirps."""
    n = int(SAMPLE_RATE * duration)
    rng = random.Random(540)
    lp1 = 0.0
    lp2 = 0.0
    l_buf = []
    r_buf = []
    for i in range(n):
        t = i / SAMPLE_RATE
        gust = 0.65 + 0.35 * math.sin(2 * math.pi * 0.19 * t)
        n1 = rng.uniform(-1.0, 1.0)
        lp1 = lp1 + 0.022 * (n1 - lp1)
        lp2 = lp2 + 0.012 * (lp1 - lp2)
        chirp_pos = (t - 1.4) % 3.2
        bird = 0.0
        if 0.0 <= chirp_pos < 0.14:
            bf = 2300.0 + 750.0 * math.sin(2 * math.pi * 14.0 * chirp_pos)
            bird = math.sin(2 * math.pi * bf * chirp_pos) * math.sin(math.pi * chirp_pos / 0.14) * 0.032
        fade = min(1.0, t / 0.3) * min(1.0, max(0.0, (duration - t) / 0.3))
        val = max(-0.85, min(0.85, (lp2 * 0.55 * gust + bird) * fade))
        l_buf.append(val * 0.98)
        r_buf.append(val)
    raw = out_path + ".raw.wav"
    write_wav(raw, l_buf, r_buf)
    loudnorm_wav(raw, out_path, -22.0)


def make_sfx_footsteps_paving(out_path: str, duration: float = 6.2) -> None:
    """Soft casual sneaker steps on stone sidewalk, pausing mid-walk for deep breath at 2.3s."""
    n = int(SAMPLE_RATE * duration)
    buf = [0.0] * n
    rng = random.Random(545)
    lp = 0.0
    step_times = [0.35, 0.88, 1.41, 1.92, 3.45, 4.02, 4.59, 5.16, 5.72]
    for st in step_times:
        s_idx = int(st * SAMPLE_RATE)
        for j in range(int(0.11 * SAMPLE_RATE)):
            if s_idx + j >= n:
                break
            dt = j / SAMPLE_RATE
            n_val = rng.uniform(-1.0, 1.0)
            lp = lp + 0.25 * (n_val - lp)
            grit = lp * math.exp(-dt * 48.0) * 0.22
            sole = math.sin(2 * math.pi * (95.0 - 30.0 * dt) * dt) * math.exp(-dt * 34.0) * 0.24
            buf[s_idx + j] = max(-0.85, min(0.85, buf[s_idx + j] + grit + sole))
    write_wav(out_path, buf, buf)


def make_sfx_sigh_relief(out_path: str) -> None:
    """Subtle, soft warm breathy exhale of relief without harsh wind noise."""
    dur = 1.1
    n = int(SAMPLE_RATE * dur)
    rng = random.Random(550)
    lp1 = 0.0
    lp2 = 0.0
    buf = []
    for i in range(n):
        t = i / SAMPLE_RATE
        env = min(1.0, t / 0.16) * math.exp(-max(0.0, t - 0.14) * 3.1) * min(1.0, max(0.0, (dur - t) / 0.12))
        noise = rng.uniform(-1.0, 1.0)
        lp1 = lp1 + 0.045 * (noise - lp1)
        lp2 = lp2 + 0.025 * (lp1 - lp2)
        hum = (math.sin(2 * math.pi * 170.0 * t) * 0.4 + math.sin(2 * math.pi * 255.0 * t) * 0.18) * 0.045
        val = max(-0.85, min(0.85, (lp2 * 0.45 + hum) * env))
        buf.append(val)
    write_wav(out_path, buf, buf)


def main() -> None:
    root_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
    sfx_dir = os.path.join(root_dir, "public", "episodes", "kar05-ijal-bersuara", "sfx")
    os.makedirs(sfx_dir, exist_ok=True)

    make_sfx_room_tension(os.path.join(sfx_dir, "sfx_room_tension.wav"))
    make_sfx_ui_pop(os.path.join(sfx_dir, "sfx_ui_pop.wav"))
    make_sfx_ding_ironic(os.path.join(sfx_dir, "sfx_ding_ironic.wav"))
    make_sfx_paper_slide(os.path.join(sfx_dir, "sfx_paper_slide.wav"))
    make_sfx_footsteps_calm(os.path.join(sfx_dir, "sfx_footsteps_calm.wav"))
    make_bgm_outro_elegant(os.path.join(sfx_dir, "bgm_outro_elegant.wav"))
    make_sfx_glass_door_push(os.path.join(sfx_dir, "sfx_glass_door_push.wav"))
    make_sfx_outdoor_breeze_city(os.path.join(sfx_dir, "sfx_outdoor_breeze_city.wav"))
    make_sfx_footsteps_paving(os.path.join(sfx_dir, "sfx_footsteps_paving.wav"))
    make_sfx_sigh_relief(os.path.join(sfx_dir, "sfx_sigh_relief.wav"))
    print("Generated all Part 5 SFX & BGMs in", sfx_dir)


if __name__ == "__main__":
    main()
