"""Generate & copy episode SFX + procedural 1kHz censor beep for s2-weekend-ep01-rotasi-it."""
import math
import os
import random
import shutil

from generate_sfx import SAMPLE_RATE, write_wav


def make_censor_beep(out_path: str, duration: float = 0.42, freq: float = 1000.0) -> None:
    """Crisp broadcast-style 1kHz censor tone with smooth 8ms edges to avoid clicks."""
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n
    edge = max(1, int(SAMPLE_RATE * 0.008))

    for i in range(n):
        t = i / SAMPLE_RATE
        env = 1.0
        if i < edge:
            env = i / edge
        elif i >= n - edge:
            env = max(0.0, (n - 1 - i) / edge)
        tone = (
            math.sin(2.0 * math.pi * freq * t) * 0.56
            + math.sin(2.0 * math.pi * (freq * 2.0) * t) * 0.06
        ) * env
        l_buf[i] = tone
        r_buf[i] = tone

    write_wav(out_path, l_buf, r_buf)


def make_power_down_blackout(out_path: str, duration: float = 0.85) -> None:
    """Descending electrical hum/power-down thud for Month-3 total office blackout."""
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n
    rng = random.Random(901)

    for i in range(n):
        t = i / SAMPLE_RATE
        freq = 190.0 * math.exp(-t * 2.8) + 38.0
        hum = math.sin(2.0 * math.pi * freq * t) * math.exp(-t * 3.1) * 0.55
        click = math.sin(2.0 * math.pi * 1200.0 * t) * math.exp(-t * 48.0) * 0.28 if t < 0.06 else 0.0
        air = rng.uniform(-1.0, 1.0) * math.exp(-t * 9.0) * 0.08
        val = max(-0.85, min(0.85, hum + click + air))
        l_buf[i] = val
        r_buf[i] = val

    write_wav(out_path, l_buf, r_buf)


def make_ding_ironic(out_path: str, duration: float = 0.6) -> None:
    """Bright ironic bell ding for deploy success / subtle comedic beats."""
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n
    for i in range(n):
        t = i / SAMPLE_RATE
        env = math.exp(-t * 7.5)
        sig = (
            math.sin(2.0 * math.pi * 1568.0 * t) * 0.42
            + math.sin(2.0 * math.pi * 2349.0 * t) * 0.22
        ) * env
        l_buf[i] = sig
        r_buf[i] = sig
    write_wav(out_path, l_buf, r_buf)


def main() -> None:
    root_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
    ep_slug = "s2-weekend-ep01-rotasi-it"
    out_sfx = os.path.join(root_dir, "public", "episodes", ep_slug, "sfx")
    os.makedirs(out_sfx, exist_ok=True)

    # Procedural episode-specific SFX
    make_censor_beep(os.path.join(out_sfx, "sfx_censor_beep.wav"))
    make_power_down_blackout(os.path.join(out_sfx, "sfx_blackout_down.wav"))
    make_ding_ironic(os.path.join(out_sfx, "sfx_ding_success.wav"))

    # Copy proven Season 2 studio SFX & BGM assets locally so this episode folder is self-contained
    ep2_sfx = os.path.join(root_dir, "public", "episodes", "s2-ep02-cuti-rasa-kerja", "sfx")
    ep5_sfx = os.path.join(root_dir, "public", "episodes", "s2-ep05-hari-terakhir", "sfx")

    copies = [
        (ep2_sfx, "bgm_morning_optimistic.wav"),
        (ep2_sfx, "sfx_office_ambience.wav"),
        (ep2_sfx, "sfx_room_tension.wav"),
        (ep2_sfx, "sfx_ui_pop.wav"),
        (ep2_sfx, "sfx_error_beep.wav"),
        (ep2_sfx, "sfx_keyboard_panic.wav"),
        (ep2_sfx, "sfx_phone_vibrate.wav"),
        (ep2_sfx, "sfx_wa_incoming.wav"),
        (ep2_sfx, "sfx_bass_drop.wav"),
        (ep5_sfx, "bgm_outro_warm.wav"),
    ]
    for src_dir, fname in copies:
        src = os.path.join(src_dir, fname)
        dst = os.path.join(out_sfx, fname)
        if os.path.isfile(src):
            shutil.copy2(src, dst)
        else:
            raise FileNotFoundError(f"Missing shared episode SFX source: {src}")

    print(f"Generated & staged {len(os.listdir(out_sfx))} SFX files in {out_sfx}")


if __name__ == "__main__":
    main()
