import math
import os
import random

from generate_sfx import SAMPLE_RATE, write_wav


def make_clock_tick(out_path: str, duration: float = 12.0) -> None:
    """Soft crisp midnight clock tick-tock every 1.0 second."""
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n
    rng = random.Random(101)

    for sec in range(int(duration)):
        freq = 1480.0 if sec % 2 == 0 else 1180.0
        pan = -0.15 if sec % 2 == 0 else 0.15
        start_idx = int(sec * SAMPLE_RATE)
        pulse_len = int(0.065 * SAMPLE_RATE)
        for j in range(pulse_len):
            idx = start_idx + j
            if idx >= n:
                break
            t = j / SAMPLE_RATE
            env = math.exp(-t * 95.0)
            click = math.sin(2 * math.pi * freq * t) * 0.55 + (rng.uniform(-1, 1) * 0.18)
            val = click * env * 0.45
            l_buf[idx] += val * (1.0 - max(0.0, pan))
            r_buf[idx] += val * (1.0 + min(0.0, pan))

    write_wav(out_path, l_buf, r_buf)


def make_glitch_drop(out_path: str, duration: float = 1.2) -> None:
    """Sudden microsleep sub-bass power-down drop with crisp soft stutter."""
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n
    rng = random.Random(202)
    phase = 0.0

    for i in range(n):
        t = i / SAMPLE_RATE
        # Rapid pitch drop from 190 Hz down to 42 Hz
        freq = 42.0 + 148.0 * math.exp(-t * 5.2)
        phase += 2 * math.pi * freq / SAMPLE_RATE
        attack = min(1.0, t / 0.025)
        decay = math.exp(-t * 2.8)
        # Brief 12Hz subtle flicker at start to evoke eye-flutter / microsleep
        flicker = 0.55 + 0.45 * math.cos(2 * math.pi * 14.0 * t) if t < 0.25 else 1.0
        sub = math.sin(phase) * 0.72 + math.sin(phase * 0.5) * 0.22
        hiss = rng.uniform(-1, 1) * 0.12 * math.exp(-t * 14.0)
        val = (sub + hiss) * attack * decay * flicker * 0.65
        l_buf[i] = val
        r_buf[i] = val

    write_wav(out_path, l_buf, r_buf)


def make_eerie_drone(out_path: str, duration: float = 12.0) -> None:
    """Moody, subtle atmospheric midnight hum for 72h hallucination beat."""
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n
    for i in range(n):
        t = i / SAMPLE_RATE
        fade_in = min(1.0, t / 0.6)
        fade_out = min(1.0, max(0.0, (duration - t) / 0.8))
        env = fade_in * fade_out
        wobble = 1.0 + 0.12 * math.sin(2 * math.pi * 0.45 * t)
        pad_l = (
            math.sin(2 * math.pi * 73.42 * t) * 0.35
            + math.sin(2 * math.pi * 110.0 * t) * 0.2
            + math.sin(2 * math.pi * 220.4 * t) * 0.08 * wobble
        )
        pad_r = (
            math.sin(2 * math.pi * 73.42 * t + 0.2) * 0.35
            + math.sin(2 * math.pi * 109.6 * t) * 0.2
            + math.sin(2 * math.pi * 219.7 * t) * 0.08 * wobble
        )
        l_buf[i] = pad_l * env * 0.38
        r_buf[i] = pad_r * env * 0.38

    write_wav(out_path, l_buf, r_buf)


def make_typing(out_path: str, duration: float = 8.0) -> None:
    """Soft crisp laptop keyboard typing clicks for bedroom work scenes."""
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n
    rng = random.Random(303)
    t_cursor = 0.12
    while t_cursor < duration - 0.15:
        step = rng.uniform(0.09, 0.24)
        # Brief natural micro-pause every ~8-12 keystrokes
        if rng.random() < 0.12:
            step += rng.uniform(0.25, 0.55)
        start_idx = int(t_cursor * SAMPLE_RATE)
        pulse_len = int(0.032 * SAMPLE_RATE)
        pitch = rng.uniform(900.0, 1450.0)
        pan = rng.uniform(-0.25, 0.25)
        for j in range(pulse_len):
            idx = start_idx + j
            if idx >= n:
                break
            lt = j / SAMPLE_RATE
            env = math.exp(-lt * 165.0)
            tap = (math.sin(2 * math.pi * pitch * lt) * 0.4 + rng.uniform(-1, 1) * 0.45) * env * 0.36
            l_buf[idx] += tap * (1.0 - max(0.0, pan))
            r_buf[idx] += tap * (1.0 + min(0.0, pan))
        t_cursor += step

    write_wav(out_path, l_buf, r_buf)


def main() -> None:
    root_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
    sfx_dir = os.path.join(root_dir, "public", "episodes", "ep02-tidak-tidur-3-hari", "sfx")
    os.makedirs(sfx_dir, exist_ok=True)
    make_clock_tick(os.path.join(sfx_dir, "sfx-clock-tick.wav"))
    make_glitch_drop(os.path.join(sfx_dir, "sfx-glitch-drop.wav"))
    make_eerie_drone(os.path.join(sfx_dir, "sfx-eerie-drone.wav"))
    make_typing(os.path.join(sfx_dir, "sfx-typing.wav"))
    print("Generated Ep02 SFX WAVs in", sfx_dir)


if __name__ == "__main__":
    main()
