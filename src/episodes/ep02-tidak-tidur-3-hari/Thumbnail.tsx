import React from "react";
import { ThreeCanvas } from "@remotion/three";
import { useVideoConfig } from "remotion";
import { bodyFont, displayFont } from "../../shared/lib/fonts";
import { IjalCharacter3D } from "../../shared/three/IjalCharacter3D";
import { CameraRig } from "../../shared/three/StudioBase3D";
import {
  BedroomEnvironment3D,
  BedroomLighting3D,
  FloatingHallucinationShadows3D,
} from "./props3D";

export const Ep02Thumbnail: React.FC = () => {
  const { width, height } = useVideoConfig();

  return (
    <div
      style={{
        position: "relative",
        width: 1080,
        height: 1920,
        overflow: "hidden",
        backgroundColor: "#120b24",
      }}
    >
      <ThreeCanvas
        width={width}
        height={height}
        camera={{ position: [2.25, 1.66, 2.08], fov: 46 }}
        shadows
      >
        <CameraRig position={[2.25, 1.66, 2.08]} target={[0.92, 1.32, -0.35]} />
        <BedroomLighting3D mood="hallucination" />
        <BedroomEnvironment3D mood="hallucination" clockText="72:00" />
        <FloatingHallucinationShadows3D />
        <IjalCharacter3D
          position={[0.75, 0.08, -0.35]}
          rotation={[0, Math.PI / 2 - 0.15, 0]}
          expression="shocked"
          pose="sitting_typing"
        />
      </ThreeCanvas>

      {/* Top Scrim */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 610,
          background:
            "linear-gradient(180deg, rgba(16, 12, 30, 0.78) 0%, rgba(16, 12, 30, 0.42) 60%, rgba(16, 12, 30, 0) 100%)",
        }}
      />

      {/* Safe Area Headline (NO "What-If" label) */}
      <div
        style={{
          position: "absolute",
          top: 284,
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
            transform: "rotate(-1.5deg)",
            backgroundColor: "#fbbf24",
            border: "5px solid #1c1917",
            boxShadow: "0 7px 0 #b45309, 0 16px 32px rgba(0, 0, 0, 0.45)",
            borderRadius: 22,
            padding: "7px 32px",
            marginBottom: 12,
          }}
        >
          <span
            style={{
              fontFamily: displayFont,
              fontSize: 38,
              fontWeight: 700,
              color: "#1c1917",
              letterSpacing: "0.03em",
            }}
          >
            KOK BISA?
          </span>
        </div>

        <div
          style={{
            fontFamily: displayFont,
            fontSize: 64,
            fontWeight: 700,
            color: "#ffffff",
            lineHeight: 1.06,
            WebkitTextStroke: "10px #1c1917",
            paintOrder: "stroke fill",
            textShadow: "0 8px 20px rgba(0, 0, 0, 0.75)",
          }}
        >
          GAK TIDUR
        </div>
        <div
          style={{
            fontFamily: displayFont,
            fontSize: 84,
            fontWeight: 700,
            color: "#fbbf24",
            lineHeight: 1.02,
            WebkitTextStroke: "12px #1c1917",
            paintOrder: "stroke fill",
            textShadow: "0 10px 24px rgba(0, 0, 0, 0.8)",
          }}
        >
          3 HARI?!
        </div>
      </div>

      {/* Bottom Safe-Zone Pill */}
      <div
        style={{
          position: "absolute",
          top: 1582,
          left: 60,
          right: 60,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 12,
        }}
      >
        <div
          style={{
            backgroundColor: "#faf3e0",
            border: "4px solid #1c1917",
            boxShadow: "0 6px 0 #b45309, 0 14px 28px rgba(0, 0, 0, 0.45)",
            borderRadius: 20,
            padding: "10px 30px",
          }}
        >
          <span
            style={{
              fontFamily: bodyFont,
              fontSize: 28,
              fontWeight: 800,
              color: "#1c1917",
            }}
          >
            Efek 24 • 48 • 72 Jam
          </span>
        </div>

        <div
          style={{
            backgroundColor: "rgba(28, 25, 23, 0.78)",
            border: "2.5px solid #6d4aff",
            borderRadius: 999,
            padding: "5px 22px",
          }}
        >
          <span
            style={{
              fontFamily: bodyFont,
              fontSize: 22,
              fontWeight: 700,
              color: "#faf3e0",
              letterSpacing: "0.02em",
            }}
          >
            @kokbisa.gini
          </span>
        </div>
      </div>
    </div>
  );
};
