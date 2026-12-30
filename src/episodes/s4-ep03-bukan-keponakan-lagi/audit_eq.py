"""Build a VO-only playback copy, with EP1 speakerphone EQ on Audit Pusat."""
import json
from pathlib import Path
import subprocess

import imageio_ffmpeg

episode = Path(__file__).resolve().parent
scene = json.loads((episode / "timing.json").read_text())["scenes"][-1]
source = episode.parents[2] / "public" / scene["audioFile"]
filters = []
for turn in scene["speakerTurns"]:
    if turn["speaker"] == "Audit Pusat":
        gate = f"enable='between(t,{turn['startMs']/1000},{turn['endMs']/1000})'"
        filters.extend([f"highpass=f=300:{gate}", f"lowpass=f=3400:{gate}", f"volume=1.18:{gate}"])
subprocess.run([
    imageio_ffmpeg.get_ffmpeg_exe(), "-v", "error", "-y", "-i", str(source),
    "-af", ",".join(filters), "-ar", "44100", str(source.with_suffix(".eq.wav"))
], check=True)
