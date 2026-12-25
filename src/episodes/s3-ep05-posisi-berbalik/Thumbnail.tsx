import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { displayFont, monoFont } from "../../shared/lib/fonts";
import { PakHendraCharacter3D } from "../../shared/three/OfficeCharacters3D";
import {
  CameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../shared/three/StudioBase3D";
import { MeetingRoomSet } from "../../shared/three/sets/MeetingRoomSet3D";

/**
 * Season 3 Episode 5 Finale Redesigned Thumbnail ("Posisi Berbalik — Season 3 Finale"):
 * - Breaks completely from Ep 1–4's 2-character grid!
 * - Solo dramatic cinema-poster close-up: terrified sweating Pak Hendra alone in his dark boss_office,
 *   lit from below by red Audit alert glow beneath the ironic "LOYALITAS & TARGET" plaque.
 * - Floating tilted "DITOLAK / 08:00 AUDIT" alert card + bold gold/white Finale poster title (1:1 safe).
 */
export const S3Ep05Thumbnail: React.FC = () => {
  const { width, height } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#05070d" }}>
      <StudioCanvas3D
        width={width}
        height={height}
        cinematicToneMapping
        toneMappingExposure={1.12}
        camera={{ position: [0.16, 1.44, 1.56], fov: 42 }}
      >
        <CameraRig
          position={[0.16, 1.44, 1.56]}
          target={[0.16, 1.42, -1.28]}
          fov={42}
        />

        <ThreePointLighting3D
          mood="night_overtime"
          keyPosition={[-1.9, 3.3, 2.2]}
          rimPosition={[2.0, 2.8, -1.4]}
        />
        <ambientLight intensity={0.28} color="#94a3b8" />
        {/* Dramatic crimson audit-email laptop glow from below + cold blue panic rim */}
        <pointLight position={[0.16, 0.92, -0.32]} intensity={4.6} distance={4.2} color="#ff4d4d" />
        <pointLight position={[1.75, 2.05, 0.65]} intensity={3.2} distance={4.6} color="#93c5fd" />

        {/* Cold dark walnut boss_office — zero sponsor cup, ironic plaque overhead */}
        <MeetingRoomSet
          preset="boss_office"
          season3Quality
          nightMode
          showResignationLetter={false}
        />

        {/* Solo terrified sweating Pak Hendra staring straight into camera */}
        <PakHendraCharacter3D
          position={[0.16, 0, -1.28]}
          rotation={[0, 0.04, 0]}
          scale={1.06}
          expression="shocked"
          pose="idle"
          sweating
          sweatSide={1}
          headPitch={0.02}
          mouthPreset="shock_o"
          season3Quality
        />
      </StudioCanvas3D>

      {/* Deep cinematic crimson/obsidian vignette framing the solo close-up */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 50% 60%, rgba(2,6,23,0) 24%, rgba(5,7,13,0.78) 78%, rgba(2,4,8,0.96) 100%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 820,
          background:
            "linear-gradient(180deg, rgba(2, 4, 10, 0.96) 0%, rgba(2, 4, 10, 0.78) 54%, rgba(2, 4, 10, 0) 100%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 400,
          background:
            "linear-gradient(0deg, rgba(2, 4, 10, 0.96) 0%, rgba(127, 29, 29, 0.34) 48%, rgba(2, 4, 10, 0) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Sleek tilted "EMAIL MASUK • AUDIT 08:00" alert badge tucked cleanly on lower-right chest margin */}
      <div
        style={{
          position: "absolute",
          top: 1215,
          right: 54,
          transform: "rotate(-6deg)",
          backgroundColor: "#7f1d1d",
          border: "4px solid #fde047",
          borderRadius: 16,
          padding: "12px 20px",
          boxShadow: "0 16px 38px rgba(0, 0, 0, 0.78), 0 0 28px rgba(239, 68, 68, 0.42)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 3,
          zIndex: 14,
        }}
      >
        <div
          style={{
            fontFamily: monoFont,
            fontSize: 16,
            fontWeight: 800,
            color: "#fecaca",
            letterSpacing: "0.08em",
          }}
        >
          AUDIT INTERNAL
        </div>
        <div
          style={{
            fontFamily: displayFont,
            fontSize: 34,
            fontWeight: 800,
            color: "#fde047",
            lineHeight: 1.0,
          }}
        >
          08:00 PAGI!
        </div>
      </div>

      {/* Tilted red stamp "DITOLAK" upper-left below title for instant story payoff */}
      <div
        style={{
          position: "absolute",
          top: 742,
          left: 62,
          transform: "rotate(-9deg)",
          border: "5px solid #ef4444",
          backgroundColor: "rgba(127, 29, 29, 0.88)",
          borderRadius: 12,
          padding: "7px 20px",
          boxShadow: "0 12px 26px rgba(0,0,0,0.68)",
          zIndex: 14,
        }}
      >
        <span
          style={{
            fontFamily: monoFont,
            fontSize: 28,
            fontWeight: 900,
            color: "#ffffff",
            letterSpacing: "0.14em",
          }}
        >
          DITOLAK
        </span>
      </div>

      {/* Authoritative Cinema-Poster Centered Title Block (1:1 Grid Safe!) */}
      <div
        style={{
          position: "absolute",
          top: 392,
          left: 44,
          right: 44,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 10,
          zIndex: 15,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            borderTop: "2.5px solid #fbbf24",
            borderBottom: "2.5px solid #fbbf24",
            padding: "7px 24px",
            backgroundColor: "rgba(15, 23, 42, 0.78)",
          }}
        >
          <span
            style={{
              fontFamily: monoFont,
              fontSize: 22,
              fontWeight: 800,
              color: "#fde68a",
              letterSpacing: "0.18em",
            }}
          >
            SEASON 3 FINALE • EPS 5
          </span>
        </div>

        <div
          style={{
            fontFamily: displayFont,
            fontSize: 102,
            fontWeight: 800,
            color: "#ffffff",
            lineHeight: 0.88,
            letterSpacing: "0.02em",
            WebkitTextStroke: "16px #05070d",
            paintOrder: "stroke fill",
            textShadow: "0 12px 30px rgba(0, 0, 0, 0.92)",
            marginTop: 12,
          }}
        >
          POSISI
        </div>
        <div
          style={{
            fontFamily: displayFont,
            fontSize: 94,
            fontWeight: 800,
            color: "#facc15",
            lineHeight: 0.92,
            letterSpacing: "0.01em",
            WebkitTextStroke: "16px #05070d",
            paintOrder: "stroke fill",
            textShadow: "0 12px 36px rgba(239, 68, 68, 0.58), 0 10px 26px rgba(0,0,0,0.95)",
          }}
        >
          BERBALIK!
        </div>
      </div>

      {/* Bottom Finale Post-Credit Hook Strip */}
      <div
        style={{
          position: "absolute",
          bottom: 138,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          zIndex: 15,
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(15, 23, 42, 0.94)",
            border: "2.5px solid #fbbf24",
            borderRadius: 12,
            padding: "10px 26px",
            boxShadow: "0 12px 30px rgba(0, 0, 0, 0.78)",
          }}
        >
          <span
            style={{
              fontFamily: monoFont,
              fontSize: 22,
              fontWeight: 800,
              color: "#fef08a",
              letterSpacing: "0.06em",
            }}
          >
            ADA POST-CREDIT • TONTON SAMPAI HABIS
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
