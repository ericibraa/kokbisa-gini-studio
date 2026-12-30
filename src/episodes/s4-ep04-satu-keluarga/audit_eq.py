"""Prepare the single playback track per scene from the locked masters."""
import json
from pathlib import Path
import subprocess

import imageio_ffmpeg

episode = Path(__file__).resolve().parent
for scene in json.loads((episode / "timing.json").read_text())["scenes"]:
    source = episode.parents[2] / "public" / scene["audioFile"]
    filters = []
    for turn in scene["speakerTurns"]:
        if turn["speaker"] == "Audit Pusat":
            gate = f"enable='between(t,{turn['startMs']/1000},{turn['endMs']/1000})'"
            filters.extend([f"highpass=f=300:{gate}", f"lowpass=f=3400:{gate}", f"volume=1.12:{gate}"])
    if filters:
        subprocess.run([
            imageio_ffmpeg.get_ffmpeg_exe(), "-v", "error", "-y", "-i", str(source),
            "-af", ",".join(filters), "-ar", "44100", str(source.with_suffix(".eq.wav"))
        ], check=True)
