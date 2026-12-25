import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { bodyFont, displayFont, monoFont } from "../../shared/lib/fonts";
import { IjalCharacter3D } from "../../shared/three/IjalCharacter3D";
import {
  PakHendraCharacter3D,
  RakaCharacter3D,
} from "../../shared/three/OfficeCharacters3D";
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../shared/three/StudioBase3D";
import {
  MeetingRoomSet,
  OfficeRollingChair3D,
} from "../../shared/three/sets/MeetingRoomSet3D";

/**
 * Wide 16:9 YouTube Poster Thumbnail for "Kutukan Anak Rajin — Full Movie (Part 1–5)".
 * Clean left-third bold typography stack + right-side dramatic 3D trio confrontation.
 */
export const FullMovieThumbnail16x9: React.FC = () => {
  const { width, height } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#090d16" }}>
      <StudioCanvas3D
        width={width}
        height={height}
        cinematicToneMapping
        toneMappingExposure={1.06}
        camera={{ position: [-0.45, 1.56, 2.55], fov: 44 }}
      >
        <CinematicCameraRig
          fromPosition={[-0.45, 1.56, 2.55]}
          toPosition={[-0.45, 1.56, 2.55]}
          fromTarget={[0.05, 1.24, -0.35]}
          toTarget={[0.05, 1.24, -0.35]}
          startFrame={0}
          endFrame={1}
        />

        <ThreePointLighting3D
          mood="tense_dim"
          keyPosition={[3.2, 4.8, 3.4]}
          rimPosition={[-2.6, 3.6, -2.5]}
        />
        <pointLight position={[0.45, 2.1, 1.1]} intensity={1.9} color="#fef3c7" decay={1.2} distance={6.0} />
        <pointLight position={[-0.6, 2.2, -1.5]} intensity={1.8} color="#ef4444" decay={1.2} distance={6.5} />

        <MeetingRoomSet boardHighlight="KONTRAK BATAL!" boardVariant="error_red" />

        {/* Empty chairs around conference table */}
        <OfficeRollingChair3D position={[0.48, 0, -1.1]} rotation={[0, 0.1, 0]} />
        <OfficeRollingChair3D position={[1.18, 0, -0.2]} rotation={[0, -1.2, 0]} />

        {/* Center-Right Hero: Ijal standing tall & dignified */}
        <IjalCharacter3D
          position={[0.46, 0, 0.25]}
          rotation={[0, -0.28, 0]}
          expression="proud"
          pose="idle"
          headPitch={-0.04}
          headYaw={-0.08}
          mouthPreset="smile"
          carryBackpack
          season2Quality
        />

        {/* Flanking Left-Behind: Pak Hendra uneasy/persuasive */}
        <PakHendraCharacter3D
          position={[-0.22, 0, -0.58]}
          rotation={[0, 0.28, 0]}
          expression="shocked"
          pose="persuasive"
          sweating
        />

        {/* Flanking Far-Right: Raka scratching head awkwardly */}
        <RakaCharacter3D
          position={[1.18, 0, -0.45]}
          rotation={[0, -0.38, 0]}
          expression="neutral"
          pose="scratching_head"
        />
      </StudioCanvas3D>

      {/* Left-third rich contrast vignette so YouTube 16:9 headline reads effortlessly */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(90deg, rgba(7, 11, 20, 0.94) 0%, rgba(7, 11, 20, 0.78) 38%, rgba(7, 11, 20, 0.14) 68%, rgba(7, 11, 20, 0) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Left-side Bold Poster Typography Block */}
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: 84,
          width: 820,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            backgroundColor: "#dc2626",
            border: "4px solid #1c1917",
            boxShadow: "0 6px 0 #7f1d1d, 0 14px 28px rgba(0,0,0,0.55)",
            borderRadius: 999,
            padding: "8px 26px",
            transform: "rotate(-1.5deg)",
            marginBottom: 22,
          }}
        >
          <span
            style={{
              fontFamily: monoFont,
              fontSize: 22,
              fontWeight: 800,
              color: "#ffffff",
              letterSpacing: "0.08em",
            }}
          >
            FULL MOVIE • PART 1–5 (TAMAT)
          </span>
        </div>

        <div
          style={{
            fontFamily: displayFont,
            fontSize: 108,
            fontWeight: 800,
            color: "#ffffff",
            lineHeight: 0.96,
            WebkitTextStroke: "14px #1c1917",
            paintOrder: "stroke fill",
            textShadow: "0 12px 28px rgba(0, 0, 0, 0.75)",
          }}
        >
          KUTUKAN
        </div>
        <div
          style={{
            fontFamily: displayFont,
            fontSize: 118,
            fontWeight: 800,
            color: "#fde047",
            lineHeight: 0.98,
            WebkitTextStroke: "15px #1c1917",
            paintOrder: "stroke fill",
            textShadow: "0 14px 32px rgba(0, 0, 0, 0.8)",
          }}
        >
          ANAK RAJIN
        </div>

        <div
          style={{
            marginTop: 28,
            backgroundColor: "#faf3e0",
            border: "4px solid #1c1917",
            boxShadow: "0 7px 0 #b45309, 0 16px 32px rgba(0,0,0,0.5)",
            borderRadius: 18,
            padding: "12px 26px",
            transform: "rotate(-0.8deg)",
          }}
        >
          <span
            style={{
              fontFamily: bodyFont,
              fontSize: 30,
              fontWeight: 800,
              color: "#1c1917",
              letterSpacing: "0.01em",
            }}
          >
            Dari &ldquo;Andalan Tim&rdquo;... Sampai Angkat Kaki!
          </span>
        </div>
      </div>

      {/* Subtle corner studio mark */}
      <div
        style={{
          position: "absolute",
          bottom: 42,
          right: 54,
          backgroundColor: "rgba(15, 23, 42, 0.86)",
          border: "2.5px solid rgba(250, 204, 21, 0.6)",
          borderRadius: 999,
          padding: "8px 22px",
          fontFamily: monoFont,
          fontSize: 18,
          fontWeight: 700,
          color: "#facc15",
          letterSpacing: "0.08em",
        }}
      >
        8 MENIT • 1080P WIDESCREEN
      </div>
    </AbsoluteFill>
  );
};
