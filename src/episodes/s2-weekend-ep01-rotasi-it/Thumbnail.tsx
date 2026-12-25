import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { bodyFont, displayFont, monoFont } from "../../shared/lib/fonts";
import { IjalCharacter3D } from "../../shared/three/IjalCharacter3D";
import { RakaCharacter3D } from "../../shared/three/OfficeCharacters3D";
import { CameraRig, StudioCanvas3D, ThreePointLighting3D } from "../../shared/three/StudioBase3D";
import { OfficeDeskSet } from "../../shared/three/sets/OfficeDeskSet3D";

/**
 * Spesial Weekend #01 Thumbnail ("Anak IT Dirotasi, Sekantor Mati Total!"):
 * 4:5 center-grid safe editorial title over dramatic dark office blackout staging.
 */
export const S2WeekendEp01Thumbnail: React.FC = () => {
  const { width, height } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }}>
      <StudioCanvas3D
        width={width}
        height={height}
        cinematicToneMapping
        toneMappingExposure={1.06}
        camera={{ position: [0.04, 1.62, 4.18], fov: 48 }}
      >
        <CameraRig position={[0.04, 1.62, 4.18]} target={[0.02, 1.38, 0.05]} fov={48} />

        <ThreePointLighting3D
          mood="tense_dim"
          tenseMix={0.65}
          keyPosition={[2.6, 4.8, 3.4]}
          rimPosition={[-2.2, 3.6, -2.4]}
        />
        <pointLight position={[-0.9, 1.7, 1.1]} intensity={1.45} distance={3.8} decay={1.2} color="#ef4444" />
        <pointLight position={[0.75, 1.65, 1.25]} intensity={1.15} distance={3.5} decay={1.2} color="#fde68a" />

        <OfficeDeskSet
          mood="tense_dim"
          overtimeLevel={2}
          leftMonitorVariant="messy_neon"
          loleChairPosition={[-1.42, 0, 0.16]}
          loleChairRotationY={Math.PI - 0.15}
          ijalChairPosition={[0.75, 0, 0.14]}
          ijalChairRotationY={-0.36}
        />

        {/* Panicked coworker (Doni) freaking out as WiFi & CCTV die */}
        <RakaCharacter3D
          position={[-0.64, 0, 0.26]}
          rotation={[0, 0.42, 0]}
          pose="scratching_head"
          expression="shocked"
          mouthPreset="shock_o"
          headYaw={0.14}
        />

        {/* Ijal seated calmly holding DM phone with raised eyebrows */}
        <IjalCharacter3D
          position={[0.75, 0.08, 0.14]}
          rotation={[0, -0.36, 0]}
          pose="sitting_holding_phone"
          sitProgress={1}
          phoneScreenLit
          phoneGlowScale={0.9}
          expression="curious"
          browLift={0.016}
          headYaw={0.08}
          eyeGaze={[0, 0.05]}
          showLanyard
          season2Quality
        />
      </StudioCanvas3D>

      {/* Editorial Vignette Scrims */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 880,
          background:
            "linear-gradient(180deg, rgba(10, 15, 28, 0.94) 0%, rgba(15, 23, 42, 0.72) 60%, rgba(15, 23, 42, 0) 100%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 540,
          background:
            "linear-gradient(0deg, rgba(10, 15, 28, 0.94) 0%, rgba(10, 15, 28, 0.48) 54%, rgba(10, 15, 28, 0) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* 4:5 Center Grid Safe Title Block (y: 382..740) */}
      <div
        style={{
          position: "absolute",
          top: 382,
          left: 64,
          right: 64,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 10,
        }}
      >
        <div
          style={{
            backgroundColor: "#faf3e0",
            borderRadius: 12,
            border: "3px solid #1c1917",
            padding: "7px 20px",
            boxShadow: "0 6px 0 #b45309, 0 12px 24px rgba(0,0,0,0.45)",
            transform: "rotate(-1.2deg)",
          }}
        >
          <span
            style={{
              fontFamily: monoFont,
              fontSize: 22,
              fontWeight: 800,
              color: "#1c1917",
              letterSpacing: "0.08em",
            }}
          >
            SPESIAL WEEKEND • #01
          </span>
        </div>

        <div
          style={{
            fontFamily: displayFont,
            fontSize: 76,
            fontWeight: 800,
            color: "#ffffff",
            lineHeight: 0.98,
            WebkitTextStroke: "12px #0f172a",
            paintOrder: "stroke fill",
            textShadow: "0 10px 26px rgba(0,0,0,0.72)",
            marginTop: 8,
          }}
        >
          ANAK IT DIROTASI,
        </div>
        <div
          style={{
            fontFamily: displayFont,
            fontSize: 76,
            fontWeight: 800,
            color: "#fbbf24",
            lineHeight: 0.98,
            WebkitTextStroke: "12px #0f172a",
            paintOrder: "stroke fill",
            textShadow: "0 10px 26px rgba(0,0,0,0.75)",
          }}
        >
          SEKANTOR MATI TOTAL!
        </div>

        <div
          style={{
            marginTop: 8,
            backgroundColor: "#dc2626",
            border: "3.5px solid #1c1917",
            borderRadius: 14,
            padding: "8px 20px",
            boxShadow: "0 6px 0 #7f1d1d",
          }}
        >
          <span
            style={{
              fontFamily: bodyFont,
              fontSize: 26,
              fontWeight: 800,
              color: "#ffffff",
              letterSpacing: "0.03em",
            }}
          >
            WIFI • WEB • CCTV IKUT TUMBANG
          </span>
        </div>
      </div>

      {/* Bottom Handle Tag inside 4:5 safe zone */}
      <div
        style={{
          position: "absolute",
          bottom: 340,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            fontFamily: monoFont,
            fontSize: 24,
            fontWeight: 800,
            color: "#e2e8f0",
            backgroundColor: "rgba(15, 23, 42, 0.85)",
            border: "2px solid rgba(251, 191, 36, 0.55)",
            borderRadius: 999,
            padding: "8px 24px",
          }}
        >
          @kokbisa.gini
        </div>
      </div>
    </AbsoluteFill>
  );
};
