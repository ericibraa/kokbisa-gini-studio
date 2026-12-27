import { streetAnchors, streetLayouts } from "../sets/neighborhood";
import { progress, walkToStop } from "./blocking";
import type { Point } from "./ShotCamera";

export const pilotAnchors = streetAnchors(streetLayouts.shopfront);
export const stopFrame = 108;

const [startX, , laneZ] = pilotAnchors.walk[0];
const [endX, , endZ] = pilotAnchors.standing.position;

// Leave the straight sidewalk on two tangent arcs. Drive the rig by distance
// along the curve, so steering and braking never restart the stride.
const run = 1.86;
const depth = laneZ - endZ;
const straight = endX - startX - run;
const radius = (run * run + depth * depth) / (4 * depth);
const angle = 2 * Math.atan2(depth, run);
const total = straight + 2 * radius * angle;
const steps = 12;

function route(distance: number) {
  if (distance <= straight) return { x: startX + distance, z: laneZ, yaw: Math.PI / 2 };
  const entering = distance < total - radius * angle;
  const turn = (entering ? distance - straight : total - distance) / radius;
  const dx = radius * Math.sin(turn);
  const dz = radius * (1 - Math.cos(turn));
  return {
    x: entering ? startX + straight + dx : endX - dx,
    z: entering ? laneZ - dz : endZ + dz,
    yaw: Math.PI / 2 + turn,
  };
}

export function approach(frame: number) {
  const gait = walkToStop(frame, {
    from: [0, 0],
    to: [total, 0],
    start: 0,
    stop: stopFrame,
    minimumSteps: steps,
  });
  const [distance, y] = gait.position;
  const path = route(distance);
  const settle = progress(frame, 83, stopFrame);
  const phase = gait.walkPhaseOverride;
  // Shift toward the supporting leg. Fade out through the last step.
  const weight = -0.012 * Math.cos((Math.PI * distance) / (total / steps)) * (1 - settle);
  const yaw = path.yaw - 0.14 * settle;
  const position: Point = [path.x + weight * Math.cos(yaw), y, path.z - weight * Math.sin(yaw)];
  return {
    position,
    yaw,
    settle,
    swing: Math.sin((phase * Math.PI) / 2) * 0.34,
    walkPhaseOverride: phase,
    walkVelocityOverride: gait.walkVelocityOverride,
  };
}
