import React from "react";
import { useThree } from "@react-three/fiber";
import { interpolate, useCurrentFrame } from "remotion";
import * as THREE from "three";

export type TripodVlogCameraProps = {
  readonly basePosition?: [number, number, number];
  readonly target?: [number, number, number];
  readonly fov?: number;
  readonly tapStartFrame?: number;
  readonly tapStopFrame?: number;
  readonly extraTapFrames?: readonly number[];
  readonly shakeFrames?: number;
  /** Optional subtle digital vlog punch-in zoom ratio (e.g. 1.0 default, 1.18 punch-in on punchlines). */
  readonly punchInZoom?: number;
  /** Optional tighter lookAt target while punchInZoom > 1. */
  readonly punchTarget?: [number, number, number];
};

/**
 * Static smartphone-on-tripod camera rig at seated eye-level.
 * Supports tactile screen-tap micro-shake at start/stop/adjust and crisp vlog editorial punch-in cuts
 * so single-take Q&A answers feel visually dynamic without leaving tripod realism.
 */
export const TripodVlogCamera: React.FC<TripodVlogCameraProps> = ({
  basePosition = [0.83, 1.38, 3.92],
  target = [1.28, 1.64, 1.4],
  fov = 49,
  tapStartFrame = 20,
  tapStopFrame = 9999,
  extraTapFrames = [],
  shakeFrames = 8,
  punchInZoom = 1,
  punchTarget,
}) => {
  const frame = useCurrentFrame();
  const camera = useThree((state) => state.camera);

  const computeTapImpulse = (triggerFrame: number): number => {
    const dt = frame - triggerFrame;
    if (dt < 0 || dt > shakeFrames) {
      return 0;
    }
    return interpolate(dt, [0, 2, shakeFrames], [0.4, 1.0, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  };

  const impulse = Math.max(
    computeTapImpulse(tapStartFrame),
    computeTapImpulse(tapStopFrame),
    ...extraTapFrames.map(computeTapImpulse),
  );

  // Subtle ~2-3px physical camera bump from touching screen on tripod
  const bumpX = impulse * Math.sin(frame * 2.4) * 0.008;
  const bumpY = impulse * Math.cos(frame * 3.1) * 0.007;
  const bumpRoll = impulse * Math.sin(frame * 2.8) * 0.006;

  const zoom = Math.max(1, Math.min(1.4, punchInZoom));
  const activeFov = fov / zoom;
  const zoomBlend = zoom > 1.01 && punchTarget ? Math.min(1, (zoom - 1) / 0.16) : 0;
  const aimTarget: [number, number, number] = punchTarget
    ? [
        target[0] + (punchTarget[0] - target[0]) * zoomBlend,
        target[1] + (punchTarget[1] - target[1]) * zoomBlend,
        target[2] + (punchTarget[2] - target[2]) * zoomBlend,
      ]
    : target;

  camera.position.set(
    basePosition[0] + bumpX,
    basePosition[1] + bumpY,
    basePosition[2],
  );

  if (camera instanceof THREE.PerspectiveCamera && Math.abs(camera.fov - activeFov) > 0.05) {
    camera.fov = activeFov;
    camera.updateProjectionMatrix();
  }

  camera.lookAt(aimTarget[0] + bumpX * 0.4, aimTarget[1] + bumpY * 0.4, aimTarget[2]);
  camera.rotateZ(bumpRoll);

  return null;
};
