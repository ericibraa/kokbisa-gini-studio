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
  animalPose,
  shopping,
  tabby,
  bantam,
  neighborhoodWalk,
  morningRide,
  alleyWalk,
  returnWalk,
} = await import("../src/shared/three/sets/lane/livingMap.ts");
const { ridePose, routePose } =
  await import("../src/shared/three/sets/lane/mobility.ts");
hook.deregister();
let low = Infinity,
  feed = Infinity;
let drift = 0,
  gap = Infinity,
  step = 0;
const { sin, cos, abs, min, max, hypot } = Math;
function separate(x, z, u, v, r) {
  gap = min(gap, hypot(x - u, z - v) - r);
}
for (const [species, r] of [
  ["cat", tabby],
  ["hen", bantam],
]) {
  for (const scale of [1, 0.8]) {
    const previous = [];
    for (let f = 0; f < 610; f++) {
      const pose = animalPose(species, r, f, scale);
      if (species === "hen" && scale === 1) {
        const tip = new Vector3(0, 0.117 / 2, 0)
          .applyEuler(new Euler(1.69, 0, 0))
          .add(new Vector3(0, -0.018, 0.143))
          .applyEuler(new Euler(...pose.headTurn))
          .add(new Vector3(...pose.head))
          .applyEuler(new Euler(...pose.bodyTurn))
          .add(new Vector3(0, pose.h, 0));
        low = min(low, tip.y);
        if (f >= r.forage[0] && f <= r.forage[1])
          feed = min(
            feed,
            hypot(pose.position[0] - tip.z - 3.77, tip.y - 0.011, tip.x),
          );
      }
      const [x, , z] = pose.position;
      const [a, , b] = (species === "hen" ? alleyWalk : returnWalk)(f).position;
      separate(x, z, a, b, 0.39 + (species === "hen" ? 0.45 : 0.53));
      assert(pose.paws.some((p) => p.planted));
      for (const [i, p] of pose.paws.entries()) {
        const mark = pose.distance + scale * (p.station + p.forward);
        if (previous[i]) {
          if (previous[i].down && p.planted)
            drift = max(drift, abs(previous[i].mark - mark));
          step = max(step, abs(previous[i].mark - mark));
        }
        assert(p.lift >= 0 && (!p.planted || p.lift === 0));
        previous[i] = { mark, down: p.planted };
      }
    }
  }
}
// Approximate clearances to the corner veranda, lamps, portal and terraces.
const obstacles = [
  [6.7, 12.77, 7, 13.54],
  [10.74, 10.96, 32.62, 32.84],
  [10.74, 10.96, 35.86, 36.08],
  [-10, 5, 30, 32.61],
  [-10, 10.5, 35.9, 38],
  ...[9.85, 17.75, 25.65, 32.1].map((z) => [11.37, 11.51, z - 0.07, z + 0.07]),
];
for (const track of [
  neighborhoodWalk("gate", "porch"),
  neighborhoodWalk("porch", "gate"),
  { frames: 610, pose: alleyWalk },
  { frames: 610, pose: returnWalk },
]) {
  const last = [];
  for (let f = 0; f < track.frames; f++) {
    const {
      position: [x, , z],
      feet,
      yaw,
    } = track.pose(f);
    for (const [l, r, a, b] of obstacles)
      separate(x, z, max(l, min(x, r)), max(a, min(z, b)), 0.39);
    for (const [i, p] of feet.step.entries()) {
      const u = p.x + (i ? 0.108 : -0.108),
        v = p.z;
      const foot = [
        x + u * cos(yaw) + v * sin(yaw),
        z + v * cos(yaw) - u * sin(yaw),
      ];
      if (last[i] && p.lift < 1e-7)
        drift = max(drift, hypot(foot[0] - last[i][0], foot[1] - last[i][1]));
      last[i] = p.lift < 1e-7 ? foot : null;
    }
  }
}
for (let f = 112; f < 350; f++) {
  const { x, z } = ridePose(f, morningRide);
  const [a, , b] = routePose(f, shopping).position;
  for (const [u, v] of [
    [a, b],
    [16.99, 15.3],
    [16.99, 16.72],
  ])
    separate(x, max(z - 0.54, min(z + 0.54, v)), u, v, 0.73);
}
console.log({ drift, gap, step, low, feed });
assert(drift < 1e-8 && gap > 0 && step < 0.18);
assert(low > 0 && feed < 0.015);
