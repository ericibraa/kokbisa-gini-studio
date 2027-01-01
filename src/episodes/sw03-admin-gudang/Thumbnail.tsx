import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { displayFont, monoFont } from "../../shared/lib/fonts";
import {
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../shared/three/StudioBase3D";
import { WarehouseWorker3D } from "./CastSamaran";
import { WarehouseSet3D } from "./WarehouseSet3D";

/**
 * 9:16 Thumbnail with headline & subject centered safely for 1:1 / 4:5 crop.
 * No twist spoiler.
 */
export const Sw03Thumbnail: React.FC = () => {
  const { width, height } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }}>
      <StudioCanvas3D
        width={width}
        height={height}
        cinematicToneMapping
        toneMappingExposure={1.08}
        camera={{ position: [0.22, 1.54, 3.1], fov: 44 }}
      >
        <ThreePointLighting3D
          mood="office_day"
          keyPosition={[2.4, 4.8, 3.4]}
          rimPosition={[-2.2, 3.6, -2.0]}
        />
        <WarehouseSet3D tidiness={0.12} mood="day" clockProgress={0.18} />
        <WarehouseWorker3D
          role="ardi"
          position={[-0.08, 0, 0.62]}
          rotation={[0, 0.15, 0]}
          pose="carrying_box"
          expression="annoyed"
        />
      </StudioCanvas3D>

      {/* Safe center-top headline (within 1:1 and 4:5 crop) */}
      <div
        style={{
          position: "absolute",
          top: 430,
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
