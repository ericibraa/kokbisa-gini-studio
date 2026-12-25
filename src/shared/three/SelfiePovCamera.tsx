import React from "react";
import { useThree } from "@react-three/fiber";
import { useCurrentFrame } from "remotion";
import * as THREE from "three";

export type SelfiePovCameraProps = {
  /** Base camera position slightly above eye level for natural smartphone selfie POV. */
  readonly basePosition?: [number, number, number];
  /** Focal target shifted slightly right/up relative to character so subject anchors lower-left. */
  readonly target?: [number, number, number];
  /** Front-camera wide smartphone FOV (PRD default: 55 deg). */
  readonly fov?: number;
  /** Downward camera pitch offset in degrees (applied via lookAt target shift or pitch). */
  readonly downwardPitchDeg?: number;
  /** Fixed subtle selfie horizon tilt in radians so camera feels handheld. */
  readonly baseRollRad?: number;
  /** Handheld multi-sine rotational sway amplitude in radians (PRD default: ±0.012 rad). */
  readonly swayRotAmplitude?: number;
  /** Handheld multi-sine positional sway amplitude in meters (PRD default: ±0.015). */
  readonly swayPosAmplitude?: number;
  readonly seed?: number;
};

/**
 * Modular procedural handheld smartphone front-camera POV rig.
 * Reusable across IG Story / Reels Q&A episodes with configurable sticker-safe offset and sway.
 */
export const SelfiePovCamera: React.FC<SelfiePovCameraProps> = ({
  basePosition = [0.68, 1.72, 1.24],
  target = [0.92, 1.48, 0.12],
  fov = 55,
  downwardPitchDeg = 0,
  swayRotAmplitude = 0.012,
  swayPosAmplitude = 0.015,
  baseRollRad = 0,
  seed = 11,
}) => {
  const frame = useCurrentFrame();
  const camera = useThree((state) => state.camera);
  const f = frame + seed * 19;

  // Deterministic multi-sine handheld breathing/wrist sway
  const waveX = Math.sin(f * 0.052) * 0.62 + Math.sin(f * 0.119) * 0.38;
  const waveY = Math.cos(f * 0.041) * 0.65 + Math.sin(f * 0.097) * 0.35;
  const waveRoll = Math.sin(f * 0.037) * 0.58 + Math.cos(f * 0.089) * 0.42;

  const dx = target[0] - basePosition[0];
  const dz = target[2] - basePosition[2];
  const horizDist = Math.hypot(dx, dz);
  const extraDropY = downwardPitchDeg !== 0 ? Math.tan((downwardPitchDeg * Math.PI) / 180) * horizDist : 0;

  camera.position.set(
    basePosition[0] + waveX * swayPosAmplitude,
    basePosition[1] + waveY * swayPosAmplitude * 0.75,
    basePosition[2],
  );

  if (camera instanceof THREE.PerspectiveCamera && camera.fov !== fov) {
    camera.fov = fov;
    camera.updateProjectionMatrix();
  }

  camera.lookAt(
    target[0] + waveX * swayPosAmplitude * 0.45,
    target[1] - extraDropY + waveY * swayPosAmplitude * 0.35,
    target[2],
  );
  camera.rotateZ(baseRollRad + waveRoll * swayRotAmplitude);

  return null;
};
