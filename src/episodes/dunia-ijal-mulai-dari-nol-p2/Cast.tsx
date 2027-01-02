import { productionCast } from "../../shared/three/productionCast";
import { RakaCharacter3D } from "../../shared/three/OfficeCharacters3D";
import { IjalCharacter3D } from "../../shared/three/IjalCharacter3D";
import { useClayIdleMotion } from "../../shared/three/ClayCharacterPrimitives";
import { beat } from "../../shared/three/universe/acting";
import { progress as p } from "../../shared/three/universe/blocking";
import { Form, Contact } from "../../shared/three/sets/locations/Clay";
import type { Point } from "../../shared/three/universe/ShotCamera";
import {
  Chair,
  RoundTable,
  Thermos,
  Mug,
} from "../dunia-ijal-mulai-dari-nol-p1/Props";
import { reach } from "../dunia-ijal-mulai-dari-nol-p1/direction";
import { staging, mix, laptopX, lid, taps } from "./blocking";
import { Laptop } from "./Laptop";

const canon = productionCast("premium");
type Actor = { f: number; voice: number; state: ReturnType<typeof staging> };
function Raka({ f, voice, state: { red, jug } }: Actor) {
  const idle = useClayIdleMotion(31, voice > 0.12, false, true);
  const b = (a: number, c: number, d: number, e: number) => beat(f, a, c, d, e);
  const friend =
    b(62, 86, 223, 254) +
    b(501, 538, 713, 750) +
    b(848, 885, 974, 1018) +
    b(1540, 1588, 1681, 1730) +
    b(2034, 2083, 2150, 2191) +
    b(2262, 2307, 2336, 2373) +
    b(2399, 2444, 2514, 2545) +
    b(2857, 2887, 2959, 3000) +
    b(3109, 3132, 3160, 3184) +
    p(f, 3203, 3230);
  const sting =
    b(685, 742, 826, 908) +
    b(1520, 1568, 1630, 1686) +
    b(1780, 1813, 1866, 1911) +
    b(2228, 2267, 2381, 2430);
  const shock = 1 - p(f, 32, 92),
    release = p(f, 2748, 2850);
  const close = b(2964, 2999, 3034, 3058),
    type = b(1406, 1426, 1542, 1564);
  const focus = b(990, 1020, 1302, 1342) + type + close;
  const lift = p(f, 3100, 3138),
    cup = b(3039, 3060, 3094, 3118);
  const pitch =
    0.095 +
    0.09 * sting +
    0.064 * focus +
    0.231 * close -
    0.079 * shock +
    0.065 * lift -
    0.052 * friend;
  const arm = (v: Point, s = 1) =>
    reach(v, 0.22 * s, 0.545 + idle.breathY, pitch + idle.torsoIdlePitch);
  const hit = Math.max(
    ...taps.map((t) => Math.max(0, 1 - Math.abs(t - f) / 3)),
  );
  const pull = b(994, 1012, 1040, 1050);
  const rest: Point = [
    0.127 - 0.043 * type + 0.02 * type * Math.sin(0.27 * f),
    0.814 - 0.025 * hit + 0.005 * Math.sin(f * 0.12) - 0.035 * pull,
    laptopX(f) - 1.35 - 0.068 - 0.09 * pull,
  ];
  const point = b(444, 468, 557, 588) + b(1100, 1120, 1140, 1170);
  const angle = -0.28 + lid(f) * (Math.PI / 2 + 0.24);
  const rim: Point = [
    0.158,
    0.735 + 0.32 * Math.cos(angle) + 0.021,
    laptopX(f) - 1.35 + 0.165 - 0.32 * Math.sin(angle),
  ];
  const key = mix(rest, [0.165, 0.938, 0.434], point);
  const grip = mix(
    mix(key, rim, close),
    [1.03 - red[2], red[1], red[0] - 1.35 - 0.079],
    cup,
  );
  const restLeft: Point = [
    -0.216 + 0.129 * type,
    0.652 +
      (0.149 + 0.013 * Math.sin(f * 0.57)) * type +
      0.034 * friend +
      0.039 * pull,
    0.174 + 0.149 * type,
  ];
  const left = mix(
    restLeft,
    [1.03 - jug[2], jug[1], jug[0] - 1.35 - 0.104],
    lift,
  );
  return (
    <RakaCharacter3D
      {...canon.raka}
      casual
      pose="idle"
      scale={1}
      position={[1.6, 0, 1.03]}
      rotation={[0, Math.PI / 2, 0]}
      dining={{}}
      sitProgress={1}
      mouthOpen={voice}
      expression={
        shock > 0.4 ? "shocked" : release > 0.5 ? "friendly" : "awkward"
      }
      feeling={{
        doubt: 0.54 * (1 - release) + 0.34 * shock,
        sad: sting * 0.82,
        relief: release * 0.78,
        smile:
          0.055 +
          0.15 * b(32, 53, 69, 97) +
          0.36 * release +
          0.48 * p(f, 3132, 3206),
      }}
      torsoPitch={pitch}
      headPitch={
        0.265 * (1 - friend) +
        0.08 * sting -
        0.15 * focus +
        0.042 * Math.sin(0.13 * f) * voice -
        0.095 * release
      }
      headYaw={
        0.63 * friend -
        0.28 * lift +
        0.13 * point +
        0.56 * b(3153, 3181, 3191, 3217)
      }
      headRoll={
        -0.07 * shock +
        0.06 * friend -
        0.092 * sting +
        0.027 * Math.sin(f * 0.05)
      }
      gaze={[0.008 * friend - 0.006 * lift, -0.009 * (1 - friend)]}
      browLift={0.024 * shock - 0.015 * sting + 0.006 * hit}
      rightArmOverride={arm(grip)}
      leftArmOverride={arm(left, -1)}
    />
  );
}
function Ijal({ f, voice, state }: Actor) {
  const { walk, origin, feet, sit, teal, red } = state;
  const idle = useClayIdleMotion(0, voice > 0.12, false, true);
  const b = (a: number, c: number, d: number, e: number) => beat(f, a, c, d, e);
  const reading =
    b(87, 113, 159, 193) +
    b(360, 392, 496, 542) +
    b(955, 995, 1302, 1353) +
    b(1403, 1444, 1567, 1613) +
    b(1882, 1920, 2085, 2122) +
    b(2493, 2537, 2741, 2774);
  const nod =
    b(1304, 1325, 1332, 1349) +
    b(2760, 2777, 2782, 2800) +
    b(2889, 2908, 2912, 2925);
  const laugh = b(3223, 3255, 3302, 3328);
  const coffee = b(2928, 2981, 3101, 3137);
  const lean =
    0.072 +
    0.155 * b(66, 90, 108, 129) +
    0.145 * b(109, 125, 134, 156) +
    0.066 * reading +
    0.09 * b(1290, 1328, 1360, 1396) +
    0.065 * coffee +
    0.036 * nod;
  const gesture =
    b(205, 222, 239, 267) +
    b(953, 990, 1033, 1069) +
    b(1624, 1674, 1702, 1748) +
    b(2113, 2151, 2181, 2201) +
    b(2380, 2406, 2434, 2464);
  const arm = (s: number, m: Point) => {
    const turn = walk.yaw;
    const dx = m[0] - origin[0],
      dz = m[2] - origin[2];
    const target: Point = [
      dx * Math.cos(turn) - dz * Math.sin(turn),
      m[1],
      dx * Math.sin(turn) + dz * Math.cos(turn) - feet.root[2] - 0.108,
    ];
    const hold =
      s < 0
        ? 1 - p(f, 94, 114)
        : 1 - p(f, 108, 128) + b(1297, 1329, 1366, 1394) + p(f, 2919, 2963);
    const rest: Point = [
      s * (0.231 + 0.051 * gesture),
      0.61 + 0.298 * gesture,
      0.168 + 0.11 * gesture,
    ];
    const hand = mix(rest, target, hold);
    hand[1] += 0.071 * Math.sin(hold * Math.PI);
    return reach(
      hand,
      s * 0.212,
      0.52 + feet.root[1] + idle.breathY,
      lean + idle.torsoIdlePitch,
    );
  };
  return (
    <IjalCharacter3D
      {...canon.ijal}
      outfit="casual"
      position={origin}
      rotation={[0, walk.yaw, 0]}
      pose={sit === 1 ? "sitting_idle" : "walking"}
      sitProgress={sit}
      motionFeet={feet}
      walkVelocityOverride={walk.velocity}
      walkPhaseOverride={(walk.step[1].z - walk.step[0].z) / 0.32}
      mouthOpen={voice}
      mouthPreset="smile"
      torsoPitch={lean}
      headYaw={p(f, 34, 75) * (-0.68 + 0.478 * reading + 0.92 * coffee)}
      eyeGaze={[-0.64 + 0.43 * reading + coffee, -0.6 * (reading + coffee)]}
      headPitch={
        0.19 * reading +
        0.3 * coffee +
        0.118 * nod +
        0.17 * (1 - sit) -
        0.07 * elevate(laugh, f)
      }
      acting={{
        headRoll:
          0.075 * gesture - 0.05 * reading + 0.034 * Math.sin(f * 0.36) * laugh,
      }}
      feeling={{
        smile: 0.34 + 0.31 * gesture + 0.3 * nod,
        doubt: 0.37 * reading,
        surprise: 0.64 * coffee,
        laugh,
      }}
      rightArmOverride={arm(1, teal)}
      leftArmOverride={arm(-1, red)}
    />
  );
}
function elevate(laugh: number, f: number) {
  return laugh * (1 + Math.sin(0.42 * f));
}
export function Cast({
  f,
  raka,
  ijal,
}: {
  f: number;
  raka: number;
  ijal: number;
}) {
  const state = staging(f);
  return (
    <>
      <Form
        at={[2, -0.023, 0.773]}
        size={[2.32, 0.046, 1.79]}
        color="#e2c199"
      />
      <RoundTable />
      <Chair at={[1.35, 0, 1.03]} yaw={Math.PI / 2} />
      <Chair at={[2, 0, state.chair]} yaw={0} />
      <Chair at={[2.74, 0, 1.03]} yaw={-Math.PI / 2} />
      <Contact x={state.origin[0]} z={state.origin[2]} w={0.56} d={0.38} />
      <Mug
        at={state.red}
        angle={Math.PI / 2 + state.walk.yaw + (p(f, 3061, 3093) * Math.PI) / 2}
        color="#da5b42"
      />
      <Mug
        at={state.teal}
        angle={Math.PI / 2 + state.walk.yaw}
        color="#119b99"
      />
      <group position={state.jug} rotation={[0, Math.PI / 2, 0]}>
        <Thermos jug={[0, 0, 0]} tip={0} />
      </group>
      <Laptop f={f} />
      <Raka f={f} state={state} voice={raka} />
      <Ijal f={f} state={state} voice={ijal} />
    </>
  );
}
