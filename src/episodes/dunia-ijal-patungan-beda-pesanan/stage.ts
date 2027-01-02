import { beat, motionTrack } from "../../shared/three/motion";
import { progress as p } from "../../shared/three/universe/blocking";
import type { Point } from "../../shared/three/universe/ShotCamera";
import { resident } from "../../shared/three/population/schedule";

export const friends = ["Lole", "Sari", "Mira"] as const;
export type Friend = (typeof friends)[number];
export const price = { Lole: 20, Sari: 60, Mira: 100 };
export const paid = { Lole: 2630, Sari: 2683, Mira: 2720 };
export const table: Point = [10.32, 0, 2.46];
export const departure = 2820;
export const service = 731;
export const present = (f: number) => f < 205 || f >= 978;
// The cold open borrows the table state right after Mira divides the bill.
export const clock = (f: number) => (f < 205 ? 1282 : f);

const east = Math.PI / 2;
const seat: Record<Friend, Point> = {
  Lole: [0, -0.84, 0],
  Sari: [-0.85, 0, east],
  Mira: [0.85, 0, -east],
};
export const local = (base: Point, yaw: number, [x, y, z]: Point): Point => [
  base[0] + x * Math.cos(yaw) + z * Math.sin(yaw),
  base[1] + y,
  base[2] + z * Math.cos(yaw) - x * Math.sin(yaw),
];
export const blend = (a: Point, b: Point, u: number): Point => [
  a[0] + (b[0] - a[0]) * u,
  a[1] + (b[1] - a[1]) * u,
  a[2] + (b[2] - a[2]) * u,
];
const rise = motionTrack({
  start: [0, 0, 0],
  seat: "dining",
  cues: [
    { kind: "sit", end: 40 },
    { kind: "stop", end: 75 },
    { kind: "stand", end: 111 },
    { kind: "stop", end: 190 },
  ],
});
// The friends leave their own seats, then merge onto the westbound lane.
const west = -east;
export const standStart = [2751, 2734, 2747];
export const walks = [
  motionTrack({
    start: [0, -0.873, 0],
    cues: [
      { kind: "turn", yaw: -1.33, end: 28, steps: 4 },
      { kind: "walk", x: -0.82, z: -0.69, yaw: -1.12, end: 64, steps: 4 },
      { kind: "walk", x: -1.02, z: -0.22, yaw: 0, end: 92, steps: 4 },
      { kind: "walk", x: -1.02, z: 1.67, end: 167, steps: 8 },
      { kind: "walk", x: -1.46, z: 2.14, yaw: west, end: 204, steps: 5 },
      { kind: "walk", x: -4.64, z: 2.14, end: 345, steps: 13 },
    ],
  }),
  motionTrack({
    start: [-0.883, 0, east],
    cues: [
      { kind: "turn", yaw: 0, end: 33, steps: 5 },
      { kind: "walk", x: -0.91, z: 1.06, end: 79, steps: 5 },
      { kind: "walk", x: -1.92, z: 1.39, yaw: -1.16, end: 118, steps: 5 },
      { kind: "turn", yaw: 0.62, end: 153, steps: 5 },
      { kind: "stop", end: 166 },
      { kind: "turn", yaw: west, end: 210, steps: 6 },

      { kind: "walk", x: -4.31, z: 1.29, end: 345, steps: 11 },
    ],
  }),
  motionTrack({
    start: [0.883, 0, west],
    cues: [
      { kind: "turn", yaw: 0, end: 32, steps: 5 },
      { kind: "walk", x: 0.9, z: 2.48, end: 124, steps: 10 },
      { kind: "walk", x: 0.34, z: 3.01, yaw: west, end: 164, steps: 5 },
      { kind: "walk", x: -4.26, z: 3.01, end: 345, steps: 18 },
    ],
  }),
];
export function chairAt(name: Friend, f: number) {
  const [x, z, yaw] = seat[name];
  const t = f - standStart[friends.indexOf(name)];
  const draw =
    0.283 * p(t, 0, 24) +
    0.28 * p(t, 29, 55) +
    (name === "Sari" ? 0.288 * p(t, 45, 68) : 0);
  const at: Point = [x - draw * Math.sin(yaw), 0, z - draw * Math.cos(yaw)];
  return { at, yaw };
}
export function actor(name: Friend, f: number) {
  const i = friends.indexOf(name);
  if (f >= departure) {
    const m = walks[i](f - departure);
    const at = m.position;
    return { at, yaw: m.yaw, pose: m };
  }
  const [x, z, yaw] = seat[name];
  const t = f - standStart[i];
  const u = p(t, 0, 24);
  const m = rise(Math.max(40, 51 + t));
  // Pull out in two foot contacts. Knees stay fixed during the rise.
  const shoe: Point = [
    x + (0.25 - 0.283 * u) * Math.sin(yaw),
    0,
    z + (0.25 - 0.283 * u) * Math.cos(yaw),
  ];
  m.feet.step = [0, 1].map((k) => ({
    x: 0,
    z: 0.283 * (u - p(t, k * 12, k * 12 + 12)),
    yaw: 0,
    lift: 0.032 * Math.sin(Math.PI * p(t, k * 12, k * 12 + 12)),
  }));
  const at = local(shoe, yaw, [0, 0, m.feet.root[2]]);
  return { at, yaw, pose: m };
}
export const side = { Lole: 1, Sari: -1, Mira: 1 };
export function device(name: Friend, frame: number) {
  const f = clock(frame);
  const s = side[name];
  const up =
    name === "Lole"
      ? beat(f, 1205, 1260, 1867, 1912) + p(f, 2544, 2598)
      : name === "Mira"
        ? beat(f, 1010, 1056, 1447, 1491) + p(f, 2400, 2440)
        : p(f, 2618, 2665);
  const offer = name === "Mira" ? beat(f, 2878, 2908, 2940, 2965) : 0;
  const walk = p(f, 2756, 2820);
  const center = blend(
    [s * 0.247, 0.727, f < service && name === "Sari" ? 0.34 : 0.418],
    [
      s * (0.177 + 0.058 * walk),
      0.985 - 0.3 * walk + 0.271 * offer,
      0.373 -
        0.237 * walk +
        0.16 * offer +
        (frame >= departure ? 0.063 * actor(name, frame).pose.stride * s : 0),
    ],
    up,
  );
  const tilt = 1.571 - 0.74 * up - 0.44 * offer + 0.46 * walk;
  // Reach before lifting. Let go only after the phone lands.
  const grip =
    name === "Lole"
      ? beat(f, 1187, 1205, 1912, 1932) + p(f, 2524, 2544)
      : name === "Mira"
        ? beat(f, 990, 1010, 1491, 1513) + p(f, 2383, 2400)
        : p(f, 2600, 2618);
  const palm: Point = [
    center[0] + s * 0.088,
    center[1] - 0.047 * Math.cos(tilt) + 0.024,
    center[2] - 0.043 * Math.sin(tilt),
  ];
  return { center, tilt, palm, grip };
}
export const menuX = (f: number) => -0.155 + 0.06 * p(f, 530, 554);
export const slip = (frame: number): Point => {
  const f = clock(frame);
  const move = p(f, 1514, 1553),
    raise = beat(f, 2242, 2282, 2332, 2375);
  return [
    -0.346 + 0.073 * move,
    0.717 + 0.196 * raise,
    -0.284 - 0.027 * move - 0.066 * raise,
  ];
};
export const merchant = resident("yuni", "warung", [0.02, -2.566, 0], {
  task: "sell",
});
export const server = resident("yuni", "warung", [0.659, -0.893, 0], {
  task: "sell",
});
export const passing = resident("damar", "warung", [0.16, 1.32, east], {}, [
  { kind: "walk", x: 5.1, z: 1.32, end: 185 },
]);
export function serving(f: number): Point {
  const pass = blend(
    [0.413, 1.035, -0.36],
    [0.413, 0.913, -0.286],
    p(f, 734, 751),
  );
  return blend(pass, [0.368, 0.71, 0], p(f, 754, 770));
}

// One last spoonful. The wrist follows the handle as the bowl approaches the lip.
export function spoon(f: number) {
  const t = clock(f);
  const lift = beat(t, 785, 808, 814, 843);
  const tip = blend([0.013, 0.755, 0.464], [0.014, 1.147, 0.385], lift);
  tip[2] += 0.065 * Math.sin(Math.PI * lift);
  const handle = blend([0.168, 0.045, -0.081], [0.174, -0.072, -0.037], lift);
  const palm: Point = [
    tip[0] + handle[0],
    tip[1] + handle[1],
    tip[2] + handle[2],
  ];
  return {
    tip,
    palm,
    handle,
    grip: beat(t, 755, 784, 843, 861),
    bite: beat(t, 799, 807, 812, 820),
  };
}
