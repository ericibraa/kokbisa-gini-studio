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
} from "../../../shared/three/StudioBase3D";
import {
  FinishedPutuPlate3D,
} from "../props3D";
import { getEp01SceneTiming } from "../data";
import { bodyFont, displayFont } from "../../../shared/lib/fonts";

const SCENE = getEp01SceneTiming("scene6");

const SPARKLES = [
  { x: -1.1, z: -0.4, speed: 0.022, offset: 0, color: "#fbbf24" },
  { x: 1.05, z: 0.25, speed: 0.026, offset: 14, color: "#a3e635" },
  { x: -0.75, z: 0.65, speed: 0.019, offset: 28, color: "#fde047" },
  { x: 0.82, z: -0.6, speed: 0.024, offset: 41, color: "#fb923c" },
  { x: 0.1, z: 0.9, speed: 0.021, offset: 53, color: "#ffffff" },
  { x: -1.35, z: 0.15, speed: 0.023, offset: 67, color: "#fbbf24" },
];

const Scene6HeroPlate3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const camX = Math.sin(frame * 0.022) * 0.55;
  const camZ = interpolate(frame, [0, 160], [4.2, 3.65], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const targetY = interpolate(frame, [156, 174], [0.75, 1.38], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <ThreeCanvas
      width={width}
      height={height}
      camera={{ position: [camX, 2.05, camZ], fov: 42 }}
      shadows
    >
      <CameraRig position={[camX, 2.05, camZ]} target={[0, targetY, 0.1]} />
      <CozyLighting />
      <CozyRoomBackdrop3D />
      <FinishedPutuPlate3D position={[0, 0.14, 0.1]} coconutProgress={1} showSteam />

      {/* Celebratory Rising 3D Sparkles */}
      {frame < 168 &&
        SPARKLES.map((s, idx) => {
          const cycle = ((frame * s.speed + s.offset * 0.03) % 1 + 1) % 1;
          const y = interpolate(cycle, [0, 1], [0.45, 2.7]);
          const scale = interpolate(cycle, [0, 0.2, 0.85, 1], [0.2, 1, 1, 0]);
          return (
            <mesh
              key={idx}
              position={[s.x, y, s.z]}
              rotation={[frame * 0.08 + idx, frame * 0.1, 0]}
              scale={scale}
            >
              <octahedronGeometry args={[0.09, 0]} />
              <meshStandardMaterial color={s.color} emissive={s.color} emissiveIntensity={0.35} />
            </mesh>
          );
        })}
    </ThreeCanvas>
  );
};

const SnackPollCard: React.FC<{
  readonly num: string;
  readonly name: string;
  readonly active: boolean;
  readonly highlightScale: number;
  readonly accentColor: string;
  readonly illustration: React.ReactNode;
}> = ({ num, name, active, highlightScale, accentColor, illustration }) => (
  <div
    style={{
      flex: 1,
      transform: `scale(${highlightScale})`,
      backgroundColor: active ? "#ffffff" : "#f5ebd3",
      border: `5px solid ${active ? "#1c1917" : "#a8a29e"}`,
      boxShadow: active ? `0 8px 0 ${accentColor}` : "0 4px 0 #d6cbb3",
      borderRadius: 26,
      padding: "22px 16px",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 14,
      opacity: active ? 1 : 0.72,
    }}
  >
    {illustration}
    <div
      style={{
        fontFamily: displayFont,
        fontSize: 34,
        fontWeight: 700,
        color: "#1c1917",
        textAlign: "center",
      }}
    >
      {num}. {name}
    </div>
  </div>
);

const Scene06ClosingInner: React.FC = () => {
  const frame = useCurrentFrame();

  // Victory banner spring (f=36..162) synced to "kamu berhasil buat kue putu sendiri!"
  const bannerScale = interpolate(frame, [36, 52], [0.76, 1], {
    easing: Easing.spring({ damping: 14, stiffness: 220 }),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bannerOpacity = interpolate(frame, [36, 44], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Poll highlights synced to f=258 "Klepon" and f=291 "kue cubit"
  const kleponActive = frame >= 255;
  const kleponScale = kleponActive
    ? interpolate(frame, [255, 268], [0.94, 1.04], {
        easing: Easing.spring({ damping: 12, stiffness: 240 }),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0.96;

  const cubitActive = frame >= 288;
  const cubitScale = cubitActive
    ? interpolate(frame, [288, 301], [0.94, 1.04], {
        easing: Easing.spring({ damping: 12, stiffness: 240 }),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0.96;

  // Comment CTA pill synced to f=315 "Komen di bawah"
  const ctaActive = frame >= 312;
  const ctaScale = interpolate(frame, [312, 326], [0.78, 1], {
    easing: Easing.spring({ damping: 13, stiffness: 230 }),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <>
      <div style={{ position: "absolute", inset: 0, backgroundColor: "#1a2f2e" }}>
        <Scene6HeroPlate3D />
      </div>

      {/* Beat A: Victory Celebration */}
      {frame < 106 && (
        <TopPillBadge text="SELAMAT! BERHASIL!" enterFrame={10} top={128} bgColor="#a3e635" />
      )}
      {frame >= 106 && frame < 164 && (
        <TopPillBadge text="GAMPANG KAN?" enterFrame={106} top={128} bgColor="#fbbf24" />
      )}

      {frame >= 36 && frame < 164 && (
        <div
          style={{
            position: "absolute",
            top: 252,
            left: 84,
            right: 84,
            display: "flex",
            justifyContent: "center",
            pointerEvents: "none",
            zIndex: 28,
          }}
        >
          <div
            style={{
              transform: `scale(${bannerScale})`,
              opacity: bannerOpacity,
              backgroundColor: "#faf3e0",
              border: "5px solid #1c1917",
              boxShadow: "0 10px 0 #d97706, 0 22px 42px rgba(0, 0, 0, 0.45)",
              borderRadius: 28,
              padding: "20px 32px",
              textAlign: "center",
            }}
          >
            <div style={{ fontFamily: displayFont, fontSize: 38, fontWeight: 700, color: "#1c1917" }}>
              Kamu Berhasil Buat Kue Putu Sendiri!
            </div>
            <div style={{ fontFamily: bodyFont, fontSize: 22, fontWeight: 700, color: "#15803d", marginTop: 4 }}>
              Empuk, Wangi Pandan, Lumer di Dalam
            </div>
          </div>
        </div>
      )}

      {/* Beat B: Interactive Next Snack Poll Card */}
      {frame >= 164 && (
        <CreamExplainerCard
          badgeTitle="NEXT JAJANAN APA?"
          subtitle="PILIH DI KOMENTAR!"
          enterFrame={164}
          top={265}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <div style={{ display: "flex", gap: 20 }}>
              <SnackPollCard
                num="1"
                name="KLEPON"
                active={kleponActive}
                highlightScale={kleponScale}
                accentColor="#16a34a"
                illustration={
                  <svg width="160" height="140" viewBox="0 0 160 140">
                    {/* Banana Leaf Plate */}
                    <ellipse cx="80" cy="112" rx="68" ry="18" fill="#3f8f29" stroke="#1c1917" strokeWidth="4" />
                    {/* 3 Pandan Klepon Balls */}
                    <circle cx="52" cy="86" r="24" fill="#5ea84f" stroke="#1c1917" strokeWidth="4" />
                    <circle cx="106" cy="88" r="24" fill="#5ea84f" stroke="#1c1917" strokeWidth="4" />
                    <circle cx="79" cy="56" r="25" fill="#6cc25b" stroke="#1c1917" strokeWidth="4" />
                    {/* Gula Merah Peek */}
                    <circle cx="79" cy="54" r="8" fill="#7c2d12" />
                    {/* White Coconut Strands */}
                    <ellipse cx="75" cy="40" rx="14" ry="5" fill="#ffffff" />
                    <ellipse cx="52" cy="70" rx="12" ry="4" fill="#ffffff" />
                    <ellipse cx="108" cy="72" rx="12" ry="4" fill="#ffffff" />
                  </svg>
                }
              />

              <SnackPollCard
                num="2"
                name="KUE CUBIT"
                active={cubitActive}
                highlightScale={cubitScale}
                accentColor="#d97706"
                illustration={
                  <svg width="160" height="140" viewBox="0 0 160 140">
                    {/* Paper Plate */}
                    <ellipse cx="80" cy="112" rx="68" ry="18" fill="#fde68a" stroke="#1c1917" strokeWidth="4" />
                    {/* Fluffy Kue Cubit Pieces */}
                    <path
                      d="M 28 96 Q 28 52 60 52 Q 92 52 92 96 Z"
                      fill="#fbbf24"
                      stroke="#1c1917"
                      strokeWidth="4"
                    />
                    <path
                      d="M 68 98 Q 68 58 100 58 Q 132 58 132 98 Z"
                      fill="#f59e0b"
                      stroke="#1c1917"
                      strokeWidth="4"
                    />
                    {/* Half-Melted Vanilla Top & Meses */}
                    <path d="M 40 62 Q 60 44 80 62 Z" fill="#fef3c7" />
                    <rect x="46" y="64" width="12" height="5" rx="2" fill="#451a03" transform="rotate(-15 46 64)" />
                    <rect x="64" y="60" width="12" height="5" rx="2" fill="#dc2626" transform="rotate(20 64 60)" />
                    <rect x="92" y="70" width="12" height="5" rx="2" fill="#451a03" transform="rotate(15 92 70)" />
                    <rect x="108" y="66" width="12" height="5" rx="2" fill="#0284c7" transform="rotate(-25 108 66)" />
                  </svg>
                }
              />
            </div>

            {ctaActive && (
              <div
                style={{
                  transform: `scale(${ctaScale})`,
                  backgroundColor: "#fbbf24",
                  border: "4px solid #1c1917",
                  boxShadow: "0 6px 0 #b45309",
                  borderRadius: 20,
                  padding: "16px 24px",
                  textAlign: "center",
                }}
              >
                <span style={{ fontFamily: displayFont, fontSize: 32, fontWeight: 700, color: "#1c1917" }}>
                  Komen pilihanmu di bawah! ↓
                </span>
              </div>
            )}
          </div>
        </CreamExplainerCard>
      )}

      <FloatingCaptions
        name="Scene 6 Captions"
        from={SCENE.voDelayFrames}
        captions={SCENE.captions}
        highlightColor="#fbbf24"
      />

      <Audio name="Victory Chime" from={10} src={staticFile("shared/sfx/sfx-chime-win.wav")} volume={0.65} />
      <Audio name="Pop Gampang Kan" from={106} src={staticFile("shared/sfx/sfx-pop.wav")} volume={0.5} />
      <Audio name="Card Whoosh" from={162} src={staticFile("shared/sfx/sfx-whoosh.wav")} volume={0.48} />
      <Audio name="Pop Klepon" from={255} src={staticFile("shared/sfx/sfx-pop.wav")} volume={0.55} />
      <Audio name="Pop Kue Cubit" from={288} src={staticFile("shared/sfx/sfx-pop.wav")} volume={0.55} />
      <Audio
        name="Voiceover Scene 6"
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
