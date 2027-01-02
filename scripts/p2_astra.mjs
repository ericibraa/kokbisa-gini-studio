import assert from "node:assert/strict";
import { registerHooks } from "node:module";
const hook = registerHooks({
  resolve(id, ctx, next) {
    return next(
      id.startsWith(".") && !id.endsWith(".ts") && ctx.parentURL.endsWith(".ts")
        ? id + ".ts"
        : id,
      ctx,
    );
  },
});
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { mix, ambience, landings } from "./foley.mjs";
const slug = "dunia-ijal-mulai-dari-nol-p2",
  base = "src/episodes/" + slug + "/";
const { taps, staging, laptopX, lid } = await import(
  "../" + base + "blocking.ts"
);
const { shots } = await import("../" + base + "shots.ts");
hook.deregister();
const read = (k) => JSON.parse(readFileSync(base + k + ".json"));
const manifest = read("vo_manifest"),
  timing = read("timing");
const verify = (file, hash) =>
  assert.equal(
    createHash("sha256").update(readFileSync(file)).digest("hex"),
    hash,
  );
for (const k of ["script", "timing"])
  verify(base + k + ".json", manifest[k + "_sha256"]);
assert.equal(manifest.silent_voice_fallback_used, false);
assert.equal(manifest.audio_files.length, timing.scenes.length);
assert.equal(manifest.fps, 30);
assert.equal(timing.fps, 30);
const dialogue = [];
let frames = 0;
for (const [i, s] of timing.scenes.entries()) {
  const a = manifest.audio_files[i];
  verify(a.file, a.sha256);
  assert.equal(a.file, "public/" + s.audioFile);
  assert.equal(a.scene_id, s.id);
  assert.ok(s.voDelayFrames + s.voDurationFrames <= s.durationInFrames);
  for (const c of s.captions) {
    assert.ok(c.endMs > c.startMs && c.startMs >= 0);
    assert.ok(c.endMs * 0.03 <= s.voDurationFrames + 1);
  }
  for (const t of s.speakerTurns) {
    assert.ok(
      t.endFrame <= s.durationInFrames && t.startFrame >= s.voDelayFrames,
    );
    assert.equal(
      s.mouthEnvelopeBySpeaker[t.speaker].length,
      s.durationInFrames,
    );
    assert.ok(
      s.mouthEnvelopeBySpeaker[t.speaker]
        .slice(t.startFrame, t.endFrame)
        .some((x) => x > 0.1),
    );
    dialogue.push([frames + t.startFrame, frames + t.endFrame]);
  }
  frames += s.durationInFrames;
}
assert.equal(frames, 3324);
const contacts = landings(staging, 1, 174);
assert.deepEqual(contacts, [9, 18, 27, 36, 45, 52, 60, 67, 161, 174]);
assert.equal(lid(3034), 1);
assert.equal(staging(92).red[1], 0.785);
assert.equal(staging(106).teal[1], 0.785);
assert.equal(staging(3142).teal[1], 0.785);
let prev = [];
for (let f = 0; f < frames; f++) {
  const { feet, walk, origin, teal, red, jug } = staging(f);
  const list = shots(f);
  assert.ok(
    list[0].start === 0 &&
      list.every((s, i) => !i || s.start > list[i - 1].start),
  );
  for (const pt of [teal, red, jug]) assert.ok(pt[1] >= 0.785);
  // Cylinder bodies versus the laptop footprint. Grips are reviewed in Studio.
  if (f >= 106) {
    for (const [x, , z] of [red, teal, jug]) {
      const gap = Math.hypot(
        Math.max(0, Math.abs(x - laptopX(f)) - 0.17),
        Math.max(0, Math.abs(z - 1.03) - 0.24),
      );
      assert.ok(gap > 0.079, "prop overlap " + f);
    }
  }
  const { yaw } = walk;
  prev = feet.step.map(({ x, z, lift }, i) => {
    x += (i ? 1 : -1) * 0.108;
    const X = origin[0] + x * Math.cos(yaw) + z * Math.sin(yaw),
      Z = origin[2] + z * Math.cos(yaw) - x * Math.sin(yaw);
    if (prev[i] && prev[i].lift < 1e-6 && lift < 1e-6)
      assert.ok(
        Math.hypot(X - prev[i].X, Z - prev[i].Z) < 0.0001,
        "slide " + f,
      );
    return { X, Z, lift };
  });
}
const cues = [
  ...ambience("morning", 0, 356, -3),
  ...ambience("home", 369, 876, -5),
  ...ambience("morning", 899, 1420, -6),
  ...ambience("home", 1460, 1825, -6),
  ...ambience("morning", 1865, 2153, -6),
  ...ambience("home", 2265, 2612, -5),
  ...ambience("morning", 2818, frames, -3),
];
function add(sound, frame, db, pan = 0, distance = 1, end = frames) {
  cues.push({ sound, frame, db, pan, distance, end });
}
for (const f of contacts) add("tile", f, -11, 0.19, f > 100 ? 2 : 1.4);
add("rooster", 38, -15, 0.53, 4);
add("glass", 92, -13, -0.16);
add("glass", 106, -14, 0.18);
add("cloth", 114, -16);
add("wood", 147, -15);
add("chair", 149, -21, 0.2, 1, 174);
for (const f of taps) add("box", f, -21 - (f % 3), -0.12, 1, f + 3);
for (const f of [
  461, 578, 1012, 1340, 1680, 2250, 2502, 2982, 3061, 3116, 3141,
])
  add("cloth", f, -20);
add("box", 3034, -14);
add("glass", 3142, -14, 0.23);
const { wav, peak, scale } = mix({
  frames,
  cues: cues
    .sort((a, b) => a.frame - b.frame)
    .map((c) => ({ ...c, db: c.db + 5 })),
  dialogue,
});
assert.equal(scale, 1);
const dir = "public/episodes/" + slug + "/sfx";
if (process.argv.includes("--check")) {
  assert.ok(readFileSync(dir + "/astra.wav").equals(wav));
} else {
  mkdirSync(dir, { recursive: true });
  writeFileSync(dir + "/astra.wav", wav);
}
console.log({
  frames,
  contacts,
  shots: shots(0).length,
  turns: dialogue.length,
  peak,
});
