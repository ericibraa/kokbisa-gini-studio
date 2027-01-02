"""Canonical character voice consistency, preflight validation, and style composition.

Single source of truth: src/episodes/kar-voice-canon.json
- Enforces canon voice ID, canon gender, strict model lock, and no-silent-fallback rules
  BEFORE any Gemini TTS API call is made.
- Never guesses gender from a character's name for non-canon/unregistered speakers.
- Keeps legacy approved episodes frozen and isolated from new-production style composition.
"""

from __future__ import annotations

import json
import os
import re
from typing import Any

REPO_ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
VOICE_CANON_PATH = os.path.join(REPO_ROOT, "src", "episodes", "kar-voice-canon.json")
VOICE_MAP_PATH = os.path.join(REPO_ROOT, "src", "episodes", "kar-voices.json")
VOICE_LOCKS_PATH = os.path.join(REPO_ROOT, "src", "episodes", "kar-voice-locks.json")


class VoicePreflightError(RuntimeError):
    """Raised before any TTS API call when canon voice, model, fallback, or gender style checks fail."""


# Strict word-boundary patterns for explicit speaker-gender descriptors in English & Indonesian.
# Carefully avoids substring false positives (e.g. 'man' inside 'nyaman'/'teman'/'human'/'woman').
_FEMALE_CONFLICT_PATTERNS: tuple[re.Pattern[str], ...] = (
    re.compile(r"\b(?:woman|women|female|feminine|perempuan|wanita|cewek|cewe|girl|lady)\b", re.IGNORECASE),
    re.compile(r"\bher\s+(?:voice|tone|pitch|delivery|register|cadence|breath|vocal)\b", re.IGNORECASE),
    re.compile(r"\b(?:soprano|alto)\b", re.IGNORECASE),
)

_MALE_CONFLICT_PATTERNS: tuple[re.Pattern[str], ...] = (
    re.compile(r"\b(?:man|men|male|masculine|laki-laki|laki|pria|cowok|cowo|boy|gentleman)\b", re.IGNORECASE),
    re.compile(r"\bhis\s+(?:voice|tone|pitch|delivery|register|cadence|breath|vocal)\b", re.IGNORECASE),
    re.compile(r"\b(?:baritone|tenor|bass)\b", re.IGNORECASE),
)

# Neutral/unanchored phrases that should not be duplicated when prepending canon gender prefix
_CANON_PREFIX_MARKER_RE = re.compile(r"\(canon\s+[^)]+\)", re.IGNORECASE)


def load_voice_canon(path: str = VOICE_CANON_PATH) -> dict[str, dict[str, Any]]:
    """Load canonical speaker voice & gender registry (single source of truth)."""
    if not os.path.isfile(path):
        return {}
    with open(path, "r", encoding="utf-8") as fh:
        raw = json.load(fh)
    chars = raw.get("characters", {}) if isinstance(raw, dict) else {}
    return chars if isinstance(chars, dict) else {}


def get_canon_speaker_spec(
    speaker: str | None,
    canon: dict[str, dict[str, Any]] | None = None,
) -> tuple[str, dict[str, Any]] | None:
    """Exact speaker lookup in canon registry. Never guesses unknown characters from name."""
    if not speaker:
        return None
    registry = canon if canon is not None else load_voice_canon()
    spec = registry.get(speaker)
    if spec is None:
        return None
    return speaker, spec


def detect_style_gender_conflicts(style: str, canon_gender: str | None) -> list[str]:
    """Return matched tokens in `style` that contradict `canon_gender` ('male' or 'female').

    If `canon_gender` is None/unknown, returns [] (never guesses from name).
    """
    if not style or canon_gender not in ("male", "female"):
        return []
    patterns = _FEMALE_CONFLICT_PATTERNS if canon_gender == "male" else _MALE_CONFLICT_PATTERNS
    hits: list[str] = []
    for pat in patterns:
        for m in pat.finditer(style):
            tok = m.group(0)
            if tok.lower() not in {h.lower() for h in hits}:
                hits.append(tok)
    return hits


def compose_canon_style(
    speaker: str | None,
    acting_style: str,
    canon: dict[str, dict[str, Any]] | None = None,
) -> str:
    """Compose effective TTS style by anchoring canon gender while keeping acting/emotion flexible.

    - For registered canon speakers: validates zero gender conflict, then prepends the canon
      `gender_style_prefix` if not already anchored.
    - For unregistered/new speakers: returns `acting_style` untouched (never guesses gender).
    """
    raw = (acting_style or "").strip()
    entry = get_canon_speaker_spec(speaker, canon=canon)
    if entry is None:
        return raw

    canon_name, spec = entry
    canon_gender = spec.get("gender")
    conflicts = detect_style_gender_conflicts(raw, canon_gender)
    if conflicts:
        raise VoicePreflightError(
            f"[PREFLIGHT GENDER CONFLICT] Speaker '{canon_name}' is canon '{canon_gender}', "
            f"but style prompt contains conflicting gender cue(s) {conflicts}: {raw!r}"
        )

    prefix = str(spec.get("gender_style_prefix") or "").strip()
    if not prefix:
        return raw
    if not raw:
        return prefix
    if raw.lower().startswith(prefix.lower()) or _CANON_PREFIX_MARKER_RE.search(raw):
        return raw
    return f"{prefix} {raw}"


def validate_line_preflight(
    *,
    tag: str,
    speaker: str | None,
    requested_voice: str | None,
    requested_model: str | None,
    style: str,
    default_voice: str,
    default_model: str,
    allow_voice_fallback: bool = False,
    allow_model_fallback: bool = False,
    canon: dict[str, dict[str, Any]] | None = None,
) -> tuple[str, str, str, list[str]]:
    """Validate a single line before any TTS API call.

    Returns `(effective_voice, effective_model, effective_style, errors)`.
    """
    registry = canon if canon is not None else load_voice_canon()
    errors: list[str] = []

    entry = get_canon_speaker_spec(speaker, canon=registry)
    effective_voice = requested_voice or (str(entry[1]["voice"]) if entry else default_voice)
    strict_model = str(entry[1]["strict_model_lock"]) if (entry and entry[1].get("strict_model_lock")) else None
    effective_model = requested_model or strict_model or default_model

    if entry is not None:
        canon_name, spec = entry
        canon_voice = str(spec["voice"])
        canon_gender = spec.get("gender")

        # 1. Canon voice ID match
        if requested_voice and requested_voice != canon_voice:
            errors.append(
                f"{tag}: [PREFLIGHT VOICE MISMATCH] Speaker '{canon_name}' requires canon voice='{canon_voice}', "
                f"got voice='{requested_voice}'."
            )

        # 2. Strict model lock match (e.g. Sari/Mira -> gemini-3.8-flash-tts)
        if strict_model and requested_model and requested_model != strict_model:
            errors.append(
                f"{tag}: [PREFLIGHT MODEL LOCK] Speaker '{canon_name}' ({canon_voice}) is locked to "
                f"tts_model='{strict_model}', got '{requested_model}'."
            )

        # 3. No silent fallback/clone for canon speakers when disallowed by canon policy
        if allow_voice_fallback and not spec.get("allow_voice_fallback", False):
            errors.append(
                f"{tag}: [PREFLIGHT FALLBACK FORBIDDEN] Silent voice fallback/cloning is disabled for "
                f"canon speaker '{canon_name}' ({canon_voice})."
            )
        if allow_model_fallback and not spec.get("allow_model_fallback", False):
            errors.append(
                f"{tag}: [PREFLIGHT FALLBACK FORBIDDEN] Silent model fallback is disabled for "
                f"canon speaker '{canon_name}' ({canon_voice})."
            )

        # 4. Gender consistency between style prompt and canon gender
        conflicts = detect_style_gender_conflicts(style, canon_gender)
        if conflicts:
            errors.append(
                f"{tag}: [PREFLIGHT GENDER CONFLICT] Speaker '{canon_name}' is canon '{canon_gender}', "
                f"but style contains conflicting cue(s) {conflicts}."
            )

    # Also catch raw voice ID belonging to a strict-locked canon speaker under a mismatched alias
    if entry is None and requested_voice:
        for canon_name, spec in registry.items():
            if spec.get("voice") == requested_voice and spec.get("strict_model_lock"):
                strict_m = str(spec["strict_model_lock"])
                if requested_model and requested_model != strict_m:
                    errors.append(
                        f"{tag}: [PREFLIGHT MODEL LOCK] Voice '{requested_voice}' (locked to '{canon_name}') "
                        f"requires tts_model='{strict_m}', got '{requested_model}'."
                    )
                if allow_voice_fallback and not spec.get("allow_voice_fallback", False):
                    errors.append(
                        f"{tag}: [PREFLIGHT FALLBACK FORBIDDEN] Voice fallback is disabled for '{requested_voice}'."
                    )
                if allow_model_fallback and not spec.get("allow_model_fallback", False):
                    errors.append(
                        f"{tag}: [PREFLIGHT FALLBACK FORBIDDEN] Model fallback is disabled for '{requested_voice}'."
                    )

    effective_style = style.strip()
    if not errors:
        effective_style = compose_canon_style(speaker, style, canon=registry)

    return effective_voice, effective_model, effective_style, errors


def preflight_validate_scenes(
    scenes: list[dict[str, Any]],
    *,
    default_voice: str,
    default_model: str,
    allow_voice_fallback: bool = False,
    allow_model_fallback: bool = False,
    canon: dict[str, dict[str, Any]] | None = None,
) -> list[dict[str, Any]]:
    """Run full preflight validation across all scenes before any Gemini API call.

    Raises `VoicePreflightError` summarizing every detected violation if any check fails.
    Returns a summary list of validated lines when all checks pass.
    """
    registry = canon if canon is not None else load_voice_canon()
    all_errors: list[str] = []
    validated: list[dict[str, Any]] = []

    for scene in scenes:
        if scene.get("silent"):
            continue
        sid = str(scene.get("id", "<unknown-scene>"))
        lines = scene.get("lines")
        if not lines:
            lines = [
                {
                    "speaker": scene.get("speaker", "Narator"),
                    "voice": scene.get("voice"),
                    "tts_model": scene.get("tts_model"),
                    "style": scene.get("style", ""),
                    "text": scene.get("text", ""),
                }
            ]
        for idx, line in enumerate(lines):
            tag = f"{sid}_L{idx}"
            speaker = line.get("speaker")
            eff_voice, eff_model, eff_style, line_errors = validate_line_preflight(
                tag=tag,
                speaker=speaker,
                requested_voice=line.get("voice"),
                requested_model=line.get("tts_model"),
                style=str(line.get("style", "")),
                default_voice=default_voice,
                default_model=default_model,
                allow_voice_fallback=allow_voice_fallback,
                allow_model_fallback=allow_model_fallback,
                canon=registry,
            )
            all_errors.extend(line_errors)
            validated.append(
                {
                    "tag": tag,
                    "speaker": speaker,
                    "voice": eff_voice,
                    "tts_model": eff_model,
                    "effective_style": eff_style,
                }
            )

    if all_errors:
        joined = "\n  - ".join(all_errors)
        raise VoicePreflightError(
            f"[VOICE PREFLIGHT FAILED] Found {len(all_errors)} violation(s); aborting before any TTS API call:\n  - {joined}"
        )

    return validated


def validate_config_files_alignment(
    canon_path: str = VOICE_CANON_PATH,
    voices_path: str = VOICE_MAP_PATH,
    locks_path: str = VOICE_LOCKS_PATH,
) -> list[str]:
    """Verify kar-voice-canon.json, kar-voices.json, and kar-voice-locks.json have zero drift."""
    errors: list[str] = []
    canon = load_voice_canon(canon_path)
    with open(voices_path, "r", encoding="utf-8") as fh:
        voices_map = json.load(fh)
    with open(locks_path, "r", encoding="utf-8") as fh:
        locks_raw = json.load(fh)
    locks = locks_raw.get("locks", {}) if isinstance(locks_raw, dict) else {}

    # Every speaker in kar-voices.json must exist in canon with identical voice ID
    for spk, vid in voices_map.items():
        if spk not in canon:
            errors.append(f"Speaker '{spk}' in kar-voices.json is missing from kar-voice-canon.json")
        elif canon[spk].get("voice") != vid:
            errors.append(
                f"Voice mismatch for '{spk}': kar-voices.json='{vid}' vs kar-voice-canon.json='{canon[spk].get('voice')}'"
            )

    # Every speaker in canon must exist in kar-voices.json with valid gender
    for spk, spec in canon.items():
        if voices_map.get(spk) != spec.get("voice"):
            errors.append(
                f"Speaker '{spk}' voice='{spec.get('voice')}' in kar-voice-canon.json does not match kar-voices.json='{voices_map.get(spk)}'"
            )
        if spec.get("gender") not in ("male", "female"):
            errors.append(f"Canon speaker '{spk}' has invalid gender={spec.get('gender')!r}")

    # Every strict lock in kar-voice-locks.json must match canon
    for spk, lock_spec in locks.items():
        c_spec = canon.get(spk)
        if c_spec is None:
            errors.append(f"Locked speaker '{spk}' in kar-voice-locks.json is missing from kar-voice-canon.json")
            continue
        if c_spec.get("voice") != lock_spec.get("voice"):
            errors.append(f"Lock voice mismatch for '{spk}'")
        if c_spec.get("strict_model_lock") != lock_spec.get("effective_model"):
            errors.append(f"Lock effective_model mismatch for '{spk}'")
        if lock_spec.get("gender") and c_spec.get("gender") != lock_spec.get("gender"):
            errors.append(f"Lock gender mismatch for '{spk}'")
        for flag in ("allow_model_fallback", "allow_voice_fallback", "allow_voice_clone"):
            if lock_spec.get(flag) is not False or c_spec.get(flag) is not False:
                errors.append(f"Locked speaker '{spk}' must keep {flag}=false")

    return errors
