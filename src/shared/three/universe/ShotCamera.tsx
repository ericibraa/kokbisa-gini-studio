import React from "react";
import { useCurrentFrame } from "remotion";
import { CameraRig, CinematicCameraRig } from "../StudioBase3D";

export type Point = [number, number, number];

// Vertical FOV and camera offsets relative to the subject, in world axes.
const lenses = {
  wide: 46,
  medium: 39,
  twoShot: 42,
  closeUp: 38,
  ots: 36,
  tracking: 41,
};

export type Shot = {
  readonly start: number;
  readonly framing: keyof typeof lenses;
  readonly target?: Point;
  readonly from: Point;
  readonly to?: Point;
  readonly endTarget?: Point;
  readonly fov?: number;
  readonly endFov?: number;
  readonly easing?: "linear" | "easeInOut" | "easeOut";
  readonly drift?: number;
};

type ShotList = readonly [Shot, ...Shot[]];

const add = (a: Point, b: Point): Point => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const validFov = (value: number | undefined, fallback: number) =>
  value !== undefined && value > 0 && value < 180 ? value : fallback;

// Supply shots in cut order, with live actor/prop coordinates for a tracking target.
// Each cut owns its first frame. The last pose holds beyond the local timeline.
export function resolveShot(shots: ShotList, frame: number, duration: number) {
  let index = 0;
  while (index + 1 < shots.length && frame >= shots[index + 1].start) index++;
  const shot = shots[index];
  const target: Point = shot.target ?? [0, 1.25, 0];
  const endTarget = shot.endTarget ?? target;
  const fov = validFov(shot.fov, lenses[shot.framing]);
  return {
    fromTarget: target,
    toTarget: endTarget,
    fromPosition: add(target, shot.from),
    toPosition: add(endTarget, shot.to ?? shot.from),
    fromFov: fov,
    toFov: validFov(shot.endFov, fov),
    startFrame: shot.start,
    endFrame: Math.max(shot.start, (shots[index + 1]?.start ?? duration) - 1),
    easing: shot.easing,
    handheldDrift: shot.drift,
    moving: Boolean(shot.to || shot.endTarget || shot.drift || shot.endFov),
  };
}

export const ShotCamera: React.FC<{ shots: ShotList; duration: number }> = ({
  shots,
  duration,
}) => {
  const { moving, ...rig } = resolveShot(shots, useCurrentFrame(), duration);
  return moving ? (
    <CinematicCameraRig {...rig} />
  ) : (
    <CameraRig position={rig.fromPosition} target={rig.fromTarget} fov={rig.fromFov} />
  );
};
