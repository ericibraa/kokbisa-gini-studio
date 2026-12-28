"""Render original street ambience and frame-synced foley for Kursi Ketiga."""
from array import array
from math import exp, pi, sin
from pathlib import Path
from random import Random
import wave

RATE = 24000
FPS = 30
rng = Random(207)
track = array("f", [0]) * (round(73.4 * RATE))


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


rustle(0, 73.4, .031, .024, 0)
rustle(0, 73.4, .003, .35, 0)
for frame in (191, 676, 1936):
    sound(frame, 5, .009, lambda t: sin(pi*t/5)**2 * sin(2*pi*(116*t-3*t*t)))
for frame in (18, 24, 209, 219, 299, 323, 503, 514, 717, 918, 1091, 1101, 1293, 1416, 1717, 1902, 2146, 2154):
    pitch = rng.uniform(2180, 2900)
    sound(frame, .17, .008, lambda t: sin(pi*t/.17)**2 * sin(2*pi*(pitch*t+1420*t*t)))

# Water in the next yard and a closer, short pour into ceramic.
for start, end, level in [(235, 328, .011), (421, 448, .041)]:
    rustle(start, (end-start)/30, level*.85, .57, .17)
    for _ in range(125):
        pitch = rng.uniform(580, 2070)
        sound(rng.uniform(start, end), .046, level*.56, lambda t: exp(-88*t)*sin(2*pi*(pitch*t+4500*t*t)))
for frame in (282, *range(799, 869, 6), *range(876, 922, 6), 930, 937, 944, 952, 960, 970):
    knock(frame, rng.uniform(98, 131), .054)
for frame in (118, 127, 134, 148, 635, 641, 656, 662, 674, 679, 689, 703):
    knock(frame, 593, .024)
for frame in (596, 602):
    sound(frame, .137, .052, lambda t: sin(pi*t/.137)**2*sin(2*pi*159*t))
sound(704, .138, .034, lambda t: sin(pi*t/.138)**2*sin(2*pi*(453*t+1980*t*t)))
for frame in (381, 490, 1482, 1731):
    knock(frame, 372, .04)
    sound(frame, .29, .023, lambda t: exp(-18*t)*sin(2*pi*1778*t))
for frame in (282, 746, 787, 925, 981, 1301, 1346, 1721, 2130):
    rustle(frame, .38, .046, .27, 7)
for frame in (931, 994, 1351):
    knock(frame, 112, .082)
rustle(1449, .97, .016, .34, .75)

output = Path(__file__).resolve().parents[1] / "public/episodes/dunia-ijal-mulai-dari-nol-p1/sfx/foley.wav"
output.parent.mkdir(exist_ok=True, parents=True)
with wave.open(str(output), "wb") as wav:
    wav.setparams((1, 2, RATE, 0, "NONE", ""))
    wav.writeframes(array("h", (round(value * 32767) for value in track)).tobytes())
