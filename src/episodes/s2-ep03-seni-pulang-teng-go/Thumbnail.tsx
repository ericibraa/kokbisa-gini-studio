import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { displayFont, monoFont } from "../../shared/lib/fonts";
import { IjalCharacter3D } from "../../shared/three/IjalCharacter3D";
import { LoleCharacter3D } from "../../shared/three/OfficeCharacters3D";
import { CameraRig, StudioCanvas3D, ThreePointLighting3D } from "../../shared/three/StudioBase3D";
import { ParkingLotSet } from "../../shared/three/sets/ParkingLotSet3D";

/**
 * Season 2 Episode 3 Thumbnail ("Seni Pulang Teng-Go"):
 * - 1:1 Square-Safe + 9:16 Reels Layout:
 *   Wider parking-lot framing showing Ijal & Lole seated on their scooters side-by-side at dusk,
 *   Ijal shocked checking HRD message under the clear center-square title.
 */
export const S2Ep03Thumbnail: React.FC = () => {
  const { width, height } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }}>
      <StudioCanvas3D
        width={width}
        height={height}
        cinematicToneMapping
        toneMappingExposure={1.06}
        camera={{ position: [0.06, 1.72, 3.88], fov: 49 }}
      >
        <CameraRig position={[0.06, 1.72, 3.88]} target={[0.04, 1.56, -0.12]} fov={49} />

        <ThreePointLighting3D
          mood="sunset_orange"
          tenseMix={0.25}
          keyPosition={[3.6, 5.4, 3.8]}
          rimPosition={[-2.4, 4.0, -2.8]}
        />
        <directionalLight position={[2.6, 3.6, 2.4]} intensity={0.45} color="#fdba74" />

        <ParkingLotSet
          ijalHelmetOnMotor={false}
          loleHelmetOnMotor={false}
          ijalMotorHeadlightOn
          loleMotorHeadlightOn
        />

        {/* Lole seated beside Ijal glancing over concerned */}
        <group position={[-0.65, 0, -0.05]} rotation={[0, 0.24, 0]}>
          <LoleCharacter3D
            position={[0, 0.34, -0.22]}
            pose="sitting_scooter"
            sitProgress={1}
            holdingCup={false}
            expression="serious"
            headYaw={0.32}
            wearingHelmet
            helmetVisorOpen
          />
        </group>

        {/* Ijal seated on his scooter holding glowing smartphone */}
        <group position={[0.65, 0, -0.05]} rotation={[0, -0.24, 0]}>
          <IjalCharacter3D
            position={[0, 0.34, -0.22]}
            pose="sitting_holding_phone"
            sitProgress={1}
            phoneScreenLit
            phoneGlowScale={0.85}
            expression="shocked"
            shockFreeze
            mouthPreset="neutral"
            headPitch={0.05}
            headYaw={0.08}
            carryBackpack
            wearingHelmet
            helmetVisorOpen
            season2Quality
          />
        </group>
      </StudioCanvas3D>

      {/* Top & Bottom Editorial Framing Gradients */}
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
          height: 620,
          background:
            "linear-gradient(0deg, rgba(10, 15, 28, 0.94) 0%, rgba(10, 15, 28, 0.56) 54%, rgba(10, 15, 28, 0) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Center 1:1 Square-Safe Header + Main Editorial Title (y: 448..740) */}
      <div
        style={{
          position: "absolute",
          top: 448,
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
            fontSize: 78,
            fontWeight: 800,
            color: "#ffffff",
            lineHeight: 0.96,
            WebkitTextStroke: "12px #0f172a",
            paintOrder: "stroke fill",
            textShadow: "0 10px 26px rgba(0,0,0,0.68)",
            marginTop: 8,
          }}
        >
          PULANG TENG-GO,
        </div>
        <div
          style={{
            fontFamily: displayFont,
            fontSize: 78,
            fontWeight: 800,
            color: "#fbbf24",
            lineHeight: 0.96,
            WebkitTextStroke: "12px #0f172a",
            paintOrder: "stroke fill",
            textShadow: "0 10px 26px rgba(0,0,0,0.72)",
          }}
        >
          GAJI DITAHAN?!
        </div>
      </div>
    </AbsoluteFill>
  );
};
