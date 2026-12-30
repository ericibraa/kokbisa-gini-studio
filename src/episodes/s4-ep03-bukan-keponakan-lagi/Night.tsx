import { useCurrentFrame } from "remotion";
import {
  choice,
  pressure,
  nightStart,
  morning,
  flashback,
  voice,
} from "../../data/s4_ep3";
import {
  RakaCharacter3D,
  PakHendraCharacter3D,
} from "../../shared/three/OfficeCharacters3D";
import {
  MeetingRoomSet,
  OfficeRollingChair3D,
} from "../../shared/three/sets/MeetingRoomSet3D";
import {
  ShotCamera,
  type Shot,
  type Point,
} from "../../shared/three/universe/ShotCamera";
import { beat } from "../../shared/three/universe/acting";
import { progress as p } from "../../shared/three/universe/blocking";
import { grip, mix } from "../s4-ep02-catatan-tambahan/Items";
import { Document, ChatPhone } from "./Props";

const decision = pressure.durationInFrames;
const proof = decision + 389;
const boss: Shot = {
  start: 0,
  framing: "medium",
  target: [0.014, 1.204, -0.79],
  from: [0.34, 0.23, 1.067],
  fov: 58,
};
const raka: Shot = {
  start: 213,
  framing: "closeUp",
  target: [0.49, 1.26, 0.64],
  from: [0.27, 0.08, -1.77],
  fov: 42,
};
const penShot: Shot = {
  start: 260,
  framing: "ots",
  target: [0.265, 0.8, 0.09],
  from: [0.49, 0.62, -0.372],
  fov: 48,
};
const shots: [Shot, ...Shot[]] = [
  {
    start: flashback - nightStart,
    framing: "twoShot",
    target: [0.24, 1.083, -0.241],
    from: [3.42, 0.44, 0.13],
    to: [3.29, 0.39, 0.12],
    fov: 72,
  },
  boss,
  {
    start: 51,
    framing: "ots",
    target: [0.22, 0.802, -0.62],
    from: [0.72, 0.91, 0.29],
    fov: 56,
    endTarget: [0.22, 0.8, 0.08],
  },
  {
    start: 82,
    framing: "ots",
    target: [0.237, 0.8, 0.1],
    from: [0.01, 1.2, -0.08],
    fov: 48,
  },
  raka,
  penShot,
  { ...raka, start: 300, from: [0.265, 0.155, -1.936], fov: 43 },
  {
    ...boss,
    start: 398,
    framing: "closeUp",
    target: [0.005, 1.402, -0.994],
    from: [0.49, 0.035, 1.25],
  },
  {
    start: 493,
    framing: "twoShot",
    target: [0.24, 1.083, -0.241],
    from: [3.42, 0.44, 0.13],
    fov: 72,
  },
  {
    ...boss,
    start: 549,
    target: [0.005, 1.433, -0.998],
    from: [0.314, -0.035, 1.2],
  },
  { ...penShot, start: 637, from: [0.46, 0.52, -0.327] },
  { ...raka, start: 682, from: [0.45, 0.034, -1.63] },
  {
    ...raka,
    start: 753,
    framing: "ots",
    target: [0.41, 1.15, 0.61],
    from: [0.49, 0.24, -2.37],
    fov: 44,
  },
  {
    ...boss,
    start: 812,
    target: [0, 1.405, -1.18],
    from: [0.72, 0.105, 1.24],
  },
  { ...raka, start: 864, from: [0.55, 0.078, -1.71] },
  {
    ...boss,
    start: decision,
    from: [0.33, 0.076, 1.21],
    target: [0, 1.38, -1.017],
  },
  {
    ...raka,
    start: decision + 95,
    framing: "medium",
    target: [0.446, 1.16, 0.612],
    from: [0.508, 0.23, -1.986],
    fov: 45,
  },
  { ...penShot, start: decision + 166 },
  {
    ...raka,
    start: decision + 205,
    from: [0.24, 0.05, -1.89],
    to: [0.184, 0.04, -1.732],
  },
  {
    ...boss,
    start: decision + 311,
    from: [0.39, 0.05, 1.2],
    target: [0, 1.423, -1.197],
  },
  {
    ...penShot,
    start: decision + 335,
    from: [0.62, 0.8, -0.485],
    endTarget: [0.246, 0.8, -0.607],
  },
  {
    ...raka,
    start: decision + 366,
    framing: "medium",
    target: [0.594, 1.122, 0.53],
    from: [0.844, 0.32, -1.31],
    fov: 46,
  },
  {
    start: proof,
    framing: "ots",
    target: [0.723, 1.067, 0.316],
    from: [0.528, 0.36, 0.72],
    fov: 43,
  },
  { ...raka, start: proof + 111, from: [0.56, 0.15, -1.77] },
  {
    ...boss,
    start: decision + 531,
    from: [0.39, 0.042, 1.214],
    target: [0, 1.425, -1.18],
  },
];

// Convert the original flashback blocking to the episode clock once.
const nightShots: [Shot, ...Shot[]] = [
  { ...shots[0], start: flashback },
  ...shots
    .slice(1)
    .map((shot) => ({ ...shot, start: shot.start + nightStart })),
];

// The hand accelerates the prop, then friction slows its free travel.
function slide(f: number, start: number, release: number, end: number) {
  const travel = (release - start) / (end - start);
  if (f <= release)
    return travel * Math.pow(Math.max(0, (f - start) / (release - start)), 2);
  return (
    1 - (1 - travel) * Math.pow(Math.max(0, (end - f) / (end - release)), 2)
  );
}

export function Night() {
  const f = useCurrentFrame() - nightStart,
    s = f - decision;
  const scene = s < 0 ? pressure : choice;
  const local = s < 0 ? f : s;
  const push = slide(f, 52, 60, 81);
  const back = slide(s, 342, 347, 365);
  const paper = -0.66 + 0.778 * push;
  const pen = paper + 0.033 - 0.802 * back;
  const pressureLean = beat(f, 390, 433, 614, 692);
  const startle = beat(s, 3, 38, 67, 122);
  const shock = beat(s, 301, 322, 475, 573);
  const handing = beat(f, 26, 50, 60, 88);
  const lean =
    0.046 +
    0.466 * handing +
    0.167 * pressureLean +
    0.21 * startle -
    0.091 * shock;
  const bossHand = mix(
    [0.28, 0.66, 0.216],
    [0.228, 0.759, Math.min(0.59, (paper + 1.064) / 1.1)],
    handing,
  );
  const hesitation = beat(f, 218, 278, 657, 694);
  const steady = p(f, 666, 713);
  const returnPen = beat(s, 310, 339, 347, 369);
  const reach = beat(f, 226, 269, 675, 743) + beat(s, 137, 174, 306, 339);
  const palm = mix(
    [0.205, 0.55, 0.164],
    [
      0.225,
      0.749 + 0.015 * Math.sin(f * 0.45) * hesitation,
      0.439 + 0.012 * Math.sin(f * 0.39) * hesitation,
    ],
    reach,
  );
  const contact = mix(
    palm,
    [0.226, 0.699, Math.min(0.558, (0.64 - pen - 0.035) / 1.05)],
    returnPen,
  );
  const phoneLift = p(s, 354, 395);
  const phone: Point = [
    -0.234,
    0.466 + 0.482 * phoneLift,
    0.235 + 0.104 * phoneLift,
  ];
  const focus = beat(s, 355, 384, 417, 460);
  const pitch =
    0.05 + 0.16 * reach + 0.405 * returnPen + 0.035 * focus - 0.044 * steady;
  const down =
    beat(f, 49, 80, 282, 306) +
    beat(f, 599, 640, 672, 716) +
    beat(s, 146, 173, 188, 220) +
    beat(s, 327, 344, 375, 431);
  const pak = beat(s, 283, 302, 307, 320);
  return (
    <>
      <ShotCamera shots={nightShots} duration={morning} />
      <MeetingRoomSet
        preset="boss_office"
        nightMode
        season3Quality
        showResignationLetter={false}
      />
      <OfficeRollingChair3D
        position={[0.49, 0, 0.745]}
        rotation={[0, Math.PI, 0]}
      />
      <Document paper={paper} pen={pen} />
      <PakHendraCharacter3D
        season3Quality
        position={[0, 0, -1.174]}
        expression={f < 399 ? "persuasive" : "neutral"}
        flatBlink
        {...voice(scene, local, "Pak Hendra")}
        mouthPreset="neutral"
        torsoPitch={lean}
        headPitch={
          0.114 -
          0.6 * lean +
          0.22 * handing -
          0.084 * shock +
          0.054 * beat(f, 522, 542, 555, 580)
        }
        headYaw={0.248 - 0.117 * handing + 0.115 * shock}
        rightArmOverride={grip(bossHand, 0.236, 0.52, lean)}
        leftArmOverride={{
          shoulder: [-0.19 - 0.68 * pressureLean - 0.56 * startle, 0, -0.14],
          elbowPitch: -0.32 - 0.87 * startle - 0.42 * pressureLean,
        }}
      />
      <group
        position={[0.49, 0.11, 0.64]}
        rotation={[0, Math.PI, 0]}
        scale={1.05}
      >
        <RakaCharacter3D
          season3Quality
          scale={1}
          sitProgress={1}
          pose="idle"
          expression="awkward"
          mouthPreset="neutral"
          {...voice(scene, local, "Raka")}
          headYaw={0.243 + 0.168 * down - 0.64 * focus - 0.057 * pak}
          headPitch={
            -0.032 +
            0.325 * down -
            0.68 * pitch +
            0.077 * pak +
            0.076 * beat(f, 311, 324, 336, 353)
          }
          gaze={[
            0.008 * hesitation - 0.017 * focus,
            -0.014 * down + 0.004 * steady,
          ]}
          browLift={-0.015 * hesitation - 0.013 * pak + 0.006 * steady}
          headRoll={-0.065 * hesitation + 0.029 * focus}
          torsoPitch={pitch}
          rightArmOverride={grip(contact, 0.22, 0.4, pitch)}
          leftArmOverride={grip(
            [phone[0] - 0.052, phone[1] - 0.06, phone[2] - 0.02],
            -0.22,
            0.4,
            pitch,
          )}
        />
        <ChatPhone at={phone} angle={0.27} />
      </group>
    </>
  );
}
