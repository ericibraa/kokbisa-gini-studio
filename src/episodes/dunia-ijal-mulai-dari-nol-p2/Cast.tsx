import { useClayIdleMotion } from "../../shared/three/ClayCharacterPrimitives";
import { IjalCharacter3D } from "../../shared/three/IjalCharacter3D";
import { RakaCharacter3D } from "../../shared/three/OfficeCharacters3D";
import { productionCast } from "../../shared/three/productionCast";
import { beat } from "../../shared/three/universe/acting";
import {
  progress as p,
  walkToStop,
} from "../../shared/three/universe/blocking";
import type { Point } from "../../shared/three/universe/ShotCamera";
import { dialogue, reach, seats } from "./direction";
import { p2PropsState } from "./Props";

const canon = productionCast("premium");

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
function blend(a: Point, b: Point, t: number): Point {
  return [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
}

function RakaP2({ f }: { f: number }) {
  const speech = dialogue(f)("Raka");
  const idle = useClayIdleMotion(31, speech > 0.05, false, true);

  // Raka sits at Seat 0 [1.26, 0, 1.03] throughout S1..S6, then stands smoothly in S7 to grab thermos!
  const standT = p(f, 3120, 3154);
  const sit = 1 - standT;
  const pos: Point = [
    seats[0][0] + 0.14 * standT,
    0,
    seats[0][2] - 0.05 * standT,
  ];
  const yaw = Math.PI / 2 - 0.28 * standT;

  // Emotional arc: disbelief/defensive -> awkward honesty -> focused competence -> vulnerable -> calm relief -> playful!
  const disbelief = beat(f, 8, 26, 98, 128);
  const defensive = beat(f, 250, 272, 345, 380) + beat(f, 592, 610, 678, 705);
  const shame =
    beat(f, 732, 762, 882, 918) +
    beat(f, 1440, 1468, 1568, 1600) +
    beat(f, 1765, 1790, 1882, 1908) +
    beat(f, 2238, 2266, 2384, 2418);
  const focus =
    beat(f, 1070, 1096, 1300, 1326) +
    beat(f, 1910, 1938, 2092, 2116) +
    beat(f, 2515, 2545, 2748, 2775);
  const relief = p(f, 2765, 2810);
  const playful = p(f, 3115, 3150);

  // Looking at Ijal (left-forward) vs laptop (down-forward)
  const lookAtIjal =
    beat(f, 122, 150, 238, 262) +
    beat(f, 475, 500, 600, 625) +
    beat(f, 682, 702, 742, 765) +
    beat(f, 938, 962, 1058, 1080) +
    beat(f, 1308, 1332, 1396, 1416) +
    beat(f, 1585, 1610, 1748, 1770) +
    beat(f, 2098, 2120, 2208, 2230) +
    beat(f, 2255, 2278, 2468, 2494) +
    beat(f, 2895, 2918, 3008, 3022) +
    p(f, 3112, 3138);

  const lean =
    0.09 * focus +
    0.06 * shame -
    0.03 * relief +
    0.05 * beat(f, 3015, 3028, 3042, 3060);

  // Hands interact realistically with laptop keyboard, closing lid, and thermos!
  const typing =
    (beat(f, 248, 260, 278, 290) +
      beat(f, 1068, 1084, 1240, 1260) +
      beat(f, 1418, 1436, 1506, 1525) +
      beat(f, 1915, 1935, 2000, 2020) +
      beat(f, 2212, 2224, 2242, 2252) +
      beat(f, 2715, 2732, 2750, 2764)) *
    0.024 *
    Math.sin(f * 0.65);

  const closeLid = beat(f, 3012, 3026, 3040, 3058);
  const grabThermos = p(f, 3150, 3182);

  const hip = 0.52 + idle.breathY;
  const rightTarget = blend(
    blend(
      [0.2, 0.72 + typing, 0.34],
      [0.16, 0.84 - 0.1 * closeLid, 0.44],
      closeLid,
    ),
    [0.26, 0.92, 0.4],
    grabThermos,
  );
  const leftTarget = blend(
    [-0.18, 0.72 - typing, 0.34],
    [-0.22, 0.76, 0.24],
    standT,
  );

  const arm = (pt: Point, side: -1 | 1) =>
    reach(pt, side * 0.22, hip, lean + idle.torsoIdlePitch);

  return (
    <RakaCharacter3D
      {...canon.raka}
      casual
      plantFeet
      sitProgress={sit}
      position={pos}
      rotation={[0, yaw, 0]}
      pose="idle"
      expression={
        playful > 0.5 || relief > 0.5
          ? "friendly"
          : shame > 0.45 || defensive > 0.45
            ? "awkward"
            : "polite"
      }
      feeling={{
        sad: Math.min(1, shame * 0.85),
        doubt: Math.min(1, disbelief * 0.78 + defensive * 0.65),
        relief: Math.min(1, focus * 0.45 + relief * 0.9),
        smile: Math.min(1, relief * 0.58 + playful * 0.85),
      }}
      mouthOpen={speech}
      mouthPreset={
        speech > 0.05
          ? "open_talk"
          : relief > 0.5 || playful > 0.5
            ? "smile"
            : "neutral"
      }
      torsoPitch={lean}
      headYaw={0.44 * Math.min(1, lookAtIjal) - 0.08 * focus}
      headPitch={
        0.16 * focus +
        0.14 * shame -
        0.05 * disbelief -
        0.04 * playful -
        0.08 * Math.min(1, lookAtIjal)
      }
      gaze={[
        0.38 * Math.min(1, lookAtIjal),
        -0.24 * focus - 0.16 * shame + 0.08 * relief,
      ]}
      rightArmOverride={arm(rightTarget, 1)}
      leftArmOverride={arm(leftTarget, -1)}
    />
  );
}

function IjalP2({ f }: { f: number }) {
  const speech = dialogue(f)("Ijal");
  const idle = useClayIdleMotion(7, speech > 0.05, false, true);
  const { ijalMug } = p2PropsState(f);

  // Ijal walks out from home doorway [2, 0, -0.78] -> Seat 1 [2, 0, 0.24] carrying both mugs, then sits smoothly!
  const walk = walkToStop(f, {
    from: [2.0, -0.78],
    to: [2.0, 0.24],
    start: 12,
    stop: 112,
  });
  const sit = p(f, 142, 168);
  const pos: Point = [walk.position[0], 0, walk.position[2]];

  const towardRaka =
    0.72 -
    0.42 * beat(f, 368, 392, 470, 492) -
    0.45 * beat(f, 1080, 1105, 1245, 1268) -
    0.42 * beat(f, 3035, 3052, 3105, 3122);

  const smile =
    0.34 +
    0.26 * beat(f, 128, 152, 240, 265) +
    0.24 * beat(f, 1312, 1335, 1400, 1425) +
    0.22 * beat(f, 2390, 2412, 2480, 2500) +
    0.28 * beat(f, 2895, 2918, 3000, 3020) +
    0.42 * p(f, 3230, 3260);
  const laugh = beat(f, 3236, 3252, 3278, 3305);

  const lean =
    0.09 * beat(f, 114, 128, 138, 150) +
    0.11 * beat(f, 385, 412, 478, 502) +
    0.08 * beat(f, 1315, 1338, 1368, 1392) +
    0.08 * beat(f, 3036, 3052, 3092, 3112);

  const hip = 0.52 + idle.breathY;
  const carry = 1 - p(f, 128, 144);
  const pullMug = beat(f, 1316, 1332, 1368, 1388);
  const checkColdMug = beat(f, 3036, 3050, 3098, 3118);

  const leftTarget = blend(
    blend([-0.16, 0.72, 0.3], [ijalMug[0] - 2.0, 0.84, ijalMug[2] - 0.24], Math.max(pullMug, checkColdMug)),
    [-0.18, 0.94, 0.34],
    carry,
  );
  const rightTarget = blend([0.18, 0.72, 0.28], [0.2, 0.94, 0.34], carry);

  const arm = (pt: Point, side: -1 | 1) =>
    reach(pt, side * 0.22, hip, lean + idle.torsoIdlePitch);

  return (
    <IjalCharacter3D
      {...canon.ijal}
      outfit="casual"
      plantFeet
      sitProgress={sit}
      position={pos}
      rotation={[0, 0, 0]}
      pose={sit > 0.5 ? "sitting_idle" : f < 116 ? "walking" : "idle"}
      walkPhaseOverride={walk.walkPhaseOverride}
      walkVelocityOverride={walk.walkVelocityOverride}
      levelStride
      expression={laugh > 0.3 ? "proud" : "curious"}
      feeling={{
        smile: Math.min(1, smile),
        doubt: beat(f, 3038, 3054, 3102, 3120) * 0.45,
        surprise: beat(f, 3038, 3050, 3076, 3092) * 0.32,
        laugh,
      }}
      mouthOpen={Math.max(speech, laugh * 0.55)}
      mouthPreset={speech > 0.05 ? "open_talk" : "smile"}
      torsoPitch={lean}
      headYaw={-0.46 * towardRaka}
      headPitch={
        0.16 * beat(f, 385, 412, 478, 502) +
        0.2 * checkColdMug -
        0.04 * laugh
      }
      eyeGaze={[-0.35 * towardRaka, -0.18 * checkColdMug + 0.04]}
      leftArmOverride={f < 146 || pullMug > 0.05 || checkColdMug > 0.05 ? arm(leftTarget, -1) : undefined}
      rightArmOverride={f < 146 ? arm(rightTarget, 1) : undefined}
      showLanyard={false}
    />
  );
}

export function CastP2({ f }: { f: number }) {
  return (
    <>
      <RakaP2 f={f} />
      <IjalP2 f={f} />
    </>
  );
}
