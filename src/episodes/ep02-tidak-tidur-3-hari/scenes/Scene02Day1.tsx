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
import { bodyFont, displayFont, monoFont } from "../../../shared/lib/fonts";
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import { CameraRig } from "../../../shared/three/StudioBase3D";
import { getEp02SceneTiming } from "../data";
import { BedroomEnvironment3D, BedroomLighting3D } from "../props3D";

const SCENE = getEp02SceneTiming("scene2");

const Scene2World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();

  const camX = interpolate(frame, [0, durationInFrames], [2.25, 1.95], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const camZ = interpolate(frame, [0, durationInFrames], [1.95, 1.65], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <ThreeCanvas
      width={width}
      height={height}
      camera={{ position: [camX, 1.58, camZ], fov: 46 }}
      shadows
    >
      {/* Target Ijal + laptop center-frame cleanly below compact top banner */}
      <CameraRig position={[camX, 1.58, camZ]} target={[0.96, 1.28, -0.35]} />
      <BedroomLighting3D mood="midnight" />
      <BedroomEnvironment3D mood="midnight" clockText="24:00" />
      <IjalCharacter3D
        position={[0.75, 0.08, -0.35]}
        rotation={[0, Math.PI / 2, 0]}
        expression={frame >= 190 ? "curious" : "sleepy"}
        pose={frame >= 190 ? "talking" : "sitting_typing"}
        torsoPitch={0.18}
        headPitch={0.12}
        isTalking={frame >= SCENE.voDelayFrames && frame < SCENE.durationInFrames - 18}
      />
    </ThreeCanvas>
  );
};

const MiniBadgeChip: React.FC<{
  readonly num: string;
  readonly label: string;
  readonly accent: string;
  readonly popFrame: number;
}> = ({ num, label, accent, popFrame }) => {
  const frame = useCurrentFrame();
  const active = frame >= popFrame;
  const scale = interpolate(Math.max(0, frame - popFrame), [0, 10], [0.85, 1], {
    easing: Easing.spring({ damping: 14, stiffness: 230 }),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        flex: 1,
        transform: `scale(${active ? scale : 0.96})`,
        backgroundColor: active ? "#ffffff" : "#f5ebd3",
        border: `3.5px solid ${active ? accent : "#d6cbb3"}`,
        borderRadius: 16,
        padding: "10px 12px",
        display: "flex",
        alignItems: "center",
        gap: 8,
        opacity: active ? 1 : 0.52,
      }}
    >
      <span
        style={{
          fontFamily: monoFont,
          fontSize: 16,
          fontWeight: 700,
          color: "#ffffff",
          backgroundColor: active ? accent : "#a8a29e",
          borderRadius: 7,
          padding: "2px 7px",
        }}
      >
        {num}
      </span>
      <span style={{ fontFamily: displayFont, fontSize: 22, fontWeight: 700, color: "#1c1917" }}>
        {label}
      </span>
    </div>
  );
};

const Scene02Day1Inner: React.FC = () => {
  const frame = useCurrentFrame();

  const cardScale = interpolate(Math.max(0, frame - 14), [0, 14], [0.88, 1], {
    easing: Easing.spring({ damping: 15, stiffness: 210 }),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cardOpacity = interpolate(frame, [14, 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const meterDrop = interpolate(frame, [66, 155], [100, 36], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <>
      <div style={{ position: "absolute", inset: 0, backgroundColor: "#0d1224" }}>
        <Scene2World3D />
      </div>

      {/* Compact Top Floating HUD — keeps Ijal & bedroom 100% visible below */}
      {cardOpacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            top: 122,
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
              borderRadius: 28,
              boxShadow: "0 18px 46px rgba(0, 0, 0, 0.55)",
              padding: "46px 26px 20px",
              position: "relative",
              transform: `scale(${cardScale})`,
              opacity: cardOpacity,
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
                24 JAM TANPA TIDUR
              </span>
            </div>

            {/* Dropping Focus Meter */}
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ fontFamily: bodyFont, fontSize: 20, fontWeight: 800, color: "#1c1917" }}>
                Fokus & Refleks (Setara Mabuk Ringan)
              </span>
              <span style={{ fontFamily: monoFont, fontSize: 20, fontWeight: 700, color: "#dc2626" }}>
                {Math.round(meterDrop)}%
              </span>
            </div>
            <div
              style={{
                width: "100%",
                height: 18,
                backgroundColor: "#e7e5e4",
                borderRadius: 999,
                overflow: "hidden",
                border: "2.5px solid #1c1917",
                marginBottom: 14,
              }}
            >
              <div
                style={{
                  width: `${meterDrop}%`,
                  height: "100%",
                  backgroundColor: meterDrop > 65 ? "#22c55e" : meterDrop > 48 ? "#f59e0b" : "#dc2626",
                }}
              />
            </div>

            <div style={{ display: "flex", gap: 14 }}>
              <MiniBadgeChip num="01" label="Fokus Anjlok" accent="#f59e0b" popFrame={64} />
              <MiniBadgeChip num="02" label="Emosi Meledak" accent="#dc2626" popFrame={190} />
            </div>
          </div>
        </div>
      )}

      <FloatingCaptions
        name="Ep02 Scene 2 Captions"
        from={SCENE.voDelayFrames}
        captions={SCENE.captions}
        highlightColor="#fbbf24"
      />

      <Audio
        name="Slow Typing Foley"
        from={0}
        durationInFrames={160}
        loop
        src={staticFile("episodes/ep02-tidak-tidur-3-hari/sfx/sfx-typing.wav")}
        volume={0.18}
      />
      <Audio name="Card Whoosh" from={14} src={staticFile("shared/sfx/sfx-whoosh.wav")} volume={0.45} />
      <Audio name="Pop Focus" from={64} src={staticFile("shared/sfx/sfx-pop.wav")} volume={0.5} />
      <Audio name="Pop Emosi" from={190} src={staticFile("shared/sfx/sfx-pop.wav")} volume={0.55} />
      <Audio
        name="Voiceover Ep02 Scene 2"
        from={SCENE.voDelayFrames}
        src={staticFile(SCENE.audioFile)}
        volume={1}
      />
    </>
  );
};

export const Scene02Day1 = Interactive.create({
  Component: Scene02Day1Inner,
  layout: "absolute-fill",
});
