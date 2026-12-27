import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { bodyFont, displayFont, monoFont } from "../lib/fonts";
import { IjalCharacter3D } from "./IjalCharacter3D";
import {
  BuSintaCharacter3D,
  LoleCharacter3D,
  MasDimasCharacter3D,
  PakHendraCharacter3D,
  RakaCharacter3D,
} from "./OfficeCharacters3D";
import { CameraRig, StudioCanvas3D } from "./StudioBase3D";

const MailGlyph: React.FC<{ size?: number; color?: string }> = ({
  size = 24,
  color = "#faf3e0",
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="2.5" y="4.5" width="19" height="15" rx="3" />
    <path d="m21 7-9 6-9-6" />
  </svg>
);

const MinimalStool: React.FC<{
  position: [number, number, number];
  height?: number;
}> = ({ position, height = 0.42 }) => (
  <group position={position}>
    {/* Round warm walnut seat */}
    <mesh position={[0, height, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[0.24, 0.22, 0.055, 32]} />
      <meshStandardMaterial color="#92400e" roughness={0.68} metalness={0.0} />
    </mesh>
    {/* Subtle brass/dark legs */}
    {[
      [-0.14, -0.14],
      [0.14, -0.14],
      [-0.14, 0.14],
      [0.14, 0.14],
    ].map(([lx, lz], i) => (
      <mesh
        key={i}
        position={[lx, height / 2, lz]}
        rotation={[lz * 0.35, 0, -lx * 0.35]}
        castShadow
      >
        <cylinderGeometry args={[0.022, 0.018, height, 12]} />
        <meshStandardMaterial color="#44403c" roughness={0.65} metalness={0.2} />
      </mesh>
    ))}
  </group>
);

export const WeekendHighlightBanner: React.FC<{
  readonly castOnly?: boolean;
}> = ({ castOnly = false }) => {
  const { width, height } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        background: castOnly
          ? "transparent"
          : "radial-gradient(ellipse 95% 60% at 50% 66%, #fef3c7 0%, #fde68a 42%, #f59e0b 100%)",
        overflow: "hidden",
      }}
    >
      {/* Soft warm editorial top wash for crisp headline contrast */}
      {!castOnly && (
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(180deg, #fffaf0 0%, rgba(255, 250, 240, 0.94) 28%, rgba(254, 243, 199, 0.0) 56%)",
          }}
        />
      )}

      {/* Subtle violet & amber ambient light accents */}
      {!castOnly && (
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(circle at 82% 16%, rgba(109, 74, 255, 0.08) 0%, transparent 40%), radial-gradient(circle at 14% 24%, rgba(245, 158, 11, 0.12) 0%, transparent 44%)",
          }}
        />
      )}

      {/* Soft spotlight halo behind the candid group */}
      {!castOnly && (
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: 120,
            transform: "translateX(-50%)",
            width: 980,
            height: 980,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(255, 251, 235, 0.78) 0%, rgba(254, 243, 199, 0.25) 54%, transparent 74%)",
          }}
        />
      )}

      {/* Candid Natural 6-Cast 3D Ensemble Scene */}
      <StudioCanvas3D
        width={width}
        height={height}
        backgroundColor="transparent"
        cinematicToneMapping
        toneMappingExposure={1.1}
        camera={{ position: [0.0, 2.08, 11.4], fov: 35 }}
      >
        <CameraRig position={[0.0, 2.08, 11.4]} target={[0, 1.56, 0]} fov={35} />

        {/* Warm cohesive editorial studio lighting */}
        <ambientLight intensity={0.68} color="#fff7eb" />
        <directionalLight
          position={[-3.2, 5.2, 4.6]}
          intensity={1.58}
          color="#fff1d6"
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-bias={-0.0005}
          shadow-normalBias={0.025}
        />
        <directionalLight position={[3.2, 2.8, 2.4]} intensity={0.72} color="#fde68a" />
        <directionalLight position={[0, 3.8, -3.4]} intensity={1.15} color="#fef3c7" />
        <directionalLight position={[-2.4, 2.2, -2.6]} intensity={0.62} color="#ddd6fe" />

        {/* Single wide seamless warm studio floor */}
        <mesh position={[0, -0.05, 0]} receiveShadow>
          <cylinderGeometry args={[6.4, 6.6, 0.1, 80]} />
          <meshStandardMaterial color="#f5e7cb" roughness={0.96} metalness={0.0} />
        </mesh>

        {/* Minimalist warm-wood stools for the seated characters so nobody floats */}
        <MinimalStool position={[-1.02, 0.0, 0.62]} height={0.34} />
        <MinimalStool position={[0.88, 0.0, -1.08]} height={0.34} />

        {/* MIDGROUND CONVERSATION — Pak Hendra (far left), Raka (center-left gap), Mas Dimas (center-right gap) */}
        <PakHendraCharacter3D
          position={[-1.72, 0.0, -0.95]}
          rotation={[0, 0.52, 0]}
          scale={0.96}
          expression="persuasive"
          pose="persuasive"
          season3Quality
        />
        <RakaCharacter3D
          position={[-0.64, 0.0, -1.48]}
          rotation={[0, 0.24, 0]}
          scale={0.97}
          expression="awkward"
          pose="scratching_head"
          season3Quality
        />
        <MasDimasCharacter3D
          position={[0.88, 0.0, -1.08]}
          rotation={[0, -0.45, 0]}
          scale={0.96}
          expression="proud"
          pose="talking"
          season3Quality
        />

        {/* FOREGROUND CANDID STORYTELLING — Lole whispering drama to Ijal (holding phone!), Bu Sinta observing */}
        <LoleCharacter3D
          position={[-1.02, 0.0, 0.62]}
          rotation={[0, 0.62, 0]}
          scale={0.96}
          expression="whisper"
          pose="whisper_lean"
          holdingCup
          season3Quality
        />
        <IjalCharacter3D
          position={[0.16, 0.0, 0.88]}
          rotation={[0, -0.18, 0]}
          scale={0.98}
          expression="curious"
          pose="thinking"
          holdingPhoneInHand
          mouthPreset="neutral"
          season3Quality
        />
        <BuSintaCharacter3D
          position={[1.38, 0.0, 0.52]}
          rotation={[0, -0.48, 0]}
          scale={0.94}
          standing
          expression="polite"
          pose="standing_arms_hips"
          season3Quality
        />
      </StudioCanvas3D>

      {/* Editorial Typography — Minimal, High-Contrast, Zero Clutter */}
      {!castOnly && (
        <div
          style={{
            position: "absolute",
            top: 196,
            left: 84,
            right: 84,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 20,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              fontFamily: monoFont,
              fontSize: 21,
              fontWeight: 700,
              color: "#6d4aff",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
            }}
          >
            <span
              style={{
                width: 24,
                height: 2.5,
                backgroundColor: "#6d4aff",
                borderRadius: 99,
              }}
            />
            <span>Spesial Weekend</span>
            <span
              style={{
                width: 24,
                height: 2.5,
                backgroundColor: "#6d4aff",
                borderRadius: 99,
              }}
            />
          </div>

          <h1
            style={{
              margin: 0,
              fontFamily: displayFont,
              fontSize: 94,
              fontWeight: 700,
              lineHeight: 0.98,
              letterSpacing: "-0.025em",
              textAlign: "center",
              color: "#1c1917",
            }}
          >
            Punya Drama
            <br />
            <span style={{ color: "#6d4aff" }}>Kantor?</span>
          </h1>

          <p
            style={{
              margin: "4px 0 0",
              fontFamily: bodyFont,
              fontSize: 30,
              fontWeight: 600,
              color: "#44403c",
              textAlign: "center",
              lineHeight: 1.35,
              maxWidth: 680,
            }}
          >
            Ceritamu bisa jadi episode berikutnya.
          </p>

          <div
            style={{
              marginTop: 14,
              display: "inline-flex",
              alignItems: "center",
              gap: 14,
              backgroundColor: "#1c1917",
              color: "#faf3e0",
              borderRadius: 999,
              padding: "20px 40px",
              boxShadow: "0 14px 32px rgba(28, 25, 23, 0.22)",
              fontFamily: bodyFont,
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: "-0.01em",
            }}
          >
            <MailGlyph size={26} color="#fbbf24" />
            <span>DM @kokbisa.gini</span>
          </div>

          <div
            style={{
              marginTop: 2,
              fontFamily: bodyFont,
              fontSize: 21,
              fontWeight: 600,
              color: "#78716c",
              letterSpacing: "0.01em",
            }}
          >
            100% anonim · Nama &amp; kantor disamarkan
          </div>
        </div>
      )}

      {!castOnly && (
        <div
          style={{
            position: "absolute",
            bottom: 92,
            left: 0,
            right: 0,
            textAlign: "center",
            fontFamily: monoFont,
            fontSize: 18,
            fontWeight: 700,
            color: "#1c1917",
            opacity: 0.52,
            letterSpacing: "0.14em",
          }}
        >
          CERITA IJAL · @KOKBISA.GINI
        </div>
      )}
    </AbsoluteFill>
  );
};
