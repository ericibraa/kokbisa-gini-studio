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

export type BrandCastMember =
  | "ijal"
  | "lole"
  | "hendra"
  | "raka"
  | "dimas"
  | "sinta";

type CastMeta = {
  readonly name: string;
  readonly role: string;
  readonly accent: string;
  readonly bgTop: string;
  readonly bgBottom: string;
};

const CAST_META: Record<BrandCastMember, CastMeta> = {
  ijal: {
    name: "IJAL",
    role: "Protagonis • Analis",
    accent: "#6d4aff",
    bgTop: "#ede9fe",
    bgBottom: "#faf7f0",
  },
  lole: {
    name: "LOLE",
    role: "Rekan Kantor Lama",
    accent: "#dc2626",
    bgTop: "#fee2e2",
    bgBottom: "#faf7f0",
  },
  hendra: {
    name: "PAK HENDRA",
    role: "Bos Kantor Lama",
    accent: "#1e293b",
    bgTop: "#e2e8f0",
    bgBottom: "#faf7f0",
  },
  raka: {
    name: "RAKA",
    role: "Senior Kantor Lama",
    accent: "#0284c7",
    bgTop: "#e0f2fe",
    bgBottom: "#faf7f0",
  },
  dimas: {
    name: "MAS DIMAS",
    role: "Atasan PT Nusantara",
    accent: "#0f766e",
    bgTop: "#ccfbf1",
    bgBottom: "#faf7f0",
  },
  sinta: {
    name: "BU SINTA",
    role: "HR & Manajemen",
    accent: "#b45309",
    bgTop: "#fef3c7",
    bgBottom: "#faf7f0",
  },
};

const LINEUP_ORDER: readonly { key: BrandCastMember; x: number }[] = [
  { key: "ijal", x: -2.28 },
  { key: "lole", x: -1.36 },
  { key: "hendra", x: -0.44 },
  { key: "raka", x: 0.46 },
  { key: "dimas", x: 1.36 },
  { key: "sinta", x: 2.26 },
];

export const BrandCastLineupS3: React.FC = () => {
  const { width, height } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(180deg, #faf6ee 0%, #ede6d8 100%)",
      }}
    >
      <StudioCanvas3D
        width={width}
        height={height}
        backgroundColor="#f2ece0"
        cinematicToneMapping
        toneMappingExposure={1.08}
        camera={{ position: [0, 1.04, 5.45], fov: 35 }}
      >
        <CameraRig position={[0, 1.04, 5.45]} target={[0, 0.86, 0]} fov={35} />
        <ambientLight intensity={0.54} color="#fff7eb" />
        <directionalLight
          position={[-2.6, 3.8, 3.4]}
          intensity={1.55}
          color="#fff1dc"
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-bias={-0.0005}
          shadow-normalBias={0.025}
        />
        <directionalLight position={[2.8, 2.2, 2.2]} intensity={0.78} color="#dbeafe" />
        <directionalLight position={[1.4, 2.8, -2.4]} intensity={1.05} color="#fff5e0" />
        <directionalLight position={[-1.8, 1.8, -2.2]} intensity={0.5} color="#c4b5fd" />

        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
          <planeGeometry args={[20, 20]} />
          <meshStandardMaterial color="#ece5d6" roughness={0.94} metalness={0.0} />
        </mesh>

        <IjalCharacter3D
          position={[-2.28, 0, 0]}
          rotation={[0, 0.14, 0]}
          scale={0.95}
          expression="proud"
          pose="talking"
          mouthPreset="smile"
          season3Quality
        />
        <LoleCharacter3D
          position={[-1.36, 0, 0]}
          rotation={[0, 0.08, 0]}
          scale={0.95}
          expression="relaxed"
          pose="holding_coffee"
          holdingCup
          season3Quality
        />
        <PakHendraCharacter3D
          position={[-0.44, 0, 0]}
          rotation={[0, 0.04, 0]}
          scale={1.0}
          expression="warm_smile"
          pose="idle"
          season3Quality
        />
        <RakaCharacter3D
          position={[0.46, 0, 0]}
          rotation={[0, -0.04, 0]}
          scale={0.96}
          expression="friendly"
          pose="talking"
          mouthPreset="smile"
          season3Quality
        />
        <MasDimasCharacter3D
          position={[1.36, 0, 0]}
          rotation={[0, -0.08, 0]}
          scale={0.96}
          expression="warm"
          pose="idle"
          season3Quality
        />
        <BuSintaCharacter3D
          position={[2.26, 0, 0]}
          rotation={[0, -0.14, 0]}
          scale={0.94}
          standing
          expression="polite"
          pose="standing_idle"
          season3Quality
        />
      </StudioCanvas3D>

      {/* Clean Official Title Header */}
      <div
        style={{
          position: "absolute",
          top: 44,
          left: 64,
          right: 64,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                backgroundColor: "#fbbf24",
                border: "3px solid #1c1917",
                borderRadius: 10,
                padding: "4px 14px",
                boxShadow: "0 4px 0 #b45309",
                transform: "rotate(-1.5deg)",
                fontFamily: monoFont,
                fontSize: 16,
                fontWeight: 800,
                color: "#1c1917",
                letterSpacing: "0.08em",
              }}
            >
              SEASON 3 • POSISI BERBALIK
            </div>
          </div>
          <div
            style={{
              fontFamily: displayFont,
              fontSize: 52,
              fontWeight: 700,
              color: "#1c1917",
              letterSpacing: "-0.01em",
              lineHeight: 1.05,
            }}
          >
            Cerita Ijal — Official Cast Lineup
          </div>
        </div>

        <div
          style={{
            padding: "10px 22px",
            borderRadius: 999,
            backgroundColor: "#1c1917",
            color: "#faf3e0",
            fontFamily: monoFont,
            fontSize: 20,
            fontWeight: 800,
            letterSpacing: "0.04em",
          }}
        >
          @kokbisa.gini
        </div>
      </div>

      {/* Neat Name & Role Labels under each character */}
      <div
        style={{
          position: "absolute",
          bottom: 48,
          left: 96,
          right: 96,
          display: "grid",
          gridTemplateColumns: "repeat(6, 1fr)",
          gap: 16,
        }}
      >
        {LINEUP_ORDER.map(({ key }) => {
          const m = CAST_META[key];
          return (
            <div
              key={key}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 6,
                backgroundColor: "rgba(255, 252, 245, 0.92)",
                border: `2.5px solid ${m.accent}`,
                borderRadius: 16,
                padding: "10px 8px",
                boxShadow: "0 6px 18px rgba(28, 25, 23, 0.08)",
              }}
            >
              <span
                style={{
                  fontFamily: displayFont,
                  fontSize: 24,
                  fontWeight: 700,
                  color: "#1c1917",
                  letterSpacing: "0.01em",
                }}
              >
                {m.name}
              </span>
              <span
                style={{
                  fontFamily: bodyFont,
                  fontSize: 13,
                  fontWeight: 700,
                  color: m.accent,
                  textAlign: "center",
                  lineHeight: 1.15,
                }}
              >
                {m.role}
              </span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

export const BrandCastCardS3: React.FC<{
  readonly member?: BrandCastMember;
}> = ({ member = "ijal" }) => {
  const { width, height } = useVideoConfig();
  const meta = CAST_META[member];

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${meta.bgTop} 0%, ${meta.bgBottom} 100%)`,
      }}
    >
      <StudioCanvas3D
        width={width}
        height={height}
        backgroundColor={meta.bgTop}
        cinematicToneMapping
        toneMappingExposure={1.08}
        camera={{ position: [0.78, 1.08, 3.45], fov: 39 }}
      >
        <CameraRig position={[0.78, 1.08, 3.45]} target={[0, 0.82, 0]} fov={39} />
        <ambientLight intensity={0.56} color="#fff7eb" />
        <directionalLight
          position={[-2.4, 3.8, 3.2]}
          intensity={1.55}
          color="#fff1dc"
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-bias={-0.0005}
          shadow-normalBias={0.025}
        />
        <directionalLight position={[2.6, 2.2, 2.2]} intensity={0.82} color="#dbeafe" />
        <directionalLight position={[1.2, 2.8, -2.4]} intensity={1.0} color="#fff5e0" />
        <directionalLight position={[-1.8, 1.8, -2.2]} intensity={0.5} color="#c4b5fd" />

        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
          <planeGeometry args={[14, 14]} />
          <meshStandardMaterial color={meta.bgBottom} roughness={0.94} metalness={0.0} />
        </mesh>

        {member === "ijal" && (
          <IjalCharacter3D
            position={[0, 0, 0]}
            scale={1.02}
            expression="proud"
            pose="talking"
            mouthPreset="smile"
            season3Quality
          />
        )}
        {member === "lole" && (
          <LoleCharacter3D
            position={[0, 0, 0]}
            scale={1.02}
            expression="relaxed"
            pose="holding_coffee"
            holdingCup
            season3Quality
          />
        )}
        {member === "hendra" && (
          <PakHendraCharacter3D
            position={[0, 0, 0]}
            scale={1.04}
            expression="warm_smile"
            pose="persuasive"
            season3Quality
          />
        )}
        {member === "raka" && (
          <RakaCharacter3D
            position={[0, 0, 0]}
            scale={1.02}
            expression="friendly"
            pose="wave"
            mouthPreset="smile"
            season3Quality
          />
        )}
        {member === "dimas" && (
          <MasDimasCharacter3D
            position={[0, 0, 0]}
            scale={1.02}
            expression="warm"
            pose="idle"
            season3Quality
          />
        )}
        {member === "sinta" && (
          <BuSintaCharacter3D
            position={[0, 0, 0]}
            scale={1.02}
            standing
            expression="polite"
            pose="standing_idle"
            season3Quality
          />
        )}
      </StudioCanvas3D>

      {/* Top Series Tag */}
      <div
        style={{
          position: "absolute",
          top: 44,
          left: 48,
          right: 48,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div
          style={{
            backgroundColor: "#fbbf24",
            border: "3px solid #1c1917",
            borderRadius: 10,
            padding: "5px 14px",
            boxShadow: "0 4px 0 #b45309",
            transform: "rotate(-1.5deg)",
            fontFamily: monoFont,
            fontSize: 16,
            fontWeight: 800,
            color: "#1c1917",
            letterSpacing: "0.08em",
          }}
        >
          CAST • S3
        </div>
        <span
          style={{
            fontFamily: monoFont,
            fontSize: 18,
            fontWeight: 800,
            color: "#1c1917",
            opacity: 0.72,
          }}
        >
          @kokbisa.gini
        </span>
      </div>

      {/* Bottom Name Card */}
      <div
        style={{
          position: "absolute",
          bottom: 28,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 4,
            backgroundColor: "rgba(255, 252, 245, 0.94)",
            border: `3.5px solid ${meta.accent}`,
            borderRadius: 20,
            padding: "12px 38px",
            boxShadow: `0 6px 0 ${meta.accent}33, 0 12px 28px rgba(28, 25, 23, 0.12)`,
          }}
        >
          <span
            style={{
              fontFamily: displayFont,
              fontSize: 44,
              fontWeight: 700,
              color: "#1c1917",
              lineHeight: 1.0,
            }}
          >
            {meta.name}
          </span>
          <span
            style={{
              fontFamily: bodyFont,
              fontSize: 19,
              fontWeight: 700,
              color: meta.accent,
            }}
          >
            {meta.role}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
