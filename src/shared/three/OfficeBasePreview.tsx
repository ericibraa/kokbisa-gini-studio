import React from "react";
import { useVideoConfig } from "remotion";
import { TopPillBadge } from "../components/CreamExplainerCard";
import { IjalCharacter3D } from "./IjalCharacter3D";
import {
  LoleCharacter3D,
  OfficeExtraCharacter3D,
  PakHendraCharacter3D,
} from "./OfficeCharacters3D";
import { CameraRig, StudioCanvas3D, ThreePointLighting3D } from "./StudioBase3D";
import { MeetingRoomSet, OfficeRollingChair3D } from "./sets/MeetingRoomSet3D";
import { OfficeDeskSet } from "./sets/OfficeDeskSet3D";

export const OfficeMeetingBasePreview: React.FC = () => {
  const { width, height } = useVideoConfig();

  return (
    <div style={{ position: "absolute", inset: 0, backgroundColor: "#e5dfd3" }}>
      <StudioCanvas3D
        width={width}
        height={height}
        camera={{ position: [0.08, 1.55, 4.15], fov: 46 }}
      >
        <CameraRig position={[0.08, 1.55, 4.15]} target={[0.02, 0.92, -0.25]} />
        <ThreePointLighting3D
          mood="warm_bright"
          keyPosition={[-3.2, 4.8, 3.6]}
          rimPosition={[1.6, 3.5, -2.8]}
        />
        <MeetingRoomSet boardHighlight="EVALUASI Q3" />

        {/* Meeting Chair Behind Table + Ijal Seated Proud */}
        <OfficeRollingChair3D position={[0.05, 0, -0.82]} rotation={[0, 0, 0]} />
        <IjalCharacter3D
          position={[0.05, 0.08, -0.82]}
          rotation={[0, 0.06, 0]}
          expression="proud"
          pose="sitting_idle"
          mouthPreset="smile"
          showLanyard
        />

        {/* Pak Hendra Standing Left-Front Full Body Visible */}
        <PakHendraCharacter3D
          position={[-0.52, 0, 0.45]}
          rotation={[0, 0.36, 0]}
          expression="warm_smile"
          pose="persuasive"
          mouthPreset="smile"
          mouthOpen={0.45}
        />

        {/* Lole Standing Right-Front Full Body Visible */}
        <LoleCharacter3D
          position={[0.56, 0, 0.48]}
          rotation={[0, -0.34, 0]}
          expression="flat"
          pose="holding_coffee"
          mouthPreset="neutral"
        />

        {/* Background Colleague Clapping */}
        <OfficeRollingChair3D position={[-1.08, 0, -0.88]} rotation={[0, 0.35, 0]} />
        <OfficeExtraCharacter3D
          position={[-1.08, 0.08, -0.88]}
          rotation={[0, 0.35, 0]}
          isClapping
          shirtColor="#0f766e"
        />
      </StudioCanvas3D>

      <TopPillBadge text="PREVIEW: CAST + MEETING ROOM (3-POINT)" enterFrame={0} top={115} />
    </div>
  );
};

export const OfficeDeskTensePreview: React.FC = () => {
  const { width, height } = useVideoConfig();

  return (
    <div style={{ position: "absolute", inset: 0, backgroundColor: "#162038" }}>
      <StudioCanvas3D
        width={width}
        height={height}
        camera={{ position: [0.16, 1.38, 2.95], fov: 44 }}
      >
        <CameraRig position={[0.16, 1.38, 2.95]} target={[0.18, 0.98, 0.08]} />
        <ThreePointLighting3D
          mood="tense_dim"
          keyPosition={[2.4, 4.2, 3.4]}
          rimPosition={[-0.9, 3.1, -1.6]}
        />
        <OfficeDeskSet
          tenseMix={1}
          loleChairPosition={[-0.32, 0, 0.14]}
          loleChairRotationY={0.58}
          ijalChairPosition={[0.65, 0, 0.12]}
          ijalChairRotationY={-0.55}
        />

        {/* Lole Leaning Closer With Whisper Hand Pose */}
        <LoleCharacter3D
          position={[-0.32, 0.08, 0.14]}
          rotation={[0, 0.58, 0]}
          expression="whisper"
          pose="whisper_lean"
          mouthPreset="open_talk"
          mouthOpen={0.42}
        />

        {/* Ijal Shocked with Distinct Shock O Mouth */}
        <IjalCharacter3D
          position={[0.65, 0.08, 0.12]}
          rotation={[0, -0.55, 0]}
          expression="shocked"
          pose="sitting_idle"
          mouthPreset="shock_o"
          mouthOpen={0.75}
          showLanyard
        />
      </StudioCanvas3D>

      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 48%, rgba(0,0,0,0) 48%, rgba(4,7,18,0.55) 100%)",
          pointerEvents: "none",
        }}
      />

      <TopPillBadge
        text="PREVIEW: DESK TENSE_DIM + WHISPER"
        enterFrame={0}
        top={115}
        bgColor="#ef4444"
      />
    </div>
  );
};
