"""Offline validation & key-switching simulation for locked Sari (Sulafat) & Mira (Kore) voices.

Runs with ZERO real Gemini API calls / ZERO TTS quota consumption.
"""

from __future__ import annotations

import base64
import io
import json
import os
import sys
import tempfile
import wave
from types import SimpleNamespace
from unittest.mock import patch

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(REPO, "scripts"))
import generate_audio as ga  # noqa: E402


def make_dummy_wav_bytes(duration_sec: float = 0.6, sr: int = 24000) -> bytes:
    buf = io.BytesIO()
    with wave.open(buf, "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(b"\x00\x01" * int(sr * duration_sec))
    return buf.getvalue()


def test_config_alignment() -> None:
    with open(os.path.join(REPO, "src", "episodes", "kar-voices.json"), "r", encoding="utf-8") as fh:
        voices = json.load(fh)
    locks = ga.load_voice_locks()

    assert voices["Sari"] == "Sulafat", f"Expected Sari=Sulafat, got {voices.get('Sari')}"
    assert voices["Mira"] == "Kore", f"Expected Mira=Kore, got {voices.get('Mira')}"
    assert locks["Sari"]["voice"] == "Sulafat"
    assert locks["Sari"]["effective_model"] == "gemini-3.8-flash-tts"
    assert locks["Sari"]["allow_model_fallback"] is False
    assert locks["Sari"]["allow_voice_fallback"] is False
    assert locks["Sari"]["allow_voice_clone"] is False

    assert locks["Mira"]["voice"] == "Kore"
    assert locks["Mira"]["effective_model"] == "gemini-3.8-flash-tts"
    assert locks["Mira"]["allow_model_fallback"] is False
    assert locks["Mira"]["allow_voice_fallback"] is False
    assert locks["Mira"]["allow_voice_clone"] is False

    # Legacy cast unchanged
    for spk, vid in {
        "Narator": "id-id-podcaster-1",
        "Lole": "id-id-assistant-1",
        "Pak Hendra": "voice_r2coi3z0snvd",
        "Ijal": "voice_8mhh7inxn16e",
        "Raka": "voice_e48gckywmef2",
        "Bu Sinta": "voice_hrda1aespbf7",
        "Mas Dimas": "voice_n7za1a7s4hqu",
    }.items():
        assert voices.get(spk) == vid, f"Legacy cast {spk} drifted!"
        assert ga.get_locked_voice_spec(speaker=spk, voice=vid) is None
    print("[PASS] 1. Config alignment & legacy cast preservation")


def test_line_resolution_and_mismatch_rejection() -> None:
    # Auto-binding when script omits voice/model
    v, m, lock = ga.resolve_locked_line_config("Sari", None, None, "id-id-podcaster-1", "gemini-3.8-flash-lite-tts")
    assert (v, m) == ("Sulafat", "gemini-3.8-flash-tts") and lock is not None
    v2, m2, lock2 = ga.resolve_locked_line_config("Mira", None, None, "id-id-podcaster-1", "gemini-3.8-flash-lite-tts")
    assert (v2, m2) == ("Kore", "gemini-3.8-flash-tts") and lock2 is not None

    # Reject wrong model
    try:
        ga.resolve_locked_line_config("Sari", "Sulafat", "gemini-3.8-flash-lite-tts", "id-id-podcaster-1", "gemini-3.8-flash-lite-tts")
        raise AssertionError("Should reject non-locked model for Sari")
    except RuntimeError as exc:
        assert "VOICE LOCK" in str(exc)

    # Reject wrong voice
    try:
        ga.resolve_locked_line_config("Mira", "Aoede", "gemini-3.8-flash-tts", "id-id-podcaster-1", "gemini-3.8-flash-lite-tts")
        raise AssertionError("Should reject non-locked voice for Mira")
    except RuntimeError as exc:
        assert "VOICE LOCK" in str(exc)

    # Legacy cast keeps requested/default model untouched
    vl, ml, lockl = ga.resolve_locked_line_config("Lole", "id-id-assistant-1", None, "id-id-podcaster-1", "gemini-3.8-flash-lite-tts")
    assert (vl, ml, lockl) == ("id-id-assistant-1", "gemini-3.8-flash-lite-tts", None)
    print("[PASS] 2. Strict auto-binding & mismatch rejection")


def test_key_switch_and_fail_loudly_simulation() -> None:
    dummy_b64 = base64.b64encode(make_dummy_wav_bytes()).decode("ascii")
    calls: list[tuple[int, str, str]] = []

    class FakeClient:
        def __init__(self, key_idx: int, mode: str) -> None:
            self.key_idx = key_idx
            self.mode = mode
            self.interactions = self

        def create(self, *, model: str, input: object, response_format: object, generation_config: dict) -> object:
            voice = generation_config["speech_config"][0]["voice"]
            calls.append((self.key_idx, model, voice))
            if self.mode == "switch_to_key3":
                if self.key_idx == 1:  # Key #2 fails quota
                    raise RuntimeError("429 GenerateRequestsPerDay exhausted")
                return SimpleNamespace(output_audio=SimpleNamespace(data=dummy_b64))
            raise RuntimeError("429 GenerateRequestsPerDay exhausted")

    old_keys = list(ga._API_KEYS)
    old_exhausted = set(ga._EXHAUSTED_KEY_MODELS)
    try:
        ga._API_KEYS = ["FAKE_KEY_1", "FAKE_KEY_2", "FAKE_KEY_3"]
        ga._EXHAUSTED_KEY_MODELS.clear()

        # Case A: Key #2 fails -> cleanly switches to Key #3 keeping exact (Sulafat, gemini-3.8-flash-tts)
        with (
            tempfile.TemporaryDirectory() as tmp,
            tempfile.TemporaryDirectory() as cache_dir,
            patch.object(ga, "make_client", side_effect=lambda k, timeout_ms=85000: FakeClient(k, "switch_to_key3")),
            patch.object(ga, "transcribe_wav", return_value=([{"text": "Halo", "startMs": 50, "endMs": 450}], "Halo")),
        ):
            wav_path, words, _ = ga.synthesize_line(
                client=None,  # type: ignore[arg-type]
                text="Halo, cek simulasi.",
                style="Warm Jakarta woman.",
                voice="Sulafat",
                tmp_dir=tmp,
                tag="sim_sari",
                tts_model="gemini-3.8-flash-tts",
                rpm_delay=0.0,
                line_cache_dir=cache_dir,
                speaker="Sari",
            )
            assert os.path.isfile(wav_path) and words
            assert calls == [
                (1, "gemini-3.8-flash-tts", "Sulafat"),
                (2, "gemini-3.8-flash-tts", "Sulafat"),
            ], f"Unexpected key-switch call trace: {calls}"

            # Verify cache stores voice + tts_model and hits on exact match
            fp_flash, _ = ga.compute_line_cache_fingerprints("Halo, cek simulasi.", "Warm Jakarta woman.", "Sulafat", "gemini-3.8-flash-tts")
            fp_lite, _ = ga.compute_line_cache_fingerprints("Halo, cek simulasi.", "Warm Jakarta woman.", "Sulafat", "gemini-3.8-flash-lite-tts")
            assert fp_flash != fp_lite, "Cache key must separate effective models!"
            meta_path = os.path.join(cache_dir, f"sim_sari_{fp_flash}.json")
            with open(meta_path, "r", encoding="utf-8") as mf:
                meta = json.load(mf)
            assert meta["voice"] == "Sulafat" and meta["tts_model"] == "gemini-3.8-flash-tts"

            # Re-call should hit cache (0 additional API calls)
            prev_len = len(calls)
            ga.synthesize_line(
                client=None,  # type: ignore[arg-type]
                text="Halo, cek simulasi.",
                style="Warm Jakarta woman.",
                voice="Sulafat",
                tmp_dir=tmp,
                tag="sim_sari",
                tts_model="gemini-3.8-flash-tts",
                rpm_delay=0.0,
                line_cache_dir=cache_dir,
                speaker="Sari",
            )
            assert len(calls) == prev_len, "Expected cache hit on identical (voice, model)"

        # Case B: All keys exhausted for Mira (Kore) -> MUST STOP with RuntimeError, NEVER fallback to flash-lite!
        calls.clear()
        ga._EXHAUSTED_KEY_MODELS.clear()
        with (
            tempfile.TemporaryDirectory() as tmp,
            patch.object(ga, "make_client", side_effect=lambda k, timeout_ms=85000: FakeClient(k, "all_fail")),
        ):
            try:
                ga.synthesize_line(
                    client=None,  # type: ignore[arg-type]
                    text="Cek fail loudly.",
                    style="Confident Jakarta woman.",
                    voice="Kore",
                    tmp_dir=tmp,
                    tag="sim_mira_fail",
                    tts_model="gemini-3.8-flash-tts",
                    rpm_delay=0.0,
                    speaker="Mira",
                )
                raise AssertionError("Expected VOICE LOCK BLOCKED RuntimeError when all keys fail")
            except RuntimeError as exc:
                assert "VOICE LOCK BLOCKED" in str(exc), f"Unexpected error: {exc}"
            assert all(m == "gemini-3.8-flash-tts" and v == "Kore" for _, m, v in calls)
            assert [k for k, _, _ in calls] == [1, 2, 0], f"Expected key order [2, 3, 1], got {calls}"
    finally:
        ga._API_KEYS = old_keys
        ga._EXHAUSTED_KEY_MODELS.clear()
        ga._EXHAUSTED_KEY_MODELS.update(old_exhausted)

    print("[PASS] 3. Key-switching simulation, fail-loudly enforcement & model-aware cache")


if __name__ == "__main__":
    test_config_alignment()
    test_line_resolution_and_mismatch_rejection()
    test_key_switch_and_fail_loudly_simulation()
    print("\nALL VOICE LOCK QA CHECKS PASSED (0 API quota consumed).")
