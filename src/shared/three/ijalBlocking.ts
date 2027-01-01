import { Euler, Quaternion, Vector3 } from "three";
import type { GaitLeg } from "./gait";
import type { ArmJointConfig } from "./ClayCharacterPrimitives";

type Point = [number, number, number];
const down = new Vector3(0, -1, 0);
const ease = (t: number, a: number, b: number) => {
  const u = Math.min(1, Math.max(0, (t - a) / (b - a)));
  return u * u * (3 - 2 * u);
};

// Ground plane is tangent to the S3 sole capsule. Keep the shin vertical
// under the knee. Rotate the thigh around the knee instead of scaling the calf.
export const soleY = 0.026 + 0.078 * 0.42;
export function stance(sit: number, shift: number) {
  const angle = (Math.PI / 2) * Math.max(0, Math.min(1, sit));
  const root: Point = [
    shift,
    soleY + 0.19 + 0.25 * Math.cos(angle) - 0.49,
    -0.25 * Math.sin(angle),
  ];
  return { root, angle, shift };
}
export type Stance = ReturnType<typeof stance> & {
  gait?: [GaitLeg, GaitLeg];
  extra?: number;
  step?: { x: number; z: number; yaw: number; lift: number }[];
};

// Aim upper arm and forearm in the same bend plane with an outward elbow pole.
// Return local Euler controls so the regular cuff and garment still use FK.
export function reach(
  origin: Vector3,
  target: Vector3,
  pitch: number,
  side: 1 | -1 = 1,
): ArmJointConfig {
  const axis = target
    .clone()
    .sub(origin)
    .applyAxisAngle(new Vector3(1, 0, 0), -pitch);
  const distance = axis.length();
  axis.normalize();
  const pole = new Vector3(side * 0.57, -1, -0.45);
  pole.addScaledVector(axis, -pole.dot(axis)).normalize();
  const a = 0.18,
    b = 0.168;
  const along = (a * a - b * b + distance * distance) / (2 * distance);
  const elbow = axis
    .clone()
    .multiplyScalar(along)
    .addScaledVector(pole, Math.sqrt(Math.max(0, a * a - along * along)));
  const lower = axis.multiplyScalar(distance).sub(elbow).normalize();
  const upper = elbow.normalize();
  const shoulder = new Quaternion().setFromUnitVectors(down, upper);
  const fore = new Quaternion().setFromUnitVectors(upper, lower);
  const bend = new Euler().setFromQuaternion(
    shoulder.clone().invert().multiply(fore).multiply(shoulder),
  );
  const e = new Euler().setFromQuaternion(shoulder);
  return {
    shoulder: [e.x, e.y, e.z],
    elbowPitch: bend.x,
    elbowYaw: bend.y,
    elbowRoll: bend.z,
  };
}
export const tableY = 0.699;
export function blocking(t: number, breath: number, idle: number) {
  const step = (a: number, b: number) => ease(t, a, b);
  const rise = step(42, 104),
    sit = 1 - rise;
  const load = step(20, 55) - step(60, 116);
  const lean =
    step(110, 163) - step(182, 223) + step(239, 281) - step(301, 350);
  const shift = 0.027 * (step(68, 101) - step(102, 139)) + 0.043 * lean;
  const feet = stance(sit, shift);
  const pitch = 0.06 * sit + 0.32 * load + 0.155 * lean + idle;
  const topY = feet.root[1] + 0.52 + breath;
  const shoulder = new Vector3(
    0.212 + shift,
    topY + 0.422 * Math.cos(pitch),
    feet.root[2] + 0.422 * Math.sin(pitch),
  );
  const grip = step(163, 177) - step(287, 300);
  const contact = step(116, 163) - step(300, 346);
  const lift = step(181, 223) - step(243, 283);
  const arc = Math.sin(lift * Math.PI);
  const handle: Point = [
    0.369 - 0.064 * lift,
    tableY + 0.082 + 0.247 * lift + 0.032 * arc,
    0.341 - 0.079 * lift + 0.023 * arc,
  ];
  const wrist = new Vector3(
    shoulder.x + 0.078,
    shoulder.y - 0.296,
    shoulder.z + 0.096 + 0.042 * sit,
  );
  const aim = new Vector3(...handle).add(new Vector3(0, 0, -0.058));
  wrist.lerp(aim, contact);
  wrist.x -= 0.021 * Math.sin(contact * Math.PI);
  wrist.y += 0.085 * Math.sin(contact * Math.PI);
  const arm = reach(shoulder, wrist, pitch);
  return {
    feet,
    arm,
    shoulder,
    wrist,
    grip,
    handle,
    sit,
    pitch,
    lift,
    contact,
    load,
  };
}

// The S3 ankle is 0.44 below the hip. Keep the shoe's forward offset
// horizontal instead of swinging it through the ground with the shin.
export function levelShoe(angle: number, drop: number) {
  return {
    position: [
      0,
      -drop + 0.04 * Math.sin(angle),
      0.04 * Math.cos(angle),
    ] as Point,
    rotation: [-angle, 0, 0] as Point,
  };
}
export const strideHeight = (phase: number) =>
  soleY - 0.49 + 0.44 * Math.cos(phase * 0.36);

// P1 dining chairs have a 0.469 cushion. Keep the seated shoulder at
// the existing height so the original phone and coffee marks stay valid.
export function diningStance(sit: number, step?: Stance["step"]): Stance {
  const pose = stance(sit, 0);
  const extra = 0.26524 * (1 - Math.cos(pose.angle));
  pose.root[1] += extra;
  return { ...pose, extra, step };
}
