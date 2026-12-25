import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { displayFont, monoFont } from "../../shared/lib/fonts";
import { IjalCharacter3D } from "../../shared/three/IjalCharacter3D";
import { PakHendraCharacter3D } from "../../shared/three/OfficeCharacters3D";
import {
  CameraRig,
  ResignationLetterProp3D,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../shared/three/StudioBase3D";
import { OfficeDeskSet } from "../../shared/three/sets/OfficeDeskSet3D";

/**
 * Fresh Season 2 Thumbnail Identity ("Susahnya Jadi Mantan Anak Rajin"):
 * - Top frosted series strip (`CERITA IJAL • SEASON 2` + `EP 1 • DAY 1/30`)
 * - Editorial dual-tone title block (`MAU RESIGN, MALAH DIJEBAK?`)
 * - Dramatic 3D morning-vs-tension depth: Ijal holding coffee in front right while Pak Hendra
 *   looms behind with the "One Month Notice" paperwork & glowing 30-day contract stamp card.
 */
export const S2Ep01Thumbnail: React.FC = () => {
  const { width, height } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }}>
      <StudioCanvas3D
        width={width}
        height={height}
        cinematicToneMapping
        toneMappingExposure={1.08}
        camera={{ position: [0.02, 1.56, 3.72], fov: 46 }}
      >
        <CameraRig position={[0.02, 1.56, 3.72]} target={[0.0, 1.48, -0.06]} fov={46} />

        <ThreePointLighting3D
          mood="morning_bright"
          tenseMix={0.28}
          keyPosition={[2.6, 4.8, 3.8]}
          rimPosition={[-2.2, 3.6, -2.4]}
        />
        {/* Crisp Amber Edge Light on Ijal + Cool Shadow Contrast on Pak Hendra */}
        <directionalLight position={[2.2, 2.8, 2.5]} intensity={0.62} color="#fef3c7" />
        <pointLight position={[-1.4, 2.1, -0.4]} intensity={1.8} distance={5} color="#60a5fa" />

        <OfficeDeskSet
          mood="morning_bright"
          tenseMix={0.22}
          overtimeLevel={0}
          loleChairPosition={[-1.5, 0, 0.12]}
          ijalChairPosition={[0.48, 0, 0.18]}
          ijalChairRotationY={-0.36}
        />

        {/* Visible Resignation Letter on Desk Foreground */}
        <ResignationLetterProp3D
          position={[0.05, 0.785, -0.18]}
          rotation={[0, -0.2, 0]}
        />

        {/* Pak Hendra Standing Beside Desk Behind Left with Passive-Aggressive Smile */}
        <PakHendraCharacter3D
          position={[-0.54, 0, 0.22]}
          rotation={[0, 0.36, 0]}
          scale={1.04}
          expression="persuasive"
          pose="persuasive"
          mouthPreset="smile"
        />

        {/* Season 2 Upgraded Ijal Center-Right Looking Sidelong with Calm Wary Grit */}
        <IjalCharacter3D
          position={[0.52, 0.08, 0.14]}
          rotation={[0, -0.3, 0]}
          expression="curious"
          pose="holding_mug"
          mouthPreset="neutral"
          headPitch={-0.02}
          headYaw={0.18}
          browLift={0.014}
          eyeGaze={[0.55, 0.15]}
          showLanyard
          season2Quality
        />
      </StudioCanvas3D>

      {/* Top & Bottom Editorial Framing Gradients (1:1 square-safe + 9:16 Reels) */}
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
            "linear-gradient(0deg, rgba(10, 15, 28, 0.94) 0%, rgba(10, 15, 28, 0.56) 54%, rgba(15, 23, 42, 0) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Main Editorial Title Block (inside center 1:1 square y: 450..740) */}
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
            fontSize: 82,
            fontWeight: 800,
            color: "#ffffff",
            lineHeight: 0.98,
            WebkitTextStroke: "12px #0f172a",
            paintOrder: "stroke fill",
            textShadow: "0 10px 26px rgba(0,0,0,0.65)",
            marginTop: 10,
          }}
        >
          MAU RESIGN,
        </div>
        <div
          style={{
            fontFamily: displayFont,
            fontSize: 84,
            fontWeight: 800,
            color: "#fbbf24",
            lineHeight: 0.98,
            WebkitTextStroke: "12px #0f172a",
            paintOrder: "stroke fill",
            textShadow: "0 10px 26px rgba(0,0,0,0.7)",
          }}
        >
          MALAH DIJEBAK?
        </div>
      </div>
    </AbsoluteFill>
  );
};
