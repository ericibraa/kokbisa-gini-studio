import {
  actor,
  alley,
  departure,
  device,
  local,
  slip,
  menuX,
  table,
  type Friend,
} from "./stage";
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
    if (start >= departure) {
      target = local(alley, -Math.PI / 2, target);
      from = [-from[2], from[1], from[0]];
      if (to) to = [-to[2], to[1], to[0]];
    }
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
  function face(start: number, n: Friend, size = 1, shift = 0) {
    const { at } = actor(n, f);
    const d: Point =
      f >= departure
        ? [n === "Mira" ? -0.81 : 0.34, 0.062, 1.73]
        : n === "Lole"
          ? [shift, 0.117, 1.68]
          : [n === "Sari" ? 1.017 : -1.017, 0.102, 0.127 + shift * 0.35];
    return cut(
      start,
      add(at, [0, 1.214, 0]),
      d.map((v) => v * size) as Point,
      n === "Lole" || f >= departure ? 44 : 63,
      "closeUp",
    );
  }
  const l = (a: number, s = 1, x = 0) => face(a, "Lole", s, x);
  const m = (a: number, s = 1, x = 0) => face(a, "Mira", s, x);
  const s = (a: number, k = 1, x = 0) => face(a, "Sari", k, x);
  const all = (a: number, r = 1) =>
    cut(a, [0, 0.991, -0.19], [r * 0.97, 1.71, 4.7], 60, "wide", [
      r * 0.49,
      1.23,
      4.62,
    ]);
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
  const exit = actor("Lole", f).at;
  const road = (a: number) =>
    cut(
      a,
      [0, 0.885, exit[2] - 0.11],
      [0.08, 0.58, 4.71],
      52,
      "tracking",
      [-0.31, 0.35, 4.88],
    );
  return [
    l(0, 1.06, -0.21),
    bill(46),
    phone(93, "Lole"),
    l(142, 1.07, 0.39),
    cut(
      200,
      [0, 1.11, -0.614],
      [-2.1, 2.29, 5.32],
      56,
      "wide",
      [-0.64, 1.63, 4.97],
    ),
    s(253, 1.145),
    m(286, 1.145),
    l(340, 1.17, 0.35),
    cut(389, [menuX(f), 0.718, -0.025], [0.02, 1.01, 0.26], 54, "ots"),
    l(442, 1.26, -0.26),
    s(492, 1.18),
    cut(526, [menuX(f), 0.718, -0.025], [0.49, 1.17, 0.28], 55, "ots"),
    cut(554, [-0.089, 1.088, -2.39], [-0.212, 0.406, 1.158], 49),
    m(604, 1.15),
    all(680, -1),
    dishes(780),
    s(813, 1.15),
    cut(846, [0.69, 1.057, -0.27], [-1.71, 1.04, 1.22], 48),
    l(878, 1.21, -0.22),
    dishes(950),
    dishes(995),
    m(1043, 1.24),
    phone(1101, "Mira"),
    m(1160, 1.12),
    phone(1190, "Mira"),
    l(1238, 1.06, -0.21),
    phone(1327, "Lole"),
    s(1399, 1.16),
    m(1441, 1.125),
    s(1486, 1.16),
    bill(1541),
    l(1593, 1.1, 0.272),
    dishes(1656),
    bill(1695),
    all(1741, 1),
    m(1790, 1.13),
    l(1863, 1.28, -0.41),
    l(1948, 1.04, 0.174),
    m(2014, 1.13),
    s(2065, 1.18),
    bill(2103),
    s(2158, 1.15, -0.22),
    l(2238, 1.32, -0.27),
    m(2340, 1.15),
    all(2402, -1),
    bill(2454),
    m(2553, 1.17),
    phone(2606, "Lole"),
    l(2661, 1.14, 0.28),
    phone(2690, "Sari"),
    phone(2730, "Mira"),
    cut(2776, [0.101, 1.16, -2.238], [0.033, 0.164, 1.127], 46),
    all(2816),
    road(2866),
    m(2917, 1.16),
    l(2965, 1.16, 0.18),
    l(3021, 1.28),
    s(3072, 1.19),
    road(3114),
  ];
}
