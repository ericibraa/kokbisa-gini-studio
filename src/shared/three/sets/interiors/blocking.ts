import { Vector3 } from "three";
import { motionTrack, beat, carry, reach } from "../../motion";
import { progress } from "../../universe/blocking";
import { reach as armIK } from "../../ijalBlocking";
import type { Point } from "../../universe/ShotCamera";
import { marks } from "../lane/map";
import { commonsLots } from "../lane/commonsMap";

// Coordinates on each threshold, +Z points out. Align the leaf with the
// CourtyardHouse slab, 9 cm behind the outside door mark.
export const homeOrigin: Point = [
  marks.door[0],
  marks.door[1],
  marks.door[2] - 0.09,
];
export const marketLot = commonsLots.market;
export const rooms = { split: -3.4, back: -6.6, portal: 0.8, halfWidth: 2.8 };
export const dining: Point = [1.53, 0, -5.05];
export const frames = 744;
export const enter = motionTrack({
  start: [0, 0.33, Math.PI],
  cues: [
    { kind: "stop", end: 45 },
    { kind: "walk", x: 0, z: -1.56, end: 125, steps: 8 },
    { kind: "stop", end: 150 },
  ],
});
export const throughRoom = (side: 1 | -1) =>
  motionTrack({
    start: [side * rooms.portal, -4.98, 0],
    cues: [
      { kind: "stop", end: 12 },
      { kind: "walk", x: side * rooms.portal, z: -2.07, end: 130 },
      { kind: "stop", end: 148 },
    ],
  });
export const bedroomExit = throughRoom(-1);
export const shopEntry = motionTrack({
  start: [0, 0.94, Math.PI],
  cues: [
    { kind: "walk", x: 0, z: -1.48, end: 100 },
    { kind: "stop", end: 110 },
  ],
});
export const evening = motionTrack({
  start: [-1.22, -1.59, 0],
  cues: [
    { kind: "stop", end: 8 },
    { kind: "sit", end: 54 },
    { kind: "stop", end: 100 },
  ],
});
const stand = motionTrack({
  start: [0, 0, 0],
  cues: [{ kind: "stop", end: 110 }],
});
export function shoulderAt(breath: number, pitch: number) {
  return new Vector3(
    0.212,
    0.52 + breath + 0.422 * Math.cos(pitch),
    0.422 * Math.sin(pitch),
  );
}
export function skewerArm(target: Point, breath: number, pitch: number) {
  return armIK(shoulderAt(breath, pitch), new Vector3(...target), pitch);
}
// Right hinge. A brief push starts the swing, then the leaf coasts clear.
export function leaf(open: number) {
  const angle = -Math.PI * 0.49 * open;
  const knob = new Vector3(-0.88, 0.943, 0.087)
    .applyAxisAngle(new Vector3(0, 1, 0), angle)
    .add(new Vector3(0.57, 0, 0));
  return { angle, knob };
}
export function push(f: number, breath = 0, pitch = 0) {
  const open = progress(f, 16, 54);
  const { knob } = leaf(open);
  const contact = beat(f, 0, 16, 21, 30);
  const target = new Vector3(0.29, 0.686, 0.09).lerp(
    new Vector3(-knob.x, knob.y - 0.009, 0.33 - knob.z - 0.067),
    contact,
  );
  const shoulder = shoulderAt(breath, pitch);
  return {
    open,
    contact,
    target,
    shoulder,
    arm: armIK(shoulder, target, pitch),
  };
}
// A short bamboo skewer. The wrist, grip and food follow one contact.
export function breakfast(f: number) {
  const lift = progress(f, 25, 59),
    bite = beat(f, 34, 59, 67, 94);
  const pose = stand(f);
  const pitch = 0.135 * beat(f, 0, 17, 28, 53) + 0.072 * bite;
  const carrier = carry({ ...pose, pitch }, 1);
  const grip: Point = [
    0.322 - 0.04 * lift - 0.084 * bite,
    0.795 + 0.09 * lift + 0.132 * bite,
    0.326 - 0.077 * lift + 0.047 * bite,
  ];
  const hand = reach(
    carrier,
    grip,
    progress(f, 0, 20),
    progress(f, 20, 25),
    0.098,
  );
  const axis = new Vector3(
    -1,
    0.02 + 0.69 * bite,
    0.1 + 0.11 * bite,
  ).normalize();
  const tip = new Vector3(...grip).addScaledVector(axis, 0.233);
  return {
    pose,
    pitch,
    grip,
    hand,
    tip,
    axis,
    bite,
    chew: beat(f, 53, 60, 66, 72) + 0.38 * beat(f, 71, 76, 78, 83),
  };
}
