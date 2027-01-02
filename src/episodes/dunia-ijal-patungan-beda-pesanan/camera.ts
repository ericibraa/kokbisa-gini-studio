import { actor, device, local, slip, menuX, table, type Friend } from "./stage";
import type { Shot, Point } from "../../shared/three/universe/ShotCamera";
const add = (a: Point, b: Point): Point => [
  a[0] + b[0],
  a[1] + b[1],
  a[2] + b[2],
];
export function cameras(f: number): [Shot, ...Shot[]] {
  function cut(
    start: number,
    target: Point,
    from: Point,
    fov: number,
    framing: Shot["framing"] = "medium",
    to?: Point,
  ): Shot {
    return {
      start,
      target: add(table, target),
      from,
      to: to ?? [from[0] * 0.94, from[1] * 0.95, from[2] * 0.94],
      fov,
      framing,
      drift: 0.00055,
    };
  }
  function phone(start: number, n: Friend) {
    const { at, yaw } = actor(n, f);
    const { center, tilt } = device(n, f);
    const from = local([0, 0, 0], yaw, [
      0,
      0.29 * Math.sin(tilt),
      -0.29 * Math.cos(tilt),
    ]);
    return cut(start, local(at, yaw, center), from, 66, "ots", from);
  }
  const bill = (a: number) => cut(a, slip(f), [0.011, 0.47, 0.148], 57, "ots");
  const dishes = (a: number) =>
    cut(
      a,
      [0, 0.705, -0.015],
      [0.012, 2.41, 0.24],
      54,
      "wide",
      [0.01, 2.29, 0.22],
    );
  // Keep Sari screen-left throughout the table conversation.
  const tableWide = (start: number) =>
    cut(
      start,
      [0, 1.05, -0.265],
      [0.12, 0.99, 4.48],
      59,
      "wide",
      [-0.29, 0.69, 4.21],
    );
  const pair = (start: number, side: number) =>
    cut(
      start,
      [side * 0.42, 1.09, -0.394],
      [-side * 1.22, 0.42, 2.88],
      56,
      "twoShot",
      [-side * 0.98, 0.29, 2.73],
    );
  const reverse = (start: number, side: number) =>
    cut(
      start,
      [side * 0.81, 1.12, -0.047],
      [-side * 1.31, 0.17, 0.244],
      61,
      "medium",
      [-side * 1.26, 0.143, -0.165],
    );
  const shoulder = (start: number, side: number) =>
    cut(
      start,
      [side * 0.01, 1.157, -0.74],
      [side * 0.615, 0.29, 1.73],
      47,
      "ots",
      [side * 0.55, 0.21, 1.65],
    );
  const lole = (start: number, x: number, d = 1.76) =>
    cut(start, [0, 1.172, -0.81], [x, 0.104, d], 46, "closeUp");
  const track = (
    start: number,
    name: Friend,
    delta: Point,
    from: Point,
    fov: number,
    to?: Point,
  ) => cut(start, add(actor(name, f).at, delta), from, fov, "tracking", to);
  return [
    lole(0, 0.27, 1.65),
    bill(35),
    phone(62, "Lole"),
    lole(91, 0.043, 1.72),
    pair(154, 1),
    cut(
      205,
      [0, 1.56, -0.47],
      [-1.46, 1.31, 6.14],
      58,
      "wide",
      [-0.49, 0.69, 5.65],
    ),
    pair(250, -1),
    pair(292, 1),
    lole(339, -0.25, 1.96),
    cut(391, [menuX(f), 0.718, -0.025], [0.02, 1.01, 0.26], 54, "ots"),
    shoulder(437, -1),
    reverse(494, -1),
    cut(532, [menuX(f), 0.718, -0.025], [0.42, 1.17, 0.28], 55, "ots"),
    cut(565, [-0.089, 1.088, -2.39], [-0.212, 0.406, 1.158], 49),
    reverse(609, 1),
    tableWide(673),
    cut(731, [0.69, 1.057, -0.27], [-1.93, 1.046, 1.16], 48),
    dishes(757),
    cut(
      785,
      [0.05, 1.04, -0.54],
      [0.314, 0.241, 1.25],
      48,
      "closeUp",
      [0.235, 0.14, 1.18],
    ),
    pair(819, -1),
    lole(858, -0.31, 2.03),
    cut(911, [0, 0.997, -0.56], [0.09, 0.79, 1.42], 52),
    dishes(952),
    dishes(978),
    reverse(1026, 1),
    phone(1085, "Mira"),
    pair(1128, 1),
    phone(1189, "Mira"),
    lole(1226, 0.52, 1.91),
    shoulder(1287, 1),
    phone(1350, "Lole"),
    reverse(1399, 1),
    pair(1466, -1),
    cut(1526, [-0.207, 0.77, -0.242], [0.124, 0.88, 0.39], 55, "ots"),
    cut(
      1583,
      [0, 1.125, -0.741],
      [-0.448, 0.224, 1.813],
      47,
      "ots",
      [-0.337, 0.308, 1.76],
    ),
    pair(1652, 1),
    cut(1716, [0.02, 0.969, -0.156], [-0.54, 1.79, 3.95], 61, "wide"),
    reverse(1776, 1),
    pair(1845, 1),
    lole(1909, 0.38, 2.02),
    pair(1980, -1),
    reverse(2050, -1),
    cut(2113, [-0.49, 1.008, -0.201], [0.91, 1.031, 1.39], 55),
    pair(2166, -1),
    lole(2237, -0.12, 2.16),
    cut(2301, [0.834, 1.23, 0], [-1.208, 0.134, -0.136], 57, "closeUp"),
    tableWide(2374),
    bill(2443),
    pair(2540, 1),
    phone(2603, "Lole"),
    lole(2646, 0.34, 2.08),
    cut(2690, [0.101, 1.16, -2.238], [0.033, 0.164, 1.127], 46),
    pair(2745, -1),
    tableWide(2786),
    cut(
      2837,
      [-0.12, 0.76, 0.22],
      [0.32, 1.28, 4.99],
      57,
      "wide",
      [-0.36, 1.76, 4.69],
    ),
    track(
      2881,
      "Mira",
      [-0.04, 1.26, 0],
      [-1.26, 0.1, 2.12],
      47,
      [-1.35, 0.21, 2.09],
    ),
    cut(
      2937,
      [-0.57, 0.983, 1.66],
      [-0.33, 2.8, 3.52],
      80,
      "wide",
      [-0.53, 2.47, 3.37],
    ),
    track(
      2971,
      "Lole",
      [0, 1.19, 0],
      [-1.06, 0.27, 2.14],
      51,
      [-2.17, 0.21, 0.65],
    ),
    track(
      3034,
      "Lole",
      [0, 1.217, -0.09],
      [-1.945, 0.18, -0.19],
      46,
      [-2.16, 0.18, 0.11],
    ),
    track(3061, "Lole", [0, 1.125, 0], [-4.73, 0.5, 0.46], 55),
    track(
      3115,
      "Lole",
      [0.58, 1.26, 0],
      [-4.65, 1.37, 1.68],
      62,
      [-5.31, 2.49, 1.04],
    ),
  ];
}
