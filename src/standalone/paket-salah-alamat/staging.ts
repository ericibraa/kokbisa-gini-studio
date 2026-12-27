import { marks } from "../../shared/three/sets/lane/map";
import { walkToStop, progress } from "../../shared/three/universe/blocking";
import type { Point, Shot } from "../../shared/three/universe/ShotCamera";
import { leaveHome } from "../../shared/three/universe/leaveHome";

export const draftFrames = 390;

const homeWalk = 88;
const gateCut = 120;
const neighborStop = 204;
const shopWalk = 300;
const cornerCut = 326;
export const counterArrival = 430;

export const isWalking = (frame: number) =>
  (frame >= homeWalk && frame < neighborStop) || (frame >= shopWalk && frame < counterArrival);

export const lines = [
  { start: 12, end: 46, text: "Lah, kok paket warung", speaker: "ijal" },
  { start: 46, end: 88, text: "sampai di rumah saya?", speaker: "ijal" },
  { start: 174, end: 242, text: "Bu, ini paket warung ujung, ya?", speaker: "ijal" },
  { start: 246, end: 296, text: "Iya, Jal. Dekat belokan.", speaker: "ibu" },
] as const;

export function speech(frame: number, start: number, end: number) {
  return (
    progress(frame, start, start + 4) *
    (1 - progress(frame, end - 4, end)) *
    (0.47 + 0.32 * Math.sin(frame * 0.73) + 0.17 * Math.sin(frame * 1.33))
  );
}

// Leave the gate on the established path. After asking, pass the parked scooter
// in the lane and arc right up to the counter, facing the shop at the end.
export function delivery(frame: number) {
  // Skip stretches of walking at picture cuts and preserve the original stride timing.
  if (frame < shopWalk) {
    const elapsed = Math.max(0, frame - homeWalk + 2 + (frame >= gateCut ? 48 : 0));
    return leaveHome(Math.min(164, elapsed));
  }
  const [x, , z] = marks.stop;
  const [cx, , cz] = marks.counter;
  const radius = z - cz;
  const run = cx - x - radius;
  const distance = run + (radius * Math.PI) / 2;
  const gait = walkToStop(frame + (frame >= cornerCut ? 33 : 0), {
    from: [0, 0],
    to: [distance, 0],
    start: shopWalk,
    stop: counterArrival + 33,
    minimumSteps: 22,
  });
  const [d, y] = gait.position;
  const angle = Math.max(0, d - run) / radius;
  const position: Point = [
    x + Math.min(run, d) + radius * Math.sin(angle),
    y,
    z - radius * (1 - Math.cos(angle)),
  ];
  return { ...gait, position, yaw: Math.PI / 2 + angle };
}

export function shots([x, , z]: Point): [Shot, ...Shot[]] {
  return [
    {
      start: 0,
      framing: "closeUp",
      target: [0.215, 1.005, 0.992],
      from: [0.02, 0.24, 1.24],
      to: [0, 0.17, 1.13],
      fov: 44,
    },
    {
      start: 35,
      framing: "closeUp",
      target: [0.13, 1.24, 0.72],
      from: [1.02, 0.14, 2.39],
      to: [0.51, 0.19, 2.88],
    },
    {
      start: homeWalk,
      framing: "tracking",
      target: [x + 0.1, 0.99, z],
      from: [-0.5, 0.46, 4.47],
      to: [1.89, 0.26, 3.85],
    },
    {
      start: gateCut,
      framing: "wide",
      target: [3.75, 1.65, 2.2],
      from: [-3.9, 2.11, 11.4],
      to: [-2.91, 1.64, 10.35],
    },
    {
      start: 171,
      framing: "twoShot",
      target: [4.42, 1.03, 2.54],
      endTarget: [4.68, 1.03, 2.54],
      from: [0.45, 0.81, 8.18],
      to: [0.3, 0.48, 6.52],
    },
    {
      start: 244,
      framing: "medium",
      target: [5.72, 1.07, 1.98],
      from: [-0.61, 0.13, 3.69],
      to: [-0.28, 0.15, 3.56],
    },
    {
      start: 288,
      framing: "medium",
      target: [x + 0.09, 1.15, z],
      from: [2.56, 0.16, 2.63],
      to: [2.29, 0.14, 2.62],
    },
    {
      start: cornerCut,
      framing: "wide",
      target: [8.44, 1.61, 2.21],
      fov: 59,
      from: [-6.43, 1.81, 5.48],
      to: [-3.71, 0.96, 5.73],
      endTarget: [9.86, 1.52, 2.11],
    },
  ];
}
