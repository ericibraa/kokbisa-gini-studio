import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { displayFont, monoFont } from "../../shared/lib/fonts";
import {
  LoleCharacter3D,
  PakHendraCharacter3D,
} from "../../shared/three/OfficeCharacters3D";
import {
  CameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../shared/three/StudioBase3D";
import { OfficeDeskSet } from "../../shared/three/sets/OfficeDeskSet3D";

/**
 * Season 3 Episode 3 High-Hook Thumbnail ("Ijal Pergi, Giliran Lole?"):
 * - Brutal relatable overtime hook inside the dark legacy cubicle.
 * - Exhausted Lole foreground-left holding BELUM DI-SPONSOR coffee cup vs demanding Pak Hendra right-back.
 */
export const S3Ep03Thumbnail: React.FC = () => {
  const { width, height } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }}>
      <StudioCanvas3D
        width={width}
        height={height}
        cinematicToneMapping
        toneMappingExposure={1.12}
        camera={{ position: [0.06, 1.62, 4.18], fov: 46 }}
      >
        <CameraRig position={[0.06, 1.62, 4.18]} target={[0.06, 1.72, 0.72]} fov={46} />

        <ThreePointLighting3D
          mood="night_overtime"
          keyPosition={[-2.2, 4.0, 4.2]}
          rimPosition={[2.4, 3.2, -1.0]}
        />
        <ambientLight intensity={0.34} color="#cbd5e1" />
        <pointLight position={[-1.0, 1.8, 2.3]} intensity={2.6} distance={4.8} color="#fde68a" />
        <pointLight position={[1.45, 2.0, 1.8]} intensity={2.4} distance={4.8} color="#f87171" />
        <pointLight position={[-0.38, 1.12, 2.0]} intensity={1.35} distance={2.8} color="#fff7ed" />

        <OfficeDeskSet
          officeVariant="legacy"
          mood="night_overtime"
          overtimeLevel={2}
          coffeeSleeveLabel="BELUM DI-SPONSOR"
          loleChairPosition={[-1.25, 0, -0.02]}
          ijalChairPosition={[1.15, 0, -0.02]}
        />

        {/* Exhausted/shocked Lole holding BELUM DI-SPONSOR coffee cup foreground-left */}
        <LoleCharacter3D
          position={[-0.34, 0, 1.06]}
          rotation={[0, 0.24, 0]}
          pose="holding_coffee"
          holdingCup
          coffeeSleeveLabel="BELUM DI-SPONSOR"
          expression="shocked"
          season3Quality
        />

        {/* Looming demanding Pak Hendra right-back */}
        <PakHendraCharacter3D
          position={[0.46, 0, 0.68]}
          rotation={[0, -0.44, 0]}
          scale={1.04}
          expression="persuasive"
          pose="persuasive"
          season3Quality
        />
      </StudioCanvas3D>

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
              POSISI BERBALIK • EPS 3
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
              20:45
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
          IJAL PERGI,
        </div>
        <div
          style={{
            fontFamily: displayFont,
            fontSize: 82,
            fontWeight: 800,
            color: "#4ade80",
            lineHeight: 0.94,
            WebkitTextStroke: "13px #0f172a",
            paintOrder: "stroke fill",
            textShadow: "0 10px 26px rgba(0,0,0,0.8)",
          }}
        >
          GILIRAN LOLE?
        </div>
      </div>

      {/* Bottom intrigue teaser pill */}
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
            border: "2.5px solid #38bdf8",
            borderRadius: 999,
            padding: "8px 20px",
            boxShadow: "0 10px 24px rgba(0,0,0,0.5)",
          }}
        >
          <span style={{ fontFamily: monoFont, fontSize: 20, fontWeight: 800, color: "#38bdf8" }}>
            MALAMNYA RAKA AKHIRNYA NGAKU...
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
