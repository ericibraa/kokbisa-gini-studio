import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { bodyFont, monoFont } from "../../shared/lib/fonts";
import { IjalCharacter3D } from "../../shared/three/IjalCharacter3D";
import { BedroomSet3D } from "../../shared/three/sets/BedroomSet3D";
import { CameraRig, StudioCanvas3D } from "../../shared/three/StudioBase3D";
import { RainyNightWindow3D } from "./RainyBedroomScene3D";

const HeartIcon: React.FC<{ readonly size?: number }> = ({ size = 22 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="#f43f5e"
    style={{ display: "inline-block", verticalAlign: "-2px", flexShrink: 0 }}
  >
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
  </svg>
);

export const IGStoryHariIbuIjalThumbnail: React.FC = () => {
  const { width, height } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a1020", overflow: "hidden" }}>
      <StudioCanvas3D
        width={width}
        height={height}
        cinematicToneMapping
        toneMappingExposure={1.08}
        backgroundColor="#0c1222"
        camera={{ position: [0.68, 1.48, 2.18], fov: 44 }}
      >
        <CameraRig position={[0.68, 1.48, 2.18]} target={[-0.12, 1.42, -0.78]} fov={44} />

        <BedroomSet3D preset="cozy_evening_dim" />
        <RainyNightWindow3D />

        {/* Warm tungsten bedside lamp sculpting Ijal's right cheek & shoulder */}
        <pointLight
          position={[1.08, 1.12, -0.48]}
          intensity={2.4}
          distance={4.4}
          decay={1.2}
          color="#ffca80"
        />
        {/* Cool rainy blue window fill on left side */}
        <pointLight
          position={[-1.12, 1.54, -0.42]}
          intensity={1.08}
          distance={4.6}
          decay={1.3}
          color="#7dd3fc"
        />
        {/* Subtle rim separating dark hair from bedroom wall */}
        <pointLight
          position={[-0.18, 2.08, -1.22]}
          intensity={0.62}
          distance={3.6}
          decay={1.3}
          color="#93c5fd"
        />
        {/* Soft blue-white smartphone screen glow reflecting gently on face & glasses */}
        <pointLight
          position={[0.04, 1.04, -0.06]}
          intensity={1.38}
          distance={1.95}
          decay={1.3}
          color="#dbeafe"
        />

        <IjalCharacter3D
          position={[0.06, 0.14, -0.66]}
          rotation={[0, -0.1, 0]}
          onBed
          pose="sitting_idle"
          isTalking={false}
          mouthOpen={0}
          mouthPreset="smile"
          expression="shy"
          headPitch={0.1}
          headYaw={-0.14}
          torsoPitch={-0.06}
          eyeGaze={[-0.18, -0.22]}
          browLift={0.008}
          dewyEyes
          softPhoneLensGlow
          idleSeed={7}
          rightArmOverride={{ shoulder: [-0.46, 0.08, -0.16], elbowPitch: -0.8 }}
          leftArmOverride={{ shoulder: [-0.46, -0.08, 0.16], elbowPitch: -0.8 }}
          season3Quality
        />
      </StudioCanvas3D>

      {/* Soft cinematic top & bottom vignette scrims for effortless grid legibility */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 820,
          background:
            "linear-gradient(180deg, rgba(6, 9, 18, 0.88) 0%, rgba(6, 9, 18, 0.56) 58%, rgba(6, 9, 18, 0) 100%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 640,
          background:
            "linear-gradient(0deg, rgba(6, 9, 18, 0.9) 0%, rgba(6, 9, 18, 0.48) 54%, rgba(6, 9, 18, 0) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Editorial Title Block cleanly clear of Ijal's hair tuft & inside 4:5 grid safe zone */}
      <div
        style={{
          position: "absolute",
          top: 274,
          left: 64,
          right: 64,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 14,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            fontFamily: bodyFont,
            fontSize: 23,
            fontWeight: 600,
            letterSpacing: "0.24em",
            color: "rgba(255, 247, 234, 0.88)",
            textShadow: "0 2px 10px rgba(0, 0, 0, 0.72)",
          }}
        >
          22 DESEMBER • HARI IBU
        </div>

        <div
          style={{
            fontFamily: `"Noto Serif", Georgia, serif`,
            fontSize: 64,
            fontWeight: 700,
            lineHeight: 1.16,
            color: "#fff7ea",
            textShadow: "0 6px 24px rgba(0, 0, 0, 0.85), 0 2px 5px rgba(0, 0, 0, 0.95)",
          }}
        >
          Kenapa anak rantau
          <br />
          selalu bilang
          <br />
          <span style={{ color: "#fde68a" }}>&ldquo;aman kok, Bu&rdquo;?</span>
        </div>
      </div>

      {/* Subtle Dark WA Chat Story Teaser Bubble (sits cleanly inside 4:5 & 1:1 safe lower area) */}
      <div
        style={{
          position: "absolute",
          top: 1336,
          left: 72,
          right: 72,
          display: "flex",
          justifyContent: "center",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: 820,
            backgroundColor: "rgba(17, 27, 33, 0.9)",
            border: "1.5px solid rgba(255, 247, 234, 0.14)",
            borderRadius: "14px 26px 26px 26px",
            padding: "20px 28px 16px",
            boxShadow: "0 18px 46px rgba(0, 0, 0, 0.56)",
            backdropFilter: "blur(8px)",
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 999,
                  background: "linear-gradient(145deg, #9f4556 0%, #6d2839 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: bodyFont,
                  fontSize: 16,
                  fontWeight: 700,
                  color: "#fff1f2",
                }}
              >
                I
              </div>
              <span
                style={{
                  fontFamily: bodyFont,
                  fontSize: 22,
                  fontWeight: 700,
                  color: "#f8fafc",
                }}
              >
                Ibu
              </span>
              <HeartIcon size={19} />
            </div>
            <span
              style={{
                fontFamily: monoFont,
                fontSize: 17,
                color: "rgba(203, 213, 225, 0.65)",
              }}
            >
              20:41
            </span>
          </div>

          <div
            style={{
              fontFamily: bodyFont,
              fontSize: 30,
              fontWeight: 500,
              lineHeight: 1.35,
              color: "#f1f5f9",
            }}
          >
            &ldquo;Jal, udah makan? Di rumah lagi hujan deras.&rdquo;
          </div>
        </div>
      </div>

      {/* Subtle warm editorial footer signature seated cleanly on dark blanket below shirt hem */}
      <div
        style={{
          position: "absolute",
          top: 1735,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          pointerEvents: "none",
        }}
      >
        <span
          style={{
            fontFamily: bodyFont,
            fontSize: 22,
            fontWeight: 500,
            letterSpacing: "0.1em",
            color: "rgba(255, 247, 234, 0.56)",
            textShadow: "0 2px 8px rgba(0, 0, 0, 0.8)",
          }}
        >
          @kokbisa.gini
        </span>
      </div>
    </AbsoluteFill>
  );
};
