"""Scratch-only ZONOS3-Mini experiment. No episode, API key or voice input."""

import argparse
import hashlib
import json
import math
import re
import subprocess
import tempfile
import time
import wave
from itertools import combinations
from pathlib import Path

VOICE = "AmericanFemale"
SAMPLES = {
    "netral": ("Aku tunggu di depan warung, ya.", None),
    "senang": ("Wah, akhirnya kita bisa pulang bareng!", "emotions.happy=4"),
    "kecewa": ("Yah, padahal aku udah nunggu dari tadi.", "emotions.disappointed=4"),
}


def save(path, data):
    with path.open("x") as file:
        json.dump(data, file, indent=2, ensure_ascii=False, allow_nan=False)


def memory():
    # Radeon counters are device-wide. GTT is system memory, not extra VRAM.
    return {
        p.name: int(p.read_text()) / 2**20
        for p in Path("/sys/class/drm").glob("card[0-9]*/device/mem_info_*_used")
        if p.name in ("mem_info_vram_used", "mem_info_gtt_used")
    }


def synth(args):
    folder = args.out
    folder.mkdir(parents=True, exist_ok=False)
    for name in [*SAMPLES, "repeat"]:
        text, control = SAMPLES["netral" if name == "repeat" else name]
        wav = folder / f"{name}.wav"
        codes = args.profile == "codes"
        suffix = "codes" if codes else "embedding"
        cmd = [
            args.cli,
            args.models / "backbone-ptq.gguf",
            "--tts",
            text,
            wav,
            "--reference-codes" if codes else "--speaker-embedding",
            args.source / f"assets/default_voices/{VOICE}.{suffix}.npy",
            "--seed",
            "42",
            "--max",
            "150",
            "--" + args.backend,
        ]
        if args.profile != "baseline":
            cmd.extend(["--speaking-rate", "12", "--loudness", "-21", "--fmax", "18000"])
            if control:
                control = control.split("=")[0] + "=1.5"
        if control:
            cmd.extend(["--control", control])
        log = wav.with_suffix(".log")
        idle = memory()
        peak = idle.copy()
        rss = 0
        with log.open("x") as file:
            start = time.monotonic()
            with subprocess.Popen(cmd, stdout=file, stderr=subprocess.STDOUT) as proc:
                while proc.poll() is None:
                    if time.monotonic() - start > 180:
                        proc.kill()
                        raise TimeoutError(log)
                    try:
                        status = Path(f"/proc/{proc.pid}/status").read_text()
                        match = re.search(r"VmHWM:\s+(\d+)", status)
                        if match:
                            rss = max(rss, int(match[1]) / 1024)
                    except FileNotFoundError:
                        pass
                    for key, value in memory().items():
                        peak[key] = max(peak.get(key, 0), value)
                    time.sleep(0.02)
                elapsed = time.monotonic() - start
        diagnostics = log.read_text()
        runtime = re.search(r"zonos3: backend = (.+)", diagnostics)
        expected = "Vulkan" if args.backend == "gpu" else "CPU"
        if proc.returncode or not runtime or not runtime[1].startswith(expected):
            raise RuntimeError(f"Check backend and synthesis in {log}")
        if "eos_frame=-1" in diagnostics or f"tensors on {args.backend.upper()}" not in diagnostics:
            raise RuntimeError(f"Check end of speech and decoder in {log}")
        with wave.open(str(wav)) as w:
            if (w.getframerate(), w.getsampwidth(), w.getnchannels()) != (44100, 2, 1):
                raise ValueError("Expected mono PCM16 at 44100 Hz")
            sec = w.getnframes() / w.getframerate()
        row = {
            "text": text,
            "voice": VOICE,
            "profile": args.profile,
            "control": control,
            "backend": runtime[1],
            "seconds": elapsed,
            "duration": sec,
            "rtf": elapsed / sec,
            "peakRSSMiB": rss,
            "idleMiB": idle,
            "peakMiB": peak,
            "sha256": hashlib.sha256(wav.read_bytes()).hexdigest(),
        }
        save(wav.with_suffix(".json"), row)
        print(name, row, flush=True)


def align(folder, model_dir):
    from faster_whisper import WhisperModel
    from faster_whisper.audio import decode_audio, pad_or_trim
    from faster_whisper.tokenizer import Tokenizer

    model = WhisperModel(
        str(model_dir.resolve(strict=True)),
        device="cpu",
        compute_type="int8",
        cpu_threads=6,
        local_files_only=True,
    )
    tokenizer = Tokenizer(model.hf_tokenizer, True, task="transcribe", language="id")
    result = {}
    for name, (text, _) in SAMPLES.items():
        audio = decode_audio(str(folder / f"{name}.wav"))
        segments, _ = model.transcribe(
            audio, language="id", word_timestamps=True, condition_on_previous_text=False
        )
        heard = [{"word": w.word, "start": w.start, "end": w.end} for s in segments for w in s.words]
        features = model.feature_extractor(audio)
        encoded = model.encode(pad_or_trim(features))
        aligned = model.find_alignment(
            tokenizer, [tokenizer.encode(" " + text)], encoded, [len(audio) // 160]
        )[0]
        # Whisper emits punctuation as separate tokens. Attach it to its word.
        words = []
        for item in aligned:
            token = item["word"]
            if words and not token.startswith(" "):
                words[-1]["text"] += token
                continue
            words.append(
                {
                    "text": token.strip(),
                    "startMs": round(item["start"] * 1000),
                    "endMs": round(item["end"] * 1000),
                    "confidence": float(item["probability"]),
                }
            )
        result[name] = {"heard": heard, "words": words}
        print(name, "".join(w["word"] for w in heard), words)
    save(folder / "alignment.json", result)


def word_errors(reference, transcript):
    ref, hyp = [re.findall(r"\w+", text.lower()) for text in (reference, transcript)]
    costs = list(range(len(hyp) + 1))
    for i, token in enumerate(ref):
        row = [i + 1]
        for j, other in enumerate(hyp):
            row.append(min(costs[j] + (token != other), row[-1] + 1, costs[j + 1] + 1))
        costs = row
    return costs[-1], len(ref)


def score(folder, encoder, model):
    import numpy as np

    aligned = json.loads((folder / "alignment.json").read_text())
    vectors = {}
    errors = count = seconds = duration = 0
    with tempfile.TemporaryDirectory() as scratch:
        for name, (text, _) in SAMPLES.items():
            info = json.loads((folder / f"{name}.json").read_text())
            audio = folder / f"{name}.wav"
            if hashlib.sha256(audio.read_bytes()).hexdigest() != info["sha256"] or info["text"] != text:
                raise ValueError(f"Sample changed: {name}")
            seconds += info["seconds"]
            duration += info["duration"]
            heard = "".join(w["word"] for w in aligned[name]["heard"])
            edits, size = word_errors(text, heard)
            errors += edits
            count += size
            print(name, heard, edits, "/", size)
            path = Path(scratch) / f"{name}.npy"
            pcm = Path(scratch) / "pcm.npy"
            with wave.open(str(audio)) as wav:
                samples = np.frombuffer(wav.readframes(wav.getnframes()), dtype="<i2")
            signal = samples.astype(np.float32) / 32768
            print(
                "Peak",
                float(np.max(np.abs(signal))),
                "last 10ms RMS",
                float(np.sqrt(np.mean(signal[-441:] ** 2))),
            )
            np.save(pcm, signal)
            subprocess.run([encoder, model, "--audio", pcm, path, "--cpu"], check=True)
            vector = np.load(path).ravel()
            vectors[name] = vector / np.linalg.norm(vector)
    print("WER", errors / count, "RTF", seconds / duration)
    for first, second in combinations(vectors, 2):
        print(first, second, "cosine", float(vectors[first] @ vectors[second]))
    print(
        "Neutral repeat identical",
        (folder / "netral.wav").read_bytes() == (folder / "repeat.wav").read_bytes(),
    )


def scene(name, words, envelope, duration):
    if [w["text"] for w in words] != SAMPLES[name][0].split():
        raise ValueError("Missing or reordered tokens")
    frames = math.ceil(duration * 30)
    onset = next((i for i, level in enumerate(envelope) if level > 0.05), None)
    if len(envelope) != frames or onset is None:
        raise ValueError("Invalid mouth envelope")
    delay, tail, end = 8, 16, 0
    captions = []
    for w in words:
        a, b = w["startMs"], w["endMs"]
        if not captions and a >= 0:
            # Whisper includes leading silence. Use the generator's 55 ms
            # preroll without trimming the WAV or moving later timestamps.
            a = max(a, round(onset * 1000 / 30) - 55)
        if not end <= a < b <= round(duration * 1000):
            raise ValueError(f"Review word boundaries in {name}: {w}")
        captions.append(
            dict(
                w,
                startMs=a,
                text=(" " if captions else "") + w["text"],
                timestampMs=round((a + b) / 2),
                speaker="Scratch",
            )
        )
        end = b
    turn = {
        "speaker": "Scratch",
        "startMs": 0,
        "endMs": round(duration * 1000),
        "startFrame": delay,
        "endFrame": delay + frames,
    }
    return {
        "id": name,
        "name": name,
        "audioFile": name + ".wav",
        "durationSec": duration,
        "spokenSec": end / 1000,
        "voDelayFrames": delay,
        "voDurationFrames": frames,
        "tailPaddingFrames": tail,
        "durationInFrames": delay + frames + tail,
        "transitionAfterFrames": 0,
        "speakerTurns": [turn],
        "captions": captions,
        "mouthEnvelopeBySpeaker": {"Scratch": [0.0] * delay + envelope + [0.0] * tail},
    }


def timing(folder):
    from generate_audio import compute_wav_mouth_envelope

    data = json.loads((folder / "alignment.json").read_text())
    scenes = [
        scene(name, data[name]["words"], *compute_wav_mouth_envelope(str(folder / f"{name}.wav")))
        for name in SAMPLES
    ]
    total = sum(s["durationInFrames"] for s in scenes)
    save(
        folder / "timing.json",
        {
            "fps": 30,
            "scenes": scenes,
            "totalDurationInFrames": total,
            "totalDurationSec": round(total / 30, 2),
        },
    )


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    stages = parser.add_subparsers(required=True, dest="stage")
    gen = stages.add_parser("synth")
    for key in ("cli", "models", "source"):
        gen.add_argument("--" + key, type=Path, required=True)
    gen.add_argument("--backend", required=True, choices=["gpu", "cpu"])
    gen.add_argument("--profile", choices=["baseline", "mild", "codes"], default="mild")
    aligner = stages.add_parser("align")
    aligner.add_argument("--model", type=Path, required=True)
    scorer = stages.add_parser("score")
    scorer.add_argument("--encoder", type=Path, required=True)
    scorer.add_argument("--model", type=Path, required=True)
    for stage in (gen, aligner, scorer, stages.add_parser("timing")):
        stage.add_argument("out", type=Path)
    args = parser.parse_args()
    if args.stage == "synth":
        synth(args)
    elif args.stage == "align":
        align(args.out, args.model)
    elif args.stage == "score":
        score(args.out, args.encoder, args.model)
    else:
        timing(args.out)
