import type { Point } from "../../universe/ShotCamera";
import { progress, walkToStop } from "../../universe/blocking";
import { beat } from "../../universe/acting";

export type Cue = { start: number; duration: number };
export const clock = (frame: number, cue: Cue) =>
  100 * Math.min(1, Math.max(0, (frame - cue.start) / Math.max(1, cue.duration - 1)));
export type Sale = Cue & {
  activity: "serve" | "arrange" | "greet";
  gesture: "nod" | "tilt";
  gaze: "auto" | Point;
  // Lateral shift along the service opening. Keep both actors and their grips aligned.
  offsetX: number;
  from: [number, number];
  drink: "TEH" | "JERUK";
};
export const morningSale: Sale = {
  start: 0,
  duration: 360,
  activity: "serve",
  gesture: "nod",
  gaze: "auto",
  offsetX: 0,
  from: [-0.69, 3.58],
  drink: "TEH",
};
export const counterTop = 0.816;

export function mix(a: Point, b: Point, t: number, arc = 0): Point {
  return [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t + arc * Math.sin(t * Math.PI),
    a[2] + (b[2] - a[2]) * t,
  ];
}
export function shift([x, y, z]: Point, dx: number, dy: number, dz: number): Point {
  return [x + dx, y + dy, z + dz];
}

export function salePose(frame: number, scene: Sale) {
  const t = clock(frame, scene);
  const at = (a: number, b: number) => progress(t, a, b);
  const pulse = (a: number, b: number, c: number, d: number) => beat(t, a, b, c, d);
  const serving = scene.activity === "serve";
  const arranging = scene.activity === "arrange";
  const x = scene.offsetX;
  const owner: Point = [x, 0, -0.124];
  const customer = walkToStop(t, { from: scene.from, to: [x, 0.911], start: 0, stop: 21, minimumSteps: 10 });
  const facing = customer.yaw < 0 ? -Math.PI : Math.PI;
  const yaw = customer.yaw + (facing - customer.yaw) * at(15, 21);
  const paid = at(39, 42);
  const received = at(71, 74);
  const noteMeet: Point = [x - 0.212, 1.04, 0.436];
  const bottleMeet: Point = [x + 0.212, 1.052, 0.449];
  const tray: Point = [-0.515, counterTop + 0.037, 0.32];
  const stock: Point = [0.485, counterTop + 0.136, 0.257];
  const note = mix(noteMeet, tray, at(42, 54), 0.066);
  const bottle = arranging
    ? mix(stock, [0.485, stock[1], 0.451], at(35, 65), 0.067)
    : mix(stock, bottleMeet, serving ? at(57, 69) : 0, 0.111);
  const cashGrip = shift(note, 0, 0.038, -0.103);
  const drinkGrip = shift(bottle, 0, 0, -0.112);
  const restL: Point = [x - 0.343, 0.913, 0.173],
    restR: Point = [x + 0.349, 0.91, 0.158];
  const left = serving
    ? mix(mix(restL, cashGrip, at(31, 38), 0.059), restL, at(55, 63), 0.091)
    : mix(restL, [x - 0.464, 1.34, 0.071], pulse(12, 32, 61, 84), 0.03);
  const reach = arranging ? pulse(10, 33, 67, 91) : serving ? pulse(48, 56, 74, 83) : 0;
  const right = mix(restR, drinkGrip, reach, 0.057);
  const watchCash = serving ? pulse(31, 36, 49, 54) : 0;
  const watchDrink = arranging ? pulse(6, 19, 71, 93) : serving ? pulse(49, 55, 69, 76) : 0;
  const gaze =
    scene.gaze === "auto"
      ? mix(mix([customer.position[0], 1.36, customer.position[2]], note, watchCash), bottle, watchDrink)
      : scene.gaze;
  const nod = pulse(23, 27, 28, 32) + pulse(79, 83, 84, 89);
  return {
    t,
    owner,
    customer,
    yaw,
    left,
    right,
    note,
    bottle,
    paid,
    received,
    gaze,
    nod,
    reach,
    serving,
    pay: pulse(28, 37, 42, 51),
    take: pulse(59, 69, 74, 86),
    smile: pulse(17, 25, 87, 99),
    glance: pulse(28, 34, 44, 49) + pulse(55, 64, 77, 83),
  };
}
export type TradePose = ReturnType<typeof salePose>;
