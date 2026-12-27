import { marks } from "../../shared/three/sets/lane/map";
import { walkToStop, progress } from "../../shared/three/universe/blocking";
import type { Point, Shot } from "../../shared/three/universe/ShotCamera";
import { leaveHome } from "../../shared/three/universe/leaveHome";

export const lines = [
  { start: 12, end: 46, text: "Lah, kok paket warung" },
  { start: 46, end: 88, text: "sampai di rumah saya?" },
  { start: 185, end: 211, text: "Bu, permisi." },
  { start: 213, end: 272, text: "Warung Pagi yang mana, ya?" },
  { start: 280, end: 319, text: "Ujung situ, Jal." },
  { start: 319, end: 362, text: "Dekat belokan." },
];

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
  if (frame <= 365) return leaveHome(Math.max(0, frame - 68));
  const [x, , z] = marks.stop;
  const [cx, , cz] = marks.counter;
  const radius = z - cz;
  const run = cx - x - radius;
  const distance = run + (radius * Math.PI) / 2;
  const gait = walkToStop(frame, {
    from: [0, 0],
    to: [distance, 0],
    start: 365,
    stop: 528,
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
      target: [0.09, 1.28, 0.71],
      from: [1.02, 0.14, 2.39],
      to: [0.71, 0.19, 2.56],
    },
    {
      start: 88,
      framing: "tracking",
      target: [x + 0.1, 0.99, z],
      from: [-0.5, 0.46, 4.47],
      to: [1.89, 0.26, 3.85],
    },
    {
      start: 153,
      framing: "wide",
      target: [3.75, 1.65, 2.2],
      from: [-3.9, 2.11, 11.4],
      to: [-2.91, 1.64, 10.35],
    },
    {
      start: 203,
      framing: "twoShot",
      target: [4.42, 1.03, 2.54],
      endTarget: [4.68, 1.03, 2.54],
      from: [0.45, 0.81, 8.18],
      to: [0.3, 0.48, 6.52],
    },
    {
      start: 277,
      framing: "medium",
      target: [5.72, 1.07, 1.98],
      from: [-0.61, 0.13, 3.69],
      to: [-0.28, 0.15, 3.56],
    },
    {
      start: 357,
      framing: "medium",
      target: [x + 0.09, 1.15, z],
      from: [2.56, 0.16, 2.63],
      to: [2.29, 0.14, 2.62],
    },
    {
      start: 398,
      framing: "wide",
      target: [8.44, 1.61, 2.21],
      fov: 59,
      from: [-6.43, 1.81, 5.48],
      to: [-3.71, 0.96, 5.73],
      endTarget: [9.86, 1.52, 2.11],
    },
  ];
}
