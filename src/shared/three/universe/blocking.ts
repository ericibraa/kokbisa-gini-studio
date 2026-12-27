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
  const sole = 0.0594 * Math.abs(sin) + Math.hypot(0.03276 * cos, 0.08424 * sin);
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
  const steps = Math.max(1, Math.ceil(length / 0.325), Math.ceil(walk.minimumSteps ?? 1));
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
