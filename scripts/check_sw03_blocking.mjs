// Node 24. Use the same extensionless TypeScript imports as Remotion.
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { soleY } from "../src/shared/three/ijalBlocking.ts";
const hooks = registerHooks({
  resolve(id, ctx, next) {
    return next(/\/(ijalBlocking|blocking)$/.test(id) ? id + ".ts" : id, ctx);
  },
});
const { warehouseWalk, workerStance, atDesk } =
  await import("../src/episodes/sw03-admin-gudang/blocking.ts");
hooks.deregister();

// Local shot bounds [start, cut) at 30 fps, locked to SW03 45677e9.
const shots = [
  ["hook", 0, 66, 4],
  ["stock", 188, 354, 9],
  ["rush", 176, 245, 5],
  ["exit", 0, 149, 8],
  ["first", 158, 248, 5],
  ["second", 248, 308, 4],
];
const { abs, sin, cos, hypot, max, min } = Math;
const epsilon = 1e-8;
const world = (x, z, yaw, lateral, forward) => [
  x + lateral * cos(yaw) + forward * sin(yaw),
  z - lateral * sin(yaw) + forward * cos(yaw),
];
// Distance from a point to an oriented footprint in WarehouseSet3D.
function clearance([x, z], cx, cz, yaw, w, d) {
  const [u, v] = world(0, 0, -yaw, x - cx, z - cz);
  return hypot(max(0, abs(u) - w / 2), max(0, abs(v) - d / 2));
}
const pallet = (point) => clearance(point, 1.08, 0.62, -0.18, 0.96, 0.66);
let frames = 0,
  drift = 0,
  travel = 0,
  shoeGap = Infinity,
  bagGap = Infinity;
for (const [id, start, cut, count] of shots) {
  const previous = [];
  const swings = [];
  let last;
  for (let f = start; f < cut; f++) {
    frames++;
    const walk = warehouseWalk(id, f, start, cut);
    const { x, z, yaw, velocity } = walk;
    const { root, step } = workerStance(0, false, walk);
    assert.ok(step.some((foot) => foot.lift < epsilon));
    if (last) {
      const distance = hypot(x - last.x, z - last.z);
      travel = max(travel, distance);
      if (f === cut - 1) assert.ok(distance < epsilon);
    }
    last = walk;
    for (const [i, foot] of step.entries()) {
      const y = root[1] + 0.49 - 0.44 + foot.lift - soleY;
      assert.ok(
        abs(y - foot.lift) < epsilon && y >= -epsilon && y <= 0.052 + epsilon,
      );
      const [X, Z] = world(x, z, yaw, (i ? 0.108 : -0.108) + foot.x, foot.z);
      const prev = previous[i];
      if (y > epsilon && prev?.y <= epsilon) swings.push(i);
      if (prev && y < epsilon && prev.y < epsilon) {
        drift = max(
          drift,
          hypot(X - prev.X, Z - prev.Z),
          abs(yaw + foot.yaw - prev.angle),
        );
      }
      previous[i] = { X, Z, y, angle: yaw + foot.yaw };
      // S3 outsole capsule (including the .04 shoe and .014 sole offsets).
      for (const dz of [-0.0594, 0, 0.0594]) {
        const point = world(X, Z, yaw + foot.yaw, 0, 0.054 + dz);
        shoeGap = min(shoeGap, pallet(point) - 0.08424);
      }
      if (f === start || f >= cut - 2)
        assert.ok(hypot(foot.x, foot.z, y, velocity) < epsilon);
    }
    if (["exit", "first", "second"].includes(id)) {
      // Conservative bag envelope around the right hand, including arm swing.
      for (const lateral of [0.23, 0.31, 0.4])
        for (const forward of [-0.26, -0.14, 0, 0.1, 0.2]) {
          const point = world(x, z, yaw, lateral, forward);
          bagGap = min(bagGap, pallet(point));
        }
    }
  }
  assert.equal(swings.length, count, id);
  assert.ok(
    swings.every((s, i) => s !== swings[i - 1]),
    id,
  );
}
for (const office of [false, true]) {
  const { root, extra } = workerStance(1, office);
  assert.ok(abs(root[1] + 0.49 - 0.19 - extra - soleY) < epsilon);
  assert.ok(abs(root[1] + 0.49 - 0.045 - (office ? 0.4625 : 0.46)) < epsilon);
}
for (const yaw of [0.1, 0.08, 0.16, -0.18]) {
  const {
    position: [x, , z],
  } = atDesk(0, 0, yaw);
  const hip = world(x, z, yaw, 0, -0.25);
  assert.ok(hypot(...world(...hip, yaw, 0, 0.49)) < epsilon);
}
console.log({ frames, drift, travel, shoeGap, bagGap });
assert.ok(drift < epsilon && travel < 0.02 && shoeGap > 0.02 && bagGap > 0.01);
