import argparse
import base64
import concurrent.futures
import hashlib
import json
import math
import os
import re
import socket
import struct
import subprocess
import sys
import tempfile
import threading
import time
import wave
from typing import Any

import imageio_ffmpeg
from dotenv import load_dotenv
from google import genai
from mutagen.mp3 import MP3

_SCRIPTS_DIR = os.path.dirname(os.path.abspath(__file__))
if _SCRIPTS_DIR not in sys.path:
    sys.path.insert(0, _SCRIPTS_DIR)

from voice_consistency import (  # noqa: E402
    VoicePreflightError,
    compose_canon_style,
    get_canon_speaker_spec,
    load_voice_canon,
    preflight_validate_scenes,
    validate_line_preflight,
)

socket.setdefaulttimeout(85)

FPS = 30
VOICE = "id-id-podcaster-1"
FFMPEG_EXE = imageio_ffmpeg.get_ffmpeg_exe()
_EXHAUSTED_KEY_MODELS: set[tuple[int, str]] = set()
_API_KEYS: list[str] = []
_ACTIVE_KEY_IDX: int = 0
_ALLOW_VOICE_FALLBACK: bool = False


def secondary_first_keys() -> list[int]:
    """Prefer secondary keys (Key #2, #3, ...) first so Key #1 stays dedicated to custom voice_* IDs."""
    total = max(1, len(_API_KEYS))
    if total <= 1:
        return [0]
    return [*range(1, total), 0]


def tts_candidate_keys(voice: str, allow_voice_fallback: bool = False) -> list[int]:
    """Route preset voices to secondary keys first; lock custom voice_* to Key #1 unless fallback is allowed."""
    total = max(1, len(_API_KEYS))
    if not voice.startswith("voice_"):
        return secondary_first_keys()
    if allow_voice_fallback and total > 1:
        return list(range(total))
    return [0]


def load_api_keys() -> list[str]:
    """Load GEMINI_API_KEY, GEMINI_API_KEY_2..10, and optional GEMINI_API_KEYS from env."""
    keys: list[str] = []
    primary = (os.environ.get("GEMINI_API_KEY") or "").strip()
    if primary:
        keys.append(primary)
    for idx in range(2, 11):
        val = (os.environ.get(f"GEMINI_API_KEY_{idx}") or "").strip()
        if val and not val.upper().startswith(("ISI_", "YOUR_", "<")) and val not in keys:
            keys.append(val)
    extra = (os.environ.get("GEMINI_API_KEYS") or "").strip()
    if extra:
        for item in extra.split(","):
            k = item.strip()
            if k and not k.upper().startswith(("ISI_", "YOUR_", "<")) and k not in keys:
                keys.append(k)
    return keys


def make_client(key_idx: int, timeout_ms: int = 90000) -> genai.Client:
    api_key = _API_KEYS[key_idx]
    return genai.Client(api_key=api_key, http_options={"api_version": "v1beta", "timeout": timeout_ms})


def parse_offset_ms(val: str | None) -> int:
    if not val:
        return 0
    m = re.match(r"^([0-9]+(?:\.[0-9]+)?)s$", val.strip())
    if not m:
        return 0
    return round(float(m.group(1)) * 1000)


def run_ffmpeg(args: list[str]) -> None:
    subprocess.run([FFMPEG_EXE, "-y", "-loglevel", "error", *args], check=True)


def extract_words(response: Any) -> list[dict[str, Any]]:
    words: list[dict[str, Any]] = []
    for step in getattr(response, "steps", []) or []:
        for content in getattr(step, "content", []) or []:
            for ann in getattr(content, "annotations", []) or []:
                if getattr(ann, "type", None) == "word_info":
                    start_ms = parse_offset_ms(getattr(ann, "start_offset", None))
                    end_ms = parse_offset_ms(getattr(ann, "end_offset", None))
                    text = str(getattr(ann, "text", "")).strip()
                    if text:
                        words.append({"text": text, "startMs": start_ms, "endMs": max(start_ms + 80, end_ms)})
    return words


def compute_wav_mouth_envelope(wav_path: str, fps: int = FPS) -> tuple[list[float], float]:
    """Compute per-frame (0..1) mouth opening envelope directly from normalized PCM RMS amplitude."""
    with wave.open(wav_path, "rb") as wf:
        sample_rate = wf.getframerate()
        n_channels = wf.getnchannels()
        sampwidth = wf.getsampwidth()
        n_frames = wf.getnframes()
        raw = wf.readframes(n_frames)

    if sampwidth != 2 or n_frames == 0:
        return [], 0.0

    total_samples = n_frames * n_channels
    samples = struct.unpack(f"<{total_samples}h", raw)
    if n_channels > 1:
        mono = [sum(abs(samples[i + c]) for c in range(n_channels)) / n_channels for i in range(0, total_samples, n_channels)]
    else:
        mono = [abs(s) for s in samples]

    duration_sec = n_frames / float(sample_rate)
    samples_per_video_frame = sample_rate / float(fps)
    total_video_frames = max(1, math.ceil(duration_sec * fps))

    raw_rms: list[float] = []
    for vf in range(total_video_frames):
        s_idx = int(vf * samples_per_video_frame)
        e_idx = min(len(mono), int((vf + 1) * samples_per_video_frame))
        if e_idx <= s_idx:
            raw_rms.append(0.0)
            continue
        chunk = mono[s_idx:e_idx]
        rms = math.sqrt(sum(v * v for v in chunk) / len(chunk)) / 32768.0
        raw_rms.append(rms)

    peak = max(raw_rms) if raw_rms else 0.0
    if peak < 1e-4:
        return [0.0] * total_video_frames, duration_sec

    envelope: list[float] = []
    prev = 0.0
    for r in raw_rms:
        norm = min(1.0, max(0.0, (r / max(peak * 0.72, 0.04)) - 0.08))
        # Soft attack/release smoothing so clay mouth motion feels organic at 30fps
        smoothed = prev * 0.35 + norm * 0.65
        envelope.append(round(smoothed, 3))
        prev = smoothed

    return envelope, duration_sec


_LAST_CALL_BY_MODEL: dict[tuple[int, str], float] = {}


def wait_for_rpm(key_idx: int, model: str, min_interval_sec: float) -> None:
    if min_interval_sec <= 0:
        return
    last_ts = _LAST_CALL_BY_MODEL.get((key_idx, model))
    if last_ts is not None:
        elapsed = time.monotonic() - last_ts
        wait_s = min_interval_sec - elapsed
        if wait_s > 0:
            print(f"  [RPM] Sleeping {wait_s:.1f}s before {model} (key #{key_idx + 1})...", flush=True)
            time.sleep(wait_s)


def mark_model_called(key_idx: int, model: str) -> None:
    _LAST_CALL_BY_MODEL[(key_idx, model)] = time.monotonic()


def is_daily_quota_error(err_str: str) -> bool:
    return any(
        tok in err_str
        for tok in (
            "PerDay",
            "GenerateRequestsPerDay",
            "limit: 10",
            "API_KEY_INVALID",
            "API key not valid",
        )
    )


def is_key_switchable_error(err_str: str) -> bool:
    return any(
        tok in err_str
        for tok in (
            "PerDay",
            "GenerateRequestsPerDay",
            "limit: 10",
            "API_KEY_INVALID",
            "API key not valid",
            "429",
            "RESOURCE_EXHAUSTED",
            "Timed out",
            "TimeoutError",
            "APITimeoutError",
            "Request timed out",
        )
    )


def call_with_retry(
    label: str,
    model: str,
    rpm_delay: float,
    fn_factory: Any,
    attempts: int = 2,
    timeout_sec: int = 75,
    candidate_keys: list[int] | None = None,
) -> Any:
    global _ACTIVE_KEY_IDX
    total_keys = max(1, len(_API_KEYS))
    if candidate_keys is not None:
        key_order = [k for k in candidate_keys if 0 <= k < total_keys] or [0]
    else:
        key_order = [(_ACTIVE_KEY_IDX + offset) % total_keys for offset in range(total_keys)]
    last_err: Exception | None = None

    for pos, key_idx in enumerate(key_order):
        if (key_idx, model) in _EXHAUSTED_KEY_MODELS:
            continue

        for attempt in range(1, attempts + 1):
            wait_for_rpm(key_idx, model, rpm_delay)
            result_box: dict[str, Any] = {}
            err_box: dict[str, BaseException] = {}

            def _runner(k_idx: int = key_idx) -> None:
                try:
                    result_box["val"] = fn_factory(k_idx)
                except BaseException as exc:  # noqa: BLE001
                    err_box["err"] = exc

            th = threading.Thread(target=_runner, daemon=True)
            th.start()
            th.join(timeout=timeout_sec)
            mark_model_called(key_idx, model)

            try:
                if th.is_alive():
                    raise TimeoutError(f"Timed out after {timeout_sec}s")
                if "err" in err_box:
                    raise err_box["err"]
                if candidate_keys is None:
                    _ACTIVE_KEY_IDX = key_idx
                return result_box["val"]
            except Exception as exc:
                last_err = exc
                err_msg = str(exc) or type(exc).__name__
                print(f"[RETRY {attempt}/{attempts}] {label} (key #{key_idx + 1}) failed: {err_msg}", flush=True)
                if is_daily_quota_error(err_msg):
                    _EXHAUSTED_KEY_MODELS.add((key_idx, model))
                    break
                if "Timed out" in err_msg and len(key_order) > 1:
                    break
                if attempt < attempts:
                    backoff = 30.0 if ("429" in err_msg or "RESOURCE_EXHAUSTED" in err_msg) else (2.5 * attempt)
                    time.sleep(backoff)

        if pos + 1 < len(key_order):
            next_idx = key_order[pos + 1]
            print(f"  [KEY SWITCH] Switching from key #{key_idx + 1} -> key #{next_idx + 1} for {model}", flush=True)

    if last_err is None:
        raise RuntimeError(f"{label} skipped: {model} exhausted across candidate key(s) {[k + 1 for k in key_order]}")
    raise last_err


def transcribe_wav(
    wav_path: str,
    tag: str,
    rpm_delay: float = 0.0,
) -> tuple[list[dict[str, Any]], str]:
    transcribe_model = "gemini-3.5-transcribe"

    def _do_transcribe(key_idx: int) -> Any:
        c = make_client(key_idx, timeout_ms=85000)
        up = c.files.upload(file=wav_path)
        return c.interactions.create(
            model=transcribe_model,
            input=[{"type": "audio", "uri": up.uri, "mime_type": up.mime_type}],
            generation_config={
                "transcription_config": {
                    "mode": {"type": "verbatim", "timestamp_granularities": ["word"]}
                }
            },
        )

    tr = call_with_retry(
        f"{tag} transcribe",
        transcribe_model,
        rpm_delay,
        _do_transcribe,
        candidate_keys=secondary_first_keys(),
    )
    raw_words = extract_words(tr)
    if not raw_words:
        raise RuntimeError(f"No word timestamps returned for {tag}: {getattr(tr, 'output_text', '')}")
    return raw_words, str(getattr(tr, "output_text", ""))


_VOICE_FALLBACK_CACHE_PATH = os.path.normpath(
    os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "src", "episodes", ".kar-voices-fallback.json")
)
_VOICE_LOCKS_PATH = os.path.normpath(
    os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "src", "episodes", "kar-voice-locks.json")
)
_VOICE_FALLBACK_LOCK = threading.Lock()


def load_voice_locks() -> dict[str, dict[str, Any]]:
    """Load strict production voice lock definitions (voice ID + effective model + no-fallback rules)."""
    if not os.path.isfile(_VOICE_LOCKS_PATH):
        return {}
    with open(_VOICE_LOCKS_PATH, "r", encoding="utf-8") as fh:
        raw = json.load(fh)
    locks = raw.get("locks", {}) if isinstance(raw, dict) else {}
    return locks if isinstance(locks, dict) else {}


_VOICE_LOCKS: dict[str, dict[str, Any]] = load_voice_locks()
_VOICE_CANON: dict[str, dict[str, Any]] = load_voice_canon()


def get_locked_voice_spec(speaker: str | None = None, voice: str | None = None) -> tuple[str, dict[str, Any]] | None:
    """Return (locked_speaker_name, spec) if speaker or voice matches a strict production lock."""
    if speaker and speaker in _VOICE_LOCKS:
        return speaker, _VOICE_LOCKS[speaker]
    if voice:
        for spk_name, spec in _VOICE_LOCKS.items():
            if spec.get("voice") == voice:
                return spk_name, spec
    return None


def resolve_locked_line_config(
    speaker: str | None,
    requested_voice: str | None,
    requested_model: str | None,
    default_voice: str,
    default_model: str,
) -> tuple[str, str, tuple[str, dict[str, Any]] | None]:
    """Resolve (voice, tts_model, lock_entry) enforcing strict locks for locked cast without altering legacy cast."""
    lock_entry = get_locked_voice_spec(speaker=speaker, voice=requested_voice)
    if lock_entry is None:
        return (requested_voice or default_voice), (requested_model or default_model), None

    locked_name, spec = lock_entry
    locked_voice = str(spec["voice"])
    locked_model = str(spec["effective_model"])

    if requested_voice and requested_voice != locked_voice:
        raise RuntimeError(
            f"[VOICE LOCK] Speaker '{locked_name}' is locked to voice='{locked_voice}', "
            f"cannot synthesize with requested voice='{requested_voice}'."
        )
    if requested_model and requested_model != locked_model:
        raise RuntimeError(
            f"[VOICE LOCK] Speaker '{locked_name}' ({locked_voice}) is locked to model='{locked_model}', "
            f"cannot synthesize with requested tts_model='{requested_model}'."
        )
    return locked_voice, locked_model, lock_entry


def compute_line_cache_fingerprints(
    text: str,
    style: str,
    voice: str,
    tts_model: str,
) -> tuple[str, str]:
    """Return (model_aware_fp, legacy_fp) for line-level VO caching."""
    model_aware_fp = hashlib.sha256(
        json.dumps(
            {"text": text, "style": style, "voice": voice, "tts_model": tts_model},
            sort_keys=True,
            ensure_ascii=False,
        ).encode("utf-8")
    ).hexdigest()[:12]
    legacy_fp = hashlib.sha256(
        json.dumps({"text": text, "style": style, "voice": voice}, sort_keys=True, ensure_ascii=False).encode("utf-8")
    ).hexdigest()[:12]
    return model_aware_fp, legacy_fp


def _load_voice_fallback_cache() -> dict[tuple[int, str], str]:
    if not os.path.isfile(_VOICE_FALLBACK_CACHE_PATH):
        return {}
    try:
        with open(_VOICE_FALLBACK_CACHE_PATH, "r", encoding="utf-8") as fh:
            raw = json.load(fh)
        out: dict[tuple[int, str], str] = {}
        if isinstance(raw, dict):
            for k, v in raw.items():
                if isinstance(k, str) and ":" in k and isinstance(v, str) and v.strip():
                    idx_str, voice_id = k.split(":", 1)
                    try:
                        out[(int(idx_str), voice_id)] = v.strip()
                    except ValueError:
                        continue
        return out
    except Exception:
        return {}


def _save_voice_fallback_cache(cache: dict[tuple[int, str], str]) -> None:
    try:
        serializable = {f"{idx}:{vid}": val for (idx, vid), val in sorted(cache.items())}
        tmp_path = f"{_VOICE_FALLBACK_CACHE_PATH}.tmp"
        with open(tmp_path, "w", encoding="utf-8") as fh:
            json.dump(serializable, fh, indent=2, ensure_ascii=False)
            fh.write("\n")
        os.replace(tmp_path, _VOICE_FALLBACK_CACHE_PATH)
    except Exception:
        pass


_VOICE_KEY_FALLBACK_CACHE: dict[tuple[int, str], str] = _load_voice_fallback_cache()
_ROLE_BY_VOICE_ID: dict[str, tuple[str, str, str]] = {
    "voice_r2coi3z0snvd": ("Pak Hendra", "male", "A mature Indonesian male manager in his late 30s with a natural Jakarta accent. Deep, smooth, warm baritone voice."),
    "voice_8mhh7inxn16e": ("Ijal", "male", "A youthful Indonesian male office employee in his early 20s with a casual Jakarta accent. Bright, friendly, light tenor pitch."),
    "voice_e48gckywmef2": ("Raka", "male", "A polite, upbeat Indonesian male coworker in his mid-20s with a natural Jakarta accent. Smooth, warm tenor pitch."),
    "voice_hrda1aespbf7": ("Bu Sinta", "female", "A composed, professional Indonesian female HR manager in her mid-30s with a clear Jakarta accent. Measured, calm, articulate alto voice."),
    "voice_n7za1a7s4hqu": ("Mas Dimas", "male", "A warm, confident, friendly Indonesian male tech/team lead in his late 20s with a natural Jakarta accent. Relaxed, articulate, encouraging baritone-tenor voice."),
}


def resolve_voice_for_key(key_idx: int, voice: str) -> str:
    if not voice.startswith("voice_") or key_idx == 0:
        return voice
    with _VOICE_FALLBACK_LOCK:
        cached = _VOICE_KEY_FALLBACK_CACHE.get((key_idx, voice))
        if cached:
            return cached
        role, gender, desc = _ROLE_BY_VOICE_ID.get(
            voice,
            ("Character", "male", "Natural Indonesian office speaker with Jakarta accent."),
        )
        fallback_preset = "id-id-podcaster-2" if gender == "female" else "id-id-podcaster-1"
        try:
            c = make_client(key_idx, timeout_ms=30000)
            created = c.voices.create(
                store=True,
                voice={
                    "model": "gemini-3.8-flash-tts",
                    "type": "prompted",
                    "display_name": f"KAR {role} Key{key_idx + 1}",
                    "gender": gender,
                    "language_code": "id-ID",
                    "prompted": {"input": desc},
                },
            )
            _VOICE_KEY_FALLBACK_CACHE[(key_idx, voice)] = created.id
            _save_voice_fallback_cache(_VOICE_KEY_FALLBACK_CACHE)
            print(f"  [VOICE CLONE] Key #{key_idx + 1} created {role} -> {created.id}", flush=True)
            return created.id
        except Exception:
            _VOICE_KEY_FALLBACK_CACHE[(key_idx, voice)] = fallback_preset
            return fallback_preset


def synthesize_line(
    client: genai.Client,
    text: str,
    style: str,
    voice: str,
    tmp_dir: str,
    tag: str,
    tts_model: str = "gemini-3.8-flash-lite-tts",
    rpm_delay: float = 22.0,
    line_cache_dir: str | None = None,
    speaker: str | None = None,
    legacy_metadata: bool = False,
) -> tuple[str, list[dict[str, Any]], str]:
    lock_entry = get_locked_voice_spec(speaker=speaker, voice=voice)
    canon_entry = get_canon_speaker_spec(speaker, canon=_VOICE_CANON)
    strict_no_model_fallback = bool(
        (lock_entry and not lock_entry[1].get("allow_model_fallback", True))
        or (not legacy_metadata and canon_entry and not canon_entry[1].get("allow_model_fallback", False))
    )
    strict_no_voice_fallback = bool(
        (lock_entry and not lock_entry[1].get("allow_voice_fallback", True))
        or (not legacy_metadata and canon_entry and not canon_entry[1].get("allow_voice_fallback", False))
    )
    strict_no_voice_clone = bool(
        (lock_entry and not lock_entry[1].get("allow_voice_clone", True))
        or (not legacy_metadata and canon_entry and not canon_entry[1].get("allow_voice_clone", False))
    )

    if lock_entry is not None:
        locked_name, lock_spec = lock_entry
        if voice != lock_spec["voice"]:
            raise RuntimeError(
                f"[VOICE LOCK] {tag} ({locked_name}) requires voice='{lock_spec['voice']}', got '{voice}'."
            )
        if tts_model != lock_spec["effective_model"]:
            raise RuntimeError(
                f"[VOICE LOCK] {tag} ({locked_name}/{voice}) requires model='{lock_spec['effective_model']}', "
                f"got '{tts_model}'."
            )

    effective_style = style
    if not legacy_metadata:
        _, _, effective_style, preflight_errors = validate_line_preflight(
            tag=tag,
            speaker=speaker,
            requested_voice=voice,
            requested_model=tts_model,
            style=style,
            default_voice=voice,
            default_model=tts_model,
            allow_voice_fallback=_ALLOW_VOICE_FALLBACK,
            allow_model_fallback=False,
            canon=_VOICE_CANON,
        )
        if preflight_errors:
            raise VoicePreflightError("\n".join(preflight_errors))

    line_fp, legacy_fp = compute_line_cache_fingerprints(
        text=text, style=effective_style, voice=voice, tts_model=tts_model
    )
    cached_wav = os.path.join(line_cache_dir, f"{tag}_{line_fp}.wav") if line_cache_dir else ""
    cached_meta = os.path.join(line_cache_dir, f"{tag}_{line_fp}.json") if line_cache_dir else ""
    if cached_wav and cached_meta and os.path.isfile(cached_wav) and os.path.getsize(cached_wav) > 1000 and os.path.isfile(cached_meta):
        with open(cached_meta, "r", encoding="utf-8") as mf:
            meta = json.load(mf)
        cached_model = meta.get("tts_model")
        cached_voice = meta.get("voice")
        if (cached_model in (None, tts_model)) and (cached_voice in (None, voice)):
            print(f"  [LINE CACHE] Reusing {tag} ({line_fp}, model={tts_model})", flush=True)
            return cached_wav, meta["words"], meta["tr_text"]

    # Legacy cache compatibility ONLY when explicitly operating in legacy mode on non-locked cast
    if legacy_metadata and line_cache_dir and lock_entry is None:
        legacy_wav = os.path.join(line_cache_dir, f"{tag}_{legacy_fp}.wav")
        legacy_meta = os.path.join(line_cache_dir, f"{tag}_{legacy_fp}.json")
        if os.path.isfile(legacy_wav) and os.path.getsize(legacy_wav) > 1000 and os.path.isfile(legacy_meta):
            with open(legacy_meta, "r", encoding="utf-8") as mf:
                meta = json.load(mf)
            print(f"  [LINE CACHE] Reusing legacy {tag} ({legacy_fp})", flush=True)
            return legacy_wav, meta["words"], meta["tr_text"]

    raw_wav = os.path.join(tmp_dir, f"{tag}_raw.wav")
    clean_wav = os.path.join(tmp_dir, f"{tag}_clean.wav")
    _ = client

    def _do_tts(chosen_model: str, key_idx: int) -> Any:
        c = make_client(key_idx, timeout_ms=85000)
        eff_voice = voice
        try:
            return c.interactions.create(
                model=chosen_model,
                input=[
                    {
                        "type": "user_input",
                        "content": [
                            {
                                "type": "text",
                                "text": text,
                                "annotations": [
                                    {
                                        "type": "speech_metadata",
                                        "style": effective_style,
                                    }
                                ],
                            }
                        ],
                    }
                ],
                response_format={"type": "audio"},
                generation_config={"speech_config": [{"voice": eff_voice}]},
            )
        except Exception as exc:
            err_s = str(exc)
            if (
                not strict_no_voice_fallback
                and not strict_no_voice_clone
                and eff_voice.startswith("voice_")
                and any(tok in err_s for tok in ("403", "404", "NOT_FOUND", "PERMISSION_DENIED", "not found"))
            ):
                eff_voice = resolve_voice_for_key(key_idx, eff_voice)
                return c.interactions.create(
                    model=chosen_model,
                    input=[
                        {
                            "type": "user_input",
                            "content": [
                                {
                                    "type": "text",
                                    "text": text,
                                    "annotations": [
                                        {
                                            "type": "speech_metadata",
                                            "style": effective_style,
                                        }
                                    ],
                                }
                            ],
                        }
                    ],
                    response_format={"type": "audio"},
                    generation_config={"speech_config": [{"voice": eff_voice}]},
                )
            raise

    tts_keys = tts_candidate_keys(
        voice,
        allow_voice_fallback=(False if strict_no_voice_fallback else _ALLOW_VOICE_FALLBACK),
    )
    print(f"  -> Synthesizing {tag} (model={tts_model}, voice={voice}, keys={[k + 1 for k in tts_keys]})...", flush=True)
    alt_model = "gemini-3.8-flash-tts" if tts_model == "gemini-3.8-flash-lite-tts" else "gemini-3.8-flash-lite-tts"
    try:
        inter = call_with_retry(f"{tag} TTS", tts_model, rpm_delay, lambda k: _do_tts(tts_model, k), candidate_keys=tts_keys)
    except Exception as exc:
        if strict_no_model_fallback:
            locked_label = lock_entry[0] if lock_entry else (speaker or voice)
            raise RuntimeError(
                f"[VOICE LOCK BLOCKED] {tag} ({locked_label}: voice='{voice}', model='{tts_model}') "
                f"failed across key(s) {[k + 1 for k in tts_keys]}. Model/voice fallback is disabled; "
                f"stopping without silent substitution. Root error: {exc}"
            ) from exc
        if is_key_switchable_error(str(exc)) or "exhausted" in str(exc) or isinstance(exc, TimeoutError):
            print(f"  [Fallback] {tag} failed/quota on {tts_model}; switching cleanly to {alt_model}", flush=True)
            inter = call_with_retry(f"{tag} TTS fallback", alt_model, rpm_delay, lambda k: _do_tts(alt_model, k), candidate_keys=tts_keys)
        else:
            raise
    wav_bytes = base64.b64decode(inter.output_audio.data)
    with open(raw_wav, "wb") as f:
        f.write(wav_bytes)

    raw_words, tr_text = transcribe_wav(raw_wav, tag, rpm_delay=rpm_delay)

    trim_start_ms = max(0, raw_words[0]["startMs"] - 55)
    last_end_ms = raw_words[-1]["endMs"] + 110
    dur_ms = max(180, last_end_ms - trim_start_ms)

    run_ffmpeg([
        "-i", raw_wav,
        "-ss", f"{trim_start_ms / 1000.0:.3f}",
        "-t", f"{dur_ms / 1000.0:.3f}",
        "-af", "highpass=f=80,loudnorm=I=-16:TP=-1.5:LRA=11",
        "-ar", "44100", "-ac", "1",
        clean_wav,
    ])

    words_trimmed: list[dict[str, Any]] = []
    for w in raw_words:
        s_ms = max(0, w["startMs"] - trim_start_ms)
        e_ms = max(s_ms + 80, w["endMs"] - trim_start_ms)
        words_trimmed.append({"text": w["text"], "startMs": s_ms, "endMs": e_ms})

    if line_cache_dir and cached_wav and cached_meta:
        os.makedirs(line_cache_dir, exist_ok=True)
        with open(clean_wav, "rb") as src_f, open(cached_wav, "wb") as dst_f:
            dst_f.write(src_f.read())
        with open(cached_meta, "w", encoding="utf-8") as mf:
            json.dump(
                {
                    "words": words_trimmed,
                    "tr_text": tr_text,
                    "voice": voice,
                    "tts_model": tts_model,
                    "effective_style": effective_style,
                    "raw_style": style,
                },
                mf,
                ensure_ascii=False,
            )
        return cached_wav, words_trimmed, tr_text

    return clean_wav, words_trimmed, tr_text


def generate_silence_wav(out_path: str, duration_ms: int) -> None:
    run_ffmpeg([
        "-f", "lavfi",
        "-i", "anullsrc=r=44100:cl=mono",
        "-t", f"{max(10, duration_ms) / 1000.0:.3f}",
        out_path,
    ])


def adopt_existing_scene(
    episode_slug: str,
    scene: dict[str, Any],
    audio_dir: str,
    tmp_dir: str,
    rpm_delay: float = 22.0,
) -> dict[str, Any]:
    """Build exact timing/captions/mouth-envelope from an already-generated scene MP3 without calling TTS."""
    final_mp3 = os.path.join(audio_dir, f"{scene['id']}.mp3")
    decoded_wav = os.path.join(tmp_dir, f"{scene['id']}_adopted.wav")
    run_ffmpeg(["-i", final_mp3, "-ar", "44100", "-ac", "1", decoded_wav])

    print(f"  -> Adopting existing MP3 {scene['id']}.mp3 via transcribe...", flush=True)
    words, tr_text = transcribe_wav(decoded_wav, f"{scene['id']}_adopt", rpm_delay=rpm_delay)
    env, wav_sec = compute_wav_mouth_envelope(decoded_wav, FPS)

    mp3_info = MP3(final_mp3)
    duration_sec = float(mp3_info.info.length)
    duration_ms = round(duration_sec * 1000)

    lines = scene.get("lines") or [
        {"speaker": scene.get("speaker", "Narator"), "text": scene.get("text", "")}
    ]

    # Partition words across lines using largest silence gaps near expected cumulative word counts
    split_indices = [0]
    total_script_words = sum(max(1, len(l.get("text", "").split())) for l in lines)
    cum_words = 0
    for li in range(len(lines) - 1):
        cum_words += max(1, len(lines[li].get("text", "").split()))
        approx_idx = round((cum_words / max(1, total_script_words)) * len(words))
        lo = max(split_indices[-1] + 1, approx_idx - 6)
        hi = min(len(words) - 1, approx_idx + 6)
        best_i = approx_idx
        best_gap = -1
        for wi in range(lo, hi + 1):
            gap = words[wi]["startMs"] - words[wi - 1]["endMs"]
            if gap > best_gap:
                best_gap = gap
                best_i = wi
        print(
            f"     split line {li}->{li + 1} at word[{best_i}] ('{words[best_i - 1]['text']}' -> '{words[best_i]['text']}', gap={best_gap}ms)",
            flush=True,
        )
        split_indices.append(best_i)
    split_indices.append(len(words))

    vo_delay = scene["vo_delay_frames"]
    captions: list[dict[str, Any]] = []
    speaker_turns: list[dict[str, Any]] = []
    line_envelopes: dict[str, list[tuple[int, list[float]]]] = {}

    for li, line in enumerate(lines):
        spk = line["speaker"]
        chunk = words[split_indices[li] : split_indices[li + 1]]
        for w in chunk:
            captions.append(
                {
                    "text": w["text"] if len(captions) == 0 else f" {w['text']}",
                    "startMs": w["startMs"],
                    "endMs": w["endMs"],
                    "timestampMs": round((w["startMs"] + w["endMs"]) / 2),
                    "confidence": 1.0,
                    "speaker": spk,
                }
            )
        seg_start_ms = 0 if li == 0 else max(0, chunk[0]["startMs"] - 80) if chunk else 0
        seg_end_ms = duration_ms if li == len(lines) - 1 else (
            round((words[split_indices[li + 1] - 1]["endMs"] + words[split_indices[li + 1]]["startMs"]) / 2)
        )
        s_frame = vo_delay + math.floor((seg_start_ms / 1000.0) * FPS)
        e_frame = vo_delay + math.ceil((seg_end_ms / 1000.0) * FPS)
        speaker_turns.append(
            {
                "speaker": spk,
                "startMs": seg_start_ms,
                "endMs": seg_end_ms,
                "startFrame": s_frame,
                "endFrame": e_frame,
            }
        )
        f0 = max(0, math.floor((seg_start_ms / 1000.0) * FPS))
        f1 = min(len(env), math.ceil((seg_end_ms / 1000.0) * FPS))
        line_envelopes.setdefault(spk, []).append((s_frame, env[f0:f1]))

    last_spoken_sec = max((c["endMs"] for c in captions), default=0) / 1000.0
    vo_duration_frames = math.ceil(max(duration_sec, wav_sec, last_spoken_sec) * FPS)
    total_scene_frames = vo_delay + vo_duration_frames + scene["tail_padding_frames"]

    mouth_envelope_by_speaker: dict[str, list[float]] = {}
    for spk, segments in line_envelopes.items():
        track = [0.0] * total_scene_frames
        for seg_start, seg_env in segments:
            for j, val in enumerate(seg_env):
                target_idx = seg_start + j
                if 0 <= target_idx < total_scene_frames:
                    track[target_idx] = max(track[target_idx], val)
        mouth_envelope_by_speaker[spk] = track

    print(
        f"[{episode_slug}/{scene['id']}] (ADOPTED) mp3={duration_sec:.2f}s ({vo_duration_frames}f) "
        f"total={total_scene_frames}f turns={len(speaker_turns)} | {tr_text}"
    )

    return {
        "id": scene["id"],
        "name": scene["name"],
        "audioFile": f"episodes/{episode_slug}/audio/{scene['id']}.mp3",
        "durationSec": round(duration_sec, 4),
        "spokenSec": round(last_spoken_sec, 4),
        "voDelayFrames": vo_delay,
        "voDurationFrames": vo_duration_frames,
        "tailPaddingFrames": scene["tail_padding_frames"],
        "durationInFrames": total_scene_frames,
        "transitionAfterFrames": scene["transition_after_frames"],
        "speakerTurns": speaker_turns,
        "mouthEnvelopeBySpeaker": mouth_envelope_by_speaker,
        "captions": captions,
    }


def generate_scene(
    client: genai.Client,
    episode_slug: str,
    scene: dict[str, Any],
    audio_dir: str,
    tmp_dir: str,
    default_voice: str,
    tts_model: str = "gemini-3.8-flash-lite-tts",
    rpm_delay: float = 22.0,
    line_cache_dir: str | None = None,
    legacy_metadata: bool = False,
) -> dict[str, Any]:
    final_mp3 = os.path.join(audio_dir, f"{scene['id']}.mp3")

    if scene.get("silent"):
        dur_f = int(scene["duration_frames"])
        print(f"[{episode_slug}/{scene['id']}] (SILENT SCENE) total={dur_f}f")
        return {
            "id": scene["id"],
            "name": scene["name"],
            "audioFile": "",
            "durationSec": round(dur_f / FPS, 4),
            "spokenSec": 0.0,
            "voDelayFrames": int(scene.get("vo_delay_frames", 0)),
            "voDurationFrames": 0,
            "tailPaddingFrames": dur_f,
            "durationInFrames": dur_f,
            "transitionAfterFrames": int(scene.get("transition_after_frames", 0)),
            "speakerTurns": [],
            "mouthEnvelopeBySpeaker": {},
            "captions": [],
        }

    lines = scene.get("lines")
    if not lines:
        # Backward-compatible single-speaker scene schema (Ep 01 / Ep 02)
        lines = [
            {
                "speaker": scene.get("speaker", "Narator"),
                "voice": scene.get("voice", default_voice),
                "style": scene["style"],
                "text": scene["text"],
                "pause_after_ms": 0,
            }
        ]

    concat_list_path = os.path.join(tmp_dir, f"{scene['id']}_concat.txt")
    concat_entries: list[str] = []
    captions: list[dict[str, Any]] = []
    speaker_turns: list[dict[str, Any]] = []
    line_envelopes: dict[str, list[tuple[int, list[float]]]] = {}

    cursor_ms = 0
    transcript_parts: list[str] = []

    for idx, line in enumerate(lines):
        speaker = line["speaker"]
        pause_after_ms = int(line.get("pause_after_ms", 0))
        voice, line_model, _ = resolve_locked_line_config(
            speaker=speaker,
            requested_voice=line.get("voice"),
            requested_model=line.get("tts_model"),
            default_voice=default_voice,
            default_model=tts_model,
        )
        tag = f"{scene['id']}_L{idx}"

        clean_wav, line_words, tr_text = synthesize_line(
            client=client,
            text=line["text"],
            style=line["style"],
            voice=voice,
            tmp_dir=tmp_dir,
            tag=tag,
            tts_model=line_model,
            rpm_delay=rpm_delay,
            line_cache_dir=line_cache_dir,
            speaker=speaker,
            legacy_metadata=legacy_metadata,
        )
        transcript_parts.append(f"{speaker}: {tr_text}")
        concat_entries.append(f"file '{clean_wav}'")

        env, line_sec = compute_wav_mouth_envelope(clean_wav, FPS)
        line_ms = round(line_sec * 1000)

        for w_idx, w in enumerate(line_words):
            s_ms = cursor_ms + w["startMs"]
            e_ms = cursor_ms + w["endMs"]
            captions.append(
                {
                    "text": w["text"] if len(captions) == 0 else f" {w['text']}",
                    "startMs": s_ms,
                    "endMs": e_ms,
                    "timestampMs": round((s_ms + e_ms) / 2),
                    "confidence": 1.0,
                    "speaker": speaker,
                }
            )
            _ = w_idx

        start_frame = scene["vo_delay_frames"] + math.floor((cursor_ms / 1000.0) * FPS)
        end_frame = scene["vo_delay_frames"] + math.ceil(((cursor_ms + line_ms) / 1000.0) * FPS)
        speaker_turns.append(
            {
                "speaker": speaker,
                "startMs": cursor_ms,
                "endMs": cursor_ms + line_ms,
                "startFrame": start_frame,
                "endFrame": end_frame,
            }
        )
        line_envelopes.setdefault(speaker, []).append((start_frame, env))
        cursor_ms += line_ms

        if pause_after_ms > 0 and idx < len(lines) - 1:
            sil_wav = os.path.join(tmp_dir, f"{tag}_sil.wav")
            generate_silence_wav(sil_wav, pause_after_ms)
            concat_entries.append(f"file '{sil_wav}'")
            cursor_ms += pause_after_ms

    with open(concat_list_path, "w", encoding="utf-8") as cf:
        cf.write("\n".join(concat_entries) + "\n")

    run_ffmpeg([
        "-f", "concat",
        "-safe", "0",
        "-i", concat_list_path,
        "-ar", "44100", "-ac", "2",
        "-c:a", "libmp3lame", "-b:a", "192k",
        final_mp3,
    ])

    mp3_info = MP3(final_mp3)
    duration_sec = float(mp3_info.info.length)
    last_spoken_sec = max((c["endMs"] for c in captions), default=0) / 1000.0
    vo_duration_frames = math.ceil(max(duration_sec, last_spoken_sec) * FPS)
    total_scene_frames = scene["vo_delay_frames"] + vo_duration_frames + scene["tail_padding_frames"]

    # Build scene-length per-speaker mouth open arrays [0..total_scene_frames-1]
    mouth_envelope_by_speaker: dict[str, list[float]] = {}
    for spk, segments in line_envelopes.items():
        track = [0.0] * total_scene_frames
        for seg_start, env in segments:
            for j, val in enumerate(env):
                target_idx = seg_start + j
                if 0 <= target_idx < total_scene_frames:
                    track[target_idx] = max(track[target_idx], val)
        mouth_envelope_by_speaker[spk] = track

    print(
        f"[{episode_slug}/{scene['id']}] mp3={duration_sec:.2f}s ({vo_duration_frames}f) "
        f"total={total_scene_frames}f turns={len(speaker_turns)} | {' | '.join(transcript_parts)}"
    )

    return {
        "id": scene["id"],
        "name": scene["name"],
        "audioFile": f"episodes/{episode_slug}/audio/{scene['id']}.mp3",
        "durationSec": round(duration_sec, 4),
        "spokenSec": round(last_spoken_sec, 4),
        "voDelayFrames": scene["vo_delay_frames"],
        "voDurationFrames": vo_duration_frames,
        "tailPaddingFrames": scene["tail_padding_frames"],
        "durationInFrames": total_scene_frames,
        "transitionAfterFrames": scene["transition_after_frames"],
        "speakerTurns": speaker_turns,
        "mouthEnvelopeBySpeaker": mouth_envelope_by_speaker,
        "captions": captions,
    }


def scene_fingerprint(scene: dict[str, Any], default_voice: str) -> str:
    payload = json.dumps({"scene": scene, "default_voice": default_voice}, sort_keys=True, ensure_ascii=False)
    return hashlib.sha256(payload.encode("utf-8")).hexdigest()[:16]


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate Gemini TTS & word/lip-sync timing for an episode.")
    parser.add_argument("--episode", required=True, help="Episode directory slug, e.g. ep02-tidak-tidur-3-hari")
    parser.add_argument("--default-voice", default=VOICE, help="Default Gemini voice ID if omitted on line/scene")
    parser.add_argument("--tts-model", default="gemini-3.8-flash-lite-tts", help="Gemini TTS model ID")
    parser.add_argument("--rpm-delay", type=float, default=22.0, help="Min seconds between calls per model (RPM guard)")
    parser.add_argument("--adopt-existing", action="store_true", help="Reuse existing scene MP3 on disk & only run transcribe+RMS")
    parser.add_argument("--use-cache", action="store_true", help="Reuse cached scene timing & MP3 when script unchanged")
    parser.add_argument("--only", default="", help="Comma-separated scene IDs to force regenerate")
    parser.add_argument(
        "--allow-voice-fallback",
        action="store_true",
        help="Allow custom voice_* IDs to rotate onto Key #2/#3 fallback clones if Key #1 fails (blocked for canon cast unless --legacy-metadata)",
    )
    parser.add_argument(
        "--preflight-only",
        action="store_true",
        help="Run offline canon voice/gender/model/fallback preflight checks without making any API call",
    )
    parser.add_argument(
        "--legacy-metadata",
        action="store_true",
        help="Legacy isolation mode: bypass new canon style composition/preflight ONLY for archived legacy episodes",
    )
    args = parser.parse_args()
    episode_slug = args.episode
    only_ids = {s.strip() for s in args.only.split(",") if s.strip()}

    root_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
    episode_dir = os.path.join(root_dir, "src", "episodes", episode_slug)
    script_path = os.path.join(episode_dir, "script.json")
    if not os.path.isfile(script_path):
        raise FileNotFoundError(f"Missing episode script: {script_path}")

    with open(script_path, "r", encoding="utf-8") as f:
        scenes = json.load(f)

    # Mandatory preflight validation BEFORE loading keys or making any Gemini API call
    if not args.legacy_metadata:
        validated = preflight_validate_scenes(
            scenes,
            default_voice=args.default_voice,
            default_model=args.tts_model,
            allow_voice_fallback=bool(args.allow_voice_fallback),
            allow_model_fallback=False,
            canon=_VOICE_CANON,
        )
        print(
            f"[PREFLIGHT PASS] {episode_slug}: {len(validated)} line(s) passed canon voice/gender/model/fallback checks.",
            flush=True,
        )
        if args.preflight_only:
            return
    elif args.preflight_only:
        print(f"[PREFLIGHT SKIPPED] --legacy-metadata active for archived episode '{episode_slug}'.", flush=True)
        return

    load_dotenv(os.path.join(root_dir, ".env"))
    global _API_KEYS, _ALLOW_VOICE_FALLBACK
    _API_KEYS = load_api_keys()
    _ALLOW_VOICE_FALLBACK = bool(args.allow_voice_fallback)
    assert _API_KEYS, "GEMINI_API_KEY missing in .env"
    mode_note = (
        "custom voice_* -> Key #1 only (no silent clone)"
        if not _ALLOW_VOICE_FALLBACK
        else "custom voice_* -> Key #1..N (fallback enabled)"
    )
    print(
        f"[KEYS] Loaded {len(_API_KEYS)} Gemini API key(s) | Smart Routing: {mode_note}; "
        f"preset & transcribe -> Key #2..{len(_API_KEYS)} first.",
        flush=True,
    )

    # 90s request timeout prevents socket drops on valid TTS responses
    client = make_client(0, timeout_ms=90000)
    audio_dir = os.path.join(root_dir, "public", "episodes", episode_slug, "audio")
    cache_dir = os.path.join(episode_dir, ".audio-cache")
    line_cache_dir = os.path.join(cache_dir, "lines")
    os.makedirs(audio_dir, exist_ok=True)
    os.makedirs(cache_dir, exist_ok=True)
    os.makedirs(line_cache_dir, exist_ok=True)

    results: list[dict[str, Any]] = []
    with tempfile.TemporaryDirectory() as tmp_dir:
        for s in scenes:
            sid = s["id"]
            fp = scene_fingerprint(s, args.default_voice)
            cache_file = os.path.join(cache_dir, f"{sid}.json")
            mp3_file = os.path.join(audio_dir, f"{sid}.mp3")
            if args.use_cache and sid not in only_ids and os.path.isfile(cache_file) and (s.get("silent") or os.path.isfile(mp3_file)):
                with open(cache_file, "r", encoding="utf-8") as cf:
                    cached = json.load(cf)
                if cached.get("_fingerprint") == fp and "timing" in cached:
                    print(f"[CACHE] Reusing {episode_slug}/{sid}", flush=True)
                    results.append(cached["timing"])
                    continue

            if args.adopt_existing and sid not in only_ids and os.path.isfile(mp3_file) and os.path.getsize(mp3_file) > 1000:
                scene_res = adopt_existing_scene(episode_slug, s, audio_dir, tmp_dir, rpm_delay=args.rpm_delay)
            else:
                scene_res = generate_scene(
                    client,
                    episode_slug,
                    s,
                    audio_dir,
                    tmp_dir,
                    args.default_voice,
                    tts_model=args.tts_model,
                    rpm_delay=args.rpm_delay,
                    line_cache_dir=line_cache_dir,
                    legacy_metadata=bool(args.legacy_metadata),
                )
            with open(cache_file, "w", encoding="utf-8") as cf:
                json.dump({"_fingerprint": fp, "timing": scene_res}, cf, indent=2, ensure_ascii=False)
            results.append(scene_res)

    total_frames = sum(s["durationInFrames"] for s in results) - sum(
        s["transitionAfterFrames"] for s in results
    )
    payload = {
        "fps": FPS,
        "totalDurationInFrames": total_frames,
        "totalDurationSec": round(total_frames / FPS, 2),
        "scenes": results,
    }

    out_json = os.path.join(episode_dir, "timing.json")
    with open(out_json, "w", encoding="utf-8") as f:
        json.dump(payload, f, indent=2, ensure_ascii=False)

    print(f"\nDONE [{episode_slug}]! Total video duration: {total_frames} frames ({total_frames / FPS:.2f}s)")


if __name__ == "__main__":
    main()
