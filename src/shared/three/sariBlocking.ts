import { footLock, progress } from "./universe/blocking";
import { stance } from "./ijalBlocking";

// Walk away from the low stool after standing, in world units at scale 1.
const yaw = 0.83;
const marks = [0, 0.14, 0.42, 0.7, 0.84].map((d, i) => ({
  frame: 300 + 13 * i,
  x: (d - 0.42) * Math.sin(yaw),
  z: (d - 0.42) * Math.cos(yaw),
  yaw,
}));
// The outer thigh of the seated trousers extends .08993 below the hip.
// Offset the shin by the same amount to keep the outsole tangent to the floor.
export function lowSeatStance(sit: number) {
  const pose = stance(sit, 0);
  const extra = 0.01118 * sit;
  pose.root[1] += extra;
  return { ...pose, extra };
}

export function sariMotion(f: number) {
  const walk = footLock(marks, f);
  const sit = progress(f, 216, 244) - progress(f, 264, 292);
  const lean =
    progress(f, 207, 228) -
    progress(f, 228, 250) +
    progress(f, 254, 272) -
    progress(f, 272, 295);
  const feet = { ...lowSeatStance(sit), step: walk.step };
  const stride = (walk.step[1].z - walk.step[0].z) / 0.32;
  return { walk, sit, feet, lean, stride };
}
export const stool = [-0.71 * Math.sin(yaw), 0.15, -0.71 * Math.cos(yaw)] as [
  number,
  number,
  number,
];

// Apply this rigid transform to both the footLock route and its seat.
export const duoStage = {
  sari: { x: -0.91, yaw: 0, delay: 0 },
  mira: { x: 0.91, yaw: -1.5, delay: 7 },
} as const;
