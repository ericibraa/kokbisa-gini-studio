// Run with Node 22.18+ (built-in TypeScript stripping).
import assert from "node:assert/strict";
import { Euler, Vector3 } from "three";
import {
  blocking,
  stance,
  soleY,
  tableY,
} from "../src/shared/three/ijalBlocking.ts";

let wristError = 0,
  footError = 0,
  gripError = 0,
  wristStep = 0,
  mugStep = 0;
let lastWrist, lastMug;
function soles({ root, angle, shift }) {
  for (const side of [-1, 1]) {
    const knee = new Vector3(-shift, -0.25, 0).applyEuler(
      new Euler(-angle, 0, 0),
    );
    const bottom = knee
      .add(new Vector3(side * 0.108, 0.49 - 0.19 - soleY, 0.04))
      .add(new Vector3(...root));
    footError = Math.max(
      footError,
      bottom.distanceTo(new Vector3(side * 0.108, 0, 0.04)),
    );
  }
}
for (const s of [
  -1, 0, 0.000001, 0.000999, 0.001, 0.001001, 0.049999, 0.05, 0.050001, 0.5,
  0.999999, 1, 2,
]) {
  soles(stance(s, 0.043));
  const prev = stance(s - 1e-7, 0);
  assert.ok(Math.abs(stance(s, 0).angle - prev.angle) < 2e-7);
}
for (let t = 0; t < 360; t++) {
  const f = t + 300;
  const breath =
    Math.sin(f * 0.072) * 0.009 + Math.sin(f * 0.036 + 0.8) * 0.003;
  const idle = Math.sin(f * 0.052 - 0.35) * 0.015;
  const { shoulder, wrist, arm, handle, pitch, feet, grip } = blocking(
    t,
    breath,
    idle,
  );
  soles(feet);
  const point = new Vector3(0, -0.168, 0).applyEuler(
    new Euler(arm.elbowPitch, arm.elbowYaw, arm.elbowRoll),
  );
  point.y -= 0.18;
  point
    .applyEuler(new Euler(...arm.shoulder))
    .applyEuler(new Euler(pitch, 0, 0))
    .add(shoulder);
  wristError = Math.max(wristError, point.distanceTo(wrist));
  const mug = new Vector3(...handle);
  if (lastWrist) wristStep = Math.max(wristStep, lastWrist.distanceTo(point));
  if (lastMug) mugStep = Math.max(mugStep, lastMug.distanceTo(mug));
  lastWrist = point;
  lastMug = mug;
  if (t <= 181 || t >= 283)
    assert.ok(mug.distanceTo(new Vector3(0.369, tableY + 0.082, 0.341)) < 1e-9);
  else assert.equal(grip, 1);
  if (grip === 1)
    gripError = Math.max(
      gripError,
      point
        .clone()
        .add(new Vector3(0, 0, 0.058))
        .distanceTo(mug),
    );
}
console.log({ wristError, footError, gripError, wristStep, mugStep });
assert.ok(Math.max(wristError, footError, gripError) < 1e-9);
assert.ok(wristStep < 0.015 && mugStep < 0.015);
