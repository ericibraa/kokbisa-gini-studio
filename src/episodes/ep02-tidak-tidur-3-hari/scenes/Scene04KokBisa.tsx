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
import { bodyFont, displayFont } from "../../../shared/lib/fonts";
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import { CameraRig } from "../../../shared/three/StudioBase3D";
import { getEp02SceneTiming } from "../data";
import { BedroomEnvironment3D, BedroomLighting3D } from "../props3D";

const SCENE = getEp02SceneTiming("scene4");

const Scene4World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const camX = 2.05 + Math.sin(frame * 0.025) * 0.16;
  const targetY = interpolate(frame, [38, 56], [1.05, 1.48], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <ThreeCanvas
      width={width}
      height={height}
      camera={{ position: [camX, 1.56, 1.8], fov: 46 }}
      shadows
    >
      <CameraRig position={[camX, 1.56, 1.8]} target={[0.92, targetY, -0.35]} />
      <BedroomLighting3D mood="midnight" />
      <BedroomEnvironment3D mood="midnight" clockText="48:00" />
      <IjalCharacter3D
        position={[0.75, 0.08, -0.35]}
        rotation={[0, Math.PI / 2 - 0.3, 0]}
        expression={frame >= 295 ? "aha" : "curious"}
        pose="sitting_typing"
        isTalking={frame >= SCENE.voDelayFrames && frame < SCENE.durationInFrames - 18}
      />
    </ThreeCanvas>
  );
};

const Scene04KokBisaInner: React.FC = () => {
  const frame = useCurrentFrame();

  const cleanActive = frame >= 72;
  const cloggedActive = frame >= 216;
  const sparkActive = frame >= 302;
  const sparkScale = interpolate(Math.max(0, frame - 302), [0, 16], [0.75, 1], {
    easing: Easing.spring({ damping: 12, stiffness: 240 }),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const flushShift = (frame * 1.8) % 36;

  return (
    <>
      <div style={{ position: "absolute", inset: 0, backgroundColor: "#0d1224" }}>
        <Scene4World3D />
      </div>

      {frame < 46 && <TopPillBadge text="KOK BISA SEPARAH ITU?" enterFrame={6} top={120} />}

      <CreamExplainerCard
        badgeTitle="KOK BISA?"
        subtitle="MODE CUCI BERSIH OTAK"
        enterFrame={46}
        top={252}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", gap: 18 }}>
            <div
              style={{
                flex: 1,
                backgroundColor: cleanActive ? "#ffffff" : "#f5ebd3",
                border: `4px solid ${cleanActive ? "#16a34a" : "#d6cbb3"}`,
                borderRadius: 24,
                padding: "16px 14px",
                textAlign: "center",
                opacity: cleanActive ? 1 : 0.6,
              }}
            >
              <svg width="240" height="190" viewBox="0 0 240 190" style={{ width: "100%", height: "auto" }}>
                <path
                  d="M 55 125 C 36 125 32 95 48 80 C 42 54 70 36 96 44 C 115 28 152 34 162 56 C 194 56 206 94 186 118 C 192 138 168 152 145 144 C 122 156 80 152 68 134 Z"
                  fill="#dcfce7"
                  stroke="#15803d"
                  strokeWidth="5"
                />
                <path
                  d={`M ${65 + flushShift * 0.4} 78 Q 105 62 145 78`}
                  fill="none"
                  stroke="#0284c7"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <path
                  d={`M ${72 + flushShift * 0.4} 106 Q 112 90 152 106`}
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <circle cx="95" cy="70" r="6" fill="#0284c7" />
                <circle cx="152" cy="96" r="5" fill="#16a34a" />
              </svg>
              <div style={{ fontFamily: displayFont, fontSize: 28, fontWeight: 700, color: "#15803d", marginTop: 4 }}>
                SAAT TIDUR
              </div>
              <div style={{ fontFamily: bodyFont, fontSize: 19, fontWeight: 700, color: "#44403c" }}>
                Limbah kimia dibilas bersih
              </div>
            </div>

            <div
              style={{
                flex: 1,
                backgroundColor: cloggedActive ? "#ffffff" : "#f5ebd3",
                border: `4px solid ${cloggedActive ? "#dc2626" : "#d6cbb3"}`,
                borderRadius: 24,
                padding: "16px 14px",
                textAlign: "center",
                opacity: cloggedActive ? 1 : 0.55,
              }}
            >
              <svg width="240" height="190" viewBox="0 0 240 190" style={{ width: "100%", height: "auto" }}>
                <path
                  d="M 55 125 C 36 125 32 95 48 80 C 42 54 70 36 96 44 C 115 28 152 34 162 56 C 194 56 206 94 186 118 C 192 138 168 152 145 144 C 122 156 80 152 68 134 Z"
                  fill="#fee2e2"
                  stroke="#991b1b"
                  strokeWidth="5"
                />
                {cloggedActive &&
                  [
                    { x: 76, y: 74, r: 9 },
                    { x: 112, y: 66, r: 10 },
                    { x: 146, y: 82, r: 11 },
                    { x: 96, y: 108, r: 10 },
                    { x: 138, y: 116, r: 9 },
                    { x: 165, y: 98, r: 8 },
                  ].map((dot, idx) => (
                    <circle key={idx} cx={dot.x} cy={dot.y} r={dot.r} fill="#7e22ce" opacity={0.8} />
                  ))}
                {sparkActive && (
                  <g transform={`translate(120, 95) scale(${sparkScale}) translate(-120, -95)`}>
                    <polygon
                      points="126,38 106,82 122,82 112,126 144,74 126,74"
                      fill="#fbbf24"
                      stroke="#1c1917"
                      strokeWidth="3.5"
                    />
                  </g>
                )}
              </svg>
              <div style={{ fontFamily: displayFont, fontSize: 28, fontWeight: 700, color: "#dc2626", marginTop: 4 }}>
                BEGADANG TERUS
              </div>
              <div style={{ fontFamily: bodyFont, fontSize: 19, fontWeight: 700, color: "#44403c" }}>
                Limbah menumpuk & korslet!
              </div>
            </div>
          </div>

          {sparkActive && (
            <div
              style={{
                backgroundColor: "#fef3c7",
                border: "4px solid #d97706",
                borderRadius: 18,
                padding: "12px 18px",
                textAlign: "center",
                transform: `scale(${sparkScale})`,
              }}
            >
              <span style={{ fontFamily: displayFont, fontSize: 27, fontWeight: 700, color: "#92400e" }}>
                SINYAL SARAF KACAU KARENA LIMBAH MENUMPUK!
              </span>
            </div>
          )}
        </div>
      </CreamExplainerCard>

      <FloatingCaptions
        name="Ep02 Scene 4 Captions"
        from={SCENE.voDelayFrames}
        captions={SCENE.captions}
        highlightColor="#fbbf24"
      />

      <Audio name="Card Whoosh" from={44} src={staticFile("shared/sfx/sfx-whoosh.wav")} volume={0.45} />
      <Audio name="Pop Clean Mode" from={72} src={staticFile("shared/sfx/sfx-pop.wav")} volume={0.5} />
      <Audio name="Pop Waste Buildup" from={216} src={staticFile("shared/sfx/sfx-pop.wav")} volume={0.5} />
      <Audio name="Pop Brain Short" from={302} src={staticFile("shared/sfx/sfx-pop.wav")} volume={0.58} />
      <Audio
        name="Voiceover Ep02 Scene 4"
        from={SCENE.voDelayFrames}
        src={staticFile(SCENE.audioFile)}
        volume={1}
      />
    </>
  );
};

export const Scene04KokBisa = Interactive.create({
  Component: Scene04KokBisaInner,
  layout: "absolute-fill",
});
