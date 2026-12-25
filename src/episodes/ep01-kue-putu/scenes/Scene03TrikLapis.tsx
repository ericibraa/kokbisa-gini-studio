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
} from "../props3D";
import { getEp01SceneTiming } from "../data";
import { bodyFont, displayFont } from "../../../shared/lib/fonts";

const SCENE = getEp01SceneTiming("scene3");

const Scene3Table3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const fill = interpolate(frame, [20, 225], [0.15, 0.95], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tubeRotZ = Math.sin(frame * 0.06) * 0.08;
  const handY = interpolate(frame, [0, 45, 75], [0.18, 0.62, 0.48], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <ThreeCanvas
      width={width}
      height={height}
      camera={{ position: [0, 2.4, 5.1], fov: 42 }}
      shadows
    >
      <CameraRig position={[0, 2.4, 5.1]} target={[0, 1.48, 0.25]} />
      <CozyLighting />
      <CozyRoomBackdrop3D />
      <BambooTube3D position={[0, 0.65, 0.25]} rotation={[0.15, 0, tubeRotZ]} fillProgress={fill} scale={1.35} />
      <PovArmHand3D position={[0.56, handY + 0.1, 0.85]} rotation={[0.08, 0.15, 0]} />
    </ThreeCanvas>
  );
};

const Scene03TrikLapisInner: React.FC = () => {
  const frame = useCurrentFrame();

  // Synced to Scene 3 spoken words:
  // f=93 "setengah tepung", f=135 "masukin gula merah", f=204 "tutup tepung lagi", f=246 "Jangan ditekan keras"
  const layer1Fill = interpolate(frame, [88, 120], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const layer2Fill = interpolate(frame, [135, 168], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const layer3Fill = interpolate(frame, [198, 228], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const warnScale = interpolate(frame, [244, 258], [0.78, 1], {
    easing: Easing.spring({ damping: 12, stiffness: 250 }),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const warnActive = frame >= 244;

  return (
    <>
      <div style={{ position: "absolute", inset: 0, backgroundColor: "#1a2f2e" }}>
        <Scene3Table3D />
      </div>

      {frame < 62 && <TopPillBadge text="TRIK ISI BAMBU" enterFrame={8} top={128} />}

      <CreamExplainerCard
        badgeTitle="TRIK 3 LAPIS"
        subtitle="URUTAN ISI TABUNG BAMBU"
        enterFrame={62}
        top={265}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 32, padding: "6px 12px" }}>
          {/* Cross-section Cutaway SVG of Bamboo Tube */}
          <svg width="240" height="430" viewBox="0 0 240 430" style={{ flexShrink: 0 }}>
            {/* Bamboo Outer Walls */}
            <rect x="36" y="24" width="168" height="382" rx="18" fill="#c89b4f" stroke="#292524" strokeWidth="5" />
            {/* Inner Cavity */}
            <rect x="58" y="42" width="124" height="346" rx="10" fill="#e7dec8" stroke="#292524" strokeWidth="4" />

            {/* Layer 1: Bottom Pandan Flour */}
            <rect
              x="61"
              y={384 - 132 * layer1Fill}
              width="118"
              height={132 * layer1Fill}
              fill="#5ea84f"
            />

            {/* Layer 2: Palm Sugar Core */}
            {layer2Fill > 0.05 && (
              <g opacity={layer2Fill}>
                <rect x="61" y="182" width="118" height="72" fill="#7c2d12" />
                <rect x="78" y="196" width="34" height="24" rx="5" fill="#9a3412" />
                <rect x="122" y="210" width="38" height="26" rx="5" fill="#5c200d" />
              </g>
            )}

            {/* Layer 3: Top Pandan Flour */}
            <rect
              x="61"
              y={182 - 126 * layer3Fill}
              width="118"
              height={126 * layer3Fill}
              fill="#65b855"
            />
          </svg>

          {/* Step Legend */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 18 }}>
            {[
              { step: "3", label: "Tutup Tepung", desc: "Isi sampai penuh rata", active: frame >= 198, color: "#22c55e" },
              { step: "2", label: "Gula Merah", desc: "Taruh pas di tengah", active: frame >= 135, color: "#9a3412" },
              { step: "1", label: "Setengah Tepung", desc: "Lapisan dasar pandan", active: frame >= 88, color: "#16a34a" },
            ].map((item) => (
              <div
                key={item.step}
                style={{
                  backgroundColor: item.active ? "#ffffff" : "#efe5cd",
                  border: item.active ? `4px solid ${item.color}` : "3px solid #d6cbb5",
                  borderRadius: 20,
                  padding: "16px 20px",
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  opacity: item.active ? 1 : 0.5,
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: "50%",
                    backgroundColor: item.color,
                    border: "3px solid #292524",
                    color: "#ffffff",
                    fontFamily: displayFont,
                    fontSize: 24,
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {item.step}
                </div>
                <div>
                  <div style={{ fontFamily: displayFont, fontSize: 28, fontWeight: 700, color: "#1c1917" }}>
                    {item.label}
                  </div>
                  <div style={{ fontFamily: bodyFont, fontSize: 20, fontWeight: 600, color: "#57534e" }}>
                    {item.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Warning Callout */}
        {warnActive && (
          <div
            style={{
              marginTop: 22,
              backgroundColor: "#fee2e2",
              border: "4px solid #dc2626",
              borderRadius: 20,
              padding: "16px 24px",
              textAlign: "center",
              transform: `scale(${warnScale})`,
            }}
          >
            <span style={{ fontFamily: displayFont, fontSize: 30, fontWeight: 700, color: "#991b1b" }}>
              ⚠ JANGAN DITEKAN KERAS! (Biar Empuk)
            </span>
          </div>
        )}
      </CreamExplainerCard>

      <FloatingCaptions
        name="Scene 3 Captions"
        from={SCENE.voDelayFrames}
        captions={SCENE.captions}
        highlightColor="#fbbf24"
      />

      <Audio name="Card Whoosh" from={60} src={staticFile("shared/sfx/sfx-whoosh.wav")} volume={0.45} />
      <Audio name="Pop Layer 1" from={88} src={staticFile("shared/sfx/sfx-pop.wav")} volume={0.5} />
      <Audio name="Pop Layer 2" from={135} src={staticFile("shared/sfx/sfx-pop.wav")} volume={0.5} />
      <Audio name="Pop Layer 3" from={198} src={staticFile("shared/sfx/sfx-pop.wav")} volume={0.5} />
      <Audio name="Pop Warning" from={244} src={staticFile("shared/sfx/sfx-pop.wav")} volume={0.65} />
      <Audio
        name="Voiceover Scene 3"
        from={SCENE.voDelayFrames}
        src={staticFile(SCENE.audioFile)}
        volume={1}
      />
    </>
  );
};

export const Scene03TrikLapis = Interactive.create({
  Component: Scene03TrikLapisInner,
  layout: "absolute-fill",
});
