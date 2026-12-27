"""Render nonverbal reactions separately. Word alignment requires spoken words."""
import argparse
import base64
import hashlib
import json
from pathlib import Path
from tempfile import TemporaryDirectory

import generate_audio as audio


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--episode", required=True)
    slug = parser.parse_args().episode
    root = Path(__file__).resolve().parents[1]
    source = root / "src/episodes" / slug
    folder = root / "public/episodes" / slug / "audio"
    folder.mkdir(parents=True, exist_ok=True)
    audio.load_dotenv(root / ".env")
    audio._API_KEYS = audio.load_api_keys()[:1]
    model = "gemini-3.8-flash-tts"
    results = {}
    for line in json.loads((source / "laughter.json").read_text()):
        name = line["id"]
        digest = hashlib.sha256(json.dumps([model, line], sort_keys=True).encode()).hexdigest()[:12]
        target = folder / f"{name}-{digest}.wav"
        if not target.exists():
            def perform(index):
                client = audio.genai.Client(api_key=audio._API_KEYS[index], http_options={"api_version":"v1beta","timeout":65000,"retry_options":{"attempts":1}})
                return client.interactions.create(
                    model=model,
                    input=[{"type": "user_input", "content": [{
                        "type": "text", "text": line["text"],
                        "annotations": [{"type": "speech_metadata", "style": line["style"]}],
                    }]}],
                    response_format={"type": "audio"},
                    generation_config={"speech_config": [{"voice": line["voice"]}]},
                )

            result = audio.call_with_retry(name, model, 22, perform, timeout_sec=70)
            with TemporaryDirectory(dir=folder) as work:
                raw = Path(work) / "raw.wav"
                raw.write_bytes(base64.b64decode(result.output_audio.data))
                clean = Path(work) / "clean.wav"
                audio.run_ffmpeg(["-i", str(raw), "-af",
                    "highpass=f=90,silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.05,loudnorm=I=-20:TP=-3:LRA=11",
                    "-ar", "44100", "-ac", "1", str(clean)])
                clean.replace(target)
        envelope, duration = audio.compute_wav_mouth_envelope(str(target))
        print(name, duration)
        results[name] = {"file": target.name, "mouth": envelope}
    (source / "reactions.json").write_text(json.dumps(results, indent=2) + "\n")


if __name__ == "__main__":
    main()
