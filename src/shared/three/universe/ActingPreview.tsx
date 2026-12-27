import { useCurrentFrame, useVideoConfig } from "remotion";
import type { Outfit } from "../CharacterDetails";
import { IjalCharacter3D } from "../IjalCharacter3D";
import { LoleCharacter3D } from "../OfficeCharacters3D";
import { StudioCanvas3D } from "../StudioBase3D";
import { LocationSet } from "../sets/locations/LocationSet";
import { ijalActing, loleActing } from "./acting";
import { locationShots } from "./LocationPilot";
import { approach, pilotAnchors, stopFrame } from "./pilotMotion";
import { ShotCamera, type Shot } from "./ShotCamera";

const reaction: [Shot, Shot] = [
  {
    start: 0,
    framing: "medium",
    target: [0.52, 1.04, 0.09],
    from: [0.81, 0.22, 3.56],
    to: [0.48, 0.19, 3.21],
  },
  {
    start: 49,
    framing: "closeUp",
    target: [0.39, 1.21, 0.11],
    from: [-0.87, 0.15, 2.66],
    to: [-0.65, 0.09, 2.29],
  },
];

export function ActingPreview({ outfit, solo }: { outfit: Outfit; solo: boolean }) {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  const { seat } = pilotAnchors;
  return (
    <StudioCanvas3D width={width} height={height} cinematicToneMapping toneMappingExposure={1.12}>
      <ShotCamera
        duration={durationInFrames}
        shots={solo ? reaction : locationShots(true, approach(frame).position)}
      />
      <LocationSet location="halte" />
      {!solo && (
        <IjalCharacter3D
          season3Quality
          outfit={outfit}
          {...ijalActing(frame)}
          pose={frame < stopFrame ? "walking" : "idle"}
          expression="neutral"
          mouthPreset={frame < 87 ? "neutral" : "smile"}
        />
      )}
      <LoleCharacter3D
        season3Quality
        outfit={outfit}
        position={seat.position}
        rotation={[0, seat.yaw, 0]}
        pose="sitting_coffee"
        sitProgress={1}
        holdingCup
        {...loleActing(frame, solo ? 57 : 76, solo ? 81 : 162)}
        expression="relaxed"
        mouthPreset={frame < (solo ? 74 : 110) ? "neutral" : "smile"}
      />
    </StudioCanvas3D>
  );
}
