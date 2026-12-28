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
        .replace("Yo.", "Jal,")
        .replace("Ra?", "Rak?"),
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
  const sit = p(f, 974, 1000) - 0.42 * (p(f, 1280, 1312) - p(f, 1320, 1354));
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
    start: 1430,
    framing: "closeUp",
    target: [2, 1.24, 0.3],
    from: [0.08, 0.29, 2.46],
    fov: 41,
  };
  const lole: Shot = {
    start: 1541,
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
      target: [3.49, 1.15, 1.9],
      from: [-4.3, 3.5, 10.3],
      fov: 54,
      to: [-3.7, 3.18, 9.9],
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
    { ...close, start: 1334, from: [2.02, 0.08, 0.54], fov: 41 },
    reverse,
    lole,
    { ...close, start: 1693, from: [2.24, 0.53, 1.09], fov: 46 },
    { ...master, start: 1800, from: [-0.34, 1.04, 4.88] },
    { ...reverse, start: 1862, from: [0.03, 0.28, 2.35], fov: 39 },
    { ...lole, start: 1942, from: [-2.03, 0.28, 1.26] },
    { ...close, start: 2041 },
    { ...master, start: 2111, to: [0.22, 1.66, 5.61] },
  ];
}
