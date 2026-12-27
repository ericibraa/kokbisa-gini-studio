import React from "react";
import { useVideoConfig } from "remotion";
import { StudioCanvas3D } from "../StudioBase3D";
import { IjalCharacter3D } from "../IjalCharacter3D";
import { LoleCharacter3D } from "../OfficeCharacters3D";
import { NeighborhoodStreetSet3D } from "../sets/NeighborhoodStreetSet3D";
import { streetAnchors, streetLayouts, type StreetProps } from "../sets/neighborhood";
import { ShotCamera } from "./ShotCamera";

export const StreetPreview: React.FC<StreetProps> = (props) => {
  const { width, height, durationInFrames } = useVideoConfig();
  const layout = props.layout ?? streetLayouts[props.preset ?? "shopfront"];
  const { standing, seat, cameras } = streetAnchors(layout);
  return (
    <StudioCanvas3D width={width} height={height} cinematicToneMapping toneMappingExposure={1.08}>
      <ShotCamera
        duration={durationInFrames}
        shots={[
          { start: 0, ...cameras.wide },
          { start: 40, ...cameras.pair },
          { start: 80, ...cameras.detail },
        ]}
      />
      <NeighborhoodStreetSet3D {...props} layout={layout} />
      <IjalCharacter3D
        season3Quality
        position={standing.position}
        rotation={[0, standing.yaw, 0]}
        pose="idle"
        headYaw={0.55}
        eyeGaze={[0.55, 0]}
        expression="proud"
      />
      <LoleCharacter3D
        season3Quality
        position={seat.position}
        rotation={[0, seat.yaw, 0]}
        pose="sitting_coffee"
        sitProgress={1}
        headYaw={-0.72}
        expression="relaxed"
        mouthPreset="smile"
        holdingCup
      />
    </StudioCanvas3D>
  );
};
