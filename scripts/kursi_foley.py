"""Render original street ambience and frame-synced foley for Kursi Ketiga."""
from array import array
from math import exp, pi, sin
from pathlib import Path
from random import Random
import wave
import json
import sys
premium = "--premium" in sys.argv

RATE = 24000
FPS = 30
rng = Random(207)
episode = Path(__file__).resolve().parents[1] / "src/episodes/dunia-ijal-mulai-dari-nol-p1"
timing = json.loads((episode / "timing.json").read_text())
frames = timing["totalDurationInFrames"]
duration = frames / FPS
track = array("f", [0]) * (frames * RATE // FPS)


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


rustle(0, duration, .031, .024, 0)
rustle(0, duration, .003, .35, 0)
for frame in (180, 682, 1534, 2365, 3059):
    sound(frame, 5, .009, lambda t: sin(pi*t/5)**2 * sin(2*pi*(116*t-3*t*t)))
for frame in (18, 24, 209, 219, 299, 323, 503, 514, 717, 918, 1091, 1101, 1310, 1541, 1864, 2013, 2186, 2194, 2424, 2631, 2650, 3001, 3215, 3300):
    pitch = rng.uniform(2180, 2900)
    sound(frame, .17, .008, lambda t: sin(pi*t/.17)**2 * sin(2*pi*(pitch*t+1420*t*t)))

# The street bed recedes under the porch. Crossfade just the environment,
# leaving foreground contact sounds at their original level.
for cut, end in [(336, 593), (919, frames)]:
    for i in range(cut * RATE // FPS, end * RATE // FPS):
        frame = i * FPS / RATE
        track[i] *= 1 - .32 * min(1, (frame - cut) / 9, (end - frame) / 9)

# Water in the next yard and a closer, short pour into ceramic.
for start, end, level in [(235, 328, .011), (421, 448, .041)]:
    rustle(start, (end-start)/30, level*.85, .57, .17)
    for _ in range(125):
        pitch = rng.uniform(580, 2070)
        sound(rng.uniform(start, end), .046, level*.56, lambda t: exp(-88*t)*sin(2*pi*(pitch*t+4500*t*t)))
# Contacts at half-stride intervals, easing into the last plant as in walkToStop.
def contacts(start, stop, steps):
    for i in range(steps):
        d = .9 * (i + .5) / steps
        t = d if d < .8 else 1 - ((.9 - d) / 2.5)**.5
        yield round(start + t * (stop - start))

for frame in (*contacts(271,291,1), *contacts(795,873,13), *contacts(873,925,8),
              *contacts(925,954,5), *contacts(954,974,3), *contacts(789,826,3), *contacts(871,907,3)):
    # Preserve all later random draws and original contact layers.
    knock(frame, rng.uniform(98, 131), 0 if premium else .054)
if premium:
    saved = rng.getstate()
    routes = json.loads((episode / "routes.json").read_text())
    for actor, route in routes.items():
        for previous, (end, _, _, _, count) in zip(route, route[1:]):
            for i in range(1, count + 1):
                frame = int(previous[0] + (end - previous[0]) * i / count + .5)
                knock(frame, rng.uniform(98, 131), .036 if frame < 300 else .047)
    for frame in (750, 763, 947, 959, 1012, 1024):
        knock(frame, 105, .019)
    rng.setstate(saved)
for frame in (118, 127, 134, 148, 635, 641, 656, 662, 674, 679, 689, 703):
    knock(frame, 593, .024)
for frame in (596, 602):
    sound(frame, .137, .052, lambda t: sin(pi*t/.137)**2*sin(2*pi*159*t))
sound(704, .138, .034, lambda t: sin(pi*t/.138)**2*sin(2*pi*(453*t+1980*t*t)))
for frame in (381, 490, 2073, 2830):
    knock(frame, 372, .04)
    sound(frame, .29, .023, lambda t: exp(-18*t)*sin(2*pi*1778*t))
for frame in (282, 746, 787, 925, 981, 1296, 1798, 2344, 2775, 3250):
    rustle(frame, .38, .046, .27, 7)
for frame in (931, 994, 1809):
    knock(frame, 112, .082)
rustle(2040, .97, .016, .34, .75)

# Pedals passing down the alley, a creak under the chair and phone on wood.
for f in range(242, 334, 4):
    rustle(f, .06, .015 * sin(pi * (f-238)/100), .88, 57)
for f in (774, 916, 980):
    sound(f, .26, .012, lambda t: exp(-11*t)*sin(2*pi*(223*t-151*t*t)))
knock(1810, 260, .03)
for i in range(len(track)):
    track[i] *= min(1, i/1200, (len(track)-i)/12000)

output = Path(__file__).resolve().parents[1] / "public/episodes/dunia-ijal-mulai-dari-nol-p1/sfx/foley-revisi.wav"
if premium:
    output = output.with_name("foley-premium.wav")
output.parent.mkdir(exist_ok=True, parents=True)
with wave.open(str(output), "wb") as wav:
    wav.setparams((1, 2, RATE, 0, "NONE", ""))
    wav.writeframes(array("h", (round(value * 32767) for value in track)).tobytes())
