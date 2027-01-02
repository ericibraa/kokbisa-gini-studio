import { motionTrack } from "../../motion";
import { progress } from "../../universe/blocking";
import type { Ride, Route } from "./mobility";
import { links, road } from "./commonsMap";
import type { Point } from "../../universe/ShotCamera";

// Gang Kenanga branches west from the north end of the main road.
export const sideStreet = { west: -11, east: road.left, z: 34.35, width: 3.2 };
export const stops = {
  ...links,
  turn: [14, 0, sideStreet.z],
  arch: [10.85, 0, sideStreet.z],
  porch: [-2, 0, sideStreet.z],
  west: [sideStreet.west, 0, sideStreet.z],
} satisfies Record<string, Point>;

export const shopping: Route = {
  from: [13.31, 19.92],
  legs: [{ to: [13.31, 11.6], depart: 115, arrive: 352 }],
};
export const morningRide: Ride = {
  start: 0,
  from: [14.95, -5],
  yaw: 0,
  speed: 0.097,
  slowSpeed: 0.067,
  brake: [175, 204],
  resume: [231, 255],
  visible: [0, 452],
};
export const returnWalk = motionTrack({
  start: [-5.4, 4.75, Math.PI / 2],
  cues: [
    { kind: "walk", x: 2.4, z: 4.75, steps: 29, end: 290 },
    { kind: "stop", end: 540 },
  ],
});
export const alleyWalk = motionTrack({
  start: [9.8, 34.86, -Math.PI / 2],
  cues: [
    { kind: "stop", end: 260 },
    { kind: "walk", x: 3.6, z: 34.86, steps: 23, end: 490 },
    { kind: "stop", end: 540 },
  ],
});

export type AnimalRoute = {
  from: Point;
  yaw: number;
  distance: number;
  depart: number;
  arrive: number;
  cycles: number;
  forage: [number, number];
};
export const tabby: AnimalRoute = {
  from: [2.35, 0, 3.1],
  yaw: Math.PI / 2,
  distance: 2.16,
  depart: 14,
  arrive: 104,
  cycles: 6,
  forage: [106, 162],
};
export const bantam: AnimalRoute = {
  from: [5.65, 0.001, 33.45],
  yaw: -Math.PI / 2,
  distance: 1.5,
  depart: 358,
  arrive: 438,
  cycles: 5,
  forage: [443, 540],
};

// One straight run. Each paw interpolates between fixed world marks only
// during swing. Clamp both endpoints so a held pose has all feet under body.
export function animalPose(
  species: "cat" | "hen",
  r: AnimalRoute,
  f: number,
  scale = 1,
) {
  if (
    !(
      scale > 0 &&
      r.arrive > r.depart &&
      r.cycles >= 1 &&
      Number.isInteger(r.cycles)
    )
  )
    throw new Error("Invalid animal run");
  const cat = species === "cat",
    t = progress(f, r.depart, r.arrive) * r.cycles;
  const stride = r.distance / r.cycles / scale,
    distance = t * stride * scale;
  const activity = Math.min(1, t * 2, (r.cycles - t) * 2);
  const forage =
    progress(f, r.forage[0], r.forage[0] + 7) *
    (1 - progress(f, r.forage[1] - 7, r.forage[1]));
  const phase = t * Math.PI * 2;
  const pulse = (1 - Math.cos((f - r.forage[0]) * (cat ? 0.18 : 0.32))) / 2;
  const dip = forage * (cat ? 0.7 + 0.3 * pulse : pulse ** 2);
  const paws = (cat ? [0, 0.5, 0.75, 0.25] : [0, 0.5]).map((offset, i) => {
    const side = i % 2 === 0 ? -1 : 1;
    const station = cat ? (i < 2 ? 0.16 : -0.16) : 0;
    const swing = Math.floor(t - offset) + offset,
      u = t - swing;
    const start = Math.max(0, swing),
      end = Math.min(r.cycles, swing + 0.46);
    const mix = progress(t, start, end);
    const mark = (s: number) =>
      s <= 0.27 ? 0 : s >= r.cycles - 0.27 ? r.cycles : s;
    const a = mark(swing - 0.27),
      b = mark(swing + 0.73);
    const planted = u >= 0.46 || t === 0 || t === r.cycles;
    const lift = planted ? 0 : (cat ? 0.056 : 0.064) * Math.sin(Math.PI * mix);
    return {
      side,
      station,
      planted,
      lift,
      forward: (a + (b - a) * mix) * stride - t * stride,
    };
  });
  const bob =
    0.006 * Math.sin(f * 0.115) + 0.014 * activity * Math.sin(phase * 2);
  const h = (cat ? 0.304 : 0.285) + bob - (cat ? 0.049 : 0.045) * dip;
  const pitch = dip * (cat ? 0.17 : 0.34);
  const look = Math.sin(0.065 * f) * (0.34 - 0.27 * activity) * (1 - dip);
  const head: Point = [
    0,
    cat ? 0.13 - 0.135 * dip : 0.169 - 0.126 * dip,
    cat
      ? 0.227 + 0.036 * dip
      : 0.141 + 0.133 * dip + 0.018 * activity * Math.sin(phase * 2),
  ];
  return {
    h,
    head,
    headTurn: [
      dip * (cat ? 0.66 : 0.59),
      look,
      0.046 * Math.cos(f * 0.08),
    ] as Point,
    bodyTurn: [pitch, 0, 0.035 * activity * Math.sin(phase)] as Point,
    position: [
      r.from[0] + Math.sin(r.yaw) * distance,
      r.from[1],
      r.from[2] + Math.cos(r.yaw) * distance,
    ] as Point,
    yaw: r.yaw,
    paws,
    dip,
    distance,
    phase,
    activity,
  };
}

// Bidirectional pedestrian spine. Stops are on the walking surface rather
// than on thresholds or counters. Route turns get their own planted steps.
const spine = {
  gate: [0, 3.72],
  warung: [10, 3.72],
  corner: [13.38, 3.72],
  mart: [13.38, 15.94],
  court: [13.38, 24],
  turn: [13.38, sideStreet.z],
  arch: [stops.arch[0], sideStreet.z],
  porch: [stops.porch[0], sideStreet.z],
} as const;
type Stop = keyof typeof spine;
export function neighborhoodWalk(from: Stop, to: Stop) {
  const keys = Object.keys(spine) as Stop[];
  const a = keys.indexOf(from),
    b = keys.indexOf(to);
  if (a === b) throw new Error("Choose two distinct stops");
  const order = keys.slice(Math.min(a, b), Math.max(a, b) + 1);
  if (a > b) order.reverse();
  const [startX, startZ] = spine[from];
  const cues: Parameters<typeof motionTrack>[0]["cues"] = [];
  let yaw = 0,
    end = 0,
    first = 0;
  let lastX: number = startX,
    lastZ: number = startZ;
  for (let i = 1; i < order.length; i++) {
    const [x, z] = spine[order[i]],
      [u, v] = spine[order[i - 1]];
    const heading = Math.atan2(x - u, z - v);
    if (i === 1) first = heading;
    else if (yaw !== heading) {
      end += 54;
      cues.push({ kind: "turn", yaw: heading, steps: 6, end });
    }
    yaw = heading;
    const next = order[i + 1] && spine[order[i + 1]];
    if (next && Math.atan2(next[0] - x, next[1] - z) === yaw) continue;
    const steps = Math.ceil(Math.hypot(x - lastX, z - lastZ) / 0.27) + 1;
    end += 10 * steps;
    cues.push({ kind: "walk", x, z, steps, end });
    lastX = x;
    lastZ = z;
  }
  return {
    frames: end + 1,
    pose: motionTrack({ start: [startX, startZ, first], cues }),
  };
}
