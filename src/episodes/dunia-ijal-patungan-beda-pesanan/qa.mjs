import { URL } from "node:url";
import process from "node:process";
import console from "node:console";
import { registerHooks } from "node:module";
import assert from "node:assert/strict";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { mix, ambience, landings } from "../../../scripts/foley.mjs";
const hook = registerHooks({
  resolve(id, ctx, next) {
    return next(
      id.startsWith(".") && ctx.parentURL.endsWith(".ts") && !id.endsWith(".ts")
        ? id + ".ts"
        : id,
      ctx,
    );
  },
});
const {
  chairAt,
  standStart,
  actor,
  serving,
  device,
  paid,
  walks,
  departure,
  friends,
  price,
} = await import("./stage.ts");
const { cameras } = await import("./camera.ts");
hook.deregister();
const read = (name) => readFileSync(new URL(name + ".json", import.meta.url));
const manifest = JSON.parse(read("vo_manifest")),
  timing = JSON.parse(read("timing"));
function verify(data, sha) {
  assert.equal(createHash("sha256").update(data).digest("hex"), sha);
}
for (const k of ["script", "timing"]) verify(read(k), manifest[k + "_sha256"]);
assert.equal(manifest.voices.Narator.voice, "id-id-podcaster-1");
assert.equal(manifest.fps, 30);
assert.equal(manifest.silent_voice_fallback_used, false);
assert.equal(manifest.voices.Sari.voice, "Sulafat");
assert.equal(manifest.voices.Mira.voice, "Kore");
assert.equal(manifest.voices.Lole.voice, "id-id-assistant-1");
const dialogue = [];
let frames = 0;
for (const [i, s] of timing.scenes.entries()) {
  const a = manifest.audio_files[i];
  verify(readFileSync(a.file), a.sha256);
  assert.equal(a.file, "public/" + s.audioFile);
  assert.equal(s.id, a.scene_id);
  assert.ok(s.voDelayFrames + s.voDurationFrames <= s.durationInFrames);
  for (const t of s.speakerTurns) {
    assert.ok(
      s.mouthEnvelopeBySpeaker[t.speaker]
        .slice(t.startFrame, t.endFrame)
        .some((x) => x > 0.08),
    );
    dialogue.push([frames + t.startFrame, frames + t.endFrame]);
  }
  frames += s.durationInFrames;
}
assert.equal(frames, 3165);
assert.equal(frames, manifest.total_duration_frames);
assert.equal(manifest.closing_laughs.length, 3);
for (const a of manifest.closing_laughs) {
  verify(readFileSync(a.file), a.sha256);
  const s = timing.scenes.at(-1);
  const start = frames - s.durationInFrames + a.start_frame_in_scene;
  assert.ok(start + a.duration_frames <= frames);
  dialogue.push([start, start + a.duration_frames]);
}
assert.equal(
  friends.reduce((n, a) => n + price[a], 0),
  180,
);
const cues = [
  ...ambience("warung", 0, 192),
  ...ambience("morning", 200, 483, -2),
  ...ambience("warung", 424, 976),
  ...ambience("warung", 995, 1484, -1),
  ...ambience("warung", 1577, 1880, -3),
  ...ambience("morning", 2041, 2355, -6),
  ...ambience("warung", 2390, departure - 1),
  ...ambience("morning", departure, frames),
];
const add = (sound, frame, db, pan = 0, distance = 1, end = frames) =>
  cues.push({ sound, frame, db, pan, distance, end });
for (const frame of [
  41, 174, 457, 546, 621, 869, 1185, 1355, 1482, 1700, 1950, 2017, 2168, 2380,
  2570, 2810, 2940, 3025, 3080,
])
  add("cloth", frame, -17);
for (const t of [461, 545, 637, 1514, 2103, 2252, 2355])
  add("cash", t, -18, -0.24);
for (const t of [731, 770, 785, 843, 969]) add("glass", t, -11, 0.29);
for (const t of [1055, 1139, 1199, 1491, 1912, 2440, ...Object.values(paid)])
  add("box", t, -16, 0.1, 1, t + 4);
add("rooster", 217, -16, 0.4, 3.5);
for (const [i, n] of friends.entries()) {
  add("chair", standStart[i], -20, [0, -0.6, 0.6][i], 1, standStart[i] + 53);
  add("wood", standStart[i] + 30, -17);
  for (const t of landings(walks[i], 1, frames - departure - 1))
    add("paving", departure + t, -9, [0, -0.55, 0.55][i], 1.7);
  let last = [];
  for (let f = 0; f < frames; f++) {
    const { at, yaw, pose } = actor(n, f);
    last = pose.feet.step.map(({ x, z, lift }, j) => {
      x += (j ? 1 : -1) * 0.108;
      z -= pose.feet.root[2];
      const X = at[0] + x * Math.cos(yaw) + z * Math.sin(yaw),
        Z = at[2] + z * Math.cos(yaw) - x * Math.sin(yaw);
      if (f && last[j].lift < 1e-6 && lift < 1e-6)
        assert.ok(
          Math.hypot(X - last[j].X, Z - last[j].Z) < 0.0001,
          n + " slide " + f,
        );
      return { lift, X, Z };
    });
  }
}
assert.deepEqual(serving(770), [0.368, 0.71, 0]);
for (let f = 0; f < frames; f++) {
  const roots = [];
  for (const n of friends) {
    const { at } = actor(n, f);
    for (const r of roots)
      assert.ok(
        Math.hypot(r[0] - at[0], r[2] - at[2]) > 0.77,
        "Blocking " + n + " " + f,
      );
    if (f >= departure) {
      assert.ok(
        Math.hypot(at[0], at[2]) > 0.82,
        "table contact " + n + " " + f,
      );
      for (const c of friends) {
        const { at: r } = chairAt(c, f);
        assert.ok(
          Math.hypot(r[0] - at[0], r[2] - at[2]) > 0.48,
          "chair " + c + " " + n + " " + f,
        );
      }
    }
    roots.push(at);
    const { center, palm, grip } = device(n, f);
    if (center[1] > 0.72701) {
      assert.equal(grip, 1);
      assert.ok(Math.hypot(...palm.map((v, i) => v - center[i])) < 0.11);
    }
  }
}
const list = cameras(0);
assert.ok(list.every(({ start }, i) => !i || start > list[i - 1].start));
const { wav, peak, scale } = mix({
  frames,
  dialogue,
  cues: cues
    .sort((a, b) => a.frame - b.frame)
    .map((c) => ({ ...c, db: c.db + 3 })),
});
assert.equal(scale, 1);
const dir = "public/episodes/" + manifest.slug + "/sfx",
  dest = dir + "/patungan.wav";
if (process.argv.includes("--build")) {
  mkdirSync(dir, { recursive: true });
  writeFileSync(dest, wav);
}
assert.ok(readFileSync(dest).equals(wav));
console.log({ frames, audioCues: dialogue.length, shots: list.length, peak });
