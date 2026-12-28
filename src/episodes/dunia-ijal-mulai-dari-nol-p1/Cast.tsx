import { IjalCharacter3D } from "../../shared/three/IjalCharacter3D";
import {
  RakaCharacter3D,
  LoleCharacter3D,
} from "../../shared/three/OfficeCharacters3D";
import { useClayIdleMotion } from "../../shared/three/ClayCharacterPrimitives";
import {
  progress as p,
  walkToStop,
} from "../../shared/three/universe/blocking";
import { beat } from "../../shared/three/universe/acting";
import type { Point } from "../../shared/three/universe/ShotCamera";
import { Form } from "../../shared/three/sets/locations/Clay";
import { blocking, dialogue, reach, seats } from "./direction";
import { coffee, Phone } from "./Props";

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
function blend(a: Point, b: Point, t: number): Point {
  return [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
}
export function handset(f: number): Point {
  const lower = p(f, 751, 793);
  return [
    0.177 +
      0.115 * lower +
      0.005 * Math.sin(f * 3) * beat(f, 596, 599, 605, 609),
    1.052 - 0.451 * lower,
    0.424 - 0.42 * lower,
  ];
}
function Raka({ f }: { f: number }) {
  const { position, yaw, phase, velocity, sit } = blocking(f);
  const speech = dialogue(f)("Raka");
  const idle = useClayIdleMotion(31, !!speech, false, true);
  const look =
    beat(f, 24, 43, 58, 81) + beat(f, 184, 217, 311, 334) + p(f, 736, 766);
  const guard = 1 - p(f, 1540, 1740);
  const shame =
    beat(f, 1113, 1157, 1171, 1198) + beat(f, 1314, 1359, 1386, 1435);
  const jal = beat(f, 1195, 1230, 1538, 1564) + beat(f, 1778, 1814, 1930, 1966);
  const laugh = p(f, 2111, 2135) * (0.5 + 0.5 * Math.sin(f * 0.51));
  const pitch =
    0.018 +
    0.064 * guard +
    0.081 * shame +
    0.042 * laugh +
    0.16 * beat(f, 966, 982, 985, 1008);
  const hip = 0.52 - 0.12 * sit + idle.breathY;
  const arm = (pt: Point, s = 1) =>
    reach(pt, 0.22 * s, hip, pitch + idle.torsoIdlePitch);
  const [x, y, z] = handset(f);
  const { cup } = coffee(f);
  const pickup = p(f, 1701, 1731);
  const tap =
    beat(f, 620, 635, 640, 648) +
    beat(f, 650, 665, 682, 692) +
    beat(f, 694, 703, 705, 714) +
    beat(f, 99, 112, 145, 163);
  const focus = f < 794 ? 1 - look : shame;
  return (
    <group position={position} rotation={[0, yaw, 0]}>
      <RakaCharacter3D
        scale={1}
        season3Quality
        casual
        worried={f < 756 || (f > 1129 && f < 1549)}
        expression={f < 1699 ? "awkward" : "friendly"}
        pose={f >= 794 && f < 974 ? "walking" : "idle"}
        walkPhaseOverride={phase}
        walkVelocityOverride={velocity}
        sitProgress={sit}
        mouthOpen={Math.max(speech, 0.48 * laugh)}
        mouthPreset={f > 1698 || (f >= 985 && f < 1128) ? "smile" : "neutral"}
        torsoPitch={pitch}
        headPitch={
          0.155 * focus +
          0.098 * shame -
          0.067 * jal +
          0.06 * beat(f, 747, 753, 756, 767) -
          0.088 * laugh
        }
        headRoll={
          -0.066 * guard + 0.1 * beat(f, 1561, 1590, 1695, 1731) + 0.042 * laugh
        }
        headYaw={
          f < 795
            ? 0.21 * (1 - look) - 0.25 * look
            : f < 979
              ? -0.42 * beat(f, 863, 888, 910, 935)
              : 0.61 * jal - 0.25 * shame
        }
        gaze={[
          0.009 * Math.max(jal, focus) - 0.007 * look * (f < 795 ? 1 : 0),
          -0.008 * focus + 0.005 * look,
        ]}
        browLift={
          -0.024 +
          0.005 * guard +
          0.009 * beat(f, 596, 605, 612, 627) +
          0.014 * beat(f, 1750, 1764, 1785, 1800)
        }
        rightArmOverride={
          f < 794
            ? arm([x + 0.096, y - 0.146, z - 0.107])
            : f < 974
              ? undefined
              : arm(
                  blend(
                    [0.214, 0.471 + 0.25 * Math.sin(Math.PI * pickup), 0.174],
                    [1.03 - cup[2], cup[1] - 0.144, cup[0] - 1.26 - 0.115],
                    pickup,
                  ),
                )
        }
        leftArmOverride={
          f < 794
            ? arm(
                blend(
                  [-0.245, 0.552, 0.103],
                  [0.087, 0.952 + 0.011 * Math.sin(f * 1.4), 0.315],
                  tap,
                ),
                -1,
              )
            : f < 974
              ? undefined
              : {
                  shoulder: [-0.36 - 0.3 * speech, 0, -0.11],
                  elbowPitch: -0.58 - 0.36 * speech,
                }
        }
      />
      {f < 794 && (
        <group position={[x, y, z]}>
          <Phone f={f} />
        </group>
      )}
    </group>
  );
}
function Ijal({ f }: { f: number }) {
  const speech = dialogue(f)("Ijal");
  const idle = useClayIdleMotion(0, !!speech, false, true);
  const sit = 1 - beat(f, 763, 789, 907, 935);
  const walk =
    f < 868
      ? walkToStop(f, {
          from: [2, 0.24],
          to: [1.22, 0.24],
          start: 789,
          stop: 826,
        })
      : walkToStop(f, {
          from: [1.22, 0.24],
          to: [2, 0.24],
          start: 871,
          stop: 907,
        });
  const welcome = beat(f, 789, 826, 870, 921);
  const pours = beat(f, 346, 381, 490, 513);
  const push = beat(f, 1419, 1446, 1481, 1514);
  const type = beat(f, 534, 558, 595, 609);
  const { jug, cup, tip } = coffee(f);
  const nod = beat(f, 1856, 1869, 1874, 1886) + beat(f, 1460, 1471, 1476, 1490);
  const laugh = p(f, 2109, 2131) * (0.5 + 0.5 * Math.sin(f * 0.51 + 1.7));
  const lean = 0.112 * pours + 0.041 * nod + 0.365 * push + 0.05 * laugh;
  const hand: Point = [
    jug[0] - 2,
    jug[1] - 0.144 + 0.102 * Math.sin(tip * 1.04),
    jug[2] - 0.24 - 0.102 * Math.cos(tip * 1.04),
  ];
  const left = blend(
    blend([-0.235, 0.485, 0.218], hand, pours),
    [cup[0] - 2 + 0.054, 0.67, cup[2] - 0.24 - 0.091],
    push,
  );
  left[1] +=
    0.111 * Math.sin(Math.PI * push) + 0.081 * Math.sin(Math.PI * pours);
  const towardLole =
    beat(f, 311, 336, 374, 409) +
    beat(f, 463, 492, 529, 562) +
    beat(f, 974, 999, 1070, 1110) +
    beat(f, 1527, 1569, 1655, 1700) +
    beat(f, 1944, 1965, 2019, 2054);
  return (
    <IjalCharacter3D
      season3Quality
      outfit="casual"
      fittedHoodie
      position={[
        walk.position[0],
        walk.position[1] + 0.13524 * sit,
        0.24 + 0.156 * (1 - sit),
      ]}
      rotation={[0, -0.66 * welcome, 0]}
      pose={sit === 1 ? "sitting_idle" : "walking"}
      sitProgress={sit}
      walkPhaseOverride={walk.walkPhaseOverride * (f < 868 ? 1 : -1)}
      walkVelocityOverride={walk.walkVelocityOverride}
      mouthOpen={Math.max(speech, 0.57 * laugh)}
      mouthPreset={f >= 1111 && f < 1423 ? "neutral" : "smile"}
      torsoPitch={lean}
      headPitch={
        0.27 * pours + 0.38 * type + 0.124 * nod - 0.36 * push - 0.104 * laugh
      }
      headYaw={
        0.65 * towardLole -
        0.63 * (1 - towardLole) * (1 - pours) * (1 - type) * (1 - welcome) -
        0.24 * pours +
        0.32 * type
      }
      browLift={0.019 * welcome + 0.021 * beat(f, 1399, 1424, 1440, 1489)}
      eyeGaze={[
        0.6 * towardLole - 0.42 * (1 - towardLole),
        -0.73 * (pours + type),
      ]}
      acting={{
        headRoll: 0.078 * beat(f, 1409, 1430, 1499, 1550) - 0.047 * towardLole,
      }}
      leftArmOverride={
        sit === 1
          ? reach(left, -0.212, 0.4 + idle.breathY, lean + idle.torsoIdlePitch)
          : {
              shoulder: [-0.35 - 1.06 * welcome, 0, -0.21 - 0.45 * welcome],
              elbowPitch: -0.25 - 1.09 * welcome,
              elbowRoll: 0.23 * Math.sin(f * 0.4) * welcome,
              handOpen: welcome,
            }
      }
      rightArmOverride={{
        shoulder: [-0.34 - 0.42 * type - 0.11 * speech, 0, 0.18],
        elbowPitch: -0.53 - 0.66 * type,
      }}
      rightHandProp={
        f >= 511 && f < 629 ? (
          <group position={[0, -0.24, 0.043]} rotation={[2, 0, 0]}>
            <Form at={[0, 0, 0]} size={[0.127, 0.24, 0.02]} color="#2d3146" />
          </group>
        ) : undefined
      }
    />
  );
}
function Lole({ f }: { f: number }) {
  const speech = dialogue(f)("Lole");
  const check = 1 - p(f, 356, 383);
  const jal =
    1 -
    p(f, 559, 585) +
    beat(f, 1413, 1443, 1519, 1560) +
    beat(f, 1850, 1882, 1909, 1942);
  const tease =
    beat(f, 1570, 1610, 1690, 1730) + beat(f, 1939, 1956, 2039, 2061);
  const laugh = p(f, 2106, 2130) * (0.5 + 0.5 * Math.sin(f * 0.51 + 3));
  const glance = beat(f, 1932, 1953, 1980, 2006);
  return (
    <LoleCharacter3D
      season3Quality
      outfit="casual"
      pose="sitting_coffee"
      sitProgress={1}
      holdingCup={false}
      holdingPhoneRight
      phoneScreenLit={f < 400}
      rightArmOverride={{
        shoulder: [-0.28 - 0.47 * check, -0.08, 0.21],
        elbowPitch: -0.59 - 0.55 * check,
      }}
      leftArmOverride={{
        shoulder: [-0.36 - 0.25 * tease - 0.13 * speech, 0, -0.18],
        elbowPitch: -0.54 - 0.54 * tease,
        handOpen: tease,
      }}
      position={[seats[2][0], 0.144, seats[2][2]]}
      rotation={[0, -Math.PI / 2, 0]}
      expression={f >= 1112 && f < 1532 ? "serious" : "relaxed"}
      mouthPreset={f >= 1112 && f < 1532 ? "neutral" : "smile"}
      mouthOpen={Math.max(speech, 0.59 * laugh)}
      headYaw={
        0.68 * jal * (1 - check) +
        0.27 * check -
        0.31 * beat(f, 800, 837, 891, 933)
      }
      headPitch={
        0.36 * check +
        0.24 * glance -
        0.09 * laugh +
        0.081 * beat(f, 1002, 1012, 1016, 1025)
      }
      torsoPitch={0.02 + 0.065 * tease + 0.056 * laugh}
      acting={{
        headRoll: -0.119 * tease + 0.055 * jal,
        eyeGaze: [0.6 * jal, -0.77 * (check + glance)],
        browLift: [0.028 * tease, 0.015 * speech],
      }}
    />
  );
}
// Keep the reverse lens clear of the opposite performer's head.
export function Cast({ f, reverse }: { f: number; reverse: number }) {
  return (
    <>
      {reverse >= 0 && <Raka f={f} />}
      <Ijal f={f} />
      {reverse <= 0 && <Lole f={f} />}
    </>
  );
}
