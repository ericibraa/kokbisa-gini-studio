import { anchor, lane, marks, type Lot } from "./map";
import { footLock, planSteps } from "../../universe/blocking";
const east = Math.PI / 2;
export const road = {
  left: lane.junction,
  right: lane.junction + 4.5,
  start: 17,
  end: 41,
};
export const commonsLots = {
  market: { origin: [10, 0, 15.94], yaw: east },
  post: { origin: [18.55, 0, 16], yaw: -east },
  court: { origin: [20.75, 0, 24], yaw: 0 },
  balcony: { origin: [8.7, 0, 21], yaw: east },
  studio: { origin: [9.65, 0, 27], yaw: east },
  gable: { origin: [19.65, 0, 32.5], yaw: -east },
  garden: { origin: [27.4, 0, 21], yaw: -east },
  laundry: { origin: [27.4, 0, 27], yaw: -east },
} satisfies Record<string, Lot>;
export const links = {
  gate: marks.gate,
  warung: marks.counter,
  market: anchor(commonsLots.market, [0, 0, 1.4]),
  post: anchor(commonsLots.post, [0, 0, 1.63]),
  court: anchor(commonsLots.court, [-3.9, 0, -3]),
  north: anchor(commonsLots.court, [-6.75, 0, 10]),
  east: anchor(commonsLots.court, [5, 0, -6]),
};
// Continuous walking clock. The edit skips straight stretches at cuts only.
export const cuts = [
  [0, 0],
  [65, 184],
  [126, 344],
  [207, 503],
  [272, 614],
  [318, 701],
  [373, 800],
];
export const worldFrames = 474;
export function travelTime(f: number) {
  const [cut, start] = cuts.filter(([at]) => at <= f).at(-1)!;
  return f - cut + start;
}
export const paths = {
  sari: planSteps([
    [0, 0, 3.72, east],
    [369, 13.53, 3.72, east, 41],
    [405, 14.54, 4.08, 0.88, 4],
    [441, 14.94, 5.05, 0, 4],
    [738, 14.94, 15.94, 0, 33],
    [810, 14.94, 18.58, 0, 8],
    [846, 15.36, 19.57, 0.8, 4],
    [882, 16.35, 20, east, 4],
    [900, 16.68, 20, east, 2],
  ]),
  mira: planSteps([
    [0, 13.23, 32, Math.PI],
    [900, 13.23, 2, Math.PI, 100],
  ]),
};
export const travel = (actor: keyof typeof paths, t: number) =>
  footLock(paths[actor], t);
export const cycle: import("./mobility").Ride = {
  from: [14.03, 29],
  start: 0,
  yaw: Math.PI,
  speed: 0.087,
  slowSpeed: 0.067,
  brake: [184, 214],
  resume: [240, 265],
};

export const errand: import("./mobility").Route = {
  from: [11.12, 14.1],
  legs: [{ to: [11.12, 16.32], depart: 252, arrive: 340 }],
};
