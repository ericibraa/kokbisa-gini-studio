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
import { TopPillBadge } from "../../../shared/components/CreamExplainerCard";
import { FloatingCaptions } from "../../../shared/components/FloatingCaptions";
import { bodyFont, displayFont, monoFont } from "../../../shared/lib/fonts";
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import { CameraRig } from "../../../shared/three/StudioBase3D";
import { getEp02SceneTiming } from "../data";
import {
  BedroomEnvironment3D,
  BedroomLighting3D,
  MorningSunbeams3D,
} from "../props3D";

const SCENE = getEp02SceneTiming("scene6");

const Scene6World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const camX = 0.45 + Math.sin(frame * 0.02) * 0.22;
  const targetY = interpolate(frame, [166, 184], [1.02, 1.42], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <ThreeCanvas
      width={width}
      height={height}
      camera={{ position: [camX, 1.56, 2.35], fov: 44 }}
      shadows
    >
      <CameraRig position={[camX, 1.56, 2.35]} target={[0.05, targetY, -0.25]} />
      <BedroomLighting3D mood="morning" />
      <BedroomEnvironment3D mood="morning" clockText="07:30" />
      <MorningSunbeams3D />
      <IjalCharacter3D
        position={[0.05, 0.02, -0.2]}
        rotation={[0, -0.18, 0]}
        expression={frame < 120 ? "aha" : "neutral"}
        pose={frame < 72 ? "stretch" : "talking"}
        isTalking={frame >= SCENE.voDelayFrames && frame < SCENE.durationInFrames - 28}
      />
    </ThreeCanvas>
  );
};

const PromptRow: React.FC<{
  readonly num: string;
  readonly title: string;
  readonly sub: string;
  readonly active: boolean;
  readonly accent: string;
  readonly popFrame: number;
}> = ({ num, title, sub, active, accent, popFrame }) => {
  const frame = useCurrentFrame();
  const scale = active
    ? interpolate(Math.max(0, frame - popFrame), [0, 12], [0.92, 1], {
        easing: Easing.spring({ damping: 14, stiffness: 230 }),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0.96;

  return (
    <div
      style={{
        transform: `scale(${scale})`,
        backgroundColor: active ? "#ffffff" : "#f5ebd3",
        border: `3.5px solid ${active ? "#1c1917" : "#a8a29e"}`,
        boxShadow: active ? `0 5px 0 ${accent}` : "none",
        borderRadius: 18,
        padding: "11px 16px",
        display: "flex",
        alignItems: "center",
        gap: 12,
        opacity: active ? 1 : 0.65,
      }}
    >
      <span
        style={{
          fontFamily: monoFont,
          fontSize: 17,
          fontWeight: 700,
          color: "#ffffff",
          backgroundColor: accent,
          borderRadius: 8,
          padding: "3px 9px",
        }}
      >
        {num}
      </span>
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: displayFont, fontSize: 25, fontWeight: 700, color: "#1c1917" }}>
          {title}
        </div>
        <div style={{ fontFamily: bodyFont, fontSize: 17, fontWeight: 600, color: "#57534e" }}>
          {sub}
        </div>
      </div>
    </div>
  );
};

const Scene06ClosingInner: React.FC = () => {
  const frame = useCurrentFrame();

  const cardScale = interpolate(Math.max(0, frame - 174), [0, 14], [0.88, 1], {
    easing: Easing.spring({ damping: 14, stiffness: 220 }),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cardOpacity = interpolate(frame, [174, 182], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const ctaActive = frame >= 292;
  const ctaScale = interpolate(Math.max(0, frame - 292), [0, 14], [0.84, 1], {
    easing: Easing.spring({ damping: 13, stiffness: 230 }),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <>
      <div style={{ position: "absolute", inset: 0, backgroundColor: "#dbeafe" }}>
        <Scene6World3D />
      </div>

      {frame < 174 && (
        <TopPillBadge text="OTAK BISA PULIH LAGI!" enterFrame={8} top={118} bgColor="#a3e635" />
      )}

      {/* Compact Top Prompt Card (Zero blur — Ijal smiling in sunlit bedroom visible below!) */}
      {cardOpacity > 0.01 && (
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
              width: 880,
              backgroundColor: "#faf3e0",
              border: "5px solid #292524",
              borderRadius: 28,
              boxShadow: "0 18px 46px rgba(0, 0, 0, 0.45)",
              padding: "46px 24px 18px",
              position: "relative",
              transform: `scale(${cardScale})`,
              opacity: cardOpacity,
              display: "flex",
              flexDirection: "column",
              gap: 12,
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
                REKOR KAMU BERAPA?
              </span>
            </div>

            <PromptRow
              num="01"
              title="Paling lama kuat melek berapa jam?"
              sub="Ceritain pengalaman begadang kamu di komentar!"
              active={frame >= 204}
              accent="#6d4aff"
              popFrame={204}
            />
            <PromptRow
              num="02"
              title="Saranin topik berikutnya buat Ijal!"
              sub="Mau keseharian kantor, rumah, atau misteri tubuh?"
              active={frame >= 360}
              accent="#d97706"
              popFrame={360}
            />

            {ctaActive && (
              <div
                style={{
                  transform: `scale(${ctaScale})`,
                  backgroundColor: "#fbbf24",
                  border: "4px solid #1c1917",
                  boxShadow: "0 5px 0 #b45309",
                  borderRadius: 16,
                  padding: "10px 18px",
                  textAlign: "center",
                }}
              >
                <span style={{ fontFamily: displayFont, fontSize: 27, fontWeight: 700, color: "#1c1917" }}>
                  Tulis pengalamanmu di komentar! ↓
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      <FloatingCaptions
        name="Ep02 Scene 6 Captions"
        from={SCENE.voDelayFrames}
        captions={SCENE.captions}
        highlightColor="#fbbf24"
      />

      <Audio name="Recovery Chime" from={10} src={staticFile("shared/sfx/sfx-chime-win.wav")} volume={0.62} />
      <Audio name="Card Whoosh" from={172} src={staticFile("shared/sfx/sfx-whoosh.wav")} volume={0.45} />
      <Audio name="Pop Prompt 1" from={204} src={staticFile("shared/sfx/sfx-pop.wav")} volume={0.52} />
      <Audio name="Pop CTA" from={292} src={staticFile("shared/sfx/sfx-pop.wav")} volume={0.5} />
      <Audio name="Pop Prompt 2" from={360} src={staticFile("shared/sfx/sfx-pop.wav")} volume={0.55} />
      <Audio
        name="Voiceover Ep02 Scene 6"
        from={SCENE.voDelayFrames}
        src={staticFile(SCENE.audioFile)}
        volume={1}
      />
    </>
  );
};

export const Scene06Closing = Interactive.create({
  Component: Scene06ClosingInner,
  layout: "absolute-fill",
});
