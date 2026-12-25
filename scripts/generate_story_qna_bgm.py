import math
import os
import random
import subprocess

import imageio_ffmpeg
from generate_sfx import SAMPLE_RATE, write_wav


def make_bgm_night_lofi(out_path: str, duration: float = 20.0) -> None:
    """Cozy chill midnight Rhodes + soft muted kick + lo-fi bell chime, loudnormed to -15 LUFS."""
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n
    rng = random.Random(2401)

    chords = [
        [261.63, 329.63, 392.00, 493.88],  # Cmaj7
        [246.94, 293.66, 369.99, 440.00],  # Bm7 / D6 flavor
        [220.00, 261.63, 329.63, 392.00],  # Am7
        [196.00, 246.94, 293.66, 349.23],  # G7sus / chill turnaround
    ]
    melody = [523.25, 659.25, 587.33, 523.25, 440.00, 493.88, 392.00, 523.25]

    for i in range(n):
        t = i / SAMPLE_RATE
        c_idx = int(t / 2.0) % len(chords)
        c_pos = (t % 2.0) / 2.0

        # Warm electric piano pad with crisp 2nd/3rd harmonics so audible on phone speakers
        pad_env = min(1.0, c_pos / 0.06) * math.exp(-c_pos * 0.95)
        pad = sum(
            math.sin(2 * math.pi * f * t)
            + math.sin(2 * math.pi * f * 2 * t) * 0.24
            + math.sin(2 * math.pi * f * 3 * t) * 0.08
            for f in chords[c_idx]
        ) / len(chords[c_idx]) * pad_env * 0.42

        # Soft lo-fi sub + warm kick on beat
        kick_pos = t % 1.0
        kick_freq = 58.0 + 52.0 * math.exp(-kick_pos * 26.0)
        kick = math.sin(2 * math.pi * kick_freq * kick_pos) * math.exp(-kick_pos * 10.5) * 0.22

        # Soft chill closed hat / shaker tick on off-beats
        hat_pos = (t + 0.5) % 1.0
        hat = rng.uniform(-1.0, 1.0) * math.exp(-hat_pos * 48.0) * 0.045

        # Gentle Rhodes bell chime every 0.5s
        b_step = int(t / 0.5)
        b_pos = t % 0.5
        bf = melody[b_step % len(melody)]
        bell = (
            math.sin(2 * math.pi * bf * t) + math.sin(2 * math.pi * bf * 2 * t) * 0.12
        ) * math.exp(-b_pos * 5.2) * 0.14

        vinyl = rng.uniform(-1.0, 1.0) * 0.009
        fade_io = min(1.0, t / 0.25) * min(1.0, max(0.0, (duration - t) / 0.35))

        val = max(-0.9, min(0.9, (pad + kick + hat + bell + vinyl) * fade_io))
        l_buf[i] = val * 0.97
        r_buf[i] = val * 1.0

    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    raw_tmp = out_path + ".raw.wav"
    write_wav(raw_tmp, l_buf, r_buf)
    ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
    subprocess.run(
        [
            ffmpeg, "-y", "-loglevel", "error",
            "-i", raw_tmp,
            "-af", "loudnorm=I=-15:TP=-1.5:LRA=9",
            "-ar", "44100", "-ac", "2", "-c:a", "pcm_s16le",
            out_path,
        ],
        check=True,
    )
    os.remove(raw_tmp)
    print(f"Generated normalized {out_path} ({duration:.1f}s)")


if __name__ == "__main__":
    make_bgm_night_lofi("public/episodes/story-ijal-qna/sfx/bgm_night_lofi.wav")
