// Node 24. Use the production paths, including the time skipped by the edit.
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { soleY } from "../src/shared/three/ijalBlocking.ts";
const hook = registerHooks({
  resolve(id, ctx, next) {
    return next(
      id.startsWith(".") && !id.endsWith(".ts") ? id + ".ts" : id,
      ctx,
    );
  },
});
const { travel, travelTime, worldFrames, cycle, errand, links } =
  await import("../src/shared/three/sets/lane/commonsMap.ts");
const { ridePose, routePose } =
  await import("../src/shared/three/sets/lane/mobility.ts");
const { lowSeatStance } = await import("../src/shared/three/sariBlocking.ts");
hook.deregister();
const { sin, cos, hypot, max, min } = Math;
const stance = lowSeatStance(0);
const lastTime = travelTime(worldFrames - 1);
assert.deepEqual(links.gate, [0, 0, 1.83]);
assert.deepEqual(links.warung, [10, 0, 1.38]);
let drift = 0,
  margin = Infinity,
  spacing = Infinity;
const radius = 0.39;
// Conservative plan footprints, including the side windows of the corner house.
const obstacles = [
  [6.7, 12.77, 7, 13.54],
  [16.54, 20.4, 13.86, 18.14],
  [10, 10.8, 16.8, 18.25],
  [9.9, 10.43, 13.5, 18.4],
  [16.81, 17.18, 6.87, 7.33],
  [19.53, 21.97, 19, 19.45],
  ...[11.44, 16.56].flatMap((x) =>
    [9.85, 17.75, 25.65, 33.55].map((z) => [
      x - 0.07,
      x + 0.07,
      z - 0.07,
      z + 0.07,
    ]),
  ),
];
function clearance(x, z, r) {
  for (const [a, b, c, d] of obstacles) {
    const gap = hypot(max(a - x, 0, x - b), max(c - z, 0, z - d)) - r;
    assert.ok(gap > 0, JSON.stringify({ x, z, gap, a, c }));
    margin = min(gap, margin);
  }
}
for (const name of ["sari", "mira"]) {
  const prev = [];
  for (let t = 0; t <= lastTime; t++) {
    const { x, z, yaw, step } = travel(name, t);
    clearance(x, z, radius);
    assert.ok(step.some((p) => p.lift < 1e-8));
    for (const [i, p] of step.entries()) {
      const side = (i ? 1 : -1) * 0.108 + p.x;
      const shoe = [
        x + side * cos(yaw) + p.z * sin(yaw),
        z - side * sin(yaw) + p.z * cos(yaw),
        yaw + p.yaw,
      ];
      const y = stance.root[1] + 0.49 - 0.25 - 0.19 - soleY + p.lift;
      assert.ok(y >= -1e-8 && y <= 0.052001);
      if (prev[i]?.planted && y < 1e-8)
        drift = max(drift, hypot(...shoe.map((v, k) => v - prev[i].shoe[k])));
      prev[i] = { shoe, planted: y < 1e-8 };
    }
  }
}
for (let f = 0; f < worldFrames; f++) {
  const t = travelTime(f),
    bike = ridePose(f, cycle);
  const [x, , z] = routePose(f, errand).position;
  clearance(x, z, radius);
  const actors = [travel("sari", t), travel("mira", t), { x, z }];
  for (const [i, a] of actors.entries()) {
    for (const b of actors.slice(i + 1))
      spacing = min(spacing, hypot(a.x - b.x, a.z - b.z) - 2 * radius);
    // Swept capsule spanning the wheel hubs.
    spacing = min(
      spacing,
      hypot(a.x - bike.x, max(0, Math.abs(a.z - bike.z) - 0.54)) -
        radius -
        0.34,
    );
  }
  for (const dz of [-0.54, 0, 0.54]) clearance(bike.x, bike.z + dz, 0.34);
}
console.log({ lastTime, worldFrames, drift, margin, spacing });
assert.ok(drift < 1e-8 && spacing > 0);
