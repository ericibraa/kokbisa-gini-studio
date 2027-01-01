import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { displayFont, monoFont } from "../../shared/lib/fonts";
import { CameraRig, StudioCanvas3D } from "../../shared/three/StudioBase3D";
import { MiniatureLens } from "../../shared/three/universe/MiniatureLens";
import { WarehouseWorker3D } from "./CastSamaran";
import { WarehouseLighting3D, WarehouseSet3D } from "./WarehouseSet3D";

/**
 * 9:16 Thumbnail with headline & subject centered safely for 1:1 / 4:5 crop.
 * Uses upgraded V2.5 Premium Ardi & sunlit MiniatureSet warehouse. No twist spoiler.
 */
export const Sw03Thumbnail: React.FC = () => {
  const { width, height } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#cfd6dd" }}>
      <StudioCanvas3D
        width={width}
        height={height}
        backgroundColor="#cfd6dd"
        cinematicToneMapping
        toneMappingExposure={1.08}
        supportsFastPreview
        fullQualityPass={<MiniatureLens smoothAO profile="cinematic" focus={3.05} />}
        camera={{ position: [0.24, 1.5, 3.8], fov: 43 }}
      >
        <CameraRig position={[0.24, 1.5, 3.8]} target={[0.04, 1.32, 0.72]} fov={43} />
        <WarehouseLighting3D mood="day" />
        <WarehouseSet3D tidiness={0.08} mood="day" clockProgress={0.18} deskLayout="side" />
        <WarehouseWorker3D
          role="ardi"
          position={[0.04, 0, 0.72]}
          rotation={[0, 0.14, 0]}
          pose="carrying_box"
          expression="annoyed"
          feeling={{ annoyed: 0.78, tired: 0.2 }}
          eyeGaze={[0.08, 0.04]}
        />
      </StudioCanvas3D>

      {/* Safe center-top headline (within 1:1 and 4:5 crop) */}
      <div
        style={{
          position: "absolute",
          top: 290,
          left: 64,
          right: 64,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(15, 23, 42, 0.90)",
            border: "2px solid #14b8a6",
            borderRadius: 999,
            padding: "8px 22px",
            marginBottom: 14,
          }}
        >
          <span
            style={{
              fontFamily: monoFont,
              fontSize: 20,
              fontWeight: 700,
              color: "#14b8a6",
              letterSpacing: "0.08em",
            }}
          >
            SPESIAL WEEKEND • CURHAT ANONIM
          </span>
        </div>
        <div
          style={{
            fontFamily: displayFont,
            fontSize: 84,
            fontWeight: 800,
            color: "#f8fafc",
            lineHeight: 1.02,
            textShadow: "0 8px 28px rgba(0, 0, 0, 0.72)",
          }}
        >
          ADMIN SATU
        </div>
        <div
          style={{
            fontFamily: displayFont,
            fontSize: 74,
            fontWeight: 800,
            color: "#f59e0b",
            lineHeight: 1.05,
            textShadow: "0 8px 28px rgba(0, 0, 0, 0.72)",
          }}
        >
          KERJAAN SEGUDANG
        </div>
      </div>
    </AbsoluteFill>
  );
};
