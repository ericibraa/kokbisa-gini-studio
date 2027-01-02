import type { Shot, Point } from "../../shared/three/universe/ShotCamera";
import { laptopX } from "./blocking";
// Stay on the open side of the table. Change axis via a straight-on insert.
function face(start: number, raka: boolean, size = 1, reverse = false): Shot {
  const target: Point = raka
    ? [1.42, 1.218, 1.03]
    : [start === 3042 ? 2.086 : 1.974, start === 3042 ? 1.165 : 1.216, 0.322];
  const from: Point = raka
    ? [1.53 * size, 0.11 * size, (reverse ? -0.41 : 0.51) * size]
    : [-0.063 * size, 0.12 * size, 1.53 * size];
  return {
    start,
    target,
    framing: "closeUp",
    from,
    to: [from[0] * 0.91, from[1] * 0.82, from[2] * 0.93],
    fov: 44,
    drift: 0.001,
  };
}
const pair = (start: number): Shot => ({
  start,
  framing: "twoShot",
  target: [1.78, 1, 0.722],
  from: [2.14, 1.03, 3.19],
  to: [1.68, 0.77, 3.14],
  fov: 49,
});
const screen = (start: number, f: number): Shot => ({
  start,
  framing: "ots",
  target: [laptopX(f) + 0.172, 0.879, 1.03],
  from: [-0.296, 0.111, 0.012],
  to: [-0.288, 0.094, 0.002],
  fov: 108,
});
export function shots(f: number): [Shot, ...Shot[]] {
  const r = (t: number, s = 1, reverse = false) => face(t, true, s, reverse);
  const j = (t: number, s = 1) => face(t, false, s);
  const ui = (t: number) => screen(t, f);
  return [
    r(0, 1.08),
    {
      start: 46,
      framing: "wide",
      target: [1.73, 1, 0.57],
      from: [1.14, 1.62, 3.36],
      to: [0.93, 1.19, 3.1],
      fov: 49,
    },
    ui(114),
    j(175, 1.2),
    r(232, 1.14),
    ui(268),
    pair(384),
    ui(440),
    j(533),
    r(589, 1.19, true),
    j(682),
    r(735, 1.12),
    pair(813),
    j(924, 1.19),
    r(1005, 1.24),
    ui(1076),
    r(1213),
    ui(1260),
    pair(1344),
    {
      start: 1405,
      framing: "medium",
      target: [1.62, 0.97, 1.027],
      from: [0.49, 1.16, 1.54],
      to: [0.4, 1.12, 1.42],
      fov: 46,
    },
    ui(1474),
    r(1579, 1.15),
    j(1631),
    pair(1710),
    r(1771),
    ui(1904),
    r(2042),
    j(2110, 1.07),
    ui(2190),
    r(2253, 1.12),
    j(2386),
    ui(2494),
    r(2574),
    ui(2670),
    r(2812, 1.12),
    ui(2842),
    j(2899, 1.23),
    pair(2976),
    j(3042, 1.29),
    r(3114, 1.27),
    pair(3190),
    j(3233, 1.15),
    {
      start: 3265,
      framing: "wide",
      target: [1.83, 0.92, 0.76],
      from: [1.84, 1.06, 3.14],
      to: [2.24, 1.54, 3.68],
      fov: 51,
    },
  ];
}
