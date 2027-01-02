import { beat, motionTrack, type MotionPose } from "../motion";
import type { Density } from "../sets/lane/mobility";
import type { Point } from "../universe/ShotCamera";
import type { transfer } from "../motionStudy";
import { Euler, Vector3 } from "three";
import { reach, soleY } from "../ijalBlocking";

function profile(
  scale: number,
  width: number,
  face: Point,
  skin: string,
  shirt: string,
  pants: string,
  trim: string,
  hair: string,
  seed: number,
) {
  return { scale, width, face, skin, shirt, pants, trim, hair, seed };
}
export const catalog = {
  ratih: profile(
    1.04,
    0.98,
    [0.98, 1.04, 1],
    "#cd855b",
    "#247c71",
    "#293849",
    "#ffc649",
    "#39222a",
    5,
  ),
  yuni: profile(
    0.98,
    1.16,
    [1.08, 0.98, 1],
    "#ac6945",
    "#b34b4c",
    "#3d4b59",
    "#e7a735",
    "#672c52",
    33,
  ),
  damar: profile(
    1.11,
    1.12,
    [1, 1.09, 0.99],
    "#ab6740",
    "#cbab87",
    "#36384d",
    "#272c40",
    "#34252b",
    67,
  ),
  ari: profile(
    1.015,
    0.95,
    [0.94, 1.08, 1],
    "#ba7151",
    "#167a5c",
    "#283755",
    "#d9ef73",
    "#302333",
    82,
  ),
  nini: profile(
    0.927,
    1.018,
    [1.02, 0.96, 1],
    "#ce9166",
    "#82588b",
    "#543951",
    "#efb865",
    "#adaca1",
    101,
  ),
  joko: profile(
    1.02,
    1.19,
    [1.04, 1.045, 1.018],
    "#a86040",
    "#a34531",
    "#393244",
    "#ffca72",
    "#b6b4a9",
    18,
  ),
  lina: profile(
    1,
    0.917,
    [0.96, 1.05, 0.98],
    "#d4996e",
    "#ee9932",
    "#2f545e",
    "#fff1c4",
    "#512828",
    48,
  ),
  ina: profile(
    0.702,
    0.923,
    [1.175, 1.12, 1.11],
    "#d18b60",
    "#e26463",
    "#653853",
    "#ffce48",
    "#392432",
    93,
  ),
  bayu: profile(
    0.778,
    0.95,
    [1.135, 1.058, 1.08],
    "#b77148",
    "#4b9fa5",
    "#33415a",
    "#ed6036",
    "#37262b",
    39,
  ),
};
export type Person = keyof typeof catalog;
export type Location = "gang" | "warung" | "mart";
export type Task = "idle" | "parcel" | "sweep" | "seat" | "sell";
export type Cue = {
  id: string;
  person: Person;
  site: Location;
  start: number;
  end: number;
  path: (f: number) => MotionPose;
  task?: Task;
  wave?: number;
  look?: [frame: number, yaw: number];
  level?: Density;
  floor?: number;
  far?: boolean;
};
export type Crowd = Density | "off";
const tiers = { off: 0, sepi: 1, normal: 2, ramai: 3 };
export function visible(c: Cue, site: Location, f: number, density: Crowd) {
  return (
    c.site === site &&
    f >= c.start &&
    f < c.end &&
    tiers[density] >= tiers[c.level ?? "normal"]
  );
}
type Plan = Parameters<typeof motionTrack>[0];
export function resident(
  person: Person,
  site: Location,
  start: Plan["start"],
  opts: Partial<Omit<Cue, "person" | "site" | "path">> = {},
  cues?: Plan["cues"],
): Cue {
  const scale = catalog[person].scale;
  const track = motionTrack({
    start,
    scale,
    cues:
      cues ??
      (opts.task === "seat"
        ? [
            { kind: "sit", end: 50 },
            { kind: "stop", end: 900 },
          ]
        : [{ kind: "stop", end: 900 }]),
  });
  return {
    id: site + "-" + person,
    site,
    person,
    start: 0,
    end: 900,
    ...opts,
    path: (f) => track(f + (opts.task === "seat" && !cues ? 65 : 0)),
  };
}
const east = Math.PI / 2;
export const morning: Cue[] = [
  resident("nini", "gang", [-1.31, 2.91, 0.34], {
    task: "sweep",
    look: [56, 0.69],
    level: "sepi",
  }),
  resident("joko", "gang", [1.71, 2.91, -0.52], {
    task: "seat",
    wave: 109,
    look: [59, -0.34],
  }),
  resident(
    "ina",
    "gang",
    [-2.79, 4.135, east],
    { wave: 83, look: [62, 0.72] },
    [
      { kind: "walk", x: 1.24, z: 4.135, end: 210, steps: 23 },
      { kind: "stop", end: 245 },
    ],
  ),
  resident(
    "bayu",
    "gang",
    [-1.63, 4.21, east],
    { look: [28, 0.63], level: "ramai" },
    [
      { kind: "walk", x: 2.4, z: 4.21, end: 210, steps: 21 },
      { kind: "stop", end: 245 },
    ],
  ),
  resident(
    "lina",
    "gang",
    [4.81, 5.36, -east],
    { look: [124, -0.62], level: "ramai", far: true },
    [{ kind: "walk", x: -0.88, z: 5.36, end: 223, steps: 22 }],
  ),
  resident("yuni", "warung", [10, -0.219, 0], {
    task: "sell",
    level: "sepi",
    wave: 72,
    look: [38, -0.17],
  }),
  resident("ari", "warung", [9.84, 1.425, -2.836], {
    task: "parcel",
    look: [116, 0.393],
  }),
  resident("damar", "warung", [11.03, 1.65, -0.992], {
    wave: 32,
    look: [7, 0.187],
  }),
  resident(
    "lina",
    "warung",
    [6.49, 2.935, east],
    { level: "ramai", look: [61, 0.65] },
    [{ kind: "walk", x: 11.15, z: 2.935, end: 185, steps: 18 }],
  ),
  resident("bayu", "mart", [-0.819, -2.626, -2.51], {
    look: [79, 0.84],
    level: "ramai",
  }),
  resident("lina", "mart", [-1.223, -1.45, -1.98], { look: [34, -0.55] }),
];
export function acting(c: Cue, frame: number) {
  const f = frame - c.start,
    pose = c.path(f),
    t = f + catalog[c.person].seed;
  const wave =
    c.wave === undefined
      ? 0
      : beat(f, c.wave, c.wave + 14, c.wave + 37, c.wave + 54);
  const gaze = c.look
    ? beat(f, c.look[0], c.look[0] + 14, c.look[0] + 48, c.look[0] + 77)
    : 0;
  const yaw = (c.look?.[1] ?? 0) * gaze + 0.117 * Math.sin(t * 0.042);
  const pitch =
    (c.task === "sweep" ? 0.39 * (1 - gaze) : c.task === "seat" ? 0.11 : 0) +
    0.062 * Math.sin(0.096 * t) +
    0.12 * gaze * Math.sin(0.174 * t);
  return { pose, t, wave, yaw, pitch, joy: Math.max(wave, gaze), task: c.task };
}
export function service(
  f: number,
  { d, giver, look }: ReturnType<typeof transfer>,
) {
  return {
    pose: { ...d, pitch: giver.pitch },
    t: f + 5,
    wave: 0,
    yaw: -0.54 + 0.19 * look,
    pitch: 0.215 * beat(f, 0, 17, 33, 69) + 0.09 * look,
    joy: 0.32 + 0.59 * look,
    task: undefined,
  };
}
export type Acting = ReturnType<typeof acting>;
// The bristle bar follows the floor at the lowest corner during the stroke.
export function broom(t: number) {
  const angle = -0.21 + 0.394 * Math.sin(t * 0.105);
  return {
    angle,
    height: 0.803 * Math.cos(angle) + 0.1505 * Math.abs(Math.sin(angle)),
  };
}
export function armPose(a: Acting, side: number, override?: Point) {
  const { pose, wave, t, task } = a;
  const y = pose.pitch;
  const shoulder = new Vector3(
    side === 1 ? 0.22 : -0.218,
    0.52 + 0.422 * Math.cos(y),
    0.422 * Math.sin(y),
  );
  const w = side === 1 ? wave : 0;
  const target = new Vector3(
    side * 0.307,
    0.662,
    0.067 + side * pose.stride * 0.094 + 0.056 * pose.sit,
  );
  if (task === "parcel") target.set(0.22 * side, 0.809, 0.289);
  else if (task === "sweep" && side === 1)
    target.set(0.329, broom(t).height - pose.feet.root[1], 0.241);
  else if (task === "sell" && side === -1) target.set(-0.264, 0.922, 0.267);
  else if (w)
    target.lerp(
      new Vector3(0.387 + 0.062 * Math.sin(t * 0.36), 1.126, 0.135),
      w,
    );
  if (w && task !== "parcel" && task !== "sweep")
    target.z += 0.109 * Math.sin(w * Math.PI);
  if (override) target.set(...override);
  const arm = reach(shoulder, target, y, side === 1 ? 1 : -1);
  const elbow = new Vector3(0, -0.18, 0)
    .applyEuler(new Euler(...arm.shoulder))
    .applyEuler(new Euler(y, 0, 0))
    .add(shoulder);
  return { shoulder, elbow, target };
}
export function legPose(p: MotionPose, i: number) {
  const [x, y, z] = p.feet.root,
    s = i ? 1 : -1;
  const hip = new Vector3(x + s * 0.108, 0.49 + y, z);
  const k = new Vector3(0, -0.25, 0);
  const g = p.feet.gait?.[i];
  if (g) k.applyEuler(g.hip);
  else k.applyAxisAngle(new Vector3(1, 0, 0), -p.feet.angle);
  const knee = k.add(hip);
  const step = p.feet.step![i];
  const ankle = new Vector3(s * 0.108 + step.x, soleY + step.lift, step.z);
  return { hip, knee, ankle, yaw: step.yaw };
}
