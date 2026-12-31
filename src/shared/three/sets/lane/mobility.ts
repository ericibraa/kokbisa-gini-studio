import { walkToStop, progress } from "../../universe/blocking";
import { beat } from "../../universe/acting";
import { lane, lifeMarks, marks } from "./map";

type XZ = [number, number];
type Window = [number, number];
export type Density = "sepi" | "normal" | "ramai";
export type Actor = "ijal" | "cycle" | "shopper" | "gardener" | "sweeper" | "owner";
export type Visibility = Partial<Record<Actor, boolean>>;
const extras: Record<Density, Actor[]> = {
  sepi: ["ijal", "cycle"],
  normal: ["ijal", "cycle", "shopper", "gardener"],
  ramai: ["ijal", "cycle", "shopper", "gardener", "sweeper", "owner"],
};
export function populated(density: Density, overrides: Visibility = {}) {
  return (id: Actor) => overrides[id] ?? extras[density].includes(id);
}

type Leg = { to: XZ; depart: number; arrive: number; stride?: number; exitRadius?: number };
export type Route = {
  from: XZ;
  legs: readonly [Leg, ...Leg[]];
  visible?: Window;
  look?: { yaw: number; frames: Window };
  wave?: number;
};

// Each leg ends at rest. A gap between legs is a pause, with an optional turn.
export function routePose(frame: number, route: Route) {
  const { legs, from } = route;
  let index = 0;
  while (index + 1 < legs.length && frame >= legs[index + 1].depart) index++;
  const start = index === 0 ? from : legs[index - 1].to;
  const leg = legs[index];
  const dx = leg.to[0] - start[0],
    dz = leg.to[1] - start[1];
  // Optional Z-first exit from a doorway, then a tangent quarter turn into the alley.
  const radius = Math.min(Math.abs(dx), Math.abs(dz), Math.max(0, leg.exitRadius ?? 0));
  const run = Math.abs(dz) - radius;
  const arc = (radius * Math.PI) / 2;
  const length = radius ? run + arc + Math.abs(dx) - radius : Math.hypot(dx, dz);
  const steps = Math.max(1, Math.ceil(length / Math.max(0.01, Math.min(0.325, leg.stride ?? 0.26))));
  const walk = walkToStop(frame, {
    from: [0, 0],
    to: [length, 0],
    start: leg.depart,
    stop: leg.arrive,
    minimumSteps: steps,
  });
  const [distance, y] = walk.position;
  function sample(d: number) {
    if (!radius) {
      const t = length ? d / length : 0;
      return { x: start[0] + dx * t, z: start[1] + dz * t, yaw: Math.atan2(dx, dz) };
    }
    const turn = Math.max(0, Math.min(Math.PI / 2, (d - run) / radius));
    const across = radius * (1 - Math.cos(turn)) + Math.max(0, d - run - arc);
    return {
      x: start[0] + Math.sign(dx) * across,
      z: start[1] + Math.sign(dz) * (Math.min(run, d) + radius * Math.sin(turn)),
      yaw: Math.atan2(Math.sign(dx) * Math.sin(turn), Math.sign(dz) * Math.cos(turn)),
    };
  }
  const now = sample(distance);
  walk.yaw = now.yaw;
  // Lock the stance shoe to its mid-step mark, including the lateral hip
  // offset around a corner. Dimensions follow the sculpted S3 sneaker.
  const step = length ? Math.round((distance * steps) / length) : 0;
  const plant = sample((step * length) / steps);
  const side = step % 2 === 0 ? -1 : 1;
  const angle = walk.walkPhaseOverride * 0.36;
  const forward = side * 0.466 * Math.sin(angle) + 0.054 * Math.cos(angle);
  const lateral = side * 0.108;
  walk.position = [
    plant.x +
      0.054 * Math.sin(plant.yaw) -
      forward * Math.sin(now.yaw) +
      lateral * (Math.cos(plant.yaw) - Math.cos(now.yaw)),
    y,
    plant.z +
      0.054 * Math.cos(plant.yaw) -
      forward * Math.cos(now.yaw) -
      lateral * (Math.sin(plant.yaw) - Math.sin(now.yaw)),
  ];
  const next = legs[index + 1];
  if (next && frame >= leg.arrive) {
    const yaw = Math.atan2(next.exitRadius ? 0 : next.to[0] - leg.to[0], next.to[1] - leg.to[1]) - walk.yaw;
    walk.yaw += Math.atan2(Math.sin(yaw), Math.cos(yaw)) * progress(frame, leg.arrive, next.depart);
  }
  const { look, visible, wave } = route;
  const gazeYaw = look
    ? look.yaw * beat(frame, look.frames[0], look.frames[0] + 12, look.frames[1] - 12, look.frames[1])
    : 0;
  return {
    ...walk,
    gazeYaw,
    walking: frame >= leg.depart && frame < leg.arrive,
    visible: !visible || (frame >= visible[0] && frame < visible[1]),
    wave: wave === undefined ? 0 : beat(frame, wave, wave + 14, wave + 29, wave + 44),
  };
}

const threshold = lane.drainEnd + 0.49;
const destination: XZ = [lifeMarks.balconyGate[0], 7.63];
const crossingX =
  marks.start[0] +
  ((destination[0] - marks.start[0]) * (threshold - marks.start[2])) / (destination[1] - marks.start[2]);
export const crossing: Route = {
  from: [marks.start[0], marks.start[2]],
  legs: [
    { to: [crossingX, threshold], depart: 0, arrive: 59 },
    { to: destination, depart: 80, arrive: 198 },
  ],
  look: { yaw: -1.01, frames: [39, 118] },
  wave: 69,
};
export const marketWalk: Route = {
  from: [marks.counter[0] + 0.15, marks.counter[2]],
  legs: [{ to: [-7.2, 3.36], depart: 0, arrive: 426, stride: 0.27, exitRadius: 1.04 }],
  look: { yaw: 0.69, frames: [163, 211] },
  wave: 165,
};

export type Ride = {
  start: number;
  from: XZ;
  yaw: number;
  speed: number;
  slowSpeed: number;
  brake: Window;
  resume: Window;
  visible?: Window;
};
export const schoolRun: Ride = {
  start: 0,
  from: [-7.8, 4.7],
  yaw: Math.PI / 2,
  speed: 0.074,
  slowSpeed: 0.016,
  brake: [40, 100],
  resume: [140, 190],
};
// Integral of a linear speed ramp. Distance is also the wheel and pedal clock.
function ramp(frame: number, [start, end]: Window) {
  const x = Math.max(0, frame - start);
  const duration = Math.max(1, end - start);
  return x < duration ? (x * x) / (2 * duration) : x - duration / 2;
}
export const tireRadius = 0.321;
export function ridePose(frame: number, ride: Ride) {
  const { from, start, yaw, speed, slowSpeed, brake, resume, visible } = ride;
  const elapsed = Math.max(0, frame - start);
  const distance = elapsed * speed - (speed - slowSpeed) * (ramp(elapsed, brake) - ramp(elapsed, resume));
  const wheel = distance / tireRadius;
  return {
    x: from[0] + distance * Math.sin(yaw),
    z: from[1] + distance * Math.cos(yaw),
    yaw,
    distance,
    wheel,
    crank: wheel / 1.62,
    visible: !visible || (frame >= visible[0] && frame < visible[1]),
  };
}
