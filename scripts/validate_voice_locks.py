"""Offline validation, preflight guard, and key-switching simulation for canonical TTS voices.

Covers:
1. Single-source-of-truth alignment across kar-voice-canon.json, kar-voices.json, and kar-voice-locks.json.
2. Positive & negative preflight tests (including Lole with 'woman', female cast with 'male',
   voice/model mismatch, forbidden silent fallback, word-boundary safety, and no name-based guessing).
3. Automatic canon gender style composition while preserving flexible acting/emotion/intonation.
4. Key-switching, fail-loudly enforcement (no silent fallback), and model/style-aware cache checks.

Runs 100% offline with ZERO real Gemini API calls / ZERO TTS quota consumption.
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
import voice_consistency as vc  # noqa: E402


def make_dummy_wav_bytes(duration_sec: float = 0.6, sr: int = 24000) -> bytes:
    buf = io.BytesIO()
    with wave.open(buf, "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(b"\x00\x01" * int(sr * duration_sec))
    return buf.getvalue()


def test_single_source_of_truth_alignment() -> None:
    drift = vc.validate_config_files_alignment()
    assert not drift, f"Voice config drift detected: {drift}"

    canon = vc.load_voice_canon()
    with open(os.path.join(REPO, "src", "episodes", "kar-voices.json"), "r", encoding="utf-8") as fh:
        voices = json.load(fh)
    locks = ga.load_voice_locks()

    # Core canon assertions (explicitly verified, never guessed from name)
    assert canon["Lole"]["voice"] == "id-id-assistant-1"
    assert canon["Lole"]["gender"] == "male"
    assert canon["Sari"]["voice"] == "Sulafat"
    assert canon["Sari"]["gender"] == "female"
    assert canon["Sari"]["strict_model_lock"] == "gemini-3.8-flash-tts"
    assert canon["Mira"]["voice"] == "Kore"
    assert canon["Mira"]["gender"] == "female"
    assert canon["Mira"]["strict_model_lock"] == "gemini-3.8-flash-tts"
    assert canon["Bu Sinta"]["gender"] == "female"
    for male_spk in ("Narator", "Lole", "Ijal", "Raka", "Mas Dimas", "Pak Hendra", "Direktur", "Klien"):
        assert canon[male_spk]["gender"] == "male", f"Expected {male_spk} canon gender='male'"

    assert voices["Sari"] == "Sulafat" and locks["Sari"]["gender"] == "female"
    assert voices["Mira"] == "Kore" and locks["Mira"]["gender"] == "female"
    for spk in ("Sari", "Mira"):
        assert locks[spk]["effective_model"] == "gemini-3.8-flash-tts"
        assert locks[spk]["allow_model_fallback"] is False
        assert locks[spk]["allow_voice_fallback"] is False
        assert locks[spk]["allow_voice_clone"] is False

    # Legacy cast untouched in kar-voices.json and NOT added to strict Sari/Mira lock file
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
    print("[PASS] 1. Single source of truth alignment (kar-voice-canon/voices/locks)")


def test_preflight_negative_cases_zero_api_calls() -> None:
    canon = vc.load_voice_canon()

    # 2a. CRITICAL REGRESSION CASE: Lole with 'woman' / 'female' / 'perempuan' / 'her voice'
    for bad_style in (
        "Young adult Indonesian woman speaking fluent everyday Jakarta Indonesian. Quiet disbelief.",
        "Bright female voice with dry comedic timing.",
        "Suara perempuan santai dengan jeda tipis.",
        "Warm smile in her voice while joking with friends.",
    ):
        scenes = [
            {
                "id": "s01_bad_lole",
                "lines": [
                    {
                        "speaker": "Lole",
                        "voice": "id-id-assistant-1",
                        "tts_model": "gemini-3.8-flash-tts",
                        "style": bad_style,
                        "text": "Gua nasi telur aja, Bu.",
                    }
                ],
            }
        ]
        try:
            vc.preflight_validate_scenes(
                scenes,
                default_voice="id-id-podcaster-1",
                default_model="gemini-3.8-flash-tts",
                canon=canon,
            )
            raise AssertionError(f"Expected preflight failure for Lole style: {bad_style!r}")
        except vc.VoicePreflightError as exc:
            assert "PREFLIGHT GENDER CONFLICT" in str(exc) and "Lole" in str(exc)

    # 2b. Female canon cast (Sari/Mira/Bu Sinta) with male descriptors -> blocked
    for spk, vid in (("Sari", "Sulafat"), ("Mira", "Kore"), ("Bu Sinta", "voice_hrda1aespbf7")):
        scenes = [
            {
                "id": f"s01_bad_{spk}",
                "lines": [
                    {
                        "speaker": spk,
                        "voice": vid,
                        "tts_model": "gemini-3.8-flash-tts",
                        "style": "Deep Indonesian male baritone speaking calmly.",
                        "text": "Bentar, kita cek dulu.",
                    }
                ],
            }
        ]
        try:
            vc.preflight_validate_scenes(
                scenes,
                default_voice="id-id-podcaster-1",
                default_model="gemini-3.8-flash-tts",
                canon=canon,
            )
            raise AssertionError(f"Expected gender conflict for {spk}")
        except vc.VoicePreflightError as exc:
            assert "PREFLIGHT GENDER CONFLICT" in str(exc)

    # 2c. Voice ID mismatch vs canon -> blocked
    try:
        vc.preflight_validate_scenes(
            [
                {
                    "id": "s02_voice_mismatch",
                    "lines": [
                        {
                            "speaker": "Lole",
                            "voice": "Sulafat",
                            "tts_model": "gemini-3.8-flash-tts",
                            "style": "Dry humorous deadpan delivery.",
                            "text": "Santai aja.",
                        }
                    ],
                }
            ],
            default_voice="id-id-podcaster-1",
            default_model="gemini-3.8-flash-tts",
            canon=canon,
        )
        raise AssertionError("Expected voice mismatch rejection for Lole")
    except vc.VoicePreflightError as exc:
        assert "PREFLIGHT VOICE MISMATCH" in str(exc)

    # 2d. Strict model lock mismatch for Sari/Mira -> blocked
    for spk, vid in (("Sari", "Sulafat"), ("Mira", "Kore")):
        try:
            vc.preflight_validate_scenes(
                [
                    {
                        "id": "s03_model_mismatch",
                        "lines": [
                            {
                                "speaker": spk,
                                "voice": vid,
                                "tts_model": "gemini-3.8-flash-lite-tts",
                                "style": "Friendly conversational tone.",
                                "text": "Halo.",
                            }
                        ],
                    }
                ],
                default_voice="id-id-podcaster-1",
                default_model="gemini-3.8-flash-lite-tts",
                canon=canon,
            )
            raise AssertionError(f"Expected strict model lock rejection for {spk}")
        except vc.VoicePreflightError as exc:
            assert "PREFLIGHT MODEL LOCK" in str(exc)

    # 2e. Silent fallback forbidden for canon cast -> blocked
    try:
        vc.preflight_validate_scenes(
            [
                {
                    "id": "s04_fallback_forbidden",
                    "lines": [
                        {
                            "speaker": "Ijal",
                            "voice": "voice_8mhh7inxn16e",
                            "tts_model": "gemini-3.8-flash-tts",
                            "style": "Warm friendly conversational tone.",
                            "text": "Santai aja, Rak.",
                        }
                    ],
                }
            ],
            default_voice="id-id-podcaster-1",
            default_model="gemini-3.8-flash-tts",
            allow_voice_fallback=True,
            canon=canon,
        )
        raise AssertionError("Expected silent fallback rejection for canon cast")
    except vc.VoicePreflightError as exc:
        assert "PREFLIGHT FALLBACK FORBIDDEN" in str(exc)

    # 2f. End-to-end synthesize_line guard: Lole with 'woman' MUST stop BEFORE make_client is ever called!
    with (
        tempfile.TemporaryDirectory() as tmp,
        patch.object(ga, "make_client", side_effect=AssertionError("API must NEVER be called on preflight failure!")),
    ):
        try:
            ga.synthesize_line(
                client=None,  # type: ignore[arg-type]
                text="Gua nasi telur aja, Bu.",
                style="Young adult Indonesian woman speaking casually.",
                voice="id-id-assistant-1",
                tmp_dir=tmp,
                tag="neg_lole_woman",
                tts_model="gemini-3.8-flash-tts",
                rpm_delay=0.0,
                speaker="Lole",
            )
            raise AssertionError("synthesize_line should fail preflight before any API call")
        except vc.VoicePreflightError as exc:
            assert "PREFLIGHT GENDER CONFLICT" in str(exc)

    print("[PASS] 2. Negative preflight cases (Lole='woman', mismatches, forbidden fallbacks; 0 API calls)")


def test_positive_canon_composition_and_no_name_guessing() -> None:
    canon = vc.load_voice_canon()

    # 3a. Flexible acting styles pass & auto-compose canon gender prefix (idempotent)
    lole_acting = "Dry comedic timing, slight pause before the punchline, playful everyday Jakarta cadence."
    composed_lole = vc.compose_canon_style("Lole", lole_acting, canon=canon)
    assert composed_lole.startswith("Young adult Indonesian male voice (canon Lole).")
    assert lole_acting in composed_lole
    assert vc.compose_canon_style("Lole", composed_lole, canon=canon) == composed_lole  # idempotent

    # 3b. Word-boundary safety: substrings like 'nyaman'/'teman'/'human'/'manner' must NOT false-positive
    sari_acting = "Suasana nyaman ngobrol santai dengan teman, human warmth and polite manner."
    composed_sari = vc.compose_canon_style("Sari", sari_acting, canon=canon)
    assert composed_sari.startswith("Warm, gentle young adult Indonesian female voice (canon Sari).")
    assert sari_acting in composed_sari

    # 3c. Male speaker referring to a female friend ('looking at her') must NOT false-positive
    raka_acting = "Quietly nervous while looking at her across the table, honest and sincere."
    composed_raka = vc.compose_canon_style("Raka", raka_acting, canon=canon)
    assert composed_raka.startswith("Young adult Indonesian male voice (canon Raka).")

    # 3d. Unknown / non-canon characters MUST NOT have gender guessed from their name!
    for unknown_spk in ("Bu Narti", "Pak Wawan", "Ardi", "Kasir Warung"):
        assert vc.get_canon_speaker_spec(unknown_spk, canon=canon) is None
        acting = "Friendly warung seller calling out orders briskly."
        assert vc.compose_canon_style(unknown_spk, acting, canon=canon) == acting

    # 3e. Full multi-speaker positive preflight check (Lole + Sari + Mira + Narator + unknown extra)
    good_scenes = [
        {
            "id": "s01_positive",
            "lines": [
                {
                    "speaker": "Narator",
                    "voice": "id-id-podcaster-1",
                    "tts_model": "gemini-3.8-flash-tts",
                    "style": "Playful slice-of-life observation, dry comedic beat.",
                    "text": "Siang itu mereka makan bareng.",
                },
                {
                    "speaker": "Lole",
                    "voice": "id-id-assistant-1",
                    "tts_model": "gemini-3.8-flash-tts",
                    "style": "Easygoing, dry humor, natural Jakarta rhythm.",
                    "text": "Gua nasi telur aja.",
                },
                {
                    "speaker": "Sari",
                    "voice": "Sulafat",
                    "tts_model": "gemini-3.8-flash-tts",
                    "style": "Calm, warm, reassuring tone while sliding the receipt.",
                    "text": "Bentar, kita cek dulu.",
                },
                {
                    "speaker": "Mira",
                    "voice": "Kore",
                    "tts_model": "gemini-3.8-flash-tts",
                    "style": "Snappy, cheerful, spontaneous realization.",
                    "text": "Oh iya, bener juga!",
                },
                {
                    "speaker": "Kasir Warung",
                    "voice": "id-id-podcaster-2",
                    "tts_model": "gemini-3.8-flash-lite-tts",
                    "style": "Brisk friendly neighborhood cashier.",
                    "text": "Totalnya seratus delapan puluh ya.",
                },
            ],
        }
    ]
    summary = vc.preflight_validate_scenes(
        good_scenes,
        default_voice="id-id-podcaster-1",
        default_model="gemini-3.8-flash-lite-tts",
        canon=canon,
    )
    assert len(summary) == 5
    assert "(canon Lole)" in summary[1]["effective_style"]
    assert "(canon Sari)" in summary[2]["effective_style"]
    assert "(canon Mira)" in summary[3]["effective_style"]
    assert summary[4]["effective_style"] == "Brisk friendly neighborhood cashier."  # untouched, not guessed

    print("[PASS] 3. Positive canon style composition, word-boundary safety & no name-based guessing")


def test_key_switch_and_fail_loudly_simulation() -> None:
    dummy_b64 = base64.b64encode(make_dummy_wav_bytes()).decode("ascii")
    calls: list[tuple[int, str, str, str]] = []

    class FakeClient:
        def __init__(self, key_idx: int, mode: str) -> None:
            self.key_idx = key_idx
            self.mode = mode
            self.interactions = self

        def create(self, *, model: str, input: object, response_format: object, generation_config: dict) -> object:
            voice = generation_config["speech_config"][0]["voice"]
            sent_style = input[0]["content"][0]["annotations"][0]["style"]  # type: ignore[index]
            calls.append((self.key_idx, model, voice, sent_style))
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

        # Case A: Key #2 fails -> switches to Key #3 keeping exact (Sulafat, gemini-3.8-flash-tts)
        # AND verifying composed canon gender style is what actually reaches the TTS API!
        with (
            tempfile.TemporaryDirectory() as tmp,
            tempfile.TemporaryDirectory() as cache_dir,
            patch.object(ga, "make_client", side_effect=lambda k, timeout_ms=85000: FakeClient(k, "switch_to_key3")),
            patch.object(ga, "transcribe_wav", return_value=([{"text": "Halo", "startMs": 50, "endMs": 450}], "Halo")),
        ):
            raw_style = "Warm, unhurried reassurance."
            expected_style = vc.compose_canon_style("Sari", raw_style)
            wav_path, words, _ = ga.synthesize_line(
                client=None,  # type: ignore[arg-type]
                text="Halo, cek simulasi.",
                style=raw_style,
                voice="Sulafat",
                tmp_dir=tmp,
                tag="sim_sari",
                tts_model="gemini-3.8-flash-tts",
                rpm_delay=0.0,
                line_cache_dir=cache_dir,
                speaker="Sari",
            )
            assert os.path.isfile(wav_path) and words
            assert [(k, m, v) for k, m, v, _ in calls] == [
                (1, "gemini-3.8-flash-tts", "Sulafat"),
                (2, "gemini-3.8-flash-tts", "Sulafat"),
            ], f"Unexpected key-switch call trace: {calls}"
            assert all(st == expected_style for _, _, _, st in calls), "TTS API must receive canon-composed style"

            # Verify cache stores effective_style + voice + tts_model and hits on identical call
            fp_flash, _ = ga.compute_line_cache_fingerprints("Halo, cek simulasi.", expected_style, "Sulafat", "gemini-3.8-flash-tts")
            fp_lite, _ = ga.compute_line_cache_fingerprints("Halo, cek simulasi.", expected_style, "Sulafat", "gemini-3.8-flash-lite-tts")
            assert fp_flash != fp_lite, "Cache key must separate effective models!"
            meta_path = os.path.join(cache_dir, f"sim_sari_{fp_flash}.json")
            with open(meta_path, "r", encoding="utf-8") as mf:
                meta = json.load(mf)
            assert meta["voice"] == "Sulafat" and meta["tts_model"] == "gemini-3.8-flash-tts"
            assert meta["effective_style"] == expected_style

            prev_len = len(calls)
            ga.synthesize_line(
                client=None,  # type: ignore[arg-type]
                text="Halo, cek simulasi.",
                style=raw_style,
                voice="Sulafat",
                tmp_dir=tmp,
                tag="sim_sari",
                tts_model="gemini-3.8-flash-tts",
                rpm_delay=0.0,
                line_cache_dir=cache_dir,
                speaker="Sari",
            )
            assert len(calls) == prev_len, "Expected cache hit on identical (voice, model, style)"

        # Case B: All keys exhausted for Mira (Kore) & canon Lole -> MUST STOP loudly, NEVER fallback to flash-lite!
        for spk, vid, acting in (
            ("Mira", "Kore", "Confident playful cadence."),
            ("Lole", "id-id-assistant-1", "Dry comedic punchline."),
        ):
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
                        style=acting,
                        voice=vid,
                        tmp_dir=tmp,
                        tag=f"sim_{spk.lower()}_fail",
                        tts_model="gemini-3.8-flash-tts",
                        rpm_delay=0.0,
                        speaker=spk,
                    )
                    raise AssertionError(f"Expected VOICE LOCK BLOCKED RuntimeError for {spk}")
                except RuntimeError as exc:
                    assert "VOICE LOCK BLOCKED" in str(exc), f"Unexpected error: {exc}"
                assert all(m == "gemini-3.8-flash-tts" and v == vid for _, m, v, _ in calls)
                assert [k for k, _, _, _ in calls] == [1, 2, 0], f"Expected key order [2, 3, 1], got {calls}"
    finally:
        ga._API_KEYS = old_keys
        ga._EXHAUSTED_KEY_MODELS.clear()
        ga._EXHAUSTED_KEY_MODELS.update(old_exhausted)

    print("[PASS] 4. Key-switching, canon style delivery, fail-loudly (no silent fallback) & cache")


if __name__ == "__main__":
    test_single_source_of_truth_alignment()
    test_preflight_negative_cases_zero_api_calls()
    test_positive_canon_composition_and_no_name_guessing()
    test_key_switch_and_fail_loudly_simulation()
    print("\nALL CHARACTER VOICE CONSISTENCY & LOCK QA CHECKS PASSED (0 API quota consumed).")
