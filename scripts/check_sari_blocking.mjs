// Node 24. Run the exact preview marks through the shared SW03 solver.
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { soleY } from "../src/shared/three/ijalBlocking.ts";
const hooks = registerHooks({
  resolve(id, ctx, next) {
    return next(/\/(ijalBlocking|blocking)$/.test(id) ? id + ".ts" : id, ctx);
  },
});
const { sariMotion, stool } =
  await import("../src/shared/three/sariBlocking.ts");
hooks.deregister();
const { sin, cos, abs, max, hypot } = Math;
const prev = [],
  swings = [];
let drift = 0,
  maxTravel = 0,
  last,
  seatFrames = 0;
for (let f = 204; f < 370; f++) {
  const { walk, feet, sit } = sariMotion(f);
  const { x, z, yaw, step } = walk;
  const { root, angle } = feet;
  const world = (side, forward) => [
    x + side * cos(yaw) + forward * sin(yaw),
    z - side * sin(yaw) + forward * cos(yaw),
  ];
  const hip = world(0, root[2]);
  if (last)
    maxTravel = max(
      maxTravel,
      hypot(hip[0] - last[0], root[1] - last[1], hip[1] - last[2]),
    );
  last = [hip[0], root[1], hip[1]];
  if (sit === 1) {
    seatFrames++;
    assert.ok(hypot(hip[0] - stool[0], hip[1] - stool[2]) < 0.05);
    assert.ok(abs(root[1] + 0.49 - 0.079 - (stool[1] + 0.02)) < 0.001);
  }
  assert.ok(step.some((a) => a.lift < 1e-8));
  for (const [i, a] of step.entries()) {
    const y = root[1] + 0.49 - 0.25 * cos(angle) - 0.19 + a.lift - soleY;
    assert.ok(y >= -1e-8 && y <= 0.05200001);
    const [X, Z] = world(
      (i ? 0.108 : -0.108) + a.x,
      root[2] + 0.25 * sin(angle) + a.z,
    );
    const rotation = yaw + a.yaw;
    const old = prev[i];
    if (old?.y < 1e-8) {
      if (y > 1e-8) swings.push(i);
      else
        drift = max(
          drift,
          hypot(X - old.X, Z - old.Z),
          abs(rotation - old.rotation),
        );
    }
    prev[i] = { X, Z, y, rotation };
  }
}
console.log({ swings, drift, maxTravel, seatFrames });
assert.deepEqual(swings, [1, 0, 1, 0]);
assert.ok(drift < 1e-8 && maxTravel < 0.03 && seatFrames === 21);
