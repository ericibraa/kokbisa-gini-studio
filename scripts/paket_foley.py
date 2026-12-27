"""Render original street ambience and frame-synced foley for Paket Salah Alamat."""
from array import array
from math import exp, pi, sin
from pathlib import Path
from random import Random
import wave

RATE = 24000
FPS = 30
rng = Random(601)
track = array("f", [0]) * (35 * RATE)


def sound(frame, seconds, level, sample):
    start = round(frame * RATE / FPS)
    count = round(seconds * RATE)
    for i in range(count):
        t = i / RATE
        fade = min(1, i / 96, (count - i) / 120)
        track[start + i] += level * fade * sample(t)


def rustle(frame, seconds, level, smoothing, decay):
    previous = 0

    def noise(t):
        nonlocal previous
        previous += smoothing * (rng.uniform(-1, 1) - previous)
        return previous * exp(-decay * t)

    sound(frame, seconds, level, noise)


def knock(frame, pitch, level):
    def thump(t):
        return exp(-31*t) * (sin(2*pi*pitch*t) + 0.4*sin(2*pi*pitch*2.32*t))

    sound(frame, 0.22, level, thump)
    rustle(frame, 0.17, level * 0.75, 0.42, 34)


# Low street wash, distant scooter passing and small morning bird calls.
rustle(0, 35, 0.034, 0.023, 0)
rustle(0, 35, 0.004, 0.56, 0)
sound(305, 4.5, 0.009, lambda t: sin(pi*t/4.5)**2 * sin(2*pi*(119*t-3*t*t)))
for frame in [21, 27, 110, 116, 355, 361, 558, 730, 739, 1011]:
    pitch = rng.uniform(2300, 3150)
    sound(frame, 0.14, 0.009, lambda t: sin(pi*t/0.14)**2 * sin(2*pi*(pitch*t+1850*t*t)))

# Contact beats follow the two triangular walking strokes and the sidestep.
for start, end, interval in [(91,120,6.63),(121,203,6.63),(303,326,6.67),(329,429,6.67),(540,568,9.6)]:
    frame = start
    while frame < end:
        knock(frame, rng.uniform(100, 138), rng.uniform(0.04, 0.065))
        rustle(frame+0.6, 0.12, 0.018, 0.8, 24)
        frame += interval + (2 if frame > end-17 else 0)

rustle(120, 2.42, 0.022, 0.65, 0.15)
for _ in range(110):
    pitch = rng.uniform(850, 2500)
    sound(rng.uniform(121, 190), 0.045, 0.012, lambda t: exp(-99*t)*sin(2*pi*(pitch*t+5800*t*t)))

for frame in (6, 44, 465, 490, 513, 655, 670, 684):
    rustle(frame, 0.27, 0.054, 0.28, 10)
knock(510, 86, 0.135)
knock(511, 172, 0.064)
knock(693, 121, 0.09)

output = Path(__file__).resolve().parents[1] / "public/episodes/paket-salah-alamat/audio/foley.wav"
output.parent.mkdir(exist_ok=True, parents=True)
with wave.open(str(output), "wb") as wav:
    wav.setparams((1, 2, RATE, 0, "NONE", ""))
    wav.writeframes(array("h", (round(value * 32767) for value in track)).tobytes())
