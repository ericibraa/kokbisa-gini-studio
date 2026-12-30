import { useCurrentFrame } from "remotion";
import {
  pressure,
  choice,
  send,
  interview,
  voice,
  logIn,
  logOut,
} from "../../data/s4_ep2";
import {
  LoleCharacter3D,
  PakHendraCharacter3D,
} from "../../shared/three/OfficeCharacters3D";
import { OfficeDeskSet } from "../../shared/three/sets/OfficeDeskSet3D";
import {
  ShotCamera,
  type Point,
  type Shot,
} from "../../shared/three/universe/ShotCamera";
import { useClayIdleMotion } from "../../shared/three/ClayCharacterPrimitives";
import {
  progress as p,
  walkToStop,
} from "../../shared/three/universe/blocking";
import { beat } from "../../shared/three/universe/acting";
import { Bag, Notebook, Phone, Worktop, grip, mix, packing } from "./Items";

const lole: Shot = {
  start: 0,
  framing: "closeUp",
  target: [-0.94, 1.337, 0.16],
  from: [0.64, 0.045, 2.02],
  fov: 41,
};
const pair: Shot = {
  start: 75,
  framing: "twoShot",
  target: [-0.48, 1.24, 0.29],
  from: [-0.37, 0.49, 4.12],
  fov: 48,
};
const morningShots: [Shot, ...Shot[]] = [
  lole,
  pair,
  { ...lole, start: 153, from: [0.93, 0.16, 2.11] },
  {
    start: logIn,
    framing: "ots",
    target: [-0.83, 0.804, 0.589],
    from: [-0.14, 1.24, 0.78],
    fov: 46,
  },
  { ...pair, start: logOut, from: [-0.83, 0.37, 4.07] },
  {
    start: 388,
    framing: "closeUp",
    target: [-0.038, 1.394, 0.46],
    from: [-2.12, 0.081, 1.32],
    fov: 41,
  },
  { ...lole, start: 461, from: [1.04, 0.22, 1.97] },
  { ...pair, start: 519, from: [0.39, 0.71, 4.15] },
  {
    start: interview,
    framing: "medium",
    target: [-1.139, 0.909, 0.61],
    from: [-0.035, 1.07, 1.57],
    fov: 41,
  },
  { ...lole, start: 619, from: [-0.52, 0.187, 1.96] },
];
const eveningShots: [Shot, ...Shot[]] = [
  {
    start: 0,
    framing: "medium",
    target: [-1.034, 1.54, 0.19],
    from: [-0.56, 0.36, 2.56],
    fov: 48,
  },
  {
    start: 107,
    framing: "medium",
    target: [-1, 1.439, 0.16],
    from: [0.76, 0.36, 2.59],
    fov: 47,
  },
  {
    start: send + 12,
    framing: "closeUp",
    target: [-0.585, 0.913, 0.386],
    from: [1.22, 1.08, 1.21],
    fov: 40,
    endTarget: [-0.501, 0.846, 0.259],
  },
];
function Boss({ f }: { f: number }) {
  const { position, walkPhaseOverride, walkVelocityOverride } = walkToStop(f, {
    from: [-0.033, 0.496],
    to: [2.55, 0.806],
    start: 535,
    stop: 579,
  });
  const turn = p(f, 518, 542),
    warn = beat(f, 331, 387, 480, 529);
  const soft = 1 - p(f, 150, 178);
  const point = beat(f, 69, 96, 125, 161) + beat(f, 417, 441, 459, 488);
  return (
    <PakHendraCharacter3D
      season3Quality
      scale={1.065}
      position={position}
      rotation={[0, -0.956 + 2.409 * turn, 0]}
      expression={soft > 0.5 ? "persuasive" : "neutral"}
      pose={f < 535 ? "idle" : "walking"}
      walkPhaseOverride={walkPhaseOverride}
      walkVelocityOverride={walkVelocityOverride}
      {...voice(pressure, f, "Pak Hendra")}
      mouthPreset={soft > 0.5 ? "smile" : "neutral"}
      torsoPitch={0.04 + 0.117 * warn}
      headPitch={0.114 + 0.104 * beat(f, 488, 499, 503, 516) - 0.088 * turn}
      headYaw={(-0.41 + 0.085 * point) * (1 - turn)}
      leftArmOverride={
        f >= 534
          ? undefined
          : {
              shoulder: [-0.29 - 0.44 * point, 0, -0.12 - 0.32 * point],
              elbowPitch: -0.47 - 0.71 * point,
              handOpen: soft,
            }
      }
    />
  );
}
export function Office({ morning }: { morning: boolean }) {
  const f = useCurrentFrame(),
    scene = morning ? pressure : choice;
  const voiceL = voice(scene, f, "Lole");
  const idle = useClayIdleMotion(11, voiceL.isTalking, false, true);
  const doubt = beat(f, 153, 174, 196, 215);
  const glance = morning ? beat(f, 189, 214, 273, 313) + p(f, 548, 572) : 1;
  const relax = morning ? beat(f, 603, 621, 633, 654) : p(f, 140, 191);
  const packingNow = morning ? 0 : p(f, send + 1, send + 16);
  const lean = 0.036 + 0.056 * glance + 0.05 * packingNow - 0.055 * doubt;
  const tremble = morning
    ? beat(f, interview - 2, interview + 2, interview + 12, interview + 16)
    : beat(f, 0, 5, 14, 18);
  const lower = morning ? 0 : p(f, send + 1, send + 23);
  const phone: Point = morning
    ? [-0.19 + 0.012 * tremble * Math.sin(f * 2), 0.791, 0.452]
    : mix(
        [-0.127 + 0.005 * tremble * Math.sin(f * 2), 1.017, 0.372],
        [-0.25, 0.791, 0.44],
        lower,
      );
  const { at, angle, palm } = packing(morning ? 0 : f);
  const arm = (pt: Point, s: number) =>
    grip(pt, 0.224 * s, 0.4 + idle.breathY, lean + idle.torsoIdlePitch);
  const typing = morning ? 0 : beat(f, 93, 110, send, send + 6);
  const tap = 0.014 * Math.sin(f * 1.1) * typing;
  const trace = morning ? beat(f, 174, 218, 286, 328) : 0;
  const right = mix(
    mix(
      [0.2, 0.848, 0.338],
      [0.17 + 0.038 * Math.sin(f * 0.073), 0.859, 0.388],
      trace,
    ),
    [-0.058, 0.931 + tap, 0.306 + tap],
    typing,
  );
  const pick = morning ? 0 : p(f, send + 2, send + 9);
  const release = morning ? 0 : p(f, send + 60, send + 79);
  const reach = mix(mix(right, palm, pick), [0.315, 0.974, 0.117], release);
  reach[1] -= 0.127;
  const left: Point = morning
    ? [-0.277, 0.695, 0.321]
    : [phone[0] - 0.066, phone[1] - 0.18 + 0.061 * lower, phone[2] - 0.057];
  return (
    <>
      <ShotCamera
        duration={scene.durationInFrames}
        shots={morning ? morningShots : eveningShots}
      />
      <OfficeDeskSet
        mood={morning ? "office_day" : "sunset_orange"}
        officeVariant="legacy"
        hideLoleNotebook
        loleChairRotationY={0}
        loleChairPosition={[-0.95, 0, 0.09]}
        leftMonitorVariant="spreadsheet"
      />
      {morning && <Boss f={f} />}
      <group position={[-0.95, 0, 0.15]}>
        <Worktop morning={morning} />
        {!morning && <Bag />}
        <Notebook at={at} angle={angle} />
        <Phone
          at={phone}
          rotation={[
            morning ? Math.PI / 2 : 0.34 + lower * (Math.PI / 2 - 0.34),
            0,
            0,
          ]}
          lit={!morning || f >= interview}
        />
        <LoleCharacter3D
          season3Quality
          position={[0, 0.127, 0]}
          pose="sitting_coffee"
          holdingCup={false}
          sitProgress={1}
          expression={relax > 0.6 ? "relaxed" : "serious"}
          {...voiceL}
          mouthPreset={
            doubt > 0.55 || (morning && relax > 0.47) ? "smile" : "neutral"
          }
          headYaw={
            morning
              ? (0.53 + 0.131 * p(f, 12, 44)) * (1 - glance) -
                0.27 * p(f, 544, 578) +
                0.21 * trace
              : -0.22 + 0.69 * packingNow
          }
          headPitch={
            morning
              ? -0.137 + 0.454 * glance - 0.045 * doubt - 0.113 * relax
              : 0.194 + 0.17 * packingNow - 0.116 * relax
          }
          torsoPitch={lean}
          leftArmOverride={arm(left, -1)}
          rightArmOverride={arm(reach, 1)}
          acting={{
            eyeGaze: [
              morning
                ? 0.86 * (1 - glance) - 0.38 * glance
                : -0.33 + 0.79 * packingNow,
              0.22 - 0.94 * glance,
            ],
            headRoll: morning
              ? -0.057 - 0.083 * doubt + 0.057 * relax
              : 0.035 - 0.071 * relax,
            browLift: [
              -0.011 +
                0.017 * beat(f, 9, 35, 48, 81) +
                0.017 * doubt -
                0.014 * relax,
              -0.013 + 0.018 * beat(f, 12, 36, 61, 92) - 0.013 * relax,
            ],
          }}
        />
      </group>
    </>
  );
}
