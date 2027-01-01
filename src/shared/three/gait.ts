import { Euler, MathUtils, Quaternion, Vector3 } from "three";
import type { Stance } from "./ijalBlocking";

// Bind lengths from the shared Premium skeleton, down the local -Y axis.
const upper = 0.25,
  lower = 0.19,
  reach = upper + lower;
const right = new Vector3(1, 0, 0);
type Step = NonNullable<Stance["step"]>[number];

function solve(foot: Step, sway: number, drop: number) {
  const x = foot.x - sway,
    down = reach - drop - foot.lift;
  // First align the bend plane partway with the toes. Resolve lateral
  // loading at the hip so the knee remains a forward-facing hinge.
  const yaw = 0.55 * foot.yaw,
    c = Math.cos(yaw),
    s = Math.sin(yaw);
  const lateral = c * x - s * foot.z,
    forward = s * x + c * foot.z;
  const vertical = Math.hypot(lateral, down);
  const cosKnee =
    (vertical ** 2 + forward ** 2 - upper ** 2 - lower ** 2) /
    (2 * upper * lower);
  const bend = Math.acos(MathUtils.clamp(cosKnee, -1, 1));
  const pitch =
    -Math.atan2(forward, vertical) -
    Math.atan2(lower * Math.sin(bend), upper + lower * Math.cos(bend));
  const hip = new Euler(pitch, yaw, Math.atan2(lateral, down), "YZX");
  const inverseShin = new Quaternion()
    .setFromEuler(hip)
    .multiply(new Quaternion().setFromAxisAngle(right, bend))
    .invert();
  // Keep the ankle on the locked mark. Roll the toe only during swing.
  const toe = (-0.15 * Math.tanh(foot.z * 15) * foot.lift) / 0.045;
  const shoe = new Quaternion().setFromEuler(
    new Euler(toe, foot.yaw, 0, "YXZ"),
  );
  const offset = new Vector3(0, 0, 0.04)
    .applyQuaternion(shoe)
    .applyQuaternion(inverseShin);
  offset.y -= lower;
  return {
    hip,
    bend,
    shoe: {
      position: offset.toArray(),
      quaternion: inverseShin.multiply(shoe),
    },
  };
}
export type GaitLeg = ReturnType<typeof solve>;

export function loadPelvis(feet: Stance, velocity: number) {
  if (!feet.step || feet.angle !== 0) return;
  const [left, right] = feet.step;
  const activity = MathUtils.smoothstep(
    Math.max(
      ...feet.step.map((p) => Math.hypot(p.x, p.z, p.lift, 0.12 * p.yaw)),
    ),
    0,
    0.06,
  );
  const sway = -0.021 * velocity;
  const required = (p: Step) => {
    const square = reach ** 2 - (p.x - sway) ** 2 - p.z ** 2;
    if (square < 0)
      throw new Error("Step out of reach. Add steps or shorten the route.");
    return Math.max(0, reach - p.lift - Math.sqrt(square));
  };
  // Smooth envelope of the two reach limits avoids snapping to a straight
  // knee during the weight exchange. At rest the bind pose is exact.
  const drop =
    (required(left) ** 5 + required(right) ** 5) ** 0.2 + 0.003 * activity;
  feet.root[0] += sway;
  feet.root[1] -= drop;
  feet.gait = [solve(left, sway, drop), solve(right, sway, drop)];
}
