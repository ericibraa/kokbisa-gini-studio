import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { IjalCharacter3D } from "./IjalCharacter3D";
import { CameraRig, StudioCanvas3D } from "./StudioBase3D";

export type IjalCompareAngle = "front" | "three_quarter" | "side90" | "full";
export type IjalCompareVersion = "before" | "after";

export type IjalPolishCompareProps = {
  readonly angle?: IjalCompareAngle;
  readonly version?: IjalCompareVersion;
};

const ANGLE_CONFIG: Record<
  IjalCompareAngle,
  {
    readonly label: string;
    readonly camPos: [number, number, number];
    readonly target: [number, number, number];
    readonly fov: number;
    readonly charRotY: number;
    readonly mouthPreset: "neutral" | "smile" | "open_talk" | "shock_o";
    readonly mouthOpen: number;
    readonly expression: "neutral" | "curious" | "aha" | "proud" | "shy";
    readonly pose: "idle" | "talking";
  }
> = {
  front: {
    label: "DEPAN • BICARA (open_talk)",
    camPos: [0, 1.29, 1.92],
    target: [0, 1.26, 0.04],
    fov: 38,
    charRotY: 0,
    mouthPreset: "open_talk",
    mouthOpen: 0.72,
    expression: "curious",
    pose: "talking",
  },
  three_quarter: {
    label: "SERONG 45° • SENYUM",
    camPos: [1.26, 1.29, 1.44],
    target: [0, 1.25, 0.02],
    fov: 38,
    charRotY: 0,
    mouthPreset: "smile",
    mouthOpen: 0,
    expression: "proud",
    pose: "idle",
  },
  side90: {
    label: "SAMPING 90° • BICARA (open_talk)",
    camPos: [1.46, 1.25, 0.02],
    target: [0, 1.24, 0.04],
    fov: 34,
    charRotY: 0,
    mouthPreset: "open_talk",
    mouthOpen: 0.78,
    expression: "curious",
    pose: "talking",
  },
  full: {
    label: "FULL BODY 3/4 • BERDIRI",
    camPos: [1.02, 1.02, 2.75],
    target: [0, 0.86, 0],
    fov: 38,
    charRotY: 0,
    mouthPreset: "smile",
    mouthOpen: 0,
    expression: "aha",
    pose: "talking",
  },
};

export const IjalPolishCompare: React.FC<IjalPolishCompareProps> = ({
  angle = "side90",
  version = "after",
}) => {
  const { width, height } = useVideoConfig();
  const cfg = ANGLE_CONFIG[angle];
  const isAfter = version === "after";

  return (
    <AbsoluteFill style={{ backgroundColor: "#e6dfd2" }}>
      <StudioCanvas3D
        width={width}
        height={height}
        backgroundColor="#e6dfd2"
        cinematicToneMapping
        toneMappingExposure={1.08}
        camera={{ position: cfg.camPos, fov: cfg.fov }}
      >
        <CameraRig position={cfg.camPos} target={cfg.target} fov={cfg.fov} />
        <ambientLight intensity={0.5} color="#fff7eb" />
        <directionalLight
          position={[-2.1, 3.4, 2.6]}
          intensity={1.55}
          color="#fff1dc"
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-bias={-0.0005}
          shadow-normalBias={0.025}
        />
        <directionalLight position={[2.6, 2.0, 1.8]} intensity={0.78} color="#dbeafe" />
        <directionalLight position={[1.4, 2.6, -2.0]} intensity={1.05} color="#fff5e0" />
        <directionalLight position={[-1.8, 1.8, -2.0]} intensity={0.52} color="#c4b5fd" />

        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
          <planeGeometry args={[14, 14]} />
          <meshStandardMaterial color="#e6dfd2" roughness={0.94} metalness={0.0} />
        </mesh>

        <IjalCharacter3D
          position={[0, 0, 0]}
          rotation={[0, cfg.charRotY, 0]}
          expression={cfg.expression}
          pose={cfg.pose}
          mouthPreset={cfg.mouthPreset}
          mouthOpen={cfg.mouthOpen}
          season2Quality={!isAfter}
          season3Quality={isAfter}
          idleSeed={0}
        />
      </StudioCanvas3D>

      <div
        style={{
          position: "absolute",
          top: 26,
          left: 26,
          right: 26,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
        }}
      >
        <div
          style={{
            padding: "10px 18px",
            borderRadius: 999,
            backgroundColor: isAfter ? "#064e3b" : "#1e293b",
            border: `2px solid ${isAfter ? "#34d399" : "#94a3b8"}`,
            color: "#f8fafc",
            fontWeight: 800,
            fontSize: 22,
            letterSpacing: "0.04em",
          }}
        >
          {isAfter ? "POLES S3 (THREE.JS)" : "IJAL LAMA (S2)"}
        </div>
        <div
          style={{
            padding: "8px 14px",
            borderRadius: 10,
            backgroundColor: "rgba(15, 23, 42, 0.78)",
            color: "#fde68a",
            fontWeight: 700,
            fontSize: 18,
          }}
        >
          {cfg.label}
        </div>
      </div>
    </AbsoluteFill>
  );
};
