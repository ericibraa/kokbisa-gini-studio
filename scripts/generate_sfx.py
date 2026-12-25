import math
import os
import random
import struct
import wave

SAMPLE_RATE = 44100


def write_wav(path: str, samples_l: list[float], samples_r: list[float]) -> None:
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with wave.open(path, "w") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        frames = bytearray()
        for l_val, r_val in zip(samples_l, samples_r):
            l_int = max(-32767, min(32767, int(l_val * 32767)))
            r_int = max(-32767, min(32767, int(r_val * 32767)))
            frames.extend(struct.pack("<hh", l_int, r_int))
        wf.writeframes(bytes(frames))


def make_putu_whistle(out_path: str, duration: float = 2.6) -> None:
    """Warm iconic Kue Putu steamer bamboo whistle ('NGIIIIING!') with gentle steam breath."""
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n
    rng = random.Random(77)
    lp = 0.0
    bp_prev = 0.0
    phase1 = 0.0
    phase2 = 0.0
    for i in range(n):
        t = i / SAMPLE_RATE
        # Smooth rise 0..0.25s, steady steam whistle 0.25..1.85s, gentle decay
        attack = min(1.0, t / 0.22)
        decay = min(1.0, max(0.0, (duration - t) / 0.65))
        env = (attack ** 1.4) * (decay ** 1.2)
        # Subtle organic steam pitch bend & vibrato
        vib = 10.0 * math.sin(2 * math.pi * 5.2 * t)
        glide = -60.0 * math.exp(-t * 6.0)
        freq = 1680.0 + glide + vib
        phase1 += 2 * math.pi * freq / SAMPLE_RATE
        phase2 += 2 * math.pi * (freq * 2.0) / SAMPLE_RATE
        tone = 0.55 * math.sin(phase1) + 0.14 * math.sin(phase2)
        # Soft filtered steam noise
        raw = rng.random() * 2 - 1
        lp = lp * 0.85 + raw * 0.15
        steam = (lp - bp_prev) * 0.6
        bp_prev = bp_prev * 0.92 + lp * 0.08
        s = max(-0.9, min(0.9, (tone + steam * 0.45) * env * 0.52))
        l_buf[i] = s
        r_buf[i] = s
    write_wav(out_path, l_buf, r_buf)


def make_steam_hiss(out_path: str, duration: float = 8.0) -> None:
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n
    rng = random.Random(15)
    lp = 0.0
    for i in range(n):
        t = i / SAMPLE_RATE
        env = min(1.0, t / 0.4) * min(1.0, (duration - t) / 0.5)
        pulse = 0.82 + 0.18 * math.sin(2 * math.pi * 1.3 * t)
        raw = rng.random() * 2 - 1
        lp = lp * 0.88 + raw * 0.12
        # Gentle kettle boil rumble + steam air
        rumble = math.sin(2 * math.pi * 78 * t) * 0.04
        s = (lp * 0.24 + rumble) * env * pulse
        l_buf[i] = s
        r_buf[i] = s * 0.95
    write_wav(out_path, l_buf, r_buf)


def make_pop(out_path: str) -> None:
    duration = 0.16
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n
    phase = 0.0
    for i in range(n):
        t = i / SAMPLE_RATE
        freq = 320.0 + 480.0 * math.exp(-t * 28.0)
        phase += 2 * math.pi * freq / SAMPLE_RATE
        env = math.exp(-t * 26.0) * min(1.0, t / 0.004)
        s = math.sin(phase) * env * 0.55
        l_buf[i] = s
        r_buf[i] = s
    write_wav(out_path, l_buf, r_buf)


def make_whoosh(out_path: str) -> None:
    duration = 0.35
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n
    rng = random.Random(9)
    lp = 0.0
    for i in range(n):
        t = i / SAMPLE_RATE
        env = math.sin(math.pi * t / duration) ** 1.5
        raw = rng.random() * 2 - 1
        alpha = 0.05 + 0.18 * env
        lp = lp * (1 - alpha) + raw * alpha
        s = lp * env * 0.55
        l_buf[i] = s
        r_buf[i] = s
    write_wav(out_path, l_buf, r_buf)


def make_sprinkle(out_path: str) -> None:
    duration = 0.85
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n
    rng = random.Random(31)
    # Tiny bright pluck chimes simulating falling coconut flakes
    for k in range(12):
        start = int((k * 0.058 + 0.02) * SAMPLE_RATE)
        freq = rng.choice([1046.5, 1174.66, 1318.5, 1567.98, 1760.0])
        pan = rng.uniform(0.35, 0.65)
        for j in range(int(0.14 * SAMPLE_RATE)):
            if start + j >= n:
                break
            tj = j / SAMPLE_RATE
            env = math.exp(-tj * 28.0) * min(1.0, tj / 0.003)
            s = math.sin(2 * math.pi * freq * tj) * env * 0.18
            l_buf[start + j] += s * (1 - pan) * 1.4
            r_buf[start + j] += s * pan * 1.4
    write_wav(out_path, l_buf, r_buf)


def make_chime_win(out_path: str) -> None:
    duration = 1.4
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n
    notes = [(523.25, 0.0), (659.25, 0.09), (783.99, 0.18), (1046.5, 0.27)]
    for freq, delay in notes:
        start = int(delay * SAMPLE_RATE)
        for j in range(n - start):
            tj = j / SAMPLE_RATE
            env = math.exp(-tj * 3.6) * min(1.0, tj / 0.008)
            s = (math.sin(2 * math.pi * freq * tj) * 0.7 + math.sin(4 * math.pi * freq * tj) * 0.2) * env * 0.28
            l_buf[start + j] += s
            r_buf[start + j] += s
    write_wav(out_path, l_buf, r_buf)


def make_cozy_marimba(out_path: str, duration: float = 62.0) -> None:
    """Cheerful warm acoustic marimba + soft pad progression (C - G - Am - F at 104 BPM)."""
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n

    step_sec = 60.0 / 104.0 / 2.0  # eighth note (~0.288s)
    chords = [
        [261.63, 329.63, 392.00, 523.25],  # C
        [196.00, 293.66, 392.00, 493.88],  # G
        [220.00, 261.63, 329.63, 440.00],  # Am
        [174.61, 261.63, 349.23, 440.00],  # F
    ]
    pattern = [0, 1, 2, 3, 2, 1, 2, 3]
    total_steps = int(duration / step_sec)

    for step in range(total_steps):
        chord = chords[(step // 8) % len(chords)]
        note_freq = chord[pattern[step % 8]]
        start = int(step * step_sec * SAMPLE_RATE)
        # Warm marimba pluck
        pluck_len = min(int(0.45 * SAMPLE_RATE), n - start)
        pan = 0.45 if step % 2 == 0 else 0.55
        vel = 0.24 if step % 2 == 0 else 0.16
        for j in range(pluck_len):
            tj = j / SAMPLE_RATE
            env = math.exp(-tj * 9.5) * min(1.0, tj / 0.005)
            tone = (
                math.sin(2 * math.pi * note_freq * tj) * 0.78
                + math.sin(2 * math.pi * (note_freq * 2.0) * tj) * 0.16 * math.exp(-tj * 16.0)
            )
            s = tone * env * vel
            l_buf[start + j] += s * (1 - pan) * 1.4
            r_buf[start + j] += s * pan * 1.4

        # Soft bass root on beat 0 & 4 of each bar
        if step % 4 == 0:
            bass_freq = chord[0] * 0.5
            bass_len = min(int(0.95 * SAMPLE_RATE), n - start)
            for j in range(bass_len):
                tj = j / SAMPLE_RATE
                env = math.exp(-tj * 2.8) * min(1.0, tj / 0.015)
                s = math.sin(2 * math.pi * bass_freq * tj) * env * 0.18
                l_buf[start + j] += s
                r_buf[start + j] += s

    # Gentle fade-in and fade-out
    for i in range(n):
        t = i / SAMPLE_RATE
        fade = min(1.0, t / 1.2) * min(1.0, (duration - t) / 2.0)
        l_buf[i] = max(-0.85, min(0.85, l_buf[i] * fade))
        r_buf[i] = max(-0.85, min(0.85, r_buf[i] * fade))

    write_wav(out_path, l_buf, r_buf)


if __name__ == "__main__":
    root_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
    sfx_dir = os.path.join(root_dir, "public", "sfx")
    make_putu_whistle(os.path.join(sfx_dir, "sfx-putu-whistle.wav"))
    make_steam_hiss(os.path.join(sfx_dir, "sfx-steam-hiss.wav"))
    make_pop(os.path.join(sfx_dir, "sfx-pop.wav"))
    make_whoosh(os.path.join(sfx_dir, "sfx-whoosh.wav"))
    make_sprinkle(os.path.join(sfx_dir, "sfx-sprinkle.wav"))
    make_chime_win(os.path.join(sfx_dir, "sfx-chime-win.wav"))
    make_cozy_marimba(os.path.join(sfx_dir, "bgm-cozy-marimba.wav"))
    print("Generated all Kue Putu SFX & cozy BGM in", sfx_dir)
