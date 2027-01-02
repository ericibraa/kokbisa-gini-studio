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
import { writeFileSync, readFileSync } from "node:fs";
import { sample, bank, ambience, mix, landings, loopAt } from "./foley.mjs";
const { enter, push, evening } =
  await import("../src/shared/three/sets/interiors/blocking.ts");
const { transfer } = await import("../src/shared/three/motionStudy.ts");
const { cuts, passFrames: frames } =
  await import("../src/shared/audio/foleyCuts.ts");
hook.deregister();
const [, home, sale, night] = cuts.map((c) => c.start);
const shop = (f) => sale + 460 + f - cuts[2].source;
const steps = landings(enter, 0, 133),
  counter = landings((f) => transfer(f).d, 60, 95);
console.log({ steps, counter });
assert.equal(steps.length, 8);
assert.equal(counter.length, 3);
assert.equal(push(16).contact, 1);
assert.equal(evening(54).sit, 1);
const cues = [
  ...ambience("morning", 0, home + 12),
  { sound: "cat", frame: 6, pan: -0.12, panTo: 0.04, db: -9 },
  { sound: "rooster", frame: 13, pan: 0.54, distance: 3, db: -12, end: home },
  ...ambience("home", home, sale),
  { sound: "cloth", frame: home + 4, pan: -0.12, db: -16 },
  { sound: "door", frame: home + 16, pan: -0.16, panTo: 0.12, db: -6 },
  ...steps.map((f, i) => ({
    sound: "tile",
    frame: home + f,
    pan: f < 59 ? 0.12 : -0.08,
    db: -8 - (i % 2),
    distance: f < 59 ? 1.8 : 1.5 - 0.07 * i,
    end: sale,
  })),
  ...ambience("mart", sale, night),
  { sound: "bottle", frame: shop(31), pan: -0.36, db: -10 },
  ...counter.map((f) => ({
    sound: "tile",
    frame: shop(f),
    pan: -0.26,
    db: -11,
  })),
  { sound: "cloth", frame: shop(94), db: -16 },
  { sound: "bottle", frame: shop(119), pan: 0.08, db: -11 },
  ...ambience("night", night, frames, -4),
  { sound: "cloth", frame: night + 21, db: -13 },
  { sound: "wood", frame: night + 54, db: -7 },
];
const result = mix({ frames, cues: cues.map((c) => ({ ...c, db: c.db + 6 })) });
console.log({ peak: result.peak, scale: result.scale });
assert.equal(result.scale, 1);
const path = new URL("../public/shared/foley/study.wav", import.meta.url);
if (process.argv.includes("--build")) writeFileSync(path, result.wav);
assert.ok(result.wav.equals(readFileSync(path)));
for (const [key, count] of Object.entries(bank)) {
  const variants = new Set();
  for (let v = 0; v < count; v++) {
    const x = sample(key, v);
    assert.ok(x.length > 3000 && x.every((a) => Math.abs(a) < 0.86));
    variants.add(Buffer.from(x.buffer).toString("base64"));
    if (["asphalt", "tile", "paving"].includes(key)) {
      const peak = Math.max(...x.map(Math.abs));
      assert.ok(x.findIndex((a) => Math.abs(a) >= peak * 0.8) < 800, key + v);
    }
  }
  assert.equal(variants.size, count);
}
for (const place of ["morning", "home", "night", "warung", "mart"]) {
  const beds = ambience(place, 0, 780);
  for (const { sound } of beds) {
    const x = sample(sound);
    for (const t of [x.length - 12000, x.length, 2 * x.length - 12000]) {
      // Compare with the original waveform slope, including high-frequency chirps.
      const k = t < x.length ? t : 12000;
      assert.ok(
        Math.abs(loopAt(x, t) - loopAt(x, t - 1) - (x[k] - x[k - 1])) < 0.0002,
        sound,
      );
    }
  }
  assert.equal(mix({ frames: 780, cues: beds }).scale, 1);
}
const mono = (buf, start, end, channel = 0) => {
  let power = 0;
  for (let i = start * 800; i < end * 800; i++)
    power += buf.readInt16LE(44 + 4 * i + channel * 2) ** 2;
  return Math.sqrt(power / ((end - start) * 800));
};
const scene = {
  frames: 100,
  cues: [{ sound: "room", bed: true, frame: 5, end: 90, pan: -0.7 }],
};
const plain = mix(scene).wav;
const quiet = mix({ ...scene, dialogue: [[20, 70]] }).wav;
assert.equal(mono(plain, 0, 5) + mono(plain, 90, 100), 0);
assert.ok(mono(plain, 20, 70) > 3 * mono(plain, 20, 70, 1));
assert.ok(
  Math.abs(mono(quiet, 20, 70) / mono(plain, 20, 70) - 10 ** (-10 / 20)) <
    0.001,
);
assert.ok(
  mix({ frames: 30, cues: [{ sound: "cat", frame: 0, db: 12 }] }).scale < 1,
);
assert.throws(() => mix({ frames: 30, cues: [{ sound: "tile", frame: -1 }] }));
console.log("Foley QA OK");
