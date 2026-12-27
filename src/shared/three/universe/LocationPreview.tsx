import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { StudioCanvas3D } from "../StudioBase3D";
import { IjalCharacter3D } from "../IjalCharacter3D";
import { LoleCharacter3D } from "../OfficeCharacters3D";
import { LocationSet, type Location } from "../sets/locations/LocationSet";
import { ShotCamera, type Shot } from "./ShotCamera";
import { pilotAnchors } from "./pilotMotion";

const views: Record<Location, [Shot, Shot, Shot]> = {
  halte: [
    { start: 0, framing: "wide", target: [-0.04, 1.62, 0], from: [3.85, 1.02, 10.04] },
    { start: 30, framing: "twoShot", target: [-0.08, 1.22, 0.19], from: [-0.68, 0.14, 5.79] },
    { start: 60, framing: "closeUp", target: [0.45, 1.22, 0.02], from: [-0.76, 0.14, 2.65] },
  ],
  ruko: [
    { start: 90, framing: "wide", target: [-0.08, 2.53, -0.8], from: [-3.79, 0.71, 11.5] },
    { start: 120, framing: "twoShot", target: [-0.13, 1.25, 0.05], from: [0.68, 0.16, 5.76] },
    { start: 150, framing: "closeUp", target: [-0.44, 1.32, 0.54], from: [1.59, 0.445, 2.61] },
  ],
  rumah: [
    { start: 180, framing: "wide", target: [0, 2.08, -0.84], from: [-1.25, 1.42, 12.11] },
    { start: 210, framing: "medium", target: [0, 1.15, 0.45], from: [0.78, 0.4, 5.82] },
    { start: 240, framing: "closeUp", target: [0.01, 1.22, 0.75], from: [-0.79, 0.12, 2.69] },
  ],
};

const locations: Location[] = ["halte", "ruko", "rumah"];
export const LocationPreview: React.FC<{ showName: boolean }> = ({ showName }) => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  const location = locations[Math.floor(frame / 90)];
  const home = location === "rumah";
  const { standing, seat } = pilotAnchors;
  return (
    <StudioCanvas3D width={width} height={height} cinematicToneMapping toneMappingExposure={1.12}>
      <ShotCamera shots={views[location]} duration={durationInFrames} />
      <LocationSet location={location} showName={showName} />
      <IjalCharacter3D
        season3Quality
        position={home ? [0, 0.00876, 0.75] : standing.position}
        rotation={[0, home ? -0.37 : standing.yaw, 0]}
        pose={home ? "holding_mug" : "idle"}
        headYaw={home ? 0.14 : 0.54}
        expression={home ? "curious" : "proud"}
        eyeGaze={home ? [-0.4, 0.2] : [0.5, 0]}
      />
      {!home && (
        <LoleCharacter3D
          season3Quality
          position={seat.position}
          rotation={[0, seat.yaw, 0]}
          pose="sitting_coffee"
          sitProgress={1}
          headYaw={-0.78}
          mouthPreset="smile"
          expression="relaxed"
          holdingCup
        />
      )}
    </StudioCanvas3D>
  );
};
