import {
  footLock,
  planSteps,
  progress as p,
} from "../../shared/three/universe/blocking";
import { beat } from "../../shared/three/universe/acting";
import type { Point } from "../../shared/three/universe/ShotCamera";
import { diningStance } from "../../shared/three/ijalBlocking";

export const route = planSteps([
  [0, 0.55, 0.2, 1.57, 0],
  [45, 1.77, 0.2, 1.57, 5],
  [67, 2, 0.2, 0, 3],
]);
export const mix = (a: Point, b: Point, u: number): Point => [
  a[0] + (b[0] - a[0]) * u,
  a[1] + (b[1] - a[1]) * u,
  a[2] + (b[2] - a[2]) * u,
];
export const taps = [
  277, 419, 1050, 1300, 1427, 1432, 1437, 1443, 1450, 1461, 1466, 1473, 1478,
  1485, 1490, 1496, 1501, 1507, 1513, 1520, 1527, 1532, 1537, 1542, 1763, 1943,
  1978, 2204, 2241, 2509, 2739, 2834,
];
export const lid = (f: number) => 0.097 + 0.903 * p(f, 2999, 3034);
export const laptopX = (f: number) => 1.789 - 0.084 * p(f, 1012, 1040);
export function staging(f: number) {
  const walk = footLock(route, f, true);
  const sit = p(f, 113, 148),
    scoot = p(f, 148, 174);
  const feet = diningStance(sit, walk.step);
  if (f >= 148)
    feet.step = walk.step.map((_, i) => {
      const u = p(f, 148 + i * 13, 161 + i * 13);
      return {
        x: 0,
        z: 0.29 * (u - scoot),
        yaw: 0,
        lift: 0.028 * Math.sin(Math.PI * u),
      };
    });
  const x = walk.x,
    z = walk.z + 0.29 * scoot;
  const origin: Point = [x, 0, z];
  const chair = z + feet.root[2] - 0.25 * (1 - Math.sin((sit * Math.PI) / 2));
  const place = (side: number): Point => {
    const u = p(f, 67, side < 0 ? 92 : 106),
      a = side * 0.252,
      b = 0.353;
    const pull = side > 0 ? p(f, 1330, 1361) : 0;
    const check = side > 0 ? beat(f, 2986, 3034, 3092, 3142) : 0;
    const slide = side < 0 ? p(f, 3061, 3093) : 0;
    return mix(
      [
        x + a * Math.cos(walk.yaw) + b * Math.sin(walk.yaw),
        0.93 + 0.008 * Math.sin(0.32 * f),
        z + b * Math.cos(walk.yaw) - a * Math.sin(walk.yaw),
      ],
      side < 0
        ? [1.79 - 0.104 * slide, 0.785, 0.666 + 0.024 * slide]
        : [2.301, 0.785 + 0.188 * check, 0.726 - 0.042 * pull - 0.04 * check],
      u,
    );
  };
  const jugUp = p(f, 3140, 3174);
  const jug: Point = [
    1.81 - 0.096 * jugUp,
    0.87 + 0.145 * jugUp,
    1.36 + 0.012 * jugUp,
  ];
  return {
    walk,
    feet,
    origin,
    chair,
    sit,
    red: place(-1),
    teal: place(1),
    jug,
  };
}
