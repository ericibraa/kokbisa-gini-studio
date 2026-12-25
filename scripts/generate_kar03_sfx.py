import math
import os
import random

from generate_sfx import SAMPLE_RATE, write_wav


def make_bgm1_cold_tension(out_path: str, duration: float = 22.0) -> None:
    """Hook + Scene 1: subtle cold Rhodes tension pulse for calm realization."""
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n
    chords = [
        [220.00, 261.63, 329.63],  # Am
        [196.00, 246.94, 293.66],  # G
        [174.61, 220.00, 261.63],  # F
        [164.81, 196.00, 246.94],  # Em
    ]
    for i in range(n):
        t = i / SAMPLE_RATE
        c_idx = int(t / 2.5) % len(chords)
        c_pos = (t % 2.5) / 2.5
        env = min(1.0, c_pos / 0.08) * math.exp(-c_pos * 1.2)
        pad = sum(math.sin(2 * math.pi * f * t) for f in chords[c_idx]) / 3.0
        sub = math.sin(2 * math.pi * (chords[c_idx][0] * 0.5) * t) * 0.28
        val = max(-0.85, min(0.85, (pad * env * 0.34 + sub * env * 0.45)))
        l_buf[i] = val
        r_buf[i] = val * 0.95
    write_wav(out_path, l_buf, r_buf)


def make_bgm2_liberating_groove(out_path: str, duration: float = 30.0) -> None:
    """Scene 2: breezy calm liberating lo-fi plucks as Ijal clocks out at 17:00."""
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n
    rng = random.Random(101)
    chords = [
        [261.63, 329.63, 392.00, 493.88],  # Cmaj7
        [293.66, 349.23, 440.00, 523.25],  # Dm7
        [246.94, 293.66, 392.00, 440.00],  # G6
        [220.00, 261.63, 329.63, 392.00],  # Am7
    ]
    pluck_notes = [523.25, 659.25, 587.33, 493.88, 523.25, 440.00, 392.00, 523.25]
    for i in range(n):
        t = i / SAMPLE_RATE
        c_idx = int(t / 2.0) % len(chords)
        c_pos = (t % 2.0) / 2.0
        pad_env = min(1.0, c_pos / 0.06) * math.exp(-c_pos * 1.1)
        pad = sum(math.sin(2 * math.pi * f * t) for f in chords[c_idx]) / 4.0 * pad_env * 0.28

        step = int(t / 0.5)
        p_pos = t % 0.5
        pf = pluck_notes[step % len(pluck_notes)]
        p_env = min(1.0, p_pos / 0.012) * math.exp(-p_pos * 5.2)
        pluck = math.sin(2 * math.pi * pf * t) * p_env * 0.16

        shaker_pos = t % 0.25
        shaker = rng.uniform(-1, 1) * math.exp(-shaker_pos * 55.0) * 0.015

        val = max(-0.85, min(0.85, pad + pluck + shaker))
        l_buf[i] = val * 0.98
        r_buf[i] = val
    write_wav(out_path, l_buf, r_buf)


def make_bgm3_office_wit(out_path: str, duration: float = 24.0) -> None:
    """Scene 3: wry light-comedy pizzicato/marimba wit for Ijal's deadpan jab."""
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n
    notes = [392.00, 440.00, 493.88, 392.00, 329.63, 392.00, 440.00, 293.66]
    for i in range(n):
        t = i / SAMPLE_RATE
        step = int(t / 0.42)
        p_pos = t % 0.42
        nf = notes[step % len(notes)]
        env = min(1.0, p_pos / 0.008) * math.exp(-p_pos * 7.8)
        tone = (math.sin(2 * math.pi * nf * t) * 0.72 + math.sin(2 * math.pi * nf * 2 * t) * 0.12) * env * 0.25
        bass_pos = t % 0.84
        bass = math.sin(2 * math.pi * (nf * 0.25) * t) * min(1.0, bass_pos / 0.02) * math.exp(-bass_pos * 4.5) * 0.2
        val = max(-0.85, min(0.85, tone + bass))
        l_buf[i] = val
        r_buf[i] = val * 0.95
    write_wav(out_path, l_buf, r_buf)


def make_bgm4_meeting_suspense(out_path: str, duration: float = 48.0) -> None:
    """Scene 4-5: rising corporate meeting suspense cut dead on 'sama Om kamu'."""
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n
    rng = random.Random(212)
    pulse_notes = [220.00, 207.65, 196.00, 185.00]
    for i in range(n):
        t = i / SAMPLE_RATE
        prog = min(1.0, t / 36.0)
        c_idx = int(t / 3.0) % len(pulse_notes)
        root = pulse_notes[c_idx]

        beat = t % 0.75
        pulse_env = min(1.0, beat / 0.02) * math.exp(-beat * 3.2)
        low_pulse = math.sin(2 * math.pi * (root * 0.5) * t) * pulse_env * (0.24 + prog * 0.18)

        dissonance = math.sin(2 * math.pi * (root * 1.498) * t) * (0.04 + prog * 0.09)
        air = rng.uniform(-1, 1) * 0.006 * (0.4 + prog * 0.6)
        val = max(-0.85, min(0.85, low_pulse + dissonance + air))
        l_buf[i] = val
        r_buf[i] = val * 0.97
    write_wav(out_path, l_buf, r_buf)


def make_sfx_hook_bass(out_path: str) -> None:
    dur = 1.2
    n = int(SAMPLE_RATE * dur)
    buf = []
    for i in range(n):
        t = i / SAMPLE_RATE
        freq = 125.0 * math.exp(-t * 4.5) + 40.0
        env = min(1.0, t / 0.01) * math.exp(-t * 3.1)
        buf.append(max(-0.9, min(0.9, math.sin(2 * math.pi * freq * t) * env * 0.78)))
    write_wav(out_path, buf, buf)


def make_sfx_laptop_close(out_path: str) -> None:
    dur = 0.5
    n = int(SAMPLE_RATE * dur)
    rng = random.Random(33)
    buf = []
    for i in range(n):
        t = i / SAMPLE_RATE
        thud = math.sin(2 * math.pi * 135.0 * t) * math.exp(-t * 18.0) * 0.52
        click = math.sin(2 * math.pi * 680.0 * t) * math.exp(-max(0.0, t - 0.12) * 38.0) * (1.0 if t >= 0.12 else 0.0) * 0.25
        hiss = rng.uniform(-1, 1) * math.exp(-t * 28.0) * 0.1
        buf.append(max(-0.9, min(0.9, thud + click + hiss)))
    write_wav(out_path, buf, buf)


def make_sfx_clock_1700(out_path: str) -> None:
    dur = 0.65
    n = int(SAMPLE_RATE * dur)
    buf = []
    for i in range(n):
        t = i / SAMPLE_RATE
        tick = math.sin(2 * math.pi * 1100.0 * t) * math.exp(-t * 45.0) * 0.35
        ding = 0.0
        if t >= 0.18:
            dt = t - 0.18
            ding = (math.sin(2 * math.pi * 880.0 * dt) + math.sin(2 * math.pi * 1320.0 * dt) * 0.35) * math.exp(-dt * 7.5) * 0.42
        buf.append(max(-0.9, min(0.9, tick + ding)))
    write_wav(out_path, buf, buf)


def make_sfx_dnd_toggle(out_path: str) -> None:
    dur = 0.45
    n = int(SAMPLE_RATE * dur)
    buf = []
    for i in range(n):
        t = i / SAMPLE_RATE
        freq = 640.0 if t < 0.12 else 420.0
        local_t = t if t < 0.12 else (t - 0.12)
        env = min(1.0, local_t / 0.008) * math.exp(-local_t * 11.0)
        buf.append(max(-0.9, min(0.9, math.sin(2 * math.pi * freq * t) * env * 0.48)))
    write_wav(out_path, buf, buf)


def make_sfx_evidence_hit(out_path: str) -> None:
    dur = 1.4
    n = int(SAMPLE_RATE * dur)
    buf = []
    for i in range(n):
        t = i / SAMPLE_RATE
        sub = math.sin(2 * math.pi * (95.0 * math.exp(-t * 3.0) + 42.0) * t) * math.exp(-t * 2.4) * 0.68
        sting = math.sin(2 * math.pi * 587.33 * t) * math.exp(-t * 5.2) * 0.22
        buf.append(max(-0.9, min(0.9, sub + sting)))
    write_wav(out_path, buf, buf)


def make_sfx_msg_send_pop(out_path: str) -> None:
    dur = 0.35
    n = int(SAMPLE_RATE * dur)
    buf = []
    for i in range(n):
        t = i / SAMPLE_RATE
        freq = 540.0 + t * 1400.0
        env = min(1.0, t / 0.006) * math.exp(-t * 16.0)
        buf.append(max(-0.9, min(0.9, math.sin(2 * math.pi * freq * t) * env * 0.46)))
    write_wav(out_path, buf, buf)


def main() -> None:
    root_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
    sfx_dir = os.path.join(root_dir, "public", "episodes", "kar03-berhenti-rajin", "sfx")
    os.makedirs(sfx_dir, exist_ok=True)

    make_bgm1_cold_tension(os.path.join(sfx_dir, "bgm1-cold-tension.wav"))
    make_bgm2_liberating_groove(os.path.join(sfx_dir, "bgm2-liberating-groove.wav"))
    make_bgm3_office_wit(os.path.join(sfx_dir, "bgm3-office-wit.wav"))
    make_bgm4_meeting_suspense(os.path.join(sfx_dir, "bgm4-meeting-suspense.wav"))
    make_sfx_hook_bass(os.path.join(sfx_dir, "sfx-hook-bass.wav"))
    make_sfx_laptop_close(os.path.join(sfx_dir, "sfx-laptop-close.wav"))
    make_sfx_clock_1700(os.path.join(sfx_dir, "sfx-clock-1700.wav"))
    make_sfx_dnd_toggle(os.path.join(sfx_dir, "sfx-dnd-toggle.wav"))
    make_sfx_evidence_hit(os.path.join(sfx_dir, "sfx-evidence-hit.wav"))
    make_sfx_msg_send_pop(os.path.join(sfx_dir, "sfx-msg-send-pop.wav"))

    print("Generated all Part 3 SFX & BGMs in", sfx_dir)


if __name__ == "__main__":
    main()
