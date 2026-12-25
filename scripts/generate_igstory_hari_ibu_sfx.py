"""Generate soft intimate rain ambient + gentle phone typing/backspace/send SFX
for IGStory-HariIbu-Ijal, and copy the soft phone vibrate SFX from S3Ep02.
"""
import math
import os
import random
import shutil
import struct
import wave

SAMPLE_RATE = 44100
ROOT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
OUT_DIR = os.path.join(ROOT_DIR, "public", "episodes", "igstory-hari-ibu-ijal", "sfx")
S3E2_SFX_DIR = os.path.join(ROOT_DIR, "public", "episodes", "s3-ep02-culture-shock-wa-malam", "sfx")


def write_stereo_wav(path: str, left: list[float], right: list[float]) -> None:
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with wave.open(path, "w") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        buf = bytearray()
        for lv, rv in zip(left, right):
            li = max(-32767, min(32767, int(lv * 32767)))
            ri = max(-32767, min(32767, int(rv * 32767)))
            buf.extend(struct.pack("<hh", li, ri))
        wf.writeframes(bytes(buf))


def make_soft_night_rain(path: str, duration: float = 28.5) -> None:
    """Warm, distant bedroom-window rain: gentle filtered pink-ish bed + subtle soft patter drops."""
    n = int(SAMPLE_RATE * duration)
    rng = random.Random(2212)
    left = [0.0] * n
    right = [0.0] * n

    # Voss-style simple pink-ish smoothing state per channel (creates warm cozy rain bed, no harsh hiss)
    b0_l = b1_l = b2_l = lp_l = hp_l = 0.0
    b0_r = b1_r = b2_r = lp_r = hp_r = 0.0

    # Pre-schedule very soft distant glass droplets
    drops: list[tuple[int, float, float, float]] = []
    t_cur = 0.12
    while t_cur < duration - 0.15:
        t_cur += rng.uniform(0.08, 0.38)
        idx = int(t_cur * SAMPLE_RATE)
        pan = rng.uniform(0.25, 0.75)
        amp = rng.uniform(0.025, 0.068)
        decay = rng.uniform(0.008, 0.022)
        drops.append((idx, pan, amp, decay))

    for i in range(n):
        t = i / SAMPLE_RATE
        # Subtle breathing breeze swell so the rain sounds organic & alive
        swell = 0.88 + 0.12 * math.sin(2 * math.pi * 0.09 * t + 0.4) + 0.05 * math.sin(2 * math.pi * 0.21 * t)

        wl = rng.random() * 2.0 - 1.0
        b0_l = 0.996 * b0_l + wl * 0.029
        b1_l = 0.968 * b1_l + wl * 0.084
        b2_l = 0.840 * b2_l + wl * 0.180
        pink_l = (b0_l + b1_l + b2_l + wl * 0.03) * 0.48
        # Gentle low-pass (warm indoor bedroom wall attenuation) + high-pass (clean rumble)
        lp_l = lp_l * 0.80 + pink_l * 0.20
        hp_l = hp_l * 0.993 + lp_l * 0.007
        bed_l = (lp_l - hp_l) * 0.56 * swell

        wr = rng.random() * 2.0 - 1.0
        b0_r = 0.996 * b0_r + wr * 0.029
        b1_r = 0.968 * b1_r + wr * 0.084
        b2_r = 0.840 * b2_r + wr * 0.180
        pink_r = (b0_r + b1_r + b2_r + wr * 0.03) * 0.48
        lp_r = lp_r * 0.80 + pink_r * 0.20
        hp_r = hp_r * 0.993 + lp_r * 0.007
        bed_r = (lp_r - hp_r) * 0.56 * swell

        left[i] = bed_l
        right[i] = bed_r

    # Add gentle soft water-drop taps on glass windowpane
    for idx, pan, amp, decay in drops:
        d_len = min(int(decay * SAMPLE_RATE * 5), n - idx)
        freq = rng.uniform(900.0, 2200.0)
        gl = math.sqrt(1.0 - pan)
        gr = math.sqrt(pan)
        for k in range(max(0, d_len)):
            dt = k / SAMPLE_RATE
            env = (1.0 - math.exp(-dt / 0.0012)) * math.exp(-dt / decay)
            val = (math.sin(2 * math.pi * freq * dt) * 0.55 + (rng.random() * 2 - 1) * 0.45) * amp * env
            left[idx + k] += val * gl
            right[idx + k] += val * gr

    write_stereo_wav(path, left, right)


def make_soft_key_tap(path: str, pitch_hz: float = 420.0, duration: float = 0.055, seed: int = 11) -> None:
    """Super gentle damped smartphone glass-tap tick (never clicks harshly)."""
    n = int(SAMPLE_RATE * duration)
    rng = random.Random(seed)
    left = [0.0] * n
    right = [0.0] * n
    lp = 0.0
    for i in range(n):
        t = i / SAMPLE_RATE
        env = math.sin(min(1.0, t / 0.003) * math.pi * 0.5) * math.exp(-t / 0.011)
        body = math.sin(2 * math.pi * pitch_hz * t) * 0.42
        noise = rng.random() * 2.0 - 1.0
        lp = lp * 0.78 + noise * 0.22
        val = (body + lp * 0.28) * env * 0.28
        left[i] = val
        right[i] = val
    write_stereo_wav(path, left, right)


def make_soft_send_pop(path: str, duration: float = 0.16) -> None:
    """Warm, hushed WhatsApp send bubble pop."""
    n = int(SAMPLE_RATE * duration)
    left = [0.0] * n
    right = [0.0] * n
    phase = 0.0
    for i in range(n):
        t = i / SAMPLE_RATE
        freq = 390.0 + 480.0 * (1.0 - math.exp(-t / 0.032))
        phase += 2 * math.pi * freq / SAMPLE_RATE
        env = (1.0 - math.exp(-t / 0.004)) * math.exp(-t / 0.042)
        val = (math.sin(phase) * 0.78 + math.sin(phase * 2.0) * 0.12) * env * 0.34
        left[i] = val
        right[i] = val
    write_stereo_wav(path, left, right)


def main() -> None:
    os.makedirs(OUT_DIR, exist_ok=True)
    rain_path = os.path.join(OUT_DIR, "amb_night_rain.wav")
    make_soft_night_rain(rain_path, duration=28.5)
    print("Wrote", rain_path)

    tap_a = os.path.join(OUT_DIR, "sfx_soft_tap.wav")
    make_soft_key_tap(tap_a, pitch_hz=440.0, seed=11)
    print("Wrote", tap_a)

    tap_b = os.path.join(OUT_DIR, "sfx_soft_backspace.wav")
    make_soft_key_tap(tap_b, pitch_hz=300.0, seed=29)
    print("Wrote", tap_b)

    pop_path = os.path.join(OUT_DIR, "sfx_soft_send_pop.wav")
    make_soft_send_pop(pop_path)
    print("Wrote", pop_path)

    vib_src = os.path.join(S3E2_SFX_DIR, "sfx_phone_vibrate.wav")
    vib_dst = os.path.join(OUT_DIR, "sfx_phone_vibrate.wav")
    shutil.copy2(vib_src, vib_dst)
    print("Copied", vib_dst)


if __name__ == "__main__":
    main()
