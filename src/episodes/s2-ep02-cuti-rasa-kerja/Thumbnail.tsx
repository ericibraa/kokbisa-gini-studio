import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { displayFont, monoFont } from "../../shared/lib/fonts";
import { IjalCharacter3D } from "../../shared/three/IjalCharacter3D";
import { CameraRig, StudioCanvas3D } from "../../shared/three/StudioBase3D";
import { BedroomSet3D } from "../../shared/three/sets/BedroomSet3D";

/**
 * Season 2 Episode 2 Thumbnail ("Ordal Minta Diajarin & Cuti Rasa Kerja"):
 * - 1:1 Square-Safe + 9:16 Reels Layout:
 *   All core title, series badge, Ijal's expression, and bottom punchline sit within
 *   the center 1080x1080 square (y: 420..1500) so IG/TikTok grid crops never cut off the title.
 */
export const S2Ep02Thumbnail: React.FC = () => {
  const { width, height } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }}>
      <StudioCanvas3D
        width={width}
        height={height}
        cinematicToneMapping
        toneMappingExposure={1.06}
        camera={{ position: [-0.22, 1.48, 2.24], fov: 46 }}
      >
        <CameraRig position={[-0.22, 1.48, 2.24]} target={[0, 1.24, -0.66]} fov={46} />

        <BedroomSet3D preset="cozy_afternoon" />

        <IjalCharacter3D
          position={[0, 0.14, -0.66]}
          rotation={[0, 0.08, 0]}
          onBed
          pose="sitting_holding_phone"
          phoneScreenLit
          phoneGlowScale={0.72}
          expression="sleepy"
          mouthPreset="neutral"
          headPitch={-0.02}
          headYaw={0.08}
          eyeGaze={[0.15, -0.22]}
          season2Quality
        />
      </StudioCanvas3D>

      {/* Top & Bottom Editorial Framing Gradients (covers 9:16 + 1:1 upper title legibility) */}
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

      {/* Center 1:1 Square-Safe Header + Main Editorial Title (y: 446..750) */}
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
          KATANYA CUTI,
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
          KOK TETAP KERJA?
        </div>
      </div>
    </AbsoluteFill>
  );
};
