import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { Euler, Vector3 } from "three";
import { soleY } from "../src/shared/three/ijalBlocking.ts";
const hooks = registerHooks({
  resolve(id, ctx, next) {
    return next(
      id.startsWith(".") && !id.endsWith(".ts") ? id + ".ts" : id,
      ctx,
    );
  },
});
const { motionTrack, wristReach } =
  await import("../src/shared/three/motion.ts");
const {
  transfer,
  tableMark,
  sariPath,
  miraPath,
  ijalPath,
  lolePath,
  dimasPath,
  rakaPath,
} = await import("../src/shared/three/motionStudy.ts");
hooks.deregister();
const { cos, sin, max, min, hypot } = Math;
let drift = 0,
  sole = 0,
  wrist = 0,
  spacing = Infinity,
  clearance = Infinity,
  cupStep = 0,
  handStep = 0;
const combined = motionTrack({
  start: [0, 0, 0],
  scale: 1.17,
  seat: "dining",
  cues: [
    { kind: "walk", x: 0, z: 1, end: 46 },
    { kind: "stop", end: 52 },
    { kind: "turn", yaw: 1.4, end: 98 },
    { kind: "sit", end: 140 },
    { kind: "stand", end: 180 },
  ],
});
for (const path of [
  sariPath,
  miraPath,
  ijalPath,
  lolePath,
  dimasPath,
  rakaPath,
  combined,
]) {
  const last = [];
  for (let f = 0; f < 202; f++) {
    const {
      position: [x, , z],
      yaw,
      feet,
      scale,
    } = path(f);
    const { root, angle, step, extra = 0 } = feet;
    assert.ok(step.some((p) => p.lift < 1e-8));
    for (const [i, p] of step.entries()) {
      const side = (i ? 1 : -1) * 0.108 + p.x;
      const forward = root[2] + 0.25 * sin(angle) + p.z;
      const shoe = [
        x + scale * (side * cos(yaw) + forward * sin(yaw)),
        z + scale * (forward * cos(yaw) - side * sin(yaw)),
        yaw + p.yaw,
      ];
      const y =
        root[1] + 0.49 - 0.25 * cos(angle) - 0.19 - extra - soleY + p.lift;
      sole = max(sole, Math.abs(y - p.lift));
      if (last[i]?.down && p.lift < 1e-8)
        drift = max(drift, hypot(...shoe.map((v, j) => v - last[i].shoe[j])));
      last[i] = { shoe, down: p.lift < 1e-8 };
    }
  }
}
const distance = (a, b) => new Vector3(...a).distanceTo(new Vector3(...b));
let last;
for (let f = 0; f < 202; f++) {
  for (const [a, b] of [
    [sariPath, miraPath],
    [ijalPath, lolePath],
    [dimasPath, rakaPath],
  ]) {
    const l = a(f),
      r = b(f);
    spacing = min(
      spacing,
      distance(l.position, r.position) - 0.39 * (l.scale + r.scale),
    );
  }
  const pose = transfer(f);
  // Tabletop versus the clothed torso and support column versus each shoe.
  for (const {
    position: [x, , z],
    yaw,
    feet,
    scale,
  } of [pose.d, pose.r]) {
    clearance = min(
      clearance,
      hypot(x - tableMark[0], z - tableMark[2]) - 0.142 - 0.224 * scale,
    );
    for (const [i, p] of feet.step.entries()) {
      const side = (i ? 1 : -1) * 0.108 + p.x;
      const sx = x + scale * (side * cos(yaw) + p.z * sin(yaw));
      const sz = z + scale * (p.z * cos(yaw) - side * sin(yaw));
      clearance = min(
        clearance,
        hypot(sx - tableMark[0], sz - tableMark[2]) - 0.127 - 0.14 * scale,
      );
    }
  }
  assert.ok(pose.point[1] >= tableMark[1] - 1e-9);
  if (f >= 140 && f <= 144)
    assert.equal(pose.receiver.grip + pose.giver.grip, 2);
  if (f <= 41) assert.deepEqual(pose.point, tableMark);
  else assert.equal(max(pose.giver.grip, pose.receiver.grip), 1);
  if (last) cupStep = max(cupStep, distance(pose.point, last.point));
  for (const id of ["giver", "receiver"]) {
    const a = pose[id];
    if (last) handStep = max(handStep, distance(a.wrist, last[id].wrist));
    if (a.grip > 0)
      assert.ok(
        distance(a.wrist, [
          pose.point[0] - a.side * 0.122,
          pose.point[1],
          pose.point[2],
        ]) < 1e-9,
      );
    // Verify FK under the full breathing envelope, not just the target.
    for (const dy of [-0.012, 0.012])
      for (const dp of [-0.015, 0.015]) {
        const pitch = a.pitch + dp;
        const arm = wristReach(a.target, 0.52 + dy, pitch, a.side);
        const solved = new Vector3(0, -0.168, 0)
          .applyEuler(new Euler(arm.elbowPitch, arm.elbowYaw, arm.elbowRoll))
          .add(new Vector3(0, -0.18, 0))
          .applyEuler(new Euler(...arm.shoulder))
          .add(new Vector3(a.side === 1 ? 0.22 : -0.218, 0.422, 0))
          .applyEuler(new Euler(pitch, 0, 0));
        solved.y += 0.52 + dy;
        wrist = Math.max(wrist, solved.distanceTo(new Vector3(...a.target)));
      }
  }
  last = pose;
}
const held = transfer(143);
transfer(0);
assert.deepEqual(transfer(143), held);
console.log({ sole, drift, wrist, spacing, clearance, cupStep, handStep });
assert.ok(
  sole < 1e-8 &&
    drift < 1e-8 &&
    wrist < 1e-8 &&
    spacing > 0 &&
    clearance > 0 &&
    cupStep < 0.022 &&
    handStep < 0.032,
);

assert.throws(
  () =>
    motionTrack({
      start: [0, 0, 0],
      cues: [
        { kind: "sit", end: 30 },
        { kind: "walk", x: 1, z: 0, end: 62 },
      ],
    }),
  /Stand before moving/,
);
assert.throws(
  () =>
    motionTrack({ start: [0, 0, 0], cues: [{ kind: "turn", yaw: 1, end: 1 }] }),
  /one frame per step/,
);
