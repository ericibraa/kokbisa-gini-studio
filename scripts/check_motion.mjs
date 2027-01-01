import assert from "node:assert/strict";
import fs from "node:fs";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { registerHooks } from "node:module";
import { Euler, Quaternion, Vector3 } from "three";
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
  gaitFrames,
  gaitStudy,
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
let bend = 0,
  twist = 0,
  drop = 0,
  drift = 0,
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
  gaitStudy,
]) {
  const last = [];
  for (let f = 0; f < gaitFrames; f++) {
    const {
      position: [x, , z],
      yaw,
      feet,
      scale,
    } = path(f);
    const { root, angle, step, extra = 0 } = feet;
    assert.ok(step.some((p) => p.lift < 1e-8));
    for (const [i, p] of step.entries()) {
      // Reconstruct the actual chain used by the trouser bones and shoe
      // group. A planted ankle target by itself does not verify the mesh.
      let center = new Vector3((i ? 1 : -1) * 0.108 + p.x, soleY + p.lift, p.z);
      let rotation = new Quaternion().setFromAxisAngle(
        new Vector3(0, 1, 0),
        p.yaw,
      );
      if (feet.gait) {
        const leg = feet.gait[i];
        const upper = new Quaternion().setFromEuler(leg.hip);
        const lower = upper
          .clone()
          .multiply(
            new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), leg.bend),
          );
        const knee = new Vector3(0, -0.25, 0).applyQuaternion(upper);
        const ankle = knee
          .clone()
          .add(new Vector3(0, -0.19, 0).applyQuaternion(lower));
        assert.ok(leg.bend >= 0 && knee.z >= (ankle.z * 0.25) / 0.44 - 1e-9);
        const hip = new Vector3(...root).add(
          new Vector3((i ? 1 : -1) * 0.108, 0.49, 0),
        );
        assert.ok(ankle.add(hip).distanceTo(center) < 1e-8);
        center = knee
          .add(hip)
          .add(new Vector3(...leg.shoe.position).applyQuaternion(lower));
        rotation = lower.multiply(leg.shoe.quaternion);
        bend = max(bend, leg.bend);
        twist = max(twist, Math.abs(p.yaw));
        drop = max(drop, soleY - 0.05 - root[1]);
      } else {
        assert.ok(angle > 0);
        center.y = root[1] + 0.49 - 0.25 * cos(angle) - 0.19 - extra + p.lift;
        center.z += root[2] + 0.25 * sin(angle);
        center.add(new Vector3(0, 0, 0.04).applyQuaternion(rotation));
      }
      const axis = new Vector3(0, 0, 1).applyQuaternion(rotation);
      const up = new Vector3(0, 1, 0).applyQuaternion(rotation);
      const bottom =
        center.y -
        0.026 * up.y +
        0.014 * axis.y -
        0.055 * 1.08 * Math.abs(axis.y) -
        0.078 * hypot(0.42 * up.y, 1.08 * axis.y);
      assert.ok(bottom >= -1e-8);
      if (p.lift < 1e-8) {
        sole = max(sole, Math.abs(bottom));
        assert.ok(Math.abs(up.y - 1) < 1e-8);
      }
      const shoe = [
        x + scale * (center.x * cos(yaw) + center.z * sin(yaw)),
        z + scale * (center.z * cos(yaw) - center.x * sin(yaw)),
        yaw + Math.atan2(axis.x, axis.z),
      ];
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
console.log({ bend, twist, drop });
assert.ok(bend < 1.1 && twist < 0.6 && drop < 0.04);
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

// Skin the lower trousers and check that each leg stays on its side
// of the sagittal plane. This supplements the sole/ankle checks.
for (const path of [
  "female/cardigan-v1",
  "female/blouse-v1",
  "ijal/premium-v2",
  "lole/flannel-v1",
  "raka/shirt-v1",
  "dimas/overshirt-v1",
]) {
  const bytes = fs.readFileSync("public/shared/" + path + ".glb");
  const { scene } = await new GLTFLoader().parseAsync(
    bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length),
    "",
  );
  scene.updateMatrixWorld(true);
  const trousers = scene.getObjectByName("Trousers");
  const v = new Vector3();
  const side = Array.from(
    { length: trousers.geometry.attributes.position.count },
    (_, i) => {
      trousers.getVertexPosition(i, v).applyMatrix4(trousers.matrixWorld);
      return v.y < 0.32 ? Math.sign(v.x) : 0;
    },
  );
  let gap = Infinity;
  const b = Object.fromEntries(trousers.skeleton.bones.map((n) => [n.name, n]));
  for (let f = 0; f < gaitFrames; f++) {
    const { feet } = gaitStudy(f);
    b.Hip.position.y = 0.49;
    feet.gait.forEach(({ hip, bend }, i) => {
      const id = i ? "R" : "L",
        thigh = b["Thigh" + id];
      thigh.position.set(i ? 0.108 : -0.108, 0, 0);
      thigh.rotation.copy(hip);
      for (const part of ["Knee", "Shin"]) {
        const bone = b[part + id];
        bone.position.set(0, -0.25, 0);
        bone.rotation.x = bend * (part === "Knee" ? 0.5 : 1);
      }
      b["Ankle" + id].position.y = -0.095;
    });
    scene.updateMatrixWorld(true);
    side.forEach((s, i) => {
      if (!s) return;
      trousers.getVertexPosition(i, v).applyMatrix4(trousers.matrixWorld);
      gap = Math.min(gap, v.x * s);
    });
  }
  assert.ok(Number.isFinite(gap) && gap > 0, path + " trouser crossing");
  console.log(path, gap);
}
