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
 * Season 3 Episode 4 High-Hook Redesigned Thumbnail ("3 Pertanyaan, Bos Kepanasan!"):
 * - Breaks completely from the repetitive Ep 1–3 side-by-side straight-on template!
 * - Tight Dutch-tilt dramatic confrontation: angry pointing Pak Hendra (crimson rim + sweat drop) vs shocked cornered Raka (cool rim).
 * - Visual evidence stamp ("+38% / LOG KOSONG") + bold centered 1:1-safe typography, ZERO spoiler of Raka's speech!
 */
export const S3Ep04Thumbnail: React.FC = () => {
  const { width, height } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#0b1120" }}>
      <StudioCanvas3D
        width={width}
        height={height}
        cinematicToneMapping
        toneMappingExposure={1.1}
        camera={{ position: [1.52, 1.48, 2.74], fov: 44 }}
      >
        <CameraRig
          position={[1.52, 1.48, 2.74]}
          target={[2.14, 1.56, -0.4]}
          fov={44}
        />

        {/* Moody high-contrast split confrontation lighting (crimson boss tension vs cool blue pressure on Raka) */}
        <ThreePointLighting3D
          mood="tense_dim"
          keyPosition={[0.6, 3.8, 3.2]}
          rimPosition={[3.4, 2.8, -1.0]}
        />
        <ambientLight intensity={0.34} color="#dbeafe" />
        {/* Fiery crimson side rim hitting Pak Hendra's anger side */}
        <pointLight position={[0.75, 1.95, 1.2]} intensity={4.2} distance={5.2} color="#ff5c5c" />
        {/* Cool cyan-blue rim tracing cornered Raka on right */}
        <pointLight position={[3.35, 2.05, 1.1]} intensity={3.8} distance={4.8} color="#7dd3fc" />

        <MeetingRoomSet
          preset="modern_bright"
          season3Quality
          showResignationLetter={false}
          doorOpenAngle={0.28}
        />

        {/* Furious scapegoating Pak Hendra pointing directly at Raka (3/4 dynamic angle!) */}
        <PakHendraCharacter3D
          position={[1.76, 0, -0.58]}
          rotation={[0, 0.36, 0]}
          scale={1.06}
          expression="neutral"
          pose="pointing"
          sweating
          sweatSide={-1}
          isTalking
          mouthOpen={0.85}
          season3Quality
        />

        {/* Cornered tense Raka looking back across shoulder */}
        <RakaCharacter3D
          position={[2.56, 0, -0.2]}
          rotation={[0, -0.62, 0]}
          scale={1.0}
          expression="shocked"
          pose="idle"
          headPitch={0.04}
          season3Quality
        />
      </StudioCanvas3D>

      {/* Deep cinematic radial vignette & top gradient scrim to eliminate bright wall distraction */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 50% 62%, rgba(2,6,23,0) 28%, rgba(2,6,23,0.72) 86%, rgba(2,6,23,0.92) 100%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 820,
          background:
            "linear-gradient(180deg, rgba(10, 12, 24, 0.94) 0%, rgba(10, 12, 24, 0.72) 56%, rgba(10, 12, 24, 0) 100%)",
          pointerEvents: "none",
        }}
      />
      {/* Subtle fiery diagonal tension slash behind upper text */}
      <div
        style={{
          position: "absolute",
          top: 390,
          left: -120,
          right: -120,
          height: 290,
          background:
            "linear-gradient(90deg, rgba(220,38,38,0.22) 0%, rgba(220,38,38,0.06) 52%, rgba(14,165,233,0.22) 100%)",
          transform: "rotate(-4deg)",
          pointerEvents: "none",
        }}
      />

      {/* Bottom cinema fade so trousers & edges stay crisp */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 360,
          background:
            "linear-gradient(0deg, rgba(2, 6, 23, 0.94) 0%, rgba(2, 6, 23, 0.45) 55%, rgba(2, 6, 23, 0) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Tilted visual evidence stamp card floating cleanly in open gap between them (zero hair overlap!) */}
      <div
        style={{
          position: "absolute",
          top: 760,
          left: "50%",
          transform: "translateX(-50%) rotate(5deg)",
          backgroundColor: "#fef08a",
          border: "5px solid #dc2626",
          borderRadius: 16,
          padding: "10px 20px",
          boxShadow: "0 14px 32px rgba(0, 0, 0, 0.68)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 2,
          zIndex: 12,
        }}
      >
        <div
          style={{
            fontFamily: displayFont,
            fontSize: 42,
            fontWeight: 800,
            color: "#7f1d1d",
            textDecoration: "line-through",
            textDecorationThickness: "6px",
            textDecorationColor: "#dc2626",
            lineHeight: 1,
          }}
        >
          +38%
        </div>
        <div
          style={{
            backgroundColor: "#dc2626",
            color: "#ffffff",
            fontFamily: monoFont,
            fontSize: 18,
            fontWeight: 800,
            padding: "4px 10px",
            borderRadius: 6,
            letterSpacing: "0.06em",
          }}
        >
          LOG KOSONG!
        </div>
      </div>

      {/* High-Impact Centered 1:1-Safe Hook Stack */}
      <div
        style={{
          position: "absolute",
          top: 396,
          left: 44,
          right: 44,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 12,
          zIndex: 14,
        }}
      >
        {/* Top alert ribbon */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            backgroundColor: "#dc2626",
            border: "3px solid #fef2f2",
            borderRadius: 12,
            padding: "8px 22px",
            transform: "rotate(-2.2deg)",
            boxShadow: "0 10px 26px rgba(220, 38, 38, 0.55)",
          }}
        >
          <span
            style={{
              fontFamily: monoFont,
              fontSize: 22,
              fontWeight: 900,
              color: "#ffffff",
              letterSpacing: "0.08em",
            }}
          >
            ⚠ EPS 4 • DATA PALSU TERBONGKAR?
          </span>
        </div>

        {/* Massive tilted 2-line hook */}
        <div
          style={{
            transform: "rotate(-2.2deg)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            marginTop: 10,
          }}
        >
          <div
            style={{
              fontFamily: displayFont,
              fontSize: 88,
              fontWeight: 800,
              color: "#ffffff",
              lineHeight: 0.92,
              WebkitTextStroke: "15px #0b1120",
              paintOrder: "stroke fill",
              textShadow: "0 12px 28px rgba(0, 0, 0, 0.88)",
            }}
          >
            3 PERTANYAAN
          </div>
          <div
            style={{
              fontFamily: displayFont,
              fontSize: 84,
              fontWeight: 800,
              color: "#facc15",
              lineHeight: 0.96,
              WebkitTextStroke: "15px #0b1120",
              paintOrder: "stroke fill",
              textShadow: "0 12px 32px rgba(220, 38, 38, 0.72), 0 10px 24px rgba(0,0,0,0.92)",
            }}
          >
            BOS KEPANASAN!
          </div>
        </div>
      </div>

      {/* Punchy clean bottom-strip (zero copy-paste tiny rounded pill) */}
      <div
        style={{
          position: "absolute",
          bottom: 138,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          zIndex: 14,
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(15, 23, 42, 0.92)",
            borderLeft: "6px solid #facc15",
            borderRight: "6px solid #ef4444",
            borderRadius: 10,
            padding: "10px 26px",
            boxShadow: "0 12px 28px rgba(0, 0, 0, 0.7)",
          }}
        >
          <span
            style={{
              fontFamily: monoFont,
              fontSize: 22,
              fontWeight: 800,
              color: "#f8fafc",
              letterSpacing: "0.06em",
            }}
          >
            DISALAHIN DI DEPAN KLIEN...
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
