import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { bodyFont, displayFont } from "../../shared/lib/fonts";
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../shared/three/StudioBase3D";
import { IjalCharacter3D } from "../../shared/three/IjalCharacter3D";
import { OfficeExteriorStreetSet } from "../../shared/three/sets/OfficeExteriorStreetSet3D";

/**
 * Uniform MINI SERIES Part 5 Thumbnail matching Part 1–4 typography,
 * with a clean, dignified sunlit finale composition of Ijal stepping into a brighter chapter.
 */
export const Kar05Thumbnail: React.FC = () => {
  const { width, height } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }}>
      <StudioCanvas3D
        width={width}
        height={height}
        camera={{ position: [1.05, 1.48, 2.52], fov: 42 }}
      >
        <CinematicCameraRig
          fromPosition={[1.05, 1.48, 2.52]}
          toPosition={[1.05, 1.48, 2.52]}
          fromTarget={[-0.14, 1.38, -0.22]}
          toTarget={[-0.14, 1.38, -0.22]}
          startFrame={0}
          endFrame={1}
        />

        <ThreePointLighting3D
          mood="outdoor_daylight"
          keyPosition={[3.8, 5.4, 3.6]}
          rimPosition={[-2.4, 4.4, -3.2]}
        />

        {/* Warm golden hour rim & serene architectural sunlight glow from open glass lobby behind */}
        <pointLight
          position={[-0.95, 2.35, -1.4]}
          intensity={3.8}
          color="#fcd34d"
          decay={1.2}
          distance={7.5}
        />
        <pointLight
          position={[0.85, 1.72, 1.4]}
          intensity={1.7}
          color="#fef3c7"
          decay={1.2}
          distance={5.0}
        />

        <OfficeExteriorStreetSet doorOpenProgress={0.86} />

        {/* Dignified hero Ijal waist-up portrait in sunlit morning air */}
        <IjalCharacter3D
          position={[0.04, 0, -0.14]}
          rotation={[0, 0.24, 0]}
          expression="proud"
          pose="idle"
          headPitch={-0.06}
          headYaw={0.12}
          mouthPreset="smile"
          carryBackpack
        />
      </StudioCanvas3D>

      {/* Subtle warm golden sunbeam wash at upper-left behind open lobby */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 22% 38%, rgba(251, 191, 36, 0.16) 0%, rgba(251, 191, 36, 0) 56%)",
          pointerEvents: "none",
        }}
      />

      {/* Clean refined top gradient scrim so Part 5 gold & white typography pops cleanly */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 580,
          background:
            "linear-gradient(180deg, rgba(9, 13, 22, 0.82) 0%, rgba(9, 13, 22, 0.36) 62%, rgba(9, 13, 22, 0) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Uniform Top Title Block matching Part 1–4 */}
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
            transform: "rotate(-1.5deg)",
            backgroundColor: "#fbbf24",
            border: "5px solid #1c1917",
            boxShadow: "0 7px 0 #b45309, 0 16px 32px rgba(0, 0, 0, 0.45)",
            borderRadius: 22,
            padding: "7px 32px",
            marginBottom: 14,
          }}
        >
          <span
            style={{
              fontFamily: displayFont,
              fontSize: 34,
              fontWeight: 700,
              color: "#1c1917",
              letterSpacing: "0.04em",
            }}
          >
            MINI SERIES • PART 5
          </span>
        </div>

        <div
          style={{
            fontFamily: displayFont,
            fontSize: 66,
            fontWeight: 700,
            color: "#ffffff",
            lineHeight: 1.06,
            WebkitTextStroke: "10px #1c1917",
            paintOrder: "stroke fill",
            textShadow: "0 8px 20px rgba(0, 0, 0, 0.78)",
          }}
        >
          KUTUKAN
        </div>
        <div
          style={{
            fontFamily: displayFont,
            fontSize: 82,
            fontWeight: 700,
            color: "#fbbf24",
            lineHeight: 1.02,
            WebkitTextStroke: "12px #1c1917",
            paintOrder: "stroke fill",
            textShadow: "0 10px 24px rgba(0, 0, 0, 0.82)",
          }}
        >
          ANAK RAJIN
        </div>
      </div>

      {/* Uniform Bottom Safe-Zone Tag matching Part 1–4 */}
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
            Ijal Bersuara
          </span>
        </div>

        <div
          style={{
            backgroundColor: "rgba(28, 25, 23, 0.8)",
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
    </AbsoluteFill>
  );
};
