import { productionCast } from "../../shared/three/productionCast";
import { LoleCharacter3D } from "../../shared/three/OfficeCharacters3D";
import { SariCharacter3D } from "../../shared/three/SariCharacter3D";
import { MiraCharacter3D } from "../../shared/three/MiraCharacter3D";
import { useClayIdleMotion } from "../../shared/three/ClayCharacterPrimitives";
import { Form as F, Contact } from "../../shared/three/sets/locations/Clay";
import { beat } from "../../shared/three/motion";
import { progress as p } from "../../shared/three/universe/blocking";
import type { Point } from "../../shared/three/universe/ShotCamera";

import { reach } from "../dunia-ijal-mulai-dari-nol-p1/direction";
import {
  actor,
  blend,
  departure,
  device,
  side,
  slip,
  menuX,
  type Friend,
} from "./stage";
import { Mobile } from "./Order";

const lole = productionCast("premium").lole;
const looks: Record<Friend, number[][]> = {
  Lole: [
    [0, 0.26, 0.78],
    [32, 0.21, 1],
    [105, 0.72, 0],
    [168, -0.58, 0.13],
    [200, -0.32, 0.48],
    [281, 0.57, 0.03],
    [345, -0.18, 0.67],
    [440, -0.54, 0.2],
    [481, -0.72, 0],
    [596, 0.73, 0],
    [708, 0.38, 0.29],
    [780, 0, 0.86],
    [817, -0.76, 0.04],
    [881, 0.04, 0.66],
    [918, -0.55, 0.09],
    [992, 0, 0.69],
    [1067, 0.62, 0.24],
    [1200, 0.79, 0],
    [1240, 0.27, 0.81],
    [1347, 0.18, 0.96],
    [1425, 0.73, 0.09],
    [1492, -0.19, 0.61],
    [1540, -0.71, 0.03],
    [1615, 0, 0.9],
    [1681, -0.51, 0.62],
    [1712, 0.69, 0],
    [1863, 0.46, 0.49],
    [1938, 0.57, 0.08],
    [2008, -0.65, 0.03],
    [2053, -0.14, 0.72],
    [2147, -0.69, 0.04],
    [2255, -0.44, 0.72],
    [2293, 0.65, 0],
    [2414, 0.71, 0.05],
    [2516, 0.17, 0.52],
    [2568, 0.73, 0.03],
    [2624, 0.27, 0.91],
    [2674, 0.68, 0.07],
    [2747, -0.57, 0],
    [2820, 0.1, 0.58],
    [2866, 0.76, 0],
    [2974, 0.44, 0.02],
    [3013, -0.64, 0.02],
    [3052, 0.64, 0],
    [3115, -0.56, 0],
    [3147, 0, 0.05],
  ],
  Sari: [
    [0, 0.74, 0],
    [200, 0.53, 0.15],
    [270, -0.07, 0],
    [343, 0.36, 0.58],
    [431, 0.78, 0],
    [510, 0.15, 0.68],
    [567, 0.76, 0.03],
    [618, -0.12, 0.03],
    [697, -0.24, 0.51],
    [779, 0.23, 0.72],
    [802, 0.8, 0.01],
    [912, 0.6, 0.08],
    [981, 0, 0.69],
    [1099, -0.12, 0],
    [1203, 0.7, 0.08],
    [1370, 0.84, 0],
    [1430, 0.53, 0.83],
    [1481, 0.75, 0.06],
    [1542, 0.55, 0.61],
    [1576, 0.78, 0],
    [1694, 0.48, 0.84],
    [1775, -0.05, 0],
    [1898, 0.76, 0],
    [2016, 0.57, 0.07],
    [2077, 0.39, 0.69],
    [2143, 0.77, 0.03],
    [2219, -0.04, 0],
    [2281, 0.75, 0.04],
    [2394, -0.02, 0.02],
    [2467, 0.27, 0.75],
    [2543, 0.08, 0.16],
    [2633, -0.34, 0.74],
    [2727, 0.72, 0.03],
    [2815, 0, 0.48],
    [2866, 0.71, 0],
    [3040, 0.82, 0.02],
    [3130, 0.2, 0],
  ],
  Mira: [
    [0, -0.7, 0],
    [200, -0.5, 0.21],
    [278, 0.1, 0.03],
    [382, -0.4, 0.55],
    [433, -0.78, 0],
    [545, 0, 0.02],
    [604, -0.21, 0.72],
    [642, -0.72, 0.09],
    [701, 0.07, 0],
    [773, -0.89, 0.36],
    [834, -0.65, 0.77],
    [936, 0.15, 0.76],
    [1050, 0.31, 0.8],
    [1170, 0.29, 0.71],
    [1215, -0.72, 0],
    [1335, 0.31, 0.65],
    [1397, -0.71, 0.04],
    [1513, 0.07, 0.06],
    [1602, -0.44, 0.82],
    [1650, -0.77, 0],
    [1731, -0.12, 0.84],
    [1816, -0.66, 0.05],
    [1920, -0.77, 0],
    [2076, 0.08, 0.04],
    [2245, -0.69, 0.04],
    [2331, -0.31, 0.73],
    [2408, -0.69, 0.04],
    [2453, 0.25, 0.72],
    [2560, -0.79, 0.04],
    [2644, -0.54, 0.05],
    [2713, 0.28, 0.81],
    [2790, 0.07, 0],
    [2866, -0.74, 0.02],
    [2997, -0.85, 0],
    [3126, -0.33, 0.07],
  ],
};
function look(name: Friend, f: number) {
  const marks = looks[name];
  let i = 0;
  while (i + 1 < marks.length && marks[i + 1][0] <= f) i++;
  const [t, x, y] = marks[i],
    last = marks[Math.max(0, i - 1)];
  const u = p(f, t, t + 17);
  return [last[1] + (x - last[1]) * u, last[2] + (y - last[2]) * u];
}
export function Diner({
  name,
  f,
  speech,
}: {
  name: Friend;
  f: number;
  speech: number;
}) {
  const L = name === "Lole",
    S = name === "Sari",
    outside = f >= departure;
  const { at, yaw, pose } = actor(name, f),
    { palm, grip } = device(name, f);
  const b = (a: number, c: number, d: number, e: number) => beat(f, a, c, d, e);
  const [turn, down] = look(name, f),
    [eye, lower] = look(name, f + 6);
  const relief = p(f, 2410, 2480),
    delay = L ? 12 : S ? 6 : 0;
  const laugh = b(3056 + delay, 3082 + delay, 3133 + delay, 3188);
  const ripple = laugh * Math.sin(f * 0.39 + delay);
  const pause = b(1255, 1325, 1690, 1815) + 0.66 * b(1906, 1952, 1997, 2032);
  const nod = L
    ? b(464, 476, 480, 493) +
      b(1336, 1355, 1362, 1379) +
      b(2611, 2629, 2633, 2650)
    : S
      ? b(860, 877, 882, 899) +
        b(1865, 1880, 1889, 1904) +
        b(2218, 2236, 2242, 2262)
      : b(637, 649, 655, 674) +
        b(2382, 2410, 2417, 2435) +
        b(2567, 2581, 2590, 2610);
  const shake = L
    ? b(854, 866, 892, 909) * Math.sin(f * 0.31) +
      0.61 * b(1882, 1895, 1917, 1934) * Math.sin(f * 0.27)
    : 0;
  const tender = S
    ? b(1254, 1338, 1677, 1738)
    : b(1413, 1434, 1514, 1568) + b(1790, 1841, 1945, 2012);
  const paper = L
    ? b(2222, 2241, 2375, 2402)
    : S
      ? b(1490, 1513, 1555, 1585) + b(2055, 2086, 2125, 2150)
      : 0;
  const point = L
    ? b(402, 437, 477, 497) + b(1598, 1631, 1692, 1720)
    : S
      ? b(497, 521, 578, 612) + b(795, 817, 841, 867)
      : b(593, 622, 657, 733);
  const give = !S && !L ? b(643, 677, 707, 734) + b(2541, 2575, 2593, 2615) : 0;
  const no = L
    ? b(845, 872, 902, 936) + 0.64 * b(1973, 2014, 2047, 2080)
    : S
      ? b(2150, 2173, 2227, 2258)
      : b(1393, 1425, 1464, 1500);
  const two = L ? b(3007, 3037, 3077, 3104) : 0;
  const lean =
    pose.pitch +
    0.069 * down +
    0.102 * point +
    (S ? 0.205 * b(502, 527, 554, 588) : 0) +
    0.152 * paper +
    0.083 * nod +
    0.056 * ripple +
    0.037 * speech;
  const yawHead =
    turn +
    0.14 * shake -
    0.026 * pose.stride +
    0.026 * Math.sin(0.049 * f + delay);
  const idle = useClayIdleMotion(
    L ? 11 : S ? 23 : 36,
    speech > 0.12,
    false,
    true,
  );
  const arm = (s: number) => {
    const holds = side[name] === s;
    const swing = outside ? 0.105 * pose.stride * s : 0;
    let v: Point = [s * 0.261, 0.624 + 0.03 * pose.sit, 0.119 + swing];
    const free = !holds;
    if (holds) {
      v = blend(v, [palm[0] - pose.feet.root[0], palm[1], palm[2]], grip);
      v[1] += 0.107 * Math.sin(grip * Math.PI);
    }
    if (free) {
      v = blend(
        v,
        [s * 0.272, 0.922 + 0.085 * speech, 0.316],
        Math.max(no, give, !L ? 0.77 * laugh : 0),
      );
      v = blend(
        v,
        [s * (S ? 0.145 : 0.137), 0.808 + 0.014 * Math.sin(0.24 * f), 0.46],
        point,
      );
      if (S)
        v = blend(
          v,
          [0.114, 0.766, 0.85 + menuX(f) - 0.255],
          b(507, 529, 554, 579),
        );
      if (paper > 0) {
        const [x, y, z] = slip(f);
        const edge: Point = L
          ? [x + 0.046, y + 0.033, z + 0.84 - 0.101]
          : [-z - 0.072, y + 0.04, x + 0.85 - 0.09];
        v = blend(v, edge, paper);
      }
      if (!L && !S) {
        const take = b(824, 852, 892, 928);
        v = blend(v, [-0.306, 0.81, 0.358], take);
      }
      if (L) {
        v = blend(v, [-0.285, 1.082, 0.29], two);
      }
    }
    // The shoulders rotate in the torso before the common two-link solve.
    return {
      ...reach(
        v,
        s * (L ? 0.224 : 0.22),
        0.52 + idle.breathY + pose.feet.root[1],
        lean + idle.torsoIdlePitch,
      ),
      handOpen: free ? no + give : 0,
    };
  };
  const arms = { leftArmOverride: arm(-1), rightArmOverride: arm(1) };
  const smile =
    0.24 + 0.13 * Math.sin(0.046 * f) + 0.38 * relief + 0.42 * laugh;
  const female = {
    ...pose.clay,
    ...arms,
    headYaw: yawHead,
    lean: lean / 0.24,
    smile: Math.min(1, smile + 0.18 * (1 - tender) - 0.18 * tender),
    sad: tender * 0.34,
    gaze: [eye * 0.21, -0.207 * lower] as [number, number],
    mouthOpen: Math.max(speech, laugh * 0.39 + ripple * 0.16),
  };
  const surprise = 1 - p(f, 58, 148) + 0.44 * b(1211, 1243, 1282, 1325);
  return (
    <>
      <group position={[at[0], 0, at[2]]} rotation={[0, yaw, 0]}>
        <group position={[0, 0, -pose.feet.root[2]]}>
          <Contact x={0} z={0} w={0.53} d={0.35} />
          {L ? (
            <LoleCharacter3D
              {...lole}
              outfit="casual"
              position={[0, 0, 0]}
              pose={outside ? "walking" : "idle"}
              holdingCup={false}
              motionFeet={pose.feet}
              sitProgress={pose.sit}
              walkPhaseOverride={-pose.stride}
              walkVelocityOverride={pose.rig.walkVelocityOverride}
              torsoPitch={lean}
              headYaw={yawHead}
              headPitch={
                0.198 * down +
                0.071 * nod -
                0.07 * surprise -
                0.078 * laugh +
                0.044 * ripple
              }
              mouthOpen={speech}
              feeling={{
                smile: Math.max(0, smile - 0.26 * pause),
                sad: 0.49 * pause,
                surprise,
                laugh,
                deadpan: 0.65 * b(2962, 2981, 3041, 3069),
              }}
              acting={{
                headRoll:
                  0.045 * Math.sin(f * 0.046) - 0.092 * pause + 0.071 * shake,
                eyeGaze: [eye * 0.76, -lower * 0.81],
                browLift: [
                  0.017 * surprise - 0.009 * pause,
                  0.019 * surprise + 0.012 * pause,
                ],
              }}
              {...arms}
            />
          ) : S ? (
            <SariCharacter3D {...female} />
          ) : (
            <MiraCharacter3D {...female} />
          )}
        </group>
        <Mobile name={name} f={f} />
        {two > 0.94 && (
          <group
            position={[-0.285, 1.082 + pose.feet.root[1], 0.29]}
            scale={Math.min(1, (two - 0.94) * 17)}
          >
            {[-1, 1].map((k) => (
              <F
                key={k}
                kind="orb"
                at={[k * 0.027, 0.054, 0]}
                turn={[0, 0, -k * 0.246]}
                color="#cc9060"
                size={[0.017, 0.063, 0.018]}
              />
            ))}
          </group>
        )}
      </group>
    </>
  );
}
