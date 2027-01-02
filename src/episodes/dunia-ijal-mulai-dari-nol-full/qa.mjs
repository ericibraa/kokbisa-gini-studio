import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath, URL } from "node:url";
import { log } from "node:console";
import { createHash } from "node:crypto";
const here = fileURLToPath(new URL("./", import.meta.url));
const root = fileURLToPath(new URL("../../../", import.meta.url));
const load = (file) => JSON.parse(readFileSync(file, "utf8"));
const clips = load(join(here, "edit.json"));
const timings = [1, 2].map((part) =>
  load(join(here, "../dunia-ijal-mulai-dari-nol-p" + part, "timing.json")),
);
const intro = load(join(here, "timing.json"));
assert(intro.fps === 30 && intro.scenes.length === 1);
assert(intro.scenes[0].speakerTurns[0].speaker === "Narator");
assert(existsSync(join(root, "public", intro.scenes[0].audioFile)));
const manifest = load(join(here, "vo_manifest.json"));
assert(manifest.no_voice_or_model_fallback === true);
const hash = (file) =>
  createHash("sha256").update(readFileSync(file)).digest("hex");
assert(hash(join(here, "script.json")) === manifest.script_sha256);
assert(hash(join(here, "timing.json")) === manifest.timing_sha256);
assert(
  hash(join(root, manifest.audio_files[0].file)) ===
    manifest.audio_files[0].sha256,
);

let duration = intro.totalDurationInFrames,
  turns = 1;
const last = [0, 0];
for (const clip of clips) {
  const timing = timings[clip.part - 1];
  assert(timing.fps === 30);
  assert(
    clip.start >= last[clip.part - 1] &&
      clip.end > clip.start &&
      clip.end <= timing.totalDurationInFrames,
  );
  last[clip.part - 1] = clip.end;
  let cursor = 0;
  for (const scene of timing.scenes) {
    for (const t of scene.speakerTurns) {
      const a = cursor + t.startFrame,
        b = cursor + t.endFrame;
      for (const boundary of [clip.start, clip.end]) {
        assert(
          !(a < boundary && boundary < b),
          "Cut inside speaker turn: " + clip.name,
        );
      }
      if (clip.start <= a && b <= clip.end) {
        assert(existsSync(join(root, "public", scene.audioFile)), "Missing VO");
        turns++;
      }
    }
    cursor += scene.durationInFrames;
  }
  duration += clip.end - clip.start;
}
assert(
  duration >= 2700 && duration <= 3600,
  "Duration outside editorial range",
);
assert(clips[0].part === 1 && clips.at(-1).part === 2);
log(
  JSON.stringify({
    duration,
    seconds: duration / 30,
    clips: clips.length,
    completeTurns: turns,
    sourceVoiceFiles: "present",
    splitTurns: 0,
  }),
);
