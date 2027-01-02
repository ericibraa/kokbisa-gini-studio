import { Euler, Vector3 } from "three";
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
const {
  enter,
  bedroomExit,
  throughRoom,
  shopEntry,
  evening,
  breakfast,
  push,
  skewerArm,
  shoulderAt,
  leaf,
  rooms,
  dining,
} = await import("../src/shared/three/sets/interiors/blocking.ts");
const { transfer } = await import("../src/shared/three/motionStudy.ts");
const { progress } = await import("../src/shared/three/universe/blocking.ts");
hook.deregister();
const { max, min, cos, sin, hypot, abs } = Math;
let drift = 0,
  gap = Infinity,
  reach = 0,
  mealReach = 0,
  tip = Infinity;
function box(x, z, left, right, back, front, radius) {
  gap = min(
    gap,
    hypot(x - max(left, min(x, right)), z - max(back, min(z, front))) - radius,
  );
}
for (const [track, n] of [
  [enter, 136],
  [bedroomExit, 142],
  [throughRoom(1), 142],
  [shopEntry, 110],
  [evening, 84],
]) {
  const last = [];
  for (let f = 0; f < n; f++) {
    const {
      position: [x, , z],
      feet,
      yaw,
    } = track(f);
    const market = track === shopEntry;
    for (const [i, p] of feet.step.entries()) {
      const dx = p.x + (i ? 0.108 : -0.108);
      const u = x + dx * cos(yaw) + p.z * sin(yaw),
        v = z - dx * sin(yaw) + p.z * cos(yaw);
      if (last[i] && p.lift < 1e-7)
        drift = max(drift, hypot(u - last[i][0], v - last[i][1]));
      last[i] = p.lift < 1e-7 ? [u, v] : null;
      assert(p.lift >= 0);
    }
    if (market) {
      const opening = 0.631 * progress(f, 0, 18);
      box(abs(x), z, opening, 2.5, 0.1, 0.18, 0.35);
      box(x, z, 0.86, 1.1, -2.58, -0.83, 0.35);
    } else {
      box(x, z, -2.68, -1.87, -2.754, -0.67, 0.34);
      box(x, z, -2.64, -1.228, -6.34, -3.91, 0.34);
      box(x, z, dining[0] - 0.378, dining[0] + 0.652, -4.78, -4.17, 0.31);
      box(abs(x), z, 0, 0.227, rooms.back, rooms.split + 0.1, 0.35);
      box(abs(x), z, 1.37, 2.8, rooms.split - 0.1, rooms.split + 0.1, 0.35);
      if (track === enter) {
        const { angle } = leaf(push(f).open);
        const local = new Vector3(x - 0.57, 0, z).applyAxisAngle(
          new Vector3(0, 1, 0),
          -angle,
        );
        box(local.x, local.z, -1.14, 0, -0.041, 0.041, 0.25);
      }
    }
  }
}
// Check the actual FK chain over the full idle envelope, including torso pitch.
let wristError = 0;
function verifyArm(arm, shoulder, pitch, target) {
  const wrist = new Vector3(0, -0.168, 0)
    .applyEuler(new Euler(arm.elbowPitch, arm.elbowYaw, arm.elbowRoll))
    .add(new Vector3(0, -0.18, 0))
    .applyEuler(new Euler(...arm.shoulder))
    .applyEuler(new Euler(pitch, 0, 0))
    .add(shoulder);
  wristError = max(wristError, wrist.distanceTo(target));
}
for (let f = 0; f < 108; f++) {
  const { target, shoulder } = push(f);
  if (f < 45) reach = max(reach, target.distanceTo(shoulder));
  const a = breakfast(f);
  for (const dy of [-0.012, 0.012])
    for (const dp of [-0.015, 0.015]) {
      const door = push(f, dy, dp);
      if (f < 45) verifyArm(door.arm, door.shoulder, dp, door.target);
      const pitch = a.pitch + dp;
      verifyArm(
        skewerArm(a.hand.target, dy, pitch),
        shoulderAt(dy, pitch),
        pitch,
        new Vector3(...a.hand.target),
      );
    }
  mealReach = max(
    mealReach,
    new Vector3(...a.hand.target).distanceTo(
      new Vector3(0.212, 0.52 + 0.422 * cos(a.pitch), 0.422 * sin(a.pitch)),
    ),
  );
  if (a.hand.grip > 0)
    assert(
      hypot(
        ...a.hand.wrist.map((v, i) => v - a.grip[i] + (i === 0 ? 0.098 : 0)),
      ) < 1e-7,
    );
  if (a.chew > 0.75)
    tip = min(tip, a.tip.distanceTo(new Vector3(0, 1.16, 0.32)));
}
for (let f = 0; f < 200; f++) {
  const { d, r, point, giver, receiver } = transfer(f);
  for (const a of [d, r]) {
    const [x, , z] = a.position;
    box(x, z, 0.009, 0.211, -0.558, 1.186, 0.243);
    box(x, z, 0.22, 1, 0.544, 1.094, 0.243);
  }
  assert(point[1] - 0.136 * 0.618 >= 0.7489);
  if (f >= 41) assert.equal(max(giver.grip, receiver.grip), 1);
}
console.log({ wristError, drift, gap, reach, mealReach, tip });
assert(
  wristError < 1e-7 &&
    drift < 1e-7 &&
    gap > 0 &&
    reach < 0.348 &&
    mealReach < 0.348 &&
    tip < 0.05,
);
