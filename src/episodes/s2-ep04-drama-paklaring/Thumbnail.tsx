import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { displayFont, monoFont } from "../../shared/lib/fonts";
import { IjalCharacter3D } from "../../shared/three/IjalCharacter3D";
import {
  BuSintaCharacter3D,
  PakHendraCharacter3D,
} from "../../shared/three/OfficeCharacters3D";
import {
  CameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../shared/three/StudioBase3D";
import { MeetingRoomSet, OfficeRollingChair3D } from "../../shared/three/sets/MeetingRoomSet3D";

/**
 * Season 2 Episode 4 Thumbnail ("Drama Paklaring & Exit Interview"):
 * - Uniform 1:1 Square-Safe + 9:16 Reels Layout (no top/bottom badges, clean title block at top: 450).
 * - HRD room standoff: Bu Sinta & Pak Hendra across the formal desk facing composed Ijal + handover folder.
 */
export const S2Ep04Thumbnail: React.FC = () => {
  const { width, height } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }}>
      <StudioCanvas3D
        width={width}
        height={height}
        cinematicToneMapping
        toneMappingExposure={1.04}
        camera={{ position: [0.04, 1.58, 3.65], fov: 46 }}
      >
        <CameraRig position={[0.04, 1.58, 3.65]} target={[0.0, 1.44, -0.2]} fov={46} />

        <ThreePointLighting3D
          mood="day_neutral"
          tenseMix={0.25}
          keyPosition={[2.4, 5.0, 3.6]}
          rimPosition={[-2.2, 3.8, -2.4]}
        />
        <directionalLight position={[1.8, 3.2, 2.8]} intensity={0.48} color="#e0f2fe" />

        <MeetingRoomSet preset="hrd_formal" showHandoverFolder />

        {/* Chairs behind desk */}
        <OfficeRollingChair3D position={[-0.56, 0, -1.25]} rotation={[0, 0.16, 0]} />
        <OfficeRollingChair3D position={[0.56, 0, -1.25]} rotation={[0, -0.16, 0]} />

        {/* Bu Sinta (HRD) Left Behind Desk */}
        <BuSintaCharacter3D
          position={[-0.64, 0.08, -1.18]}
          rotation={[0, 0.18, 0]}
          expression="serious"
          pose="sitting_idle"
          headYaw={0.14}
        />

        {/* Pak Hendra Center-Right Behind Desk */}
        <PakHendraCharacter3D
          position={[0.24, 0.08, -1.18]}
          rotation={[0, -0.14, 0]}
          expression="persuasive"
          pose="persuasive"
          mouthPreset="neutral"
          headYaw={-0.1}
        />

        {/* Composed Ijal Foreground Right (3/4 over-the-shoulder so both HRD & Hendra stay visible) */}
        <IjalCharacter3D
          position={[0.64, 0.08, 0.56]}
          rotation={[0, Math.PI + 0.42, 0]}
          pose="sitting_idle"
          expression="neutral"
          showLanyard
          season2Quality
        />
      </StudioCanvas3D>

      {/* Top & Bottom Framing Gradients */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 860,
          background:
            "linear-gradient(180deg, rgba(10, 15, 28, 0.94) 0%, rgba(15, 23, 42, 0.72) 62%, rgba(15, 23, 42, 0) 100%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 460,
          background:
            "linear-gradient(0deg, rgba(10, 15, 28, 0.88) 0%, rgba(10, 15, 28, 0.36) 52%, rgba(15, 23, 42, 0) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Main Editorial Title Block (1:1 square-safe at top: 450) */}
      <div
        style={{
          position: "absolute",
          top: 450,
          left: 64,
          right: 64,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 10,
        }}
      >
        <div
          style={{
            backgroundColor: "#faf3e0",
            borderRadius: 10,
            padding: "7px 18px",
            boxShadow: "0 8px 20px rgba(0,0,0,0.4)",
            transform: "rotate(-1.2deg)",
          }}
        >
          <span
            style={{
              fontFamily: monoFont,
              fontSize: 20,
              fontWeight: 800,
              color: "#1e293b",
              letterSpacing: "0.08em",
            }}
          >
            SUSAHNYA JADI MANTAN ANAK RAJIN
          </span>
        </div>

        <div
          style={{
            fontFamily: displayFont,
            fontSize: 80,
            fontWeight: 800,
            color: "#ffffff",
            lineHeight: 0.96,
            WebkitTextStroke: "12px #0f172a",
            paintOrder: "stroke fill",
            textShadow: "0 10px 26px rgba(0,0,0,0.68)",
            marginTop: 8,
          }}
        >
          GAJI DITAHAN,
        </div>
        <div
          style={{
            fontFamily: displayFont,
            fontSize: 74,
            fontWeight: 800,
            color: "#fbbf24",
            lineHeight: 0.96,
            WebkitTextStroke: "12px #0f172a",
            paintOrder: "stroke fill",
            textShadow: "0 10px 26px rgba(0,0,0,0.72)",
          }}
        >
          DISURUH STANDBY?!
        </div>
      </div>
    </AbsoluteFill>
  );
};
