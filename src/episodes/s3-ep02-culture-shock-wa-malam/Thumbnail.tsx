import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { displayFont, monoFont } from "../../shared/lib/fonts";
import {
  PakHendraCharacter3D,
  RakaCharacter3D,
} from "../../shared/three/OfficeCharacters3D";
import {
  CameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../shared/three/StudioBase3D";
import { MeetingRoomSet } from "../../shared/three/sets/MeetingRoomSet3D";

/**
 * Season 3 Episode 2 High-Hook Thumbnail ("Bos Ketahuan, Salahin Staf?"):
 * - Universal office-drama hook (pays off Frame 0 excuse + pulls non-followers).
 * - Moody dark walnut boss_office backdrop contrasting Ep 1's bright meeting room on the grid.
 * - Both characters stand clear in front of the executive desk (z > 0.34) with waist-up hero scale.
 */
export const S3Ep02Thumbnail: React.FC = () => {
  const { width, height } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }}>
      <StudioCanvas3D
        width={width}
        height={height}
        cinematicToneMapping
        toneMappingExposure={1.12}
        camera={{ position: [0.1, 1.62, 4.24], fov: 46 }}
      >
        <CameraRig position={[0.1, 1.62, 4.24]} target={[0.1, 1.72, 0.72]} fov={46} />

        <ThreePointLighting3D
          mood="night_overtime"
          keyPosition={[-2.2, 4.0, 4.2]}
          rimPosition={[2.4, 3.2, -1.0]}
        />
        <ambientLight intensity={0.34} color="#cbd5e1" />
        {/* Warm anxious amber spotlight on sweating Pak Hendra (left) */}
        <pointLight position={[-1.15, 2.05, 2.05]} intensity={2.6} distance={4.8} color="#fbbf24" />
        {/* Tense cool red-tinted rim on betrayed shocked Raka (right) */}
        <pointLight position={[1.45, 2.0, 1.65]} intensity={2.4} distance={4.8} color="#60a5fa" />
        <pointLight position={[0.85, 1.45, 2.2]} intensity={1.1} distance={3.5} color="#f87171" />

        <MeetingRoomSet
          preset="boss_office"
          season3Quality
          nightMode
          showResignationLetter={false}
        />

        {/* Sweating panicked Pak Hendra foreground-left */}
        <PakHendraCharacter3D
          position={[-0.24, 0, 1.06]}
          rotation={[0, 0.24, 0]}
          scale={1.04}
          expression="shocked"
          pose="idle"
          mouthPreset="shock_o"
          sweating
          season3Quality
        />

        {/* Shocked betrayed Raka slightly right-back staring wide-eyed at his boss */}
        <RakaCharacter3D
          position={[0.48, 0, 0.68]}
          rotation={[0, -0.34, 0]}
          scale={0.98}
          expression="shocked"
          pose="idle"
          mouthPreset="shock_o"
          headYaw={0.14}
          season3Quality
        />
      </StudioCanvas3D>

      {/* Editorial Framing Gradients */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 820,
          background:
            "linear-gradient(180deg, rgba(2, 6, 23, 0.88) 0%, rgba(15, 23, 42, 0.56) 58%, rgba(15, 23, 42, 0) 100%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 360,
          background:
            "linear-gradient(0deg, rgba(2, 6, 23, 0.86) 0%, rgba(2, 6, 23, 0.28) 55%, rgba(15, 23, 42, 0) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* High-Hook 1:1 Safe Title Block */}
      <div
        style={{
          position: "absolute",
          top: 424,
          left: 64,
          right: 64,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 10,
        }}
      >
        <div style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              backgroundColor: "#faf3e0",
              borderRadius: 10,
              padding: "7px 18px",
              boxShadow: "0 8px 20px rgba(0,0,0,0.45)",
              transform: "rotate(-1.2deg)",
            }}
          >
            <span
              style={{
                fontFamily: monoFont,
                fontSize: 21,
                fontWeight: 800,
                color: "#0f766e",
                letterSpacing: "0.08em",
              }}
            >
              POSISI BERBALIK • EPS 2
            </span>
          </div>
          <div
            style={{
              backgroundColor: "#dc2626",
              border: "3px solid #fef2f2",
              borderRadius: 10,
              padding: "5px 14px",
              boxShadow: "0 8px 20px rgba(220,38,38,0.48)",
              transform: "rotate(1.6deg)",
            }}
          >
            <span style={{ fontFamily: monoFont, fontSize: 20, fontWeight: 900, color: "#ffffff" }}>
              KETAHUAN!
            </span>
          </div>
        </div>

        <div
          style={{
            fontFamily: displayFont,
            fontSize: 82,
            fontWeight: 800,
            color: "#ffffff",
            lineHeight: 0.94,
            WebkitTextStroke: "13px #0f172a",
            paintOrder: "stroke fill",
            textShadow: "0 10px 26px rgba(0,0,0,0.75)",
            marginTop: 8,
          }}
        >
          BOS KETAHUAN,
        </div>
        <div
          style={{
            fontFamily: displayFont,
            fontSize: 82,
            fontWeight: 800,
            color: "#fbbf24",
            lineHeight: 0.94,
            WebkitTextStroke: "13px #0f172a",
            paintOrder: "stroke fill",
            textShadow: "0 10px 26px rgba(0,0,0,0.8)",
          }}
        >
          SALAHIN STAF?
        </div>
      </div>

      {/* Tiny intrigue teaser pill bottom center cleanly below lanyard */}
      <div
        style={{
          position: "absolute",
          bottom: 132,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(15, 23, 42, 0.92)",
            border: "2.5px solid #4ade80",
            borderRadius: 999,
            padding: "8px 20px",
            boxShadow: "0 10px 24px rgba(0,0,0,0.5)",
          }}
        >
          <span style={{ fontFamily: monoFont, fontSize: 21, fontWeight: 800, color: "#4ade80" }}>
            MALAMNYA NEKAT WA MINTA BOCORAN
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
