"""Rebuild PCM assets from verified local HQ Vorbis files. See V2_10A."""
import hashlib
import json
from pathlib import Path
import sys
from math import gcd

import numpy as np
from scipy import signal
from scipy.io.wavfile import write
import soundfile as sf

RATE = 24000
root = Path(__file__).resolve().parents[1]
bank = root / "public/shared/foley"
sources = json.loads((bank / "sources.json").read_text())["clips"]
# Search around each recorded impact (seconds), then keep the decay.
hits = {
    "asphalt": ([.72, 2.52, 3.12, 3.71, 4.32, 4.93], .31),
    "paving": ([.5, 2.22, 2.7, 3.38, 4.11, 5.51], .21),
    "tile": ([.47, 1.15, 3.32, 3.96, 4.55, 6.18], .32),
    "cloth": ([.95, 1.52, 13.13], .42),
    "sit": ([1.57], .95), "wood": ([8.04], 1.2),
    "door": ([.43], 1.1), "close": ([2], .81),
    "glass": ([.17, 1.08], .61), "chair": ([.27, 5.63], .9),
    "box": ([.03, 1.94], .22), "coins": ([.23], 1.4),
    "cash": ([.34, .98], .5), "cat": ([.34], 1.07),
    "rooster": ([1.02, 5.43], 2.06),
    "sweep": ([.61, 1.76, 3.4], .46),
    "bag": ([.63, 1.57], .49), "bottle": ([5.17, 10.07], .72),
}
beds = {"birds": 3, "night": 6, "traffic": 18, "wind": 8, "crowd": 22,
        "room": 4, "cooler": 7, "kitchen": 2}
for name in [*hits, *beds]:
    key = "door" if name == "close" else name
    path = Path(sys.argv[1]) / (key + ".ogg")
    if hashlib.sha256(path.read_bytes()).hexdigest() != sources[key]["sha256"]:
        raise ValueError(key)
    audio, rate = sf.read(path, always_2d=True)
    divisor = gcd(RATE, rate)
    mono = signal.resample_poly(audio.mean(axis=1), RATE//divisor, rate//divisor)
    x = signal.sosfilt(signal.butter(3, 65, "highpass", fs=RATE, output="sos"), mono)
    if key == "crowd":
        x = signal.sosfilt(signal.butter(3, 1100, fs=RATE, output="sos"), x)
    times, tail = hits.get(name, ([beds.get(name)], 12))
    for i, t in enumerate(times):
        end = int((t + tail)*RATE)
        if name in beds:
            y = x[int(t*RATE):end].copy()
            gain = .093 / np.sqrt(np.mean(y*y))
        else:
            y = x[max(0, int((t-.14)*RATE)):end].copy()
            first = np.flatnonzero(abs(y) > abs(y).max()*.12)[0]
            if name in {"tile", "paving", "coins", "chair", "cash", "asphalt", "glass", "box"}:
                # Align the main impact, not shoe scuffs or room noise.
                first = np.argmax(abs(y[:int(.19*RATE)]))
                first = max(0, first-240)
            y = y[max(0, first-120):]
            gain = .84 / abs(y).max()
            if name in {"tile", "paving", "asphalt"}:
                gain = min(gain, .064 / np.std(y))
        y *= min(gain, .84 / abs(y).max())
        y[:96] *= np.linspace(0, 1, 96)
        y[-960:] *= np.linspace(1, 0, 960)
        write(bank / f"{name}-{i}.wav", RATE, np.round(y*32767).astype("<i2"))
