import React from "react";
import { ThreeCanvas } from "@remotion/three";
import { useVideoConfig } from "remotion";
import { TopPillBadge } from "../components/CreamExplainerCard";
import { IjalCharacter3D } from "./IjalCharacter3D";
import { CameraRig, CozyLighting, CozyRoomBackdrop3D } from "./StudioBase3D";

export const IjalPreview: React.FC = () => {
  const { width, height } = useVideoConfig();

  return (
    <div style={{ position: "absolute", inset: 0, backgroundColor: "#1a2f2e" }}>
      <ThreeCanvas
        width={width}
        height={height}
        camera={{ position: [0.35, 1.65, 3.8], fov: 42 }}
        shadows
      >
        <CameraRig position={[0.35, 1.65, 3.8]} target={[0, 0.98, 0]} />
        <CozyLighting />
        <CozyRoomBackdrop3D />
        <IjalCharacter3D
          position={[0, 0.1, 0.2]}
          rotation={[0, -0.22, 0]}
          expression="curious"
          pose="thinking"
        />
      </ThreeCanvas>
      <TopPillBadge text="MASKOT RESMI: IJAL" enterFrame={0} top={128} />
    </div>
  );
};
