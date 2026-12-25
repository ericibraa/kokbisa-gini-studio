import React from "react";
import { useVideoConfig } from "remotion";
import { bodyFont, displayFont } from "../../shared/lib/fonts";
import { IjalCharacter3D } from "../../shared/three/IjalCharacter3D";
import { LoleCharacter3D } from "../../shared/three/OfficeCharacters3D";
import {
  CameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../shared/three/StudioBase3D";
import { OfficeDeskSet } from "../../shared/three/sets/OfficeDeskSet3D";

export const Kar01Thumbnail: React.FC = () => {
  const { width, height } = useVideoConfig();

  return (
    <div
      style={{
        position: "relative",
        width: 1080,
        height: 1920,
        overflow: "hidden",
        backgroundColor: "#162038",
      }}
    >
      <StudioCanvas3D
        width={width}
        height={height}
        camera={{ position: [0.16, 1.38, 2.72], fov: 44 }}
      >
        <CameraRig position={[0.16, 1.38, 2.72]} target={[0.16, 1.04, 0.08]} />
        <ThreePointLighting3D
          mood="tense_dim"
          keyPosition={[2.4, 4.4, 3.4]}
          rimPosition={[-1.0, 3.1, -1.6]}
        />
        <OfficeDeskSet
          tenseMix={0.85}
          loleChairPosition={[-0.3, 0, 0.14]}
          loleChairRotationY={0.62}
          ijalChairPosition={[0.65, 0, 0.12]}
          ijalChairRotationY={-0.6}
        />

        <LoleCharacter3D
          position={[-0.3, 0.08, 0.14]}
          rotation={[0, 0.62, 0]}
          expression="whisper"
          pose="whisper_lean"
          mouthPreset="open_talk"
          mouthOpen={0.45}
        />

        <IjalCharacter3D
          position={[0.65, 0.08, 0.12]}
          rotation={[0, -0.6, 0]}
          expression="shocked"
          pose="sitting_idle"
          mouthPreset="shock_o"
          mouthOpen={0.85}
          showLanyard
        />
      </StudioCanvas3D>

      {/* Top Atmospheric Scrim */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 620,
          background:
            "linear-gradient(180deg, rgba(10, 16, 34, 0.86) 0%, rgba(10, 16, 34, 0.45) 60%, rgba(10, 16, 34, 0) 100%)",
        }}
      />

      {/* Safe Area Title */}
      <div
        style={{
          position: "absolute",
          top: 268,
          left: 60,
          right: 60,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <div
          style={{
            transform: "rotate(-1.5deg)",
            backgroundColor: "#fbbf24",
            border: "5px solid #1c1917",
            boxShadow: "0 7px 0 #b45309, 0 16px 32px rgba(0, 0, 0, 0.45)",
            borderRadius: 22,
            padding: "7px 32px",
            marginBottom: 14,
          }}
        >
          <span
            style={{
              fontFamily: displayFont,
              fontSize: 34,
              fontWeight: 700,
              color: "#1c1917",
              letterSpacing: "0.04em",
            }}
          >
            MINI SERIES • PART 1
          </span>
        </div>

        <div
          style={{
            fontFamily: displayFont,
            fontSize: 66,
            fontWeight: 700,
            color: "#ffffff",
            lineHeight: 1.06,
            WebkitTextStroke: "10px #1c1917",
            paintOrder: "stroke fill",
            textShadow: "0 8px 20px rgba(0, 0, 0, 0.78)",
          }}
        >
          KUTUKAN
        </div>
        <div
          style={{
            fontFamily: displayFont,
            fontSize: 82,
            fontWeight: 700,
            color: "#fbbf24",
            lineHeight: 1.02,
            WebkitTextStroke: "12px #1c1917",
            paintOrder: "stroke fill",
            textShadow: "0 10px 24px rgba(0, 0, 0, 0.82)",
          }}
        >
          ANAK RAJIN
        </div>
      </div>

      {/* Bottom Safe-Zone Tag */}
      <div
        style={{
          position: "absolute",
          top: 1582,
          left: 60,
          right: 60,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 12,
        }}
      >
        <div
          style={{
            backgroundColor: "#faf3e0",
            border: "4px solid #1c1917",
            boxShadow: "0 6px 0 #b45309, 0 14px 28px rgba(0, 0, 0, 0.45)",
            borderRadius: 20,
            padding: "10px 30px",
          }}
        >
          <span
            style={{
              fontFamily: bodyFont,
              fontSize: 28,
              fontWeight: 800,
              color: "#1c1917",
            }}
          >
            Pujian yang Mahal Harganya
          </span>
        </div>

        <div
          style={{
            backgroundColor: "rgba(28, 25, 23, 0.8)",
            border: "2.5px solid #6d4aff",
            borderRadius: 999,
            padding: "5px 22px",
          }}
        >
          <span
            style={{
              fontFamily: bodyFont,
              fontSize: 22,
              fontWeight: 700,
              color: "#faf3e0",
              letterSpacing: "0.02em",
            }}
          >
            @kokbisa.gini
          </span>
        </div>
      </div>
    </div>
  );
};
