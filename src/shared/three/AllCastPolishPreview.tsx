import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { IjalCharacter3D } from "./IjalCharacter3D";
import {
  BuSintaCharacter3D,
  LoleCharacter3D,
  MasDimasCharacter3D,
  PakHendraCharacter3D,
  RakaCharacter3D,
} from "./OfficeCharacters3D";
import { CameraRig, StudioCanvas3D } from "./StudioBase3D";

export type CastCharacterKey =
  | "lineup"
  | "lole"
  | "hendra"
  | "raka"
  | "sinta"
  | "dimas";

export type CastPreviewAngle = "front34" | "side90";

export type AllCastPolishPreviewProps = {
  readonly character?: CastCharacterKey;
  readonly angle?: CastPreviewAngle;
  readonly version?: "before" | "after";
};

const LABELS: Record<CastCharacterKey, string> = {
  lineup: "LINEUP FULL CAST S3",
  lole: "LOLE",
  hendra: "PAK HENDRA",
  raka: "RAKA",
  sinta: "BU SINTA",
  dimas: "MAS DIMAS",
};

export const AllCastPolishPreview: React.FC<AllCastPolishPreviewProps> = ({
  character = "lineup",
  angle = "front34",
  version = "after",
}) => {
  const { width, height } = useVideoConfig();
  const isAfter = version === "after";
  const isLineup = character === "lineup";

  const camPos: [number, number, number] = isLineup
    ? [0, 1.05, 5.1]
    : angle === "side90"
      ? [1.56, 1.28, 0.04]
      : [0.95, 1.08, 2.72];
  const target: [number, number, number] = isLineup
    ? [0, 0.88, 0]
    : angle === "side90"
      ? [0, 1.28, 0.04]
      : [0, 0.9, 0];
  const fov = isLineup ? 38 : angle === "side90" ? 36 : 38;

  return (
    <AbsoluteFill style={{ backgroundColor: "#e6dfd2" }}>
      <StudioCanvas3D
        width={width}
        height={height}
        backgroundColor="#e6dfd2"
        cinematicToneMapping
        toneMappingExposure={1.08}
        camera={{ position: camPos, fov }}
      >
        <CameraRig position={camPos} target={target} fov={fov} />
        <ambientLight intensity={0.5} color="#fff7eb" />
        <directionalLight
          position={[-2.4, 3.6, 3.2]}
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
        <directionalLight position={[-1.8, 1.8, -2.2]} intensity={0.52} color="#c4b5fd" />

        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
          <planeGeometry args={[18, 18]} />
          <meshStandardMaterial color="#e6dfd2" roughness={0.94} metalness={0.0} />
        </mesh>

        {isLineup ? (
          <>
            <IjalCharacter3D
              position={[-2.15, 0, 0]}
              scale={0.94}
              expression="proud"
              pose="talking"
              mouthPreset="smile"
              season3Quality={isAfter}
            />
            <LoleCharacter3D
              position={[-1.28, 0, 0]}
              scale={0.94}
              expression="relaxed"
              pose="holding_coffee"
              season3Quality={isAfter}
            />
            <PakHendraCharacter3D
              position={[-0.4, 0, 0]}
              scale={1.0}
              expression="warm_smile"
              pose="idle"
              season3Quality={isAfter}
            />
            <RakaCharacter3D
              position={[0.48, 0, 0]}
              scale={0.96}
              expression="friendly"
              pose="talking"
              mouthPreset="smile"
              season3Quality={isAfter}
            />
            <MasDimasCharacter3D
              position={[1.34, 0, 0]}
              scale={0.96}
              expression="warm"
              pose="idle"
              season3Quality={isAfter}
            />
            <BuSintaCharacter3D
              position={[2.18, 0, 0]}
              scale={0.94}
              standing
              expression="polite"
              pose="standing_idle"
              season3Quality={isAfter}
            />
          </>
        ) : character === "lole" ? (
          <LoleCharacter3D
            position={[0, 0, 0]}
            expression="relaxed"
            pose={angle === "side90" ? "idle" : "holding_coffee"}
            mouthPreset={angle === "side90" ? "open_talk" : "smile"}
            mouthOpen={angle === "side90" ? 0.72 : 0}
            season3Quality={isAfter}
          />
        ) : character === "hendra" ? (
          <PakHendraCharacter3D
            position={[0, 0, 0]}
            scale={1.02}
            expression={angle === "side90" ? "persuasive" : "warm_smile"}
            pose="idle"
            mouthPreset={angle === "side90" ? "open_talk" : "smile"}
            mouthOpen={angle === "side90" ? 0.72 : 0}
            season3Quality={isAfter}
          />
        ) : character === "raka" ? (
          <RakaCharacter3D
            position={[0, 0, 0]}
            scale={1.02}
            expression="friendly"
            pose={angle === "side90" ? "idle" : "talking"}
            mouthPreset={angle === "side90" ? "open_talk" : "smile"}
            mouthOpen={angle === "side90" ? 0.72 : 0}
            season3Quality={isAfter}
          />
        ) : character === "sinta" ? (
          <BuSintaCharacter3D
            position={[0, 0, 0]}
            standing
            expression="polite"
            pose="standing_idle"
            mouthPreset={angle === "side90" ? "open_talk" : "smile"}
            mouthOpen={angle === "side90" ? 0.72 : 0}
            season3Quality={isAfter}
          />
        ) : (
          <MasDimasCharacter3D
            position={[0, 0, 0]}
            scale={1.02}
            expression="warm"
            pose="idle"
            mouthPreset={angle === "side90" ? "open_talk" : "smile"}
            mouthOpen={angle === "side90" ? 0.72 : 0}
            season3Quality={isAfter}
          />
        )}
      </StudioCanvas3D>

      <div
        style={{
          position: "absolute",
          top: 24,
          left: 24,
          right: 24,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
        }}
      >
        <div
          style={{
            padding: "8px 16px",
            borderRadius: 999,
            backgroundColor: isAfter ? "#064e3b" : "#1e293b",
            border: `2px solid ${isAfter ? "#34d399" : "#94a3b8"}`,
            color: "#f8fafc",
            fontWeight: 800,
            fontSize: 20,
            letterSpacing: "0.04em",
          }}
        >
          {isAfter ? "POLES S3" : "LAMA (S2)"} • {LABELS[character]}
        </div>
        <div
          style={{
            padding: "7px 14px",
            borderRadius: 10,
            backgroundColor: "rgba(15, 23, 42, 0.78)",
            color: "#fde68a",
            fontWeight: 700,
            fontSize: 17,
          }}
        >
          {isLineup ? "SEMUA 6 KARAKTER" : angle === "side90" ? "SAMPING 90° • BICARA" : "FULL 3/4"}
        </div>
      </div>
    </AbsoluteFill>
  );
};
