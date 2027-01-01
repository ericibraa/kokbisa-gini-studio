import type { Stance } from "../ijalBlocking";
import type { Point } from "./ShotCamera";

export function progress(frame: number, start: number, end: number) {
  if (end <= start) return frame < start ? 0 : 1;
  const t = Math.max(0, Math.min(1, (frame - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

type Walk = {
  readonly from: [number, number];
  readonly to: [number, number];
  readonly start: number;
  readonly stop: number;
  readonly minimumSteps?: number;
};

// The S3 sneaker sole is a scaled capsule, offset forward of the hip.
// Account for its tilted support point and Ijal's built-in strideDropY.
function groundOffset(phase: number, velocity: number) {
  const angle = phase * 0.36;
  const sin = Math.sin(angle);
  const cos = Math.cos(angle);
  const sole =
    0.0594 * Math.abs(sin) + Math.hypot(0.03276 * cos, 0.08424 * sin);
  const left = 0.054 * sin - 0.032 * Math.max(0, -velocity);
  const right = -0.054 * sin - 0.032 * Math.max(0, velocity);
  return sole + Math.max(left, right) - 0.024 * cos;
}

export function walkToStop(frame: number, walk: Walk) {
  const { from, to, start, stop } = walk;
  const dx = to[0] - from[0];
  const dz = to[1] - from[1];
  const length = Math.hypot(dx, dz);
  const duration = Math.max(1, stop - start);
  const t = Math.min(1, Math.max(0, (frame - start) / duration));
  // Constant approach speed, then brake over the final fifth of the walk.
  const brake = Math.max(0, (t - 0.8) / 0.2);
  const travel = t === 1 ? 1 : (t - 0.1 * brake * brake) / 0.9;
  const steps = Math.max(
    1,
    Math.ceil(length / 0.325),
    Math.ceil(walk.minimumSteps ?? 1),
  );
  const cycle = Math.PI * travel * steps;
  // A triangular stroke keeps the supporting ankle moving backwards at ground speed.
  const stroke = travel === 1 ? 0 : Math.asin(Math.sin(cycle)) / Math.PI;
  const phase = Math.asin((stroke * length) / (steps * 0.466)) / 0.36;
  // The toe projects 0.054 forward. Counter the difference in sole heights
  // so the sole changing direction releases the ground at the step boundary.
  const liftBias = (2 * 0.054 * Math.sin(phase * 0.36)) / 0.032;
  const velocity =
    length > 0 && frame >= start && frame < stop
      ? Math.max(-1, Math.min(1, Math.cos(cycle) * (1 - brake) - liftBias))
      : 0;
  const position: Point = [
    from[0] + dx * travel,
    groundOffset(phase, velocity),
    from[1] + dz * travel,
  ];
  return {
    position,
    yaw: Math.atan2(dx, dz),
    walkPhaseOverride: phase,
    walkVelocityOverride: velocity,
  };
}

const mix = (a: number, b: number, u: number) => a + (b - a) * u;
type Mark = { frame: number; x: number; z: number; yaw: number };
export function planSteps(route: number[][]) {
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
export function footLock(path: readonly Mark[], f: number, pivot = false) {
  let i = 1;
  while (i < path.length - 1 && f >= path[i].frame) i++;
  const a = path[i - 1],
    b = path[i];
  const t = Math.max(0, Math.min(1, (f - a.frame) / (b.frame - a.frame)));
  const pose = interpolate(a, b, t);
  if (pivot) {
    // Monotone Hermite root motion. Ease into stops and direction
    // changes without moving the world-space shoe contacts.
    const tangent = (j: number, axis: "x" | "z" | "yaw") => {
      const prev = path[j - 1],
        here = path[j],
        next = path[j + 1];
      if (!prev || !next) return 0;
      const before = (here[axis] - prev[axis]) / (here.frame - prev.frame);
      const after = (next[axis] - here[axis]) / (next.frame - here.frame);
      return before * after > 0 ? (2 * before * after) / (before + after) : 0;
    };
    for (const axis of ["x", "z", "yaw"] as const) {
      const dt = b.frame - a.frame;
      pose[axis] =
        mix(a[axis], b[axis], progress(t, 0, 1)) +
        t *
          (1 - t) *
          dt *
          ((1 - t) * tangent(i - 1, axis) - t * tangent(i, axis));
    }
  }
  const { x, z, yaw } = pose;
  const still = (u: Mark, v: Mark) =>
    u.x === v.x && u.z === v.z && (!pivot || u.yaw === v.yaw);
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
    const moving = s === swing;
    const from = shoe(contact(Math.max(0, i - (moving ? 2 : 1))), s);
    const to = shoe(contact(moving ? i : i - 1), s);
    const foot = interpolate(from, to, progress(t, 0, 1));
    const clearance = pivot
      ? Math.min(
          0.046,
          0.012 + 0.082 * Math.hypot(to.x - from.x, to.z - from.z),
        ) * lift
      : 0.052;
    const dx = foot.x - x,
      dz = foot.z - z;
    return {
      x: dx * Math.cos(yaw) - dz * Math.sin(yaw) - 0.108 * s,
      z: dx * Math.sin(yaw) + dz * Math.cos(yaw),
      yaw: foot.yaw - yaw,
      lift: moving ? clearance * lift : 0,
    };
  });
  return { x, z, yaw, step, velocity: swing * lift };
}
