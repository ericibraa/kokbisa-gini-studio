import type { Point, Shot } from "../universe/ShotCamera";

// Local coordinates: sidewalk at y=0, building fronts face +Z, rotations in radians.
export type Placement = { position: Point; yaw: number };
export type StreetLayout = {
  facade: Placement & { kind: "house" | "shop" };
  bench: Placement;
  lamp: Placement;
  scooter: Placement;
  tree: Placement;
  meeting: Placement;
  walk: [Point, Point];
};

const corner: StreetLayout = {
  facade: { position: [0, 0, -1.62], yaw: 0, kind: "shop" },
  bench: { position: [0.75, 0, 0], yaw: -0.12 },
  lamp: { position: [1.89, 0, -0.16], yaw: -0.2 },
  scooter: { position: [-1.76, 0.001, -0.27], yaw: 0.83 },
  tree: { position: [-2.58, 0, 0.19], yaw: 0 },
  meeting: { position: [-0.51, 0.00876, 0.54], yaw: 0.53 },
  walk: [
    [-3.6, 0, 1.02],
    [3.6, 0, 1.02],
  ],
};

export const streetLayouts: Record<"shopfront" | "residential", StreetLayout> = {
  shopfront: corner,
  residential: {
    ...corner,
    facade: { ...corner.facade, kind: "house" },
    scooter: { position: [-1.63, 0.001, -0.25], yaw: 1.32 },
    tree: { position: [-2.66, 0, 0.15], yaw: 0.8 },
  },
};

export const streetPalette = {
  plaster: "#ffe3a8",
  trim: "#157678",
  cream: "#fff1cf",
  awning: "#f09b32",
  roof: "#ba5440",
  door: "#94502f",
  timber: "#ce7944",
  window: "#77c7cd",
  metal: "#25424c",
  paving: "#dac6ae",
  curb: "#f4e2be",
  road: "#555969",
  leaf: "#398459",
  sprout: "#87b946",
  pot: "#d56646",
};

export type StreetPalette = typeof streetPalette;
export type StreetProps = {
  preset?: keyof typeof streetLayouts;
  layout?: StreetLayout;
  palette?: Partial<StreetPalette>;
  material?: { roughness?: number; bumpScale?: number };
  lighting?: "morning_bright" | "sunset_orange";
  density?: "sparse" | "full";
  seed?: number;
  streetName?: string;
  shopName?: string;
  showScooter?: boolean;
};

function offset({ position: [x, y, z], yaw }: Placement, dx: number, dy: number, dz: number): Point {
  return [x + dx * Math.cos(yaw) + dz * Math.sin(yaw), y + dy, z - dx * Math.sin(yaw) + dz * Math.cos(yaw)];
}

export function streetAnchors(layout: StreetLayout) {
  const { bench, meeting, facade } = layout;
  const seat = { position: offset(bench, -0.27, 0.144, 0.065), yaw: bench.yaw - 0.19 };
  const [x, , z] = meeting.position;
  const midX = (x + seat.position[0]) / 2;
  const cameras = {
    wide: { framing: "wide", target: [midX, 1.7, 0], from: [1.24, 0.96, 10.08] },
    pair: { framing: "twoShot", target: [midX, 1.05, (z + seat.position[2]) / 2], from: [-0.25, -0.18, 4.9] },
    detail: { framing: "closeUp", target: [x + 0.034, 1.29, z - 0.015], from: [1.04, 0.18, 2.68] },
  } satisfies Record<string, Omit<Shot, "start">>;
  return {
    standing: meeting,
    seat,
    walk: layout.walk,
    cameras,
    benchApproach: offset(bench, -0.27, 0, 0.65),
    doorway: offset(facade, -1.12, 0, 0.53),
    scooter: layout.scooter,
  };
}
