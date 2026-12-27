import { marks } from "../sets/lane/map";
import { walkToStop } from "./blocking";
import type { Point } from "./ShotCamera";

const run = marks.bend[2] - marks.start[2];
const radius = marks.stop[2] - marks.bend[2];
const curve = (radius * Math.PI) / 2;
const length = run + curve + marks.stop[0] - marks.bend[0] - radius;

// Arc length drives both stride and position along the gate, quarter circle and alley.
export function leaveHome(frame: number) {
  const gait = walkToStop(frame, { from: [0, 0], to: [length, 0], start: 2, stop: 164, minimumSteps: 22 });
  const [distance, y] = gait.position;
  const yaw = Math.min(Math.PI / 2, Math.max(0, distance - run) / radius);
  const x = marks.start[0] + radius * (1 - Math.cos(yaw)) + Math.max(0, distance - run - curve);
  const z = marks.start[2] + Math.min(run, distance) + radius * Math.sin(yaw);
  const position: Point = [x, y, z];
  return { ...gait, yaw, position };
}
