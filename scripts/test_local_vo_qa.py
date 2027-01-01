"""Offline tests for the QA timing contract. No model or Gemini client needed."""

import json
import unittest
from pathlib import Path

from local_vo_qa import SAMPLES, scene


class ScratchTiming(unittest.TestCase):
    def setUp(self):
        self.words = [
            {"text": token, "startMs": i * 130, "endMs": i * 130 + 120, "confidence": 0.75}
            for i, token in enumerate(SAMPLES["netral"][0].split())
        ]

    def test_scene_contract(self):
        root = Path(__file__).resolve().parents[1]
        fixture = root / "src/episodes/dunia-ijal-mulai-dari-nol-p1/timing.json"
        reference = json.loads(fixture.read_text())["scenes"][0]
        s = scene("netral", self.words, [0.6] * 31, 1.01)
        self.assertEqual(set(s), set(reference))
        for field in ["captions", "speakerTurns"]:
            self.assertEqual(set(s[field][0]), set(reference[field][0]))
        self.assertEqual("".join(c["text"] for c in s["captions"]), SAMPLES["netral"][0])
        self.assertEqual(s["captions"][0]["startMs"], 0)
        turn = s["speakerTurns"][0]
        self.assertEqual((turn["startFrame"], turn["endFrame"]), (8, 39))
        self.assertEqual(s["mouthEnvelopeBySpeaker"]["Scratch"], [0] * 8 + [0.6] * 31 + [0] * 16)

    def test_reject_bad_alignment(self):
        for words in [
            self.words[:-1],
            [dict(self.words[0], endMs=0), *self.words[1:]],
            [dict(self.words[0], endMs=201), *self.words[1:]],
            [*self.words[:-1], dict(self.words[-1], endMs=1050)],
        ]:
            with self.assertRaises(ValueError):
                scene("netral", words, [0.2] * 30, 1)

    def test_reject_silent_or_short_envelope(self):
        for env in [[0] * 30, [1] * 29]:
            with self.assertRaises(ValueError):
                scene("netral", self.words, env, 1)


if __name__ == "__main__":
    unittest.main()
