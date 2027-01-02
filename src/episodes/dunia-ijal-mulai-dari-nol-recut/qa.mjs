import assert from "node:assert/strict";
import { log } from "node:console";
import { readFileSync } from "node:fs";
import { URL } from "node:url";
import { createHash } from "node:crypto";
const read = (path) => readFileSync(new URL(path, import.meta.url));
const json = (path) => JSON.parse(read(path));
const hash = (path) => createHash("sha256").update(read(path)).digest("hex");
const clips = json("edit.json");
const sources = ["full", "p1", "p2"].map((name, i) => {
  const folder = "../dunia-ijal-mulai-dari-nol-" + name + "/";
  const data = json(folder + "timing.json");
  assert.equal(data.fps, 30);
  if (i !== 1) {
    const m = json(folder + "vo_manifest.json");
    for (const key of ["script", "timing"])
      assert.equal(hash(folder + key + ".json"), m[key + "_sha256"]);
    for (const a of m.audio_files)
      assert.equal(hash("../../../" + a.file), a.sha256);
  }
  return data;
});
for (const asset of [
  "episodes/dunia-ijal-mulai-dari-nol-p1/audio/sfx_laugh_ijal.mp3",
  "shared/foley/birds-0.wav",
  "shared/foley/night-0.wav",
  "episodes/dunia-ijal-mulai-dari-nol-p1/sfx/foley-premium.wav",
  "episodes/dunia-ijal-mulai-dari-nol-p2/sfx/astra.wav",
])
  assert(read("../../../public/" + asset).length > 44);
let duration = 0,
  turns = 0;
const last = [0, 0, 0];
assert.deepEqual(
  clips.slice(0, 2).map((c) => c.part),
  [1, 0],
);
assert.equal(clips[1].end, sources[0].totalDurationInFrames);
for (const { part, start, end, name } of clips) {
  if (part === 3) {
    assert.equal(start, 0);
    assert.equal(end, 54);
    duration += end;
    continue;
  }
  const data = sources[part];
  assert(
    start >= last[part] && end > start && end <= data.totalDurationInFrames,
    name,
  );
  last[part] = end;
  let offset = 0;
  for (const s of data.scenes) {
    const vo = offset + s.voDelayFrames;
    if (s.audioFile && start < vo + s.voDurationFrames && end > vo)
      assert(read("../../../public/" + s.audioFile).length > 0);
    for (const t of s.speakerTurns) {
      const a = offset + t.startFrame,
        b = offset + t.endFrame;
      if (a >= start && b <= end) turns++;
      else assert(b <= start || a >= end, name);
    }
    for (const word of s.captions) {
      const a = vo + word.startMs * 0.03,
        b = vo + word.endMs * 0.03;
      for (const cut of [start, end])
        assert(!(a < cut && cut < b), name + " " + word.text);
    }
    offset += s.durationInFrames;
  }
  duration += end - start;
}
assert(clips.some((c) => c.part === 2 && c.start <= 2256 && c.end >= 2463));
assert.equal(clips[2].start, 805);
assert(clips[2].end >= 1622);
assert.equal(clips[clips.findIndex((c) => c.part === 2) - 1].part, 3);
assert.equal(last[2], sources[2].totalDurationInFrames);
assert(duration <= 3900 && duration >= 2700);
log({ duration, seconds: duration / 30, turns, clips: clips.length });
