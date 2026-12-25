import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { bodyFont, displayFont } from "../../shared/lib/fonts";
import { CinematicCameraRig, StudioCanvas3D, ThreePointLighting3D } from "../../shared/three/StudioBase3D";
import { IjalCharacter3D } from "../../shared/three/IjalCharacter3D";
import {
  DirekturBackCharacter3D,
  PakHendraCharacter3D,
  RakaCharacter3D,
} from "../../shared/three/OfficeCharacters3D";
import { MeetingRoomSet, OfficeRollingChair3D } from "../../shared/three/sets/MeetingRoomSet3D";

export const Kar04Thumbnail: React.FC = () => {
  const { width, height } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#162038" }}>
      <StudioCanvas3D
        width={width}
        height={height}
        camera={{ position: [0.38, 1.74, 3.48], fov: 48 }}
      >
        <CinematicCameraRig
          fromPosition={[0.38, 1.74, 3.48]}
          toPosition={[0.38, 1.74, 3.48]}
          fromTarget={[0.04, 1.24, -1.22]}
          toTarget={[0.04, 1.24, -1.22]}
          startFrame={0}
          endFrame={1}
        />

        <ThreePointLighting3D
          mood="tense_dim"
          tenseMix={0.78}
          keyPosition={[2.2, 4.5, 3.4]}
          rimPosition={[-1.4, 3.4, -2.0]}
        />

        <pointLight position={[0.85, 1.75, 1.2]} intensity={2.2} color="#fef3c7" decay={1} distance={5.4} />
        <pointLight position={[-0.75, 1.7, 1.4]} intensity={2.0} color="#ef4444" decay={1} distance={5.2} />

        <MeetingRoomSet boardHighlight="KONTRAK BATAL!" boardVariant="error_red" />

        {/* Direktur silhouette front-left corner slamming/confronting */}
        <OfficeRollingChair3D position={[-0.76, 0, 0.72]} rotation={[0, Math.PI - 0.3, 0]} />
        <DirekturBackCharacter3D
          position={[-0.76, 0.08, 0.72]}
          rotation={[0, Math.PI - 0.3, 0]}
          tableSlamProgress={0.5}
        />

        {/* Panicked pointing Pak Hendra, oblivious Raka, and ice-calm Ijal facing forward */}
        <OfficeRollingChair3D position={[-0.84, 0, -1.2]} rotation={[0, 0.25, 0]} />
        <PakHendraCharacter3D
          position={[-0.84, 0.08, -1.2]}
          rotation={[0, 0.25, 0]}
          expression="shocked"
          pose="pointing"
          sweating
        />

        <OfficeRollingChair3D position={[-0.04, 0, -1.24]} rotation={[0, 0.04, 0]} />
        <RakaCharacter3D
          position={[-0.04, 0.08, -1.24]}
          rotation={[0, 0.04, 0]}
          expression="neutral"
          pose="scratching_head"
        />

        <OfficeRollingChair3D position={[0.82, 0, -1.18]} rotation={[0, -0.22, 0]} />
        <IjalCharacter3D
          position={[0.82, 0.08, -1.18]}
          rotation={[0, -0.22, 0]}
          expression="neutral"
          pose="sitting_idle"
          mouthPreset="neutral"
          showLanyard
        />
      </StudioCanvas3D>

      {/* Top Atmospheric Scrim matching Part 1–3 */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 620,
          background:
            "linear-gradient(180deg, rgba(10, 16, 34, 0.86) 0%, rgba(10, 16, 34, 0.45) 60%, rgba(10, 16, 34, 0) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Safe Area Title matching Part 1–3 */}
      <div
        style={{
          position: "absolute",
          top: 268,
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
            MINI SERIES • PART 4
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

      {/* Bottom Safe-Zone Tag matching Part 1–3 */}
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
            Bom Waktu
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
