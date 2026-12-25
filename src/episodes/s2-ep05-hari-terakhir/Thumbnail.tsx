import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { displayFont, monoFont } from "../../shared/lib/fonts";
import { IjalCharacter3D } from "../../shared/three/IjalCharacter3D";
import {
  CameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../shared/three/StudioBase3D";
import { ParkingLotSet } from "../../shared/three/sets/ParkingLotSet3D";

/**
 * Season 2 Episode 5 Finale Thumbnail ("Hari Terakhir & Awal Babak Baru"):
 * - Uniform 1:1 Square-Safe + 9:16 Reels Layout (no top/bottom badges, clean title block at top: 450).
 * - Ijal in the office motorcycle parking lot (`ParkingLotSet`) beside his cream-amber scooter in golden sunset light.
 */
export const S2Ep05Thumbnail: React.FC = () => {
  const { width, height } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }}>
      <StudioCanvas3D
        width={width}
        height={height}
        cinematicToneMapping
        toneMappingExposure={1.08}
        camera={{ position: [0.16, 1.58, 3.02], fov: 46 }}
      >
        <CameraRig position={[0.16, 1.58, 3.02]} target={[0.36, 1.48, -0.05]} fov={46} />

        <ThreePointLighting3D
          mood="sunset_orange"
          keyPosition={[3.4, 5.4, 3.8]}
          rimPosition={[-2.4, 4.0, -2.4]}
        />
        <directionalLight position={[2.2, 3.6, 2.8]} intensity={0.55} color="#fed7aa" />

        <ParkingLotSet
          ijalHelmetOnMotor
          loleHelmetOnMotor
          ijalMotorHeadlightOn
          restingHelmetPlacement="seat"
        />

        {/* Confident relieved Ijal with backpack beside his parked scooter */}
        <IjalCharacter3D
          position={[0.04, 0.02, 0.48]}
          rotation={[0, 0.16, 0]}
          pose="idle"
          expression="proud"
          mouthPreset="smile"
          headYaw={-0.06}
          carryBackpack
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
            "linear-gradient(180deg, rgba(10, 15, 28, 0.92) 0%, rgba(15, 23, 42, 0.68) 62%, rgba(15, 23, 42, 0) 100%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 440,
          background:
            "linear-gradient(0deg, rgba(10, 15, 28, 0.88) 0%, rgba(10, 15, 28, 0.34) 52%, rgba(15, 23, 42, 0) 100%)",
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
          HARI TERAKHIR,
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
          AWAL BABAK BARU!
        </div>
      </div>
    </AbsoluteFill>
  );
};
