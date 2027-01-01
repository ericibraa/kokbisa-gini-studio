import routes from "./routes.json";
import type { Stance } from "../../shared/three/ijalBlocking";
import { progress } from "../../shared/three/universe/blocking";
import type { Point } from "../../shared/three/universe/ShotCamera";

// Chair backs clear the aisle before standing. The seated actor scoots
// in with the chair only after the weight has settled on the cushion.
export function pullout(actor: "raka" | "ijal", f: number) {
  return actor === "raka"
    ? 0.33 * (1 - progress(f, 1000, 1024))
    : 0.31 * (progress(f, 738, 763) - progress(f, 935, 959));
}
const mix = (a: number, b: number, u: number) => a + (b - a) * u;
type Mark = { frame: number; x: number; z: number; yaw: number };
function plan(route: number[][]) {
  const steps: Mark[] = [];
  route.forEach(([end, x, z, yaw, count], i) => {
    const [start, sx, sz, angle] = route[i - 1] ?? route[i];
    if (!count) {
      steps.push({ frame: end, x, z, yaw });
      return;
    }
    for (let k = 1; k <= count; k++) {
      const u = k / count;
      steps.push({
        frame: Math.round(mix(start, end, u)),
        x: mix(sx, x, u),
        z: mix(sz, z, u),
        yaw: mix(angle, yaw, u),
      });
    }
  });
  return steps;
}
const paths = { raka: plan(routes.raka), ijal: plan(routes.ijal) };
const interpolate = (a: Mark, b: Mark, t: number) => ({
  frame: mix(a.frame, b.frame, t),
  x: mix(a.x, b.x, t),
  z: mix(a.z, b.z, t),
  yaw: mix(a.yaw, b.yaw, t),
});
const shoe = (m: Mark, s: number) => ({
  ...m,
  x: m.x + 0.108 * s * Math.cos(m.yaw),
  z: m.z - 0.108 * s * Math.sin(m.yaw),
});

// A contact belongs to the foot coming down. The other shoe holds its
// previous world transform until its own swing starts, even around corners.
export function journey(actor: keyof typeof paths, f: number, sit: number) {
  const path = paths[actor];
  let i = 1;
  while (i < path.length - 1 && f >= path[i].frame) i++;
  const a = path[i - 1],
    b = path[i];
  const t = Math.max(0, Math.min(1, (f - a.frame) / (b.frame - a.frame)));
  const pose = interpolate(a, b, t);
  const { x, z, yaw } = pose;
  const still = (u: Mark, v: Mark) => u.x === v.x && u.z === v.z;
  const contact = (j: number) => {
    const here = path[j],
      next = path[j + 1];
    if (!next || !j || still(path[j - 1], here) || still(here, next))
      return here;
    if (!path[j + 2] || still(next, path[j + 2])) return next;
    return interpolate(here, next, 0.5);
  };
  const swing = i % 2 ? 1 : -1,
    lift = still(a, b) ? 0 : Math.sin(Math.PI * t);
  const step: NonNullable<Stance["step"]> = [-1, 1].map((s) => {
    if (sit > 0) {
      // Move the feet in sequence during the short chair shuffle.
      const start = actor === "raka" ? 1000 : f < 800 ? 738 : 935;
      const amount = actor === "raka" ? 0.33 : f < 800 ? -0.31 : 0.31;
      const end = start + (start === 738 ? 25 : 24);
      const mid = start + 12;
      const u = progress(f, s === 1 ? start : mid, s === 1 ? mid : end);
      return {
        x: 0,
        z: amount * (u - progress(f, start, end)),
        yaw: 0,
        lift: 0.034 * Math.sin(Math.PI * u),
      };
    }
    const moving = s === swing;
    const from = shoe(contact(Math.max(0, i - (moving ? 2 : 1))), s);
    const to = shoe(contact(moving ? i : i - 1), s);
    const foot = interpolate(from, to, progress(t, 0, 1));
    const dx = foot.x - x,
      dz = foot.z - z;
    return {
      x: dx * Math.cos(yaw) - dz * Math.sin(yaw) - 0.108 * s,
      z: dx * Math.sin(yaw) + dz * Math.cos(yaw),
      yaw: foot.yaw - yaw,
      lift: moving ? 0.052 * lift : 0,
    };
  });
  const phase = (step[1].z - step[0].z) / 0.32;
  const position: Point =
    actor === "raka"
      ? [x + 0.33 - pullout(actor, f), 0, z]
      : [x, 0, z + 0.31 - pullout(actor, f)];
  return { position, yaw, sit, phase, velocity: swing * lift, step };
}
