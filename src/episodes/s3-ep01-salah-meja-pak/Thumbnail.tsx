import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { displayFont, monoFont } from "../../shared/lib/fonts";
import { IjalCharacter3D } from "../../shared/three/IjalCharacter3D";
import { PakHendraCharacter3D } from "../../shared/three/OfficeCharacters3D";
import {
  CameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../shared/three/StudioBase3D";
import { MeetingRoomSet } from "../../shared/three/sets/MeetingRoomSet3D";

/**
 * Season 3 Episode 1 Thumbnail ("Mantan Bos Jadi Vendor?").
 * - High-contrast waist-up 2-character hero faceoff matching S2-Ep01/Ep05 editorial DNA.
 * - Clean 1:1 square-safe title block at top: 430 sitting cleanly ABOVE Ijal's `?` tuft (y≈785px).
 * - Warm sunlit amber edge on calm Ijal (foreground-left) vs cool tense rim on shocked sweating Pak Hendra (right).
 */
export const S3Ep01Thumbnail: React.FC = () => {
  const { width, height } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }}>
      <StudioCanvas3D
        width={width}
        height={height}
        cinematicToneMapping
        toneMappingExposure={1.1}
        camera={{ position: [0.04, 1.62, 4.02], fov: 46 }}
      >
        <CameraRig position={[0.04, 1.62, 4.02]} target={[0.04, 1.68, 0.8]} fov={46} />

        <ThreePointLighting3D
          mood="morning_bright"
          keyPosition={[-2.2, 4.4, 4.6]}
          rimPosition={[2.4, 3.6, -1.2]}
        />
        <ambientLight intensity={0.28} color="#fff7eb" />
        {/* Warm golden hero key on confident Ijal (left) */}
        <pointLight position={[-1.1, 1.95, 2.15]} intensity={1.9} distance={4.4} color="#fde68a" />
        {/* Cool tense rim light accentuating shocked sweating Pak Hendra (right) */}
        <pointLight position={[1.45, 2.05, 1.15]} intensity={2.2} distance={4.6} color="#60a5fa" />

        <MeetingRoomSet
          preset="modern_bright"
          season3Quality
          showResignationLetter={false}
          doorOpenAngle={1.38}
        />

        {/* Calm confident Ijal — large waist-up hero foreground-left, clear in front of oak table (z>0.34) */}
        <IjalCharacter3D
          position={[-0.24, 0, 1.12]}
          rotation={[0, 0.28, 0]}
          pose="idle"
          expression="proud"
          mouthPreset="smile"
          eyeGaze={[0.2, 0.05]}
          showLanyard
          season3Quality
        />

        {/* Shocked sweating Pak Hendra — huge readable panic reaction behind right shoulder, clear of table */}
        <PakHendraCharacter3D
          position={[0.38, 0, 0.58]}
          rotation={[0, -0.34, 0]}
          scale={1.04}
          expression="shocked"
          pose="idle"
          mouthPreset="shock_o"
          headYaw={-0.14}
          sweating
          season3Quality
        />
      </StudioCanvas3D>

      {/* Softer editorial top & bottom framing gradients (keeps oak slats & warm PT Nusantara visible!) */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 820,
          background:
            "linear-gradient(180deg, rgba(10, 15, 28, 0.84) 0%, rgba(15, 23, 42, 0.56) 56%, rgba(15, 23, 42, 0) 100%)",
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
            "linear-gradient(0deg, rgba(10, 15, 28, 0.82) 0%, rgba(10, 15, 28, 0.24) 55%, rgba(15, 23, 42, 0) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Editorial Title Block (IG 1:1 grid safe at top: 430, zero overlap over heads) */}
      <div
        style={{
          position: "absolute",
          top: 430,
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
            boxShadow: "0 8px 20px rgba(0,0,0,0.42)",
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
            POSISI BERBALIK • EPS 1
          </span>
        </div>

        <div
          style={{
            fontFamily: displayFont,
            fontSize: 88,
            fontWeight: 800,
            color: "#ffffff",
            lineHeight: 0.94,
            WebkitTextStroke: "13px #0f172a",
            paintOrder: "stroke fill",
            textShadow: "0 10px 26px rgba(0,0,0,0.7)",
            marginTop: 8,
          }}
        >
          MANTAN BOS
        </div>
        <div
          style={{
            fontFamily: displayFont,
            fontSize: 84,
            fontWeight: 800,
            color: "#fbbf24",
            lineHeight: 0.94,
            WebkitTextStroke: "13px #0f172a",
            paintOrder: "stroke fill",
            textShadow: "0 10px 26px rgba(0,0,0,0.74)",
          }}
        >
          JADI VENDOR?
        </div>
      </div>
    </AbsoluteFill>
  );
};
