"""Prepare local Studio audio after generate_audio.py, preserving all frame offsets."""
import json
from pathlib import Path
import subprocess
import wave

import imageio_ffmpeg

episode = Path(__file__).resolve().parent
public = episode.parents[2] / "public"
timing = json.loads((episode / "timing.json").read_text())
fps = timing["fps"]
sfx = public / "episodes/s3-ep05-posisi-berbalik/sfx"
tick = public / "episodes/s3-ep04-hari-penentuan-tender/sfx/sfx_clock_tick.wav"


def mix(scene):
    duration = scene["durationInFrames"]
    source = public / scene["audioFile"]
    output = source.with_suffix(".mix.wav")
    cmd = [imageio_ffmpeg.get_ffmpeg_exe(), "-v", "error", "-y"]
    filters = []

    def track(path, start, stop, gain, loop=False, eq=""):
        index = len(filters)
        if loop:
            cmd.extend(["-stream_loop", "-1"])
        cmd.extend(["-i", str(path)])
        samples = 1470  # 44100 Hz / 30 fps
        filters.append(
            f"[{index}:a]aresample=44100,{eq}volume={gain},"
            f"atrim=end_sample={(stop-start)*samples},"
            f"adelay={start*samples}S:all=1[a{index}]"
        )

    eq = ""
    for turn in scene["speakerTurns"]:
        if turn["speaker"] == "Audit Pusat":
            gate = f"enable='between(t,{turn['startMs']/1000},{turn['endMs']/1000})'"
            eq += f"highpass=f=300:{gate},lowpass=f=3400:{gate},volume=1.18:{gate},"
    track(source, scene["voDelayFrames"], duration, .78, eq=eq)
    if scene["id"] == "s2_nusantara":
        track(sfx / "sfx_ui_pop.wav", 0, 20, .29)
        track(sfx / "bgm_morning_optimistic.wav", 36, duration, .14, True)
    elif scene["id"] == "s1_audit":
        track(tick, 0, 90, .25)
        track(sfx / "sfx_room_tension.wav", 8, duration, .16, True)
        track(sfx / "sfx_paper_slide.wav", scene["speakerTurns"][2]["startFrame"], duration, .33)
    elif scene["id"] == "s3_saksi":
        track(sfx / "sfx_room_tension.wav", 0, duration, .19, True)
    else:
        # s4_verifikasi: TimeSkip pop, footsteps as Lole & Raka walk in, room tension, hard-cut bass drop at BERSAMBUNG
        track(sfx / "sfx_ui_pop.wav", 0, 20, .28)
        track(sfx / "sfx_footsteps_calm.wav", 32, 94, .28)
        track(sfx / "sfx_room_tension.wav", 30, duration - 45, .19, True)
        track(sfx / "sfx_bass_drop.wav", duration - 45, duration, .52)
    inputs = "".join(f"[a{i}]" for i in range(len(filters)))
    filters.append(
        f"{inputs}amix=inputs={len(filters)}:normalize=0,"
        f"alimiter=limit=0.83:level=0:latency=1,apad,atrim=end_sample={duration*44100//fps}"
    )
    subprocess.run(cmd + ["-filter_complex", ";".join(filters), "-ac", "2", str(output)], check=True)
    with wave.open(str(output)) as data:
        assert data.getnframes()*fps == duration*data.getframerate()
    print(output)


for item in timing["scenes"]:
    mix(item)
