import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { bodyFont, displayFont, monoFont } from "../../shared/lib/fonts";
import { IjalCharacter3D } from "../../shared/three/IjalCharacter3D";
import {
  CameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../shared/three/StudioBase3D";
import { OfficeExteriorStreetSet } from "../../shared/three/sets/OfficeExteriorStreetSet3D";

const FLOATING_MINI_CARDS = [
  { text: "Makan pujian tiap hari?", user: "@herlambang...", top: 535, left: 68, rot: -5.5, tint: "#0d9488" },
  { text: "Gaji lu berapa Jal?", user: "@ifan_nor...", top: 625, right: 72, rot: 4.5, tint: "#6d4aff" },
];

/**
 * Distinct Q&A Special Thumbnail (warm sunny outdoor vlog palette, floating IG Q&A chips,
 * and Season 2 textured knit-wool Ijal waving cheerfully from the street bench).
 */
export const ReelsQnaThumbnail: React.FC = () => {
  const { width, height } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#0d9488" }}>
      <StudioCanvas3D
        width={width}
        height={height}
        cinematicToneMapping
        toneMappingExposure={1.06}
        camera={{ position: [0.88, 1.38, 3.88], fov: 46 }}
      >
        <CameraRig position={[0.88, 1.38, 3.88]} target={[1.34, 1.44, 1.36]} fov={46} />

        <ThreePointLighting3D
          mood="outdoor_daylight"
          keyPosition={[4.2, 6.2, 4.0]}
          rimPosition={[-2.4, 4.2, -3.2]}
        />
        <directionalLight position={[2.6, 4.0, 2.8]} intensity={0.42} color="#fef3c7" />

        <OfficeExteriorStreetSet
          doorOpenProgress={0.12}
          enhancedLook
          showBenchBackpack
        />

        {/* Ijal seated casually next to backpack waving cheerfully at camera */}
        <IjalCharacter3D
          position={[1.27, 0.155, 1.4]}
          rotation={[0, -0.18, 0]}
          expression="proud"
          pose="sitting_qna_talk"
          qnaGesture="wave"
          mouthPreset="smile"
          headPitch={-0.06}
          headYaw={0.08}
          browLift={0.012}
          season2Quality
        />
      </StudioCanvas3D>

      {/* Soft Upper Sky Wash for Fresh Daytime Readability */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 540,
          background:
            "linear-gradient(180deg, rgba(13, 148, 136, 0.72) 0%, rgba(13, 148, 136, 0.28) 58%, rgba(13, 148, 136, 0) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Distinct Outdoor Vlog Q&A Header */}
      <div
        style={{
          position: "absolute",
          top: 235,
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
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            backgroundColor: "#faf3e0",
            border: "4px solid #1c1917",
            boxShadow: "0 6px 0 #0f766e, 0 14px 28px rgba(0,0,0,0.34)",
            borderRadius: 999,
            padding: "8px 26px",
            transform: "rotate(-1.8deg)",
            marginBottom: 14,
          }}
        >
          <span
            style={{
              display: "inline-flex",
              width: 24,
              height: 24,
              borderRadius: 999,
              backgroundColor: "#0d9488",
              color: "#ffffff",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: displayFont,
              fontSize: 15,
              fontWeight: 800,
            }}
          >
            ?
          </span>
          <span
            style={{
              fontFamily: monoFont,
              fontSize: 22,
              fontWeight: 800,
              color: "#111827",
              letterSpacing: "0.06em",
            }}
          >
            OUTDOOR Q&amp;A SPESIAL
          </span>
        </div>

        <div
          style={{
            fontFamily: displayFont,
            fontSize: 64,
            fontWeight: 800,
            color: "#ffffff",
            lineHeight: 1.0,
            WebkitTextStroke: "10px #1c1917",
            paintOrder: "stroke fill",
            textShadow: "0 8px 20px rgba(0, 0, 0, 0.55)",
          }}
        >
          IJAL
        </div>
        <div
          style={{
            fontFamily: displayFont,
            fontSize: 82,
            fontWeight: 800,
            color: "#fde047",
            lineHeight: 1.0,
            WebkitTextStroke: "12px #1c1917",
            paintOrder: "stroke fill",
            textShadow: "0 10px 24px rgba(0, 0, 0, 0.62)",
          }}
        >
          MENJAWAB!
        </div>
      </div>

      {/* Floating Tilted Mini IG Q&A Story Stickers */}
      {FLOATING_MINI_CARDS.map((card, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: card.top,
            left: card.left,
            right: card.right,
            maxWidth: 375,
            backgroundColor: "#ffffff",
            border: "3.5px solid #1c1917",
            borderRadius: 18,
            boxShadow: "0 6px 0 rgba(15, 23, 42, 0.25), 0 14px 30px rgba(15, 23, 42, 0.28)",
            overflow: "hidden",
            transform: `rotate(${card.rot}deg)`,
          }}
        >
          <div
            style={{
              backgroundColor: card.tint,
              padding: "5px 14px",
              fontFamily: monoFont,
              fontSize: 13,
              fontWeight: 700,
              color: "#ffffff",
            }}
          >
            {card.user}
          </div>
          <div
            style={{
              padding: "10px 14px",
              fontFamily: bodyFont,
              fontSize: 21,
              fontWeight: 800,
              color: "#111827",
              lineHeight: 1.25,
            }}
          >
            &ldquo;{card.text}&rdquo;
          </div>
        </div>
      ))}

      {/* Clean Bottom Tag in Instagram 4:5 Safe Zone */}
      <div
        style={{
          position: "absolute",
          top: 1620,
          left: 60,
          right: 60,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
        }}
      >
        <div
          style={{
            backgroundColor: "#ffffff",
            border: "4px solid #1c1917",
            boxShadow: "0 6px 0 #0f766e, 0 14px 28px rgba(0,0,0,0.35)",
            borderRadius: 999,
            padding: "10px 30px",
          }}
        >
          <span
            style={{
              fontFamily: bodyFont,
              fontSize: 26,
              fontWeight: 800,
              color: "#0f172a",
            }}
          >
            After Credit Arc 1 • Jawab Komentar Kalian
          </span>
        </div>
        <div
          style={{
            backgroundColor: "rgba(15, 23, 42, 0.85)",
            border: "2.5px solid #2dd4bf",
            borderRadius: 999,
            padding: "5px 22px",
          }}
        >
          <span
            style={{
              fontFamily: bodyFont,
              fontSize: 22,
              fontWeight: 700,
              color: "#f8fafc",
            }}
          >
            @kokbisa.gini
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
