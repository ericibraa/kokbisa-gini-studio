import type { Point, Shot } from "../../universe/ShotCamera";

export type Lot = { origin: Point; yaw: number };
export const lots = {
  home: { origin: [0, 0, 0], yaw: 0 },
  terrace: { origin: [6.125, 0, 0], yaw: 0 },
  shop: { origin: [10, 0, 0], yaw: 0 },
  opposite: { origin: [18.6, 0, 4], yaw: -Math.PI / 2 },
} satisfies Record<string, Lot>;

export function anchor({ origin: [x, y, z], yaw }: Lot, [u, v, w]: Point): Point {
  return [x + u * Math.cos(yaw) + w * Math.sin(yaw), y + v, z + w * Math.cos(yaw) - u * Math.sin(yaw)];
}

export const lane = { edge: 2.076, drainEnd: 2.4, farEdge: 6, junction: 11.75 };
export const marks = {
  door: anchor(lots.home, [0, 0.3, -1.5]),
  start: anchor(lots.home, [0, 0, 0.61]),
  gate: anchor(lots.home, [0, 0, 1.83]),
  bend: anchor(lots.home, [0, 0, 1.97]),
  stop: anchor(lots.terrace, [-2.06, 0, 3.33]),
  neighborDoor: anchor(lots.terrace, [0.91, 0.14, -0.39]),
  gardener: anchor(lots.terrace, [-0.49, 0, 1.99]),
  counter: anchor(lots.shop, [0, 0, 1.38]),
};

export const views = {
  west: {
    start: 0,
    framing: "wide",
    target: anchor(lots.home, [3.05, 1.55, 1.05]),
    from: [-14.64, 7.49, 8.07],
    fov: 50,
  },
  east: {
    start: 0,
    framing: "wide",
    target: anchor(lots.terrace, [-0.13, 1.49, 1.02]),
    from: [12.52, 7.64, 8.29],
    fov: 54,
  },
} satisfies Record<string, Shot>;

// Origins sit at the façade. Local +Z points out into the yard.
export const lifeLots = {
  gable: { origin: [-4.95, 0, lane.farEdge + 3], yaw: Math.PI },
  balcony: { origin: [0.2, 0, lane.farEdge + 2.75], yaw: Math.PI },
  kioskRoof: { origin: [4.73, 0, lane.farEdge + 3.15], yaw: Math.PI },
  west: { origin: [-13.28, 0, -0.32], yaw: 0 },
} satisfies Record<string, Lot>;

export const lifeMarks = {
  sweep: anchor(lifeLots.kioskRoof, [0.36, 0, 1.63]),
  groceries: anchor(lifeLots.gable, [0.92, 0, 1.55]),
  balconyGate: anchor(lifeLots.balcony, [0.6, 0, 2.41]),
};
