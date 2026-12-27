import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { IjalCharacter3D } from "../IjalCharacter3D";
import { LoleCharacter3D } from "../OfficeCharacters3D";
import { StudioCanvas3D, ThreePointLighting3D } from "../StudioBase3D";
import { OfficeExteriorStreetSet } from "../sets/OfficeExteriorStreetSet3D";
import { ShotCamera, type Point } from "./ShotCamera";
import { progress, walkToStop } from "./blocking";

// With sitProgress=1, the sneaker drops 0.144 below Lole's seated origin.
const lole: Point = [1.3, 0.144, 1.26];
const stop = 96;

export const MeetingPreview: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  const { yaw, ...walk } = walkToStop(frame, {
    from: [-1.48, -0.46],
    to: [0.24, 1.6],
    start: 0,
    stop,
  });
  const [x, , z] = walk.position;
  const turn = progress(frame, 70, stop);
  const notice = progress(frame, 45, 73);
  const toast = progress(frame, 114, 136) - progress(frame, 151, 178);
  const nod = progress(frame, 168, 177) - progress(frame, 177, 191);
  const wave = progress(frame, 165, 181) - progress(frame, 191, 208);
  const settle = progress(frame, 84, stop);

  return (
    <StudioCanvas3D width={width} height={height} cinematicToneMapping toneMappingExposure={1.1}>
      <ShotCamera
        duration={durationInFrames}
        shots={[
          {
            start: 0,
            framing: "wide",
            target: [0.14, 0.94, 0.5],
            from: [2.92, 0.95, 5.58],
            to: [3.15, 0.78, 5.19],
            easing: "linear",
          },
          {
            start: 36,
            framing: "tracking",
            target: [x + 0.12, 0.93, z],
            from: [0.22, 0.13, 3.22],
            to: [-0.16, 0.21, 3.18],
          },
          {
            start: 74,
            framing: "twoShot",
            target: [0.645, 1, 1.45],
            endTarget: [0.765, 1, 1.45],
            from: [0.3, 0.28, 5.56],
            to: [-0.15, 0.36, 5.06],
          },
          {
            start: 117,
            framing: "ots",
            target: [lole[0] - 0.115, 1.19, lole[2] - 0.055],
            from: [-1.58, 0.24, 2.8],
          },
          {
            start: 160,
            framing: "closeUp",
            target: [x + 0.046, 1.3, z - 0.035],
            from: [1.28, 0.32, 2.65],
            to: [1.12, 0.24, 2.35],
            easing: "easeOut",
          },
        ]}
      />
      <ThreePointLighting3D mood="sunset_orange" keyPosition={[-2, 4, 4.2]} />
      <ambientLight intensity={0.52} color="#ffedd5" />
      <OfficeExteriorStreetSet
        enhancedLook
        wideBench
        lightingPreset="sunset_orange"
        doorOpenProgress={0.18}
      />
      <IjalCharacter3D
        {...walk}
        season3Quality
        rotation={[0, yaw + 0.34 * turn, 0]}
        pose={frame < stop ? "walking" : "idle"}
        torsoPitch={frame < stop ? -0.045 * settle : 0}
        headYaw={-0.15 + 0.27 * notice + 0.2 * turn}
        headPitch={0.06 - 0.045 * notice + 0.14 * toast + 0.24 * nod}
        eyeGaze={[0.52 * notice, -0.8 * toast]}
        leftArmOverride={
          wave > 0
            ? {
                shoulder: [
                  -1.33 * wave,
                  -0.09 * wave,
                  -0.12 - wave * (0.18 + 0.11 * Math.sin(frame * 0.42)),
                ],
                elbowPitch: -0.2 - 0.91 * wave,
              }
            : undefined
        }
        browLift={0.012 * notice - 0.01 * nod}
        expression={frame < 160 ? "curious" : "proud"}
        mouthPreset={frame < 168 ? "neutral" : "smile"}
      />
      <LoleCharacter3D
        season3Quality
        position={lole}
        rotation={[0, -0.38, 0]}
        pose="sitting_coffee"
        sitProgress={1}
        expression="relaxed"
        mouthPreset={frame < 100 ? "neutral" : "smile"}
        headYaw={-0.99 + 0.22 * turn}
        headPitch={0.085 * toast}
        holdingCup
        leftArmOverride={{
          shoulder: [-0.48 - 0.43 * toast, 0.06 + 0.08 * toast, -0.06],
          elbowPitch: -0.88 - 0.14 * toast,
        }}
      />
    </StudioCanvas3D>
  );
};
