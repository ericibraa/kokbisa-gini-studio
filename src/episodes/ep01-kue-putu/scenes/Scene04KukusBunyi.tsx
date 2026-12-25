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
import { CreamExplainerCard, TopPillBadge } from "../../../shared/components/CreamExplainerCard";
import { FloatingCaptions } from "../../../shared/components/FloatingCaptions";
import {
  CameraRig,
  CozyLighting,
  CozyRoomBackdrop3D,
  PovArmHand3D,
} from "../../../shared/three/StudioBase3D";
import {
  BambooTube3D,
  SteamerPot3D,
} from "../props3D";
import { getEp01SceneTiming } from "../data";
import { bodyFont, displayFont } from "../../../shared/lib/fonts";

const SCENE = getEp01SceneTiming("scene4");

const Scene4Steamer3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const camX = Math.sin(frame * 0.025) * 0.16;
  const camZ = interpolate(frame, [0, 120], [5.4, 4.9], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const targetY = interpolate(frame, [112, 132], [1.15, 1.55], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Bamboo tube lowers smoothly onto the steamer nozzle (f=6..55), then hums gently
  const dropY = interpolate(frame, [6, 55], [2.52, 1.88], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const steamVibration = frame >= 85 && frame < 142 ? Math.sin(frame * 0.85) * 0.012 : 0;

  // Hand places the tube, then pulls away out of view cleanly
  const handY = interpolate(frame, [6, 52, 82], [0.76, 0.44, -1.2], {
    easing: Easing.inOut(Easing.quad),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const handZ = interpolate(frame, [52, 82], [1.35, 2.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const whistleActive = frame >= 85 && frame < 142;

  return (
    <ThreeCanvas
      width={width}
      height={height}
      camera={{ position: [camX, 2.35, camZ], fov: 42 }}
      shadows
    >
      <CameraRig position={[camX, 2.35, camZ]} target={[0, targetY, -0.35]} />
      <CozyLighting />
      <CozyRoomBackdrop3D />
      <SteamerPot3D position={[0, 0.1, -0.35]} showWhistle={whistleActive} />
      <BambooTube3D
        position={[0, dropY + steamVibration, -0.35]}
        fillProgress={0.95}
        scale={0.95}
      />
      {frame < 84 && <PovArmHand3D position={[0.62, handY + 0.15, handZ - 0.2]} rotation={[0.08, 0.15, 0]} />}
    </ThreeCanvas>
  );
};

const Scene04KukusBunyiInner: React.FC = () => {
  const frame = useCurrentFrame();

  // Synced to Scene 4 word cues:
  // f=172 "uap air bertekanan", f=220 "lubang kecil di dandang", f=271 "peluit alami"
  const pressureProgress = interpolate(frame, [168, 212], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const holeFocus = frame >= 216;
  const holePulse = holeFocus ? 1 + Math.sin((frame - 216) * 0.25) * 0.08 : 1;

  const whistleActive = frame >= 266;
  const whistleScale = interpolate(frame, [266, 282], [0.76, 1], {
    easing: Easing.spring({ damping: 12, stiffness: 240 }),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const waveDashOffset = -frame * 2.4;

  const steps = [
    { label: "Uap Air Panas", active: frame >= 168, color: "#0284c7" },
    { label: "Celah 6 mm", active: holeFocus, color: "#f59e0b" },
    { label: "Peluit Alami!", active: whistleActive, color: "#16a34a" },
  ];

  return (
    <>
      <div style={{ position: "absolute", inset: 0, backgroundColor: "#1a2f2e" }}>
        <Scene4Steamer3D />
      </div>

      {frame < 85 && <TopPillBadge text="TARUH DI LUBANG UAP" enterFrame={8} top={128} />}
      {frame >= 85 && frame < 122 && (
        <TopPillBadge text='KOK BUNYI "NGIIING!"?' enterFrame={86} top={128} bgColor="#fde047" />
      )}

      <CreamExplainerCard
        badgeTitle="KOK BISA?"
        subtitle='RAHASIA BUNYI "NGIIING!"'
        enterFrame={122}
        top={265}
      >
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
          {/* Steamer Whistle Cross-Section SVG Diagram */}
          <svg width="640" height="350" viewBox="0 0 640 350">
            {/* Steamer Chamber Wall */}
            <rect
              x="120"
              y="145"
              width="400"
              height="185"
              rx="22"
              fill="#cbd5e1"
              stroke="#1c1917"
              strokeWidth="6"
            />
            <rect
              x="140"
              y="165"
              width="360"
              height="148"
              rx="14"
              fill="#e2e8f0"
            />

            {/* Boiling Water Layer */}
            <path
              d="M 140 265 Q 230 253 320 265 T 500 265 L 500 313 L 140 313 Z"
              fill="#38bdf8"
              opacity={0.85}
            />
            {/* Boiling Bubbles */}
            {[
              { x: 205, offset: 0 },
              { x: 280, offset: 14 },
              { x: 355, offset: 7 },
              { x: 430, offset: 21 },
            ].map((b, i) => {
              const bubbleY = 295 - (((frame * 1.8 + b.offset) % 36) + 36) % 36;
              return (
                <circle
                  key={i}
                  cx={b.x}
                  cy={bubbleY}
                  r={7 + (i % 2) * 3}
                  fill="#e0f2fe"
                  stroke="#0284c7"
                  strokeWidth="2.5"
                />
              );
            })}

            {/* Narrow Nozzle Neck on Steamer Lid */}
            <path
              d="M 105 145 L 285 145 L 296 105 L 344 105 L 355 145 L 535 145"
              fill="#94a3b8"
              stroke="#1c1917"
              strokeWidth="6"
              strokeLinejoin="round"
            />
            {/* Narrow 6mm Hole Cutout */}
            <rect x="304" y="102" width="32" height="50" fill="#fef9c3" />
            <line x1="304" y1="102" x2="304" y2="152" stroke="#1c1917" strokeWidth="5" />
            <line x1="336" y1="102" x2="336" y2="152" stroke="#1c1917" strokeWidth="5" />

            {/* Bamboo Tube Resting Slightly Offset Over Nozzle */}
            <rect
              x="275"
              y="18"
              width="90"
              height="84"
              rx="14"
              fill="#d4a359"
              stroke="#1c1917"
              strokeWidth="5"
            />
            <rect x="292" y="28" width="56" height="62" rx="8" fill="#5ea84f" opacity={0.9} />

            {/* Rising High-Pressure Steam Arrows */}
            {pressureProgress > 0.05 && (
              <g opacity={pressureProgress}>
                {[-48, 0, 48].map((dx, idx) => {
                  const rise = interpolate(pressureProgress, [0, 1], [35, 0]);
                  const tipX = 320 + dx * (1 - pressureProgress * 0.45);
                  return (
                    <g key={idx} transform={`translate(0, ${rise})`}>
                      <line
                        x1={320 + dx}
                        y1={248}
                        x2={tipX}
                        y2={172}
                        stroke="#0284c7"
                        strokeWidth="7"
                        strokeLinecap="round"
                        strokeDasharray="12 10"
                        strokeDashoffset={waveDashOffset}
                      />
                      <polygon
                        points={`${tipX},162 ${tipX - 9},178 ${tipX + 9},178`}
                        fill="#0284c7"
                      />
                    </g>
                  );
                })}
                <rect
                  x="150"
                  y="185"
                  width="148"
                  height="42"
                  rx="12"
                  fill="#0284c7"
                  stroke="#1c1917"
                  strokeWidth="3.5"
                />
                <text
                  x="224"
                  y="212"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="20"
                  fontWeight="700"
                  fontFamily={bodyFont}
                >
                  UAP NAIK ↑
                </text>
              </g>
            )}

            {/* Narrow Hole Focus Ring */}
            {holeFocus && (
              <g transform={`translate(320, 126) scale(${holePulse}) translate(-320, -126)`}>
                <circle
                  cx="320"
                  cy="126"
                  r="34"
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="6"
                  strokeDasharray="10 6"
                />
                <rect
                  x="375"
                  y="100"
                  width="185"
                  height="48"
                  rx="14"
                  fill="#fde047"
                  stroke="#1c1917"
                  strokeWidth="4"
                />
                <text
                  x="467"
                  y="131"
                  textAnchor="middle"
                  fill="#1c1917"
                  fontSize="22"
                  fontWeight="700"
                  fontFamily={bodyFont}
                >
                  Celah Sempit!
                </text>
              </g>
            )}

            {/* Natural Whistle Soundwaves */}
            {whistleActive && (
              <g transform={`translate(320, 72) scale(${whistleScale}) translate(-320, -72)`}>
                {[1, 2, 3].map((ring) => {
                  const spread = ring * 26;
                  return (
                    <g key={ring} opacity={1 - ring * 0.2}>
                      <path
                        d={`M ${245 - spread} 96 Q ${220 - spread} 64 ${245 - spread} 32`}
                        fill="none"
                        stroke="#ea580c"
                        strokeWidth="6"
                        strokeLinecap="round"
                      />
                      <path
                        d={`M ${395 + spread} 96 Q ${420 + spread} 64 ${395 + spread} 32`}
                        fill="none"
                        stroke="#ea580c"
                        strokeWidth="6"
                        strokeLinecap="round"
                      />
                    </g>
                  );
                })}
                <rect
                  x="16"
                  y="36"
                  width="168"
                  height="52"
                  rx="16"
                  fill="#fb923c"
                  stroke="#1c1917"
                  strokeWidth="4"
                />
                <text
                  x="100"
                  y="70"
                  textAnchor="middle"
                  fill="#1c1917"
                  fontSize="23"
                  fontWeight="700"
                  fontFamily={displayFont}
                >
                  NGIIING!
                </text>
              </g>
            )}
          </svg>

          {/* Summary 3-Step Strip */}
          <div style={{ display: "flex", gap: 14, width: "100%", justifyContent: "center" }}>
            {steps.map((step, idx) => (
              <div
                key={step.label}
                style={{
                  flex: 1,
                  backgroundColor: step.active ? "#ffffff" : "#f5ebd3",
                  border: `4px solid ${step.active ? step.color : "#a8a29e"}`,
                  borderRadius: 18,
                  padding: "12px 10px",
                  textAlign: "center",
                  opacity: step.active ? 1 : 0.5,
                }}
              >
                <div
                  style={{
                    fontFamily: bodyFont,
                    fontSize: 18,
                    fontWeight: 800,
                    color: step.active ? step.color : "#78716c",
                  }}
                >
                  {idx + 1}. {step.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </CreamExplainerCard>

      <FloatingCaptions
        name="Scene 4 Captions"
        from={SCENE.voDelayFrames}
        captions={SCENE.captions}
        highlightColor="#fbbf24"
      />

      <Audio
        name="Steamer Ambient Hiss"
        from={0}
        durationInFrames={SCENE.durationInFrames}
        src={staticFile("episodes/ep01-kue-putu/sfx/sfx-steam-hiss.wav")}
        volume={0.18}
      />
      <Audio
        name="Whistle Science Demo"
        from={95}
        durationInFrames={58}
        src={staticFile("episodes/ep01-kue-putu/sfx/sfx-putu-whistle.wav")}
        volume={0.55}
      />
      <Audio name="Card Whoosh" from={120} src={staticFile("shared/sfx/sfx-whoosh.wav")} volume={0.45} />
      <Audio name="Pop Pressure" from={170} src={staticFile("shared/sfx/sfx-pop.wav")} volume={0.45} />
      <Audio name="Pop Hole" from={218} src={staticFile("shared/sfx/sfx-pop.wav")} volume={0.45} />
      <Audio name="Pop Whistle" from={268} src={staticFile("shared/sfx/sfx-pop.wav")} volume={0.55} />
      <Audio
        name="Voiceover Scene 4"
        from={SCENE.voDelayFrames}
        src={staticFile(SCENE.audioFile)}
        volume={1}
      />
    </>
  );
};

export const Scene04KukusBunyi = Interactive.create({
  Component: Scene04KukusBunyiInner,
  layout: "absolute-fill",
});
