import { beat, carry, handoff, motionTrack } from "./motion";
import type { Point } from "./universe/ShotCamera";

export const motionFrames = 486;
const half = Math.PI / 2;
export const sariPath = motionTrack({
  start: [-1.46, -0.54, half],
  seat: "low",
  cues: [
    { kind: "walk", x: 1.04, z: -0.54, end: 90, steps: 10 },
    { kind: "turn", yaw: 0.19, end: 125, steps: 4 },
    { kind: "stop", end: 132 },
  ],
});
export const miraPath = motionTrack({
  start: [1.52, 0.54, -half],
  seat: "low",
  cues: [
    { kind: "walk", x: -1.02, z: 0.54, end: 99, steps: 10 },
    { kind: "stop", end: 132 },
  ],
});
export const ijalPath = motionTrack({
  start: [-0.59, 0, 0.19],
  cues: [
    { kind: "stop", end: 14 },
    { kind: "sit", end: 51 },
    { kind: "stop", end: 90 },
    { kind: "stand", end: 131 },
    { kind: "stop", end: 152 },
  ],
});
export const lolePath = motionTrack({
  start: [0.59, 0, -0.19],
  cues: [
    { kind: "stop", end: 4 },
    { kind: "sit", end: 43 },
    { kind: "stop", end: 79 },
    { kind: "stand", end: 119 },
    { kind: "stop", end: 152 },
  ],
});
export const dimasPath = motionTrack({
  start: [0.49 + 0.45 * Math.sin(0.45), -0.45 * Math.cos(0.45), -0.45],
  scale: 1.04,
  cues: [
    { kind: "stop", end: 62 },
    { kind: "walk", x: 0.49, z: 0, end: 89, steps: 3 },
    { kind: "stop", end: 202 },
  ],
});
export const rakaPath = motionTrack({
  start: [-0.49, 0, 0.45],
  scale: 1.05,
  cues: [{ kind: "stop", end: 202 }],
});
export const tableMark: Point = [0.141, 0.833, -0.246];
export function transfer(f: number) {
  const d = dimasPath(f),
    r = rakaPath(f);
  const look = beat(f, 87, 113, 155, 189);
  const dimas = carry(
    { ...d, pitch: 0.138 * beat(f, 1, 24, 36, 64) + 0.064 * look },
    -1,
  );
  const raka = carry({ ...r, pitch: 0.064 * look }, 1);
  const action = handoff(f, dimas, raka, {
    pickup: { at: tableMark, timing: [4, 31, 41, 60] },
    meet: [0, 0.974, 0.197],
    timing: [93, 119, 130, 140, 144, 153, 170, 195],
  });
  return { ...action, d, r, look };
}

// Same floor marks and timing for each actor. The second walk comes back
// diagonally so the swing is visible both in profile and from three quarters.
export const gaitFrames = 254;
export const gaitStudy = motionTrack({
  start: [-0.78, -0.65, Math.PI / 2],
  cues: [
    { kind: "stop", end: 8 },
    { kind: "walk", x: 0.78, z: -0.65, steps: 7, end: 85 },
    { kind: "stop", end: 96 },
    { kind: "turn", yaw: -Math.PI / 4, steps: 8, end: 160 },
    { kind: "stop", end: 168 },
    { kind: "walk", x: -0.52, z: 0.65, steps: 8, end: 248 },
    { kind: "stop", end: gaitFrames },
  ],
});
