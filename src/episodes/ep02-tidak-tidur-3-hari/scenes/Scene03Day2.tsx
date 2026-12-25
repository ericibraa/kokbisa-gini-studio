import React from "react";
import { Audio } from "@remotion/media";
import { ThreeCanvas } from "@remotion/three";
import {
  Easing,
  Interactive,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FloatingCaptions } from "../../../shared/components/FloatingCaptions";
import { bodyFont, displayFont } from "../../../shared/lib/fonts";
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import { CameraRig } from "../../../shared/three/StudioBase3D";
import { getEp02SceneTiming } from "../data";
import { BedroomEnvironment3D, BedroomLighting3D } from "../props3D";

const SCENE = getEp02SceneTiming("scene3");

const Scene3World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Close-up front-side desk profile capturing Ijal's whole face, head-drop & laptop!
  const camX = interpolate(frame, [0, 145, 260], [2.05, 1.82, 1.95], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const camZ = interpolate(frame, [0, 145, 260], [1.45, 1.25, 1.38], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // f=50..144: sleepy head & torso droop slowly forward toward laptop
  // f=145..160: sudden microsleep jolt upright!
  const headPitch = interpolate(frame, [0, 55, 144, 152, 168], [0.08, 0.14, 0.56, -0.12, 0.04], {
    easing: Easing.inOut(Easing.quad),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const torsoPitch = interpolate(frame, [0, 55, 144, 152, 168], [0.1, 0.14, 0.34, 0.02, 0.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pose = frame < 148 ? "sitting_sleep_drop" : "sitting_typing";
  const expression = frame < 146 ? "sleepy" : "shocked";

  return (
    <ThreeCanvas
      width={width}
      height={height}
      camera={{ position: [camX, 1.52, camZ], fov: 46 }}
      shadows
    >
      <CameraRig position={[camX, 1.52, camZ]} target={[0.96, 1.28, -0.35]} />
      <BedroomLighting3D mood="tense" />
      <BedroomEnvironment3D mood="tense" clockText="48:00" />
      <IjalCharacter3D
        position={[0.75, 0.08, -0.35]}
        rotation={[0, Math.PI / 2, 0]}
        expression={expression}
        pose={pose}
        torsoPitch={torsoPitch}
        headPitch={headPitch}
        isTalking={frame >= 155 && frame < SCENE.durationInFrames - 18}
      />
    </ThreeCanvas>
  );
};

const Scene03Day2Inner: React.FC = () => {
  const frame = useCurrentFrame();

  const hudScale = interpolate(Math.max(0, frame - 20), [0, 14], [0.88, 1], {
    easing: Easing.spring({ damping: 14, stiffness: 220 }),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const hudOpacity = interpolate(frame, [20, 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dropProgress = interpolate(frame, [144, 174], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const warnActive = frame >= 256;
  const warnScale = interpolate(Math.max(0, frame - 256), [0, 14], [0.82, 1], {
    easing: Easing.spring({ damping: 12, stiffness: 240 }),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scanX = 35 + (((frame * 4.5) % 570) + 570) % 570;
  const inDropZone = scanX >= 235 && scanX <= 415;
  const scanY = inDropZone && dropProgress > 0.2 ? 128 : 74 + Math.sin(scanX * 0.14) * 22;

  return (
    <>
      <div style={{ position: "absolute", inset: 0, backgroundColor: "#0e1424" }}>
        <Scene3World3D />
      </div>

      {/* Slim Compact EEG Alert Strip at Top — keeps Ijal's head-drop action 100% clear */}
      {hudOpacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            top: 120,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            pointerEvents: "none",
            zIndex: 30,
          }}
        >
          <div
            style={{
              width: 890,
              backgroundColor: "#faf3e0",
              border: "5px solid #292524",
              borderRadius: 26,
              boxShadow: "0 18px 46px rgba(0, 0, 0, 0.55)",
              padding: "42px 22px 16px",
              position: "relative",
              transform: `scale(${hudScale})`,
              opacity: hudOpacity,
            }}
          >
            <div
              style={{
                position: "absolute",
                top: -34,
                left: "50%",
                transform: "translateX(-50%) rotate(-1.5deg)",
                backgroundColor: "#fbbf24",
                border: "4px solid #292524",
                boxShadow: "0 6px 0 #b45309",
                borderRadius: 20,
                padding: "8px 30px",
                whiteSpace: "nowrap",
              }}
            >
              <span style={{ fontFamily: displayFont, fontSize: 38, fontWeight: 700, color: "#1c1917" }}>
                48 JAM: MICROSLEEP
              </span>
            </div>

            <div style={{ backgroundColor: "#1c1917", borderRadius: 18, padding: "10px 12px" }}>
              <svg width="640" height="165" viewBox="0 0 640 165" style={{ width: "100%", height: "auto" }}>
                <line x1="20" y1="74" x2="620" y2="74" stroke="#292524" strokeWidth="2" />
                <line x1="20" y1="128" x2="620" y2="128" stroke="#292524" strokeWidth="2" />
                <path
                  d="M 25 74 Q 50 42 75 74 T 125 74 T 175 74 T 225 74 L 235 74"
                  fill="none"
                  stroke="#4ade80"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                />
                <path
                  d="M 235 74 L 252 128 L 400 128 L 415 74"
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth="6.5"
                  strokeLinecap="round"
                  opacity={0.3 + dropProgress * 0.7}
                />
                <path
                  d="M 415 74 Q 440 42 465 74 T 515 74 T 565 74 T 615 74"
                  fill="none"
                  stroke="#4ade80"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                />
                {dropProgress > 0.25 && (
                  <g opacity={dropProgress}>
                    <rect
                      x="201"
                      y="10"
                      width="248"
                      height="42"
                      rx="11"
                      fill="#dc2626"
                      stroke="#ffffff"
                      strokeWidth="2.8"
                    />
                    <text
                      x="325"
                      y="38"
                      textAnchor="middle"
                      fill="#ffffff"
                      fontSize="20"
                      fontWeight="700"
                      fontFamily={bodyFont}
                    >
                      OTAK OFF 3–10 DETIK
                    </text>
                  </g>
                )}
                <circle
                  cx={scanX}
                  cy={scanY}
                  r="9"
                  fill={inDropZone ? "#ef4444" : "#fbbf24"}
                  stroke="#ffffff"
                  strokeWidth="2.5"
                />
              </svg>
            </div>
          </div>
        </div>
      )}

      {/* Sleek Driving Danger Pill right above captions */}
      {warnActive && (
        <div
          style={{
            position: "absolute",
            bottom: 430,
            left: 90,
            right: 90,
            display: "flex",
            justifyContent: "center",
            pointerEvents: "none",
            zIndex: 35,
          }}
        >
          <div
            style={{
              transform: `scale(${warnScale})`,
              backgroundColor: "#fee2e2",
              border: "4px solid #dc2626",
              boxShadow: "0 8px 24px rgba(0, 0, 0, 0.55)",
              borderRadius: 20,
              padding: "12px 26px",
              textAlign: "center",
            }}
          >
            <span style={{ fontFamily: displayFont, fontSize: 29, fontWeight: 700, color: "#991b1b" }}>
              ⚠ BAHAYA TOTAL KALAU LAGI NYETIR!
            </span>
          </div>
        </div>
      )}

      <FloatingCaptions
        name="Ep02 Scene 3 Captions"
        from={SCENE.voDelayFrames}
        captions={SCENE.captions}
        highlightColor="#fbbf24"
      />

      <Audio name="Card Whoosh" from={18} src={staticFile("shared/sfx/sfx-whoosh.wav")} volume={0.42} />
      <Audio
        name="Microsleep Power Drop"
        from={145}
        src={staticFile("episodes/ep02-tidak-tidur-3-hari/sfx/sfx-glitch-drop.wav")}
        volume={0.62}
      />
      <Audio name="Pop Driving Warning" from={256} src={staticFile("shared/sfx/sfx-pop.wav")} volume={0.6} />
      <Audio
        name="Voiceover Ep02 Scene 3"
        from={SCENE.voDelayFrames}
        src={staticFile(SCENE.audioFile)}
        volume={1}
      />
    </>
  );
};

export const Scene03Day2 = Interactive.create({
  Component: Scene03Day2Inner,
  layout: "absolute-fill",
});
