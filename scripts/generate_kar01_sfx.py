import math
import os
import random

from generate_sfx import SAMPLE_RATE, write_wav


def make_lofi_upbeat_bgm(out_path: str, duration: float = 32.0) -> None:
    """Warm, cheerful slice-of-life office Rhodes + soft bass + light brushed hi-hat loop."""
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n
    rng = random.Random(51)

    # 8-bar loop at ~96 BPM (beat = 0.625s -> bar = 2.5s -> 4 chords over 10s, looping cleanly!)
    beat_sec = 0.5
    chord_len = 2.0
    chords = [
        [261.63, 329.63, 392.00, 493.88],  # Cmaj7
        [220.00, 261.63, 329.63, 392.00],  # Am7
        [349.23, 440.00, 523.25, 659.25],  # Fmaj7
        [392.00, 493.88, 587.33, 698.46],  # G7
    ]
    basses = [130.81, 110.00, 174.61, 196.00]
    melody = [523.25, 659.25, 783.99, 659.25, 587.33, 523.25, 659.25, 440.00]

    for i in range(n):
        t = i / SAMPLE_RATE
        c_idx = int(t / chord_len) % len(chords)
        c_pos = (t % chord_len) / chord_len
        chord_env = min(1.0, c_pos / 0.04) * math.exp(-c_pos * 1.45)

        pad = 0.0
        for j, freq in enumerate(chords[c_idx]):
            # Warm Rhodes-like harmonic mix
            detune = 1.0 + (j - 1.5) * 0.0012
            pad += (
                math.sin(2 * math.pi * freq * detune * t) * 0.72
                + math.sin(2 * math.pi * freq * 2.0 * t) * 0.12 * math.exp(-c_pos * 4.0)
            )
        pad = (pad / len(chords[c_idx])) * chord_env * 0.42

        # Soft plucked lo-fi bass on beat 1 & 3
        b_phase = t % (beat_sec * 2.0)
        bass_env = min(1.0, b_phase / 0.02) * math.exp(-b_phase * 4.2)
        bass = math.sin(2 * math.pi * basses[c_idx] * t) * bass_env * 0.24

        # Subtle bell-like melody Plucks every beat
        step_idx = int(t / beat_sec)
        m_pos = t % beat_sec
        mel_freq = melody[step_idx % len(melody)]
        mel_env = min(1.0, m_pos / 0.015) * math.exp(-m_pos * 6.8)
        mel = (
            math.sin(2 * math.pi * mel_freq * t) * 0.65
            + math.sin(2 * math.pi * mel_freq * 2.0 * t) * 0.14
        ) * mel_env * (0.14 if step_idx % 2 == 0 else 0.09)

        # Whisper-soft brushed shaker on eighth notes
        hat_pos = t % (beat_sec * 0.5)
        hat_env = math.exp(-hat_pos * 55.0)
        shaker = (rng.uniform(-1, 1)) * hat_env * 0.022

        # Subtle soft kick thumb on beat 1 & 2.5
        kick_pos = t % (beat_sec * 2.0)
        kick = math.sin(2 * math.pi * (55 + 65 * math.exp(-kick_pos * 35)) * kick_pos) * math.exp(-kick_pos * 18) * 0.12

        val_l = pad + bass + mel * 1.05 + shaker * 0.8 + kick
        val_r = pad * 0.96 + bass + mel * 0.92 + shaker * 1.15 + kick

        l_buf[i] = max(-0.85, min(0.85, val_l * 0.72))
        r_buf[i] = max(-0.85, min(0.85, val_r * 0.72))

    write_wav(out_path, l_buf, r_buf)


def make_sparkle(out_path: str, duration: float = 1.1) -> None:
    """Delicate upbeat glockenspiel shimmer for S1 hook."""
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n
    notes = [(0.0, 1046.5), (0.09, 1318.5), (0.18, 1567.98), (0.28, 2093.0)]
    for onset, freq in notes:
        s_idx = int(onset * SAMPLE_RATE)
        for j in range(n - s_idx):
            t = j / SAMPLE_RATE
            env = min(1.0, t / 0.008) * math.exp(-t * 6.5)
            v = (math.sin(2 * math.pi * freq * t) + 0.25 * math.sin(2 * math.pi * freq * 2 * t)) * env * 0.34
            idx = s_idx + j
            l_buf[idx] += v * 0.95
            r_buf[idx] += v * 1.05
    write_wav(out_path, l_buf, r_buf)


def make_office_applause(out_path: str, duration: float = 2.8) -> None:
    """Natural polite small-group office applause (3-4 colleagues clapping)."""
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n
    rng = random.Random(303)
    people = [
        {"rate": 0.19, "offset": 0.04, "pitch": 950.0, "pan": -0.45},
        {"rate": 0.22, "offset": 0.11, "pitch": 1180.0, "pan": 0.35},
        {"rate": 0.17, "offset": 0.08, "pitch": 820.0, "pan": -0.1},
        {"rate": 0.24, "offset": 0.16, "pitch": 1340.0, "pan": 0.55},
    ]

    for p in people:
        t_clap = p["offset"]
        while t_clap < duration - 0.18:
            amp_group = min(1.0, t_clap / 0.25) * min(1.0, (duration - t_clap) / 0.65)
            s_idx = int(t_clap * SAMPLE_RATE)
            clap_len = int(0.055 * SAMPLE_RATE)
            bp_state = 0.0
            for j in range(clap_len):
                idx = s_idx + j
                if idx >= n:
                    break
                tj = j / SAMPLE_RATE
                env = math.exp(-tj * 92.0) * amp_group
                noise = rng.uniform(-1.0, 1.0)
                bp_state = bp_state * 0.62 + noise * 0.38
                slap = (math.sin(2 * math.pi * p["pitch"] * tj) * 0.22 + bp_state * 0.85) * env * 0.34
                l_buf[idx] += slap * (1.0 - max(0.0, p["pan"]))
                r_buf[idx] += slap * (1.0 + min(0.0, p["pan"]))
            t_clap += p["rate"] + rng.uniform(-0.025, 0.025)

    write_wav(out_path, l_buf, r_buf)


def make_ding_evaluasi(out_path: str, duration: float = 1.4) -> None:
    """Clean, pointed brass-bell 'ding!' accent on the word 'evaluasi'."""
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n
    for i in range(n):
        t = i / SAMPLE_RATE
        env = min(1.0, t / 0.005) * math.exp(-t * 3.8)
        bell = (
            math.sin(2 * math.pi * 1396.91 * t) * 0.62
            + math.sin(2 * math.pi * 2793.83 * t) * 0.26 * math.exp(-t * 6.5)
            + math.sin(2 * math.pi * 4190.0 * t) * 0.08 * math.exp(-t * 14.0)
        )
        v = bell * env * 0.48
        l_buf[i] = v
        r_buf[i] = v
    write_wav(out_path, l_buf, r_buf)


def make_chair_roll(out_path: str, duration: float = 0.85) -> None:
    """Soft swivel chair caster roll + gentle cushion thump."""
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n
    rng = random.Random(404)
    lp = 0.0
    for i in range(n):
        t = i / SAMPLE_RATE
        env = min(1.0, t / 0.06) * min(1.0, (duration - t) / 0.18)
        rumble = math.sin(2 * math.pi * 78.0 * t) * 0.22 + math.sin(2 * math.pi * 134.0 * t) * 0.14
        wheel_tick = 1.0 + 0.45 * math.sin(2 * math.pi * 22.0 * t)
        raw = rng.uniform(-1, 1)
        lp = lp * 0.78 + raw * 0.22
        v = (lp * 0.45 * wheel_tick + rumble) * env * 0.55
        l_buf[i] = v
        r_buf[i] = v * 0.92
    write_wav(out_path, l_buf, r_buf)


def make_coffee_sip(out_path: str, duration: float = 0.95) -> None:
    """Light relaxed paper-cup coffee sip / soft inhale slurp."""
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n
    rng = random.Random(505)
    bp = 0.0
    lp = 0.0
    for i in range(n):
        t = i / SAMPLE_RATE
        env = min(1.0, t / 0.12) * math.exp(-max(0.0, t - 0.18) * 3.8)
        noise = rng.uniform(-1.0, 1.0)
        lp = lp * 0.72 + noise * 0.28
        bp = lp - (bp * 0.55)
        breath_tone = math.sin(2 * math.pi * (420 + 260 * math.sin(t * 7.0)) * t) * 0.12
        v = (bp * 0.45 + breath_tone) * env * 0.42
        l_buf[i] = v
        r_buf[i] = v
    write_wav(out_path, l_buf, r_buf)


def make_low_tension_drone(out_path: str, duration: float = 10.0) -> None:
    """Dark cinematic creeping tension drone for Scene 6 lighting dim."""
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n
    for i in range(n):
        t = i / SAMPLE_RATE
        swell = min(1.0, t / 2.4)
        tail = min(1.0, (duration - t) / 0.8)
        env = swell * tail
        pulse = 0.85 + 0.15 * math.sin(2 * math.pi * 0.9 * t)
        sub_l = math.sin(2 * math.pi * 55.0 * t) * 0.45 + math.sin(2 * math.pi * 82.41 * t) * 0.25 + math.sin(2 * math.pi * 116.54 * t) * 0.08 * pulse
        sub_r = math.sin(2 * math.pi * 55.0 * t + 0.18) * 0.45 + math.sin(2 * math.pi * 82.9 * t) * 0.25 + math.sin(2 * math.pi * 117.1 * t) * 0.08 * pulse
        l_buf[i] = sub_l * env * 0.58
        r_buf[i] = sub_r * env * 0.58
    write_wav(out_path, l_buf, r_buf)


def make_boom_heartbeat(out_path: str, duration: float = 3.2) -> None:
    """Heartbeat thump -> dramatic cliffhanger cut-to-black sub boom + lingering dark reverb tail."""
    n = int(SAMPLE_RATE * duration)
    l_buf = [0.0] * n
    r_buf = [0.0] * n
    rng = random.Random(606)

    # Lub-dub heartbeat before boom (t=0.05, 0.28) then main impact boom at t=0.58
    lp = 0.0
    for i in range(n):
        t = i / SAMPLE_RATE
        val = 0.0

        # Lub (t=0.05) & Dub (t=0.26)
        for hb_t, amp in [(0.05, 0.45), (0.26, 0.35)]:
            if t >= hb_t:
                dt = t - hb_t
                val += math.sin(2 * math.pi * (48 + 25 * math.exp(-dt * 24)) * dt) * math.exp(-dt * 16.0) * amp

        # Main Cut-to-Black Impact Boom at t = 0.55s with long reverb tail into End Card!
        boom_t = 0.55
        if t >= boom_t:
            dt = t - boom_t
            boom_freq = 36.0 + 95.0 * math.exp(-dt * 10.0)
            impact = math.sin(2 * math.pi * boom_freq * dt) * math.exp(-dt * 1.45) * 0.78
            raw = rng.uniform(-1, 1)
            lp = lp * 0.92 + raw * 0.08
            wash = lp * math.exp(-dt * 1.65) * 0.32
            val += impact + wash

        v = max(-0.92, min(0.92, val * 0.85))
        l_buf[i] = v
        r_buf[i] = v

    write_wav(out_path, l_buf, r_buf)


def main() -> None:
    root = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
    out_dir = os.path.join(root, "public", "episodes", "kar01-pujian-mahal", "sfx")
    os.makedirs(out_dir, exist_ok=True)

    make_lofi_upbeat_bgm(os.path.join(out_dir, "bgm-lofi-upbeat.wav"))
    make_sparkle(os.path.join(out_dir, "sfx-sparkle.wav"))
    make_office_applause(os.path.join(out_dir, "sfx-applause.wav"))
    make_ding_evaluasi(os.path.join(out_dir, "sfx-ding.wav"))
    make_chair_roll(os.path.join(out_dir, "sfx-chair-roll.wav"))
    make_coffee_sip(os.path.join(out_dir, "sfx-coffee-sip.wav"))
    make_low_tension_drone(os.path.join(out_dir, "sfx-low-drone.wav"))
    make_boom_heartbeat(os.path.join(out_dir, "sfx-boom-heartbeat.wav"))
    print("Generated KAR Part 1 SFX & BGM in", out_dir)


if __name__ == "__main__":
    main()
