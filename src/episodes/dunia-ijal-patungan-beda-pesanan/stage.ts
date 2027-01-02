import { beat, motionTrack } from "../../shared/three/motion";
import { progress as p } from "../../shared/three/universe/blocking";
import type { Point } from "../../shared/three/universe/ShotCamera";
import { resident } from "../../shared/three/population/schedule";

export const friends = ["Lole", "Sari", "Mira"] as const;
export type Friend = (typeof friends)[number];
export const price = { Lole: 20, Sari: 60, Mira: 100 };
export const paid = { Lole: 2642, Sari: 2704, Mira: 2759 };
export const table: Point = [10.32, 0, 2.46];
export const departure = 2866;
export const service = 780;
export const present = (f: number) => f < 200 || f >= 995;
// The cold open borrows the table state right after Mira divides the bill.
export const clock = (f: number) => (f < 200 ? 1282 : f);
export const alley: Point = [1.5, 0, 1.952];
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
const lanes: Record<Friend, Point> = {
  Lole: [0, 1.47, 0],
  Sari: [-0.852, 1.23, 0],
  Mira: [0.852, 1.35, 0],
};
export const walks = friends.map((name, i) => {
  const [x, z] = lanes[name];
  return motionTrack({
    start: [x, z, 0],
    cues: [
      { kind: "stop", end: 4 + i * 5 },
      { kind: "walk", x, z: z + 1.19, steps: 6, end: 81 + i * 4 },
      { kind: "stop", end: 235 + i * 5 },
      { kind: "walk", x, z: z + 1.94, steps: 4, end: 287 + i * 5 },
    ],
  });
});
export function actor(name: Friend, f: number) {
  const i = friends.indexOf(name);
  if (f >= departure) {
    const m = walks[i](f - departure);
    const at = m.position;
    return { at, yaw: m.yaw, chair: m.position, pose: m };
  }
  const [x, z, yaw] = seat[name];
  const t = f - 2785 - i * 4;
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
  const chair: Point = [
    x - 0.283 * u * Math.sin(yaw),
    0,
    z - 0.283 * u * Math.cos(yaw),
  ];
  const at = local(shoe, yaw, [0, 0, m.feet.root[2]]);
  return { at, chair, yaw, pose: m };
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
        : p(f, 2634, 2676);
  const offer = name === "Mira" ? beat(f, 2871, 2902, 2953, 2992) : 0;
  const walk = p(f, 2805, 2864);
  const center = blend(
    [s * 0.247, 0.727, f < service && name === "Sari" ? 0.34 : 0.418],
    [
      s * (0.177 + 0.058 * walk),
      0.985 + 0.091 * offer - 0.153 * walk,
      0.373 - 0.094 * walk,
    ],
    up,
  );
  const tilt = 1.571 - 0.74 * up - 0.44 * offer;
  // Reach before lifting. Let go only after the phone lands.
  const grip =
    name === "Lole"
      ? beat(f, 1187, 1205, 1912, 1932) + p(f, 2524, 2544)
      : name === "Mira"
        ? beat(f, 990, 1010, 1491, 1513) + p(f, 2383, 2400)
        : p(f, 2619, 2634);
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
export const server = resident("yuni", "warung", [0.566, -0.902, 0], {
  task: "sell",
});
export const passing = resident("damar", "warung", [0.16, 1.32, east], {}, [
  { kind: "walk", x: 5.1, z: 1.32, end: 185 },
]);
export function drink(f: number): Point {
  const u = p(f, 801, 853);
  return [0.442 - 0.021 * u, 1.032 - 0.247 * u, -0.383 + 0.077 * u];
}
