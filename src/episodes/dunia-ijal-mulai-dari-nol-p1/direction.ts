import { journey } from "./journey";
import { Euler, Vector3 } from "three";
import {
  walkToStop,
  progress as p,
} from "../../shared/three/universe/blocking";
import { marks } from "../../shared/three/sets/lane/map";
import type { Point, Shot } from "../../shared/three/universe/ShotCamera";
import type { ArmJointConfig } from "../../shared/three/ClayCharacterPrimitives";
import timing from "./timing.json";

export const timeline = timing.scenes.map((s, i) => ({
  ...s,
  start: timing.scenes.slice(0, i).reduce((n, x) => n + x.durationInFrames, 0),
  captions: s.captions
    .filter((c) => !(c.speaker === "Ijal" && c.text.trim() === "e"))
    .map((c) => ({
      ...c,
      text: c.text
        .replace(/^gua$/, "Gua")
        .replace(/^ bilang(?= *$)/, c.startMs > 4000 ? " Bilang" : " bilang")
        .replace("Yo.", "Jal,")
        .replace(/Ra([?.])/, "Rak$1")
        .replace(/^tadi$/, "Tadi")
        .replace(/\bmasalahnya$/, "Masalahnya,")
        .replace(/\bGue\b/g, "Gua")
        .replace(/\bbalas\b/g, "bales"),
    })),
}));
export function dialogue(f: number) {
  const s = timeline.filter((s) => s.start <= f).at(-1)!;
  const local = f - s.start;
  return (who: "Raka" | "Ijal" | "Lole") =>
    s.speakerTurns.some(
      (t) => t.speaker === who && local >= t.startFrame && local < t.endFrame,
    )
      ? (s.mouthEnvelopeBySpeaker[who]?.[local] ?? 0)
      : 0;
}

// Solve the sculpted arm from the shoulder to the centre of the palm.
// Work in torso space so breathing and leaning don't move a planted hand.
export function reach(
  target: Point,
  shoulder: number,
  hip: number,
  pitch: number,
): ArmJointConfig {
  const v = new Vector3(...target);
  v.y -= hip;
  v.applyAxisAngle(new Vector3(1, 0, 0), -pitch).sub(
    new Vector3(shoulder, 0.422, 0),
  );
  const a = 0.18,
    b = 0.226;
  const bend = Math.acos(
    Math.min(1, Math.max(-1, (v.lengthSq() - a * a - b * b) / (2 * a * b))),
  );
  const lift =
    Math.atan2(Math.hypot(v.x, v.z), -v.y) -
    Math.atan2(b * Math.sin(bend), a + b * Math.cos(bend));
  const e = new Euler(-lift, Math.atan2(v.x, v.z), 0, "YXZ").reorder("XYZ");
  return { shoulder: [e.x, e.y, e.z], elbowPitch: -bend };
}
export const seats: Point[] = [
  [1.26, 0, 1.03],
  [2, 0, 0.24],
  [2.74, 0, 1.03],
];
const street: [number, number] = [3.58, 3.35];
const back: [number, number] = [3.86, 3.42];
const bridge: [number, number] = [marks.gate[0], 2.84];
const entry: [number, number] = [marks.start[0], 0.36];
const aisle: [number, number] = [1.415, 0.36];
export function blocking(f: number) {
  const step =
    f < 795
      ? walkToStop(f, { from: street, to: back, start: 271, stop: 291 })
      : f < 873
        ? walkToStop(f, { from: back, to: bridge, start: 795, stop: 873 })
        : f < 925
          ? walkToStop(f, { from: bridge, to: entry, start: 873, stop: 925 })
          : f < 954
            ? walkToStop(f, { from: entry, to: aisle, start: 925, stop: 954 })
            : walkToStop(f, {
                from: aisle,
                to: [aisle[0], seats[0][2]],
                start: 954,
                stop: 974,
              });
  const sit = p(f, 974, 1000);
  const phase = step.walkPhaseOverride * (f < 795 ? -1 : 1);
  const position: Point = [
    step.position[0] - (aisle[0] - seats[0][0]) * sit,
    step.position[1] - 0.49 * (1 - Math.cos(0.36 * phase)) + 0.13524 * sit,
    step.position[2],
  ];
  const yaw =
    -1.8 +
    0.36 * p(f, 785, 799) -
    1.7 * p(f, 864, 881) -
    1.57 * p(f, 917, 932) -
    1.57 * (p(f, 947, 959) - p(f, 964, 981));
  return { position, yaw, sit, phase, velocity: step.walkVelocityOverride };
}
export function world(origin: Point, yaw: number, offset: Point): Point {
  return new Vector3(...offset)
    .applyAxisAngle(new Vector3(0, 1, 0), yaw)
    .add(new Vector3(...origin))
    .toArray();
}
export function shots(f: number, phone: Point): [Shot, ...Shot[]] {
  const { position: r, yaw } = blocking(f);
  const face = world(r, yaw, [0, 1.28, 0.06]);
  const ots: Shot = {
    start: 87,
    framing: "ots",
    target: world(r, yaw, phone),
    from: world([0, 0, 0], yaw, [0.365, 0.244, -0.483]),
    fov: 45,
  };
  const master: Shot = {
    start: 336,
    framing: "wide",
    target: [2, 1, 0.89],
    from: [0.22, 1.32, 5.04],
    fov: 48,
  };
  const reverse: Shot = {
    start: 2021,
    framing: "closeUp",
    target: [2, 1.24, 0.3],
    from: [0.08, 0.29, 2.46],
    fov: 41,
  };
  const lole: Shot = {
    start: 2141,
    framing: "closeUp",
    target: [2.71, 1.25, 1],
    from: [-2.22, 0.15, 0.97],
    fov: 39,
  };
  const close: Shot = {
    start: 1111,
    framing: "closeUp",
    target: [1.31, 1.23, 1.03],
    from: [2.02, 0.13, 0.88],
    fov: 42,
  };
  return [
    {
      start: 0,
      framing: "closeUp",
      target: face,
      from: world([0, 0, 0], yaw, [-0.37, 0.013, 2.29]),
      fov: 41,
    },
    ots,
    {
      start: 192,
      framing: "closeUp",
      target: face,
      from: world([0, 0, 0], yaw, [0.87, 0.16, 2.1]),
      fov: 37,
    },
    {
      start: 231,
      framing: "wide",
      target: [2.72, 1.0, 3.79],
      from: [8.7, 3.1, 0.51],
      fov: 65,
      to: [7.1, 2.12, 0.38],
    },
    master,
    {
      start: 399,
      framing: "medium",
      target: [1.93, 1.09, 0.51],
      from: [-0.49, 0.5, 2.84],
      fov: 43,
    },
    {
      start: 483,
      framing: "twoShot",
      target: [2.45, 1.16, 0.74],
      from: [-0.81, 0.48, 3.6],
      fov: 48,
    },
    { ...ots, start: 593 },
    {
      start: 728,
      framing: "closeUp",
      target: face,
      from: world([0, 0, 0], yaw, [-0.61, 0.05, 2.27]),
      fov: 40,
    },
    {
      start: 805,
      framing: "wide",
      target: [1.92, 1.12, 1.72],
      endTarget: [0.65, 1.12, 1.72],
      from: [-0.82, 1.31, -3.11],
      fov: 65,
    },
    {
      start: 877,
      framing: "tracking",
      target: world(r, 0, [0, 1.03, 0]),
      from: [-0.64, 0.52, -2.72],
      fov: 52,
    },
    {
      start: 919,
      framing: "wide",
      target: [1.64, 1, 0.62],
      from: [-0.18, 1.57, 5.45],
      fov: 54,
    },
    { ...reverse, start: 949, from: [0.04, 0.14, 2.24], fov: 39 },
    { ...master, start: 990 },
    { ...lole, start: 1040 },
    close,
    {
      start: 1219,
      framing: "twoShot",
      target: [1.63, 1.15, 0.69],
      from: [0.21, 0.6, 3.86],
      fov: 46,
    },
    {
      ...close,
      start: 1286,
      target: [1.39, 1.14, 1.05],
      from: [2.03, 0.28, 1.24],
      to: [1.89, 0.18, 1.09],
      fov: 45,
    },
    // Raka reads the unanswered question. Look past his left shoulder.
    {
      start: 1340,
      framing: "ots",
      target: [1.64, 1.006, 1.398],
      from: [-0.44, 0.27, 0.135],
      to: [-0.421, 0.259, 0.115],
      fov: 56,
    },
    { ...lole, start: 1437, to: [-2.02, 0.11, 0.92] },
    {
      ...close,
      start: 1588,
      from: [2.13, 0.12, 0.95],
      to: [1.93, 0.08, 0.73],
      fov: 40,
    },
    {
      ...master,
      start: 1754,
      target: [1.9, 1.01, 0.91],
      from: [-0.53, 1.46, 4.28],
      fov: 51,
    },
    { ...close, start: 1825, from: [2.02, 0.08, 0.54], fov: 41 },
    {
      ...master,
      start: 1962,
      target: [2, 1.04, 0.79],
      from: [0.25, 1.08, 4.69],
      fov: 48,
    },
    {
      ...reverse,
      target: [1.96, 1.135, 0.42],
      from: [0.11, 0.51, 2.66],
      to: [0.13, 0.32, 2.51],
      fov: 44,
    },
    lole,
    {
      ...close,
      start: 2267,
      from: [2.24, 0.45, 1.09],
      to: [2.02, 0.19, 0.76],
      fov: 44,
    },
    { ...master, start: 2401, from: [0.38, 1.02, 4.96] },
    { ...reverse, start: 2464, from: [-0.15, 0.18, 2.19], fov: 39 },
    {
      ...close,
      start: 2543,
      from: [2.24, 0.17, 1.21],
      to: [1.94, 0.05, 0.81],
      fov: 41,
    },
    { ...lole, start: 2665, from: [-2.13, 0.19, 1.03] },
    { ...reverse, start: 2716, from: [0.03, 0.18, 2.29], fov: 41 },
    {
      ...close,
      start: 2782,
      target: [1.41, 1.055, 1.02],
      from: [2.22, 0.59, 1.12],
      to: [2.05, 0.22, 0.97],
      endTarget: [1.34, 1.19, 1.02],
      fov: 46,
    },
    { ...master, start: 2923, from: [-0.34, 1.04, 4.88] },
    { ...reverse, start: 2985, from: [0.03, 0.28, 2.35], fov: 39 },
    { ...lole, start: 3065, from: [-2.03, 0.28, 1.26] },
    { ...close, start: 3164 },
    { ...master, start: 3234, to: [0.22, 1.66, 5.61] },
  ];
}

export function premiumShots(f: number, phone: Point): [Shot, ...Shot[]] {
  const { position: r, yaw } = journey("raka", f, 0);
  const face = world(r, yaw, [0, 1.24, 0.05]);
  const screen: Shot = {
    start: 87,
    framing: "ots",
    target: world(r, yaw, phone),
    from: world([0, 0, 0], yaw, [0.365, 0.27, -0.51]),
    fov: 45,
  };
  const base = shots(f, phone);
  return [
    {
      start: 0,
      framing: "tracking",
      target: face,
      from: [-2.28, 0.066, 0.16],
      to: [-2.29, 0.067, -0.11],
      fov: 42,
    },
    {
      start: 53,
      framing: "wide",
      target: world(r, 0, [0, 1, 0]),
      from: [-5.91, 1.53, 1.53],
      fov: 46,
    },
    screen,
    {
      start: 192,
      framing: "closeUp",
      target: face,
      from: [-2.13, 0.13, -0.48],
      fov: 40,
    },
    {
      start: 231,
      framing: "tracking",
      target: world(r, 0, [-1.2, 1, 0.16]),
      from: [7.66, 2.82, 0.81],
      fov: 57,
    },
    {
      start: 292,
      framing: "medium",
      target: face,
      from: [-2.8, 0.22, 0.69],
      to: [-2.3, 0.12, 0.51],
      fov: 41,
    },
    {
      start: 336,
      framing: "wide",
      target: [1.81, 1, 0.89],
      from: [0.18, 1.24, 5.55],
      fov: 48,
    },
    ...base.filter((s) => s.start > 336 && s.start < 593),
    { ...screen, start: 593 },
    {
      start: 728,
      framing: "closeUp",
      target: face,
      from: [-2.34, 0.14, -0.23],
      to: [-1.77, 0.058, 0.16],
      endTarget: world(r, yaw, [0, 1.36, 0.05]),
      fov: 40,
    },
    {
      start: 805,
      framing: "wide",
      target: [1.46, 1, 1.91],
      endTarget: [0.86, 1, 1.97],
      from: [-1.98, 1.37, 5.28],
      fov: 55,
    },
    {
      start: 837,
      framing: "twoShot",
      target: [0.58, 1.14, 2.04],
      endTarget: [0.18, 1.14, 2.04],
      from: [-1.91, 1.11, -3.36],
      fov: 52,
    },
    {
      start: 877,
      framing: "tracking",
      target: world(r, 0, [0, 1.06, 0]),
      from: [-0.64, 0.52, -2.72],
      fov: 52,
    },
    ...base
      .filter((s) => s.start >= 919)
      .map((s) => {
        if (s.start === 949)
          return {
            ...s,
            framing: "twoShot" as const,
            target: [1.63, 1.18, 0.62] as Point,
            from: [0.54, 0.52, 3.72] as Point,
            fov: 47,
          };
        if (s.start === 990)
          return {
            ...s,
            target: [1.79, 0.99, 0.91] as Point,
            from: [-0.21, 1.16, 5.29] as Point,
          };
        if (s.start === 1754)
          return { ...s, from: [0.28, 1.55, 4.91] as Point };
        if (s.start === 1588) return { ...s, endFov: 36 };
        if (s.start === 2464) return { ...s, to: [0.14, 0.12, 2.05] as Point };
        return s;
      }),
  ];
}
