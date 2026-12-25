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
import { CreamExplainerCard } from "../../../shared/components/CreamExplainerCard";
import { FloatingCaptions } from "../../../shared/components/FloatingCaptions";
import {
  CameraRig,
  CozyLighting,
  CozyRoomBackdrop3D,
} from "../../../shared/three/StudioBase3D";
import { getEp01SceneTiming } from "../data";
import { bodyFont, displayFont } from "../../../shared/lib/fonts";

const SCENE = getEp01SceneTiming("scene2");

const IngredientBowls3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();

  const camX = interpolate(frame, [0, durationInFrames], [-0.35, 0.35], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const bowls = [
    { x: -1.1, z: 0.3, color: "#f8fafc" },
    { x: -0.35, z: -0.25, color: "#22c55e" },
    { x: 0.4, z: 0.3, color: "#7c2d12" },
    { x: 1.15, z: -0.25, color: "#fefce8" },
  ];

  return (
    <ThreeCanvas
      width={width}
      height={height}
      camera={{ position: [camX, 2.45, 5.2], fov: 42 }}
      shadows
    >
      <CameraRig position={[camX, 2.45, 5.2]} target={[0, 1.4, 0]} />
      <CozyLighting />
      <CozyRoomBackdrop3D />
      {bowls.map((b, i) => (
        <group key={i} position={[b.x, 0.28, b.z]}>
          <mesh>
            <cylinderGeometry args={[0.38, 0.25, 0.28, 28]} />
            <meshStandardMaterial color="#faf3e0" roughness={0.55} />
          </mesh>
          <mesh position={[0, 0.14, 0]}>
            <sphereGeometry args={[0.28, 20, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial color={b.color} roughness={0.85} />
          </mesh>
        </group>
      ))}
    </ThreeCanvas>
  );
};

const IngredientTile: React.FC<{
  readonly num: string;
  readonly title: string;
  readonly sub: string;
  readonly iconBg: string;
  readonly popFrame: number;
  readonly icon: React.ReactNode;
}> = ({ num, title, sub, iconBg, popFrame, icon }) => {
  const frame = useCurrentFrame();
  const local = Math.max(0, frame - popFrame);
  const scale = interpolate(local, [0, 12], [0.75, 1], {
    easing: Easing.spring({ damping: 14, stiffness: 240 }),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const active = frame >= popFrame;

  return (
    <div
      style={{
        backgroundColor: active ? "#ffffff" : "#f3ead3",
        border: active ? "4px solid #f59e0b" : "3px solid #d6cbb5",
        borderRadius: 24,
        padding: "22px 18px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        gap: 10,
        transform: `scale(${active ? scale : 0.96})`,
        opacity: active ? 1 : 0.55,
        boxShadow: active ? "0 10px 24px rgba(245, 158, 11, 0.18)" : "none",
      }}
    >
      <div
        style={{
          width: 92,
          height: 92,
          borderRadius: 24,
          backgroundColor: iconBg,
          border: "3px solid #292524",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -10,
            left: -10,
            width: 32,
            height: 32,
            borderRadius: "50%",
            backgroundColor: "#fbbf24",
            border: "3px solid #292524",
            fontFamily: displayFont,
            fontSize: 18,
            fontWeight: 700,
            color: "#1c1917",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {num}
        </div>
        {icon}
      </div>

      <div style={{ fontFamily: displayFont, fontSize: 30, fontWeight: 700, color: "#1c1917" }}>
        {title}
      </div>
      <div style={{ fontFamily: bodyFont, fontSize: 21, fontWeight: 600, color: "#57534e" }}>
        {sub}
      </div>
    </div>
  );
};

const Scene02BahanInner: React.FC = () => {
  return (
    <>
      <div style={{ position: "absolute", inset: 0, backgroundColor: "#1a2f2e" }}>
        <IngredientBowls3D />
      </div>

      <CreamExplainerCard
        badgeTitle="4 BAHAN UTAMA"
        subtitle="CUMA BUTUH INI AJA"
        enterFrame={10}
        top={270}
      >
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          <IngredientTile
            num="1"
            title="Tepung Beras"
            sub="200 gr, tekstur halus"
            iconBg="#e0f2fe"
            popFrame={66}
            icon={
              <svg width="56" height="56" viewBox="0 0 64 64">
                <path d="M12 34 C12 48 22 54 32 54 C42 54 52 48 52 34 Z" fill="#cbd5e1" stroke="#292524" strokeWidth="3" />
                <path d="M14 34 Q32 14 50 34 Z" fill="#ffffff" stroke="#292524" strokeWidth="3" />
              </svg>
            }
          />
          <IngredientTile
            num="2"
            title="Air Pandan"
            sub="Campur sampai lembap"
            iconBg="#dcfce7"
            popFrame={102}
            icon={
              <svg width="56" height="56" viewBox="0 0 64 64">
                <path d="M32 10 C22 24 16 34 16 42 C16 51 23 56 32 56 C41 56 48 51 48 42 C48 34 42 24 32 10 Z" fill="#22c55e" stroke="#292524" strokeWidth="3" />
                <ellipse cx="26" cy="40" rx="4" ry="7" fill="#bbf7d0" opacity="0.7" />
              </svg>
            }
          />
          <IngredientTile
            num="3"
            title="Gula Merah"
            sub="Sisir tipis biar lumer"
            iconBg="#ffedd5"
            popFrame={156}
            icon={
              <svg width="56" height="56" viewBox="0 0 64 64">
                <rect x="14" y="24" width="24" height="24" rx="5" fill="#9a3412" stroke="#292524" strokeWidth="3" />
                <rect x="28" y="16" width="22" height="22" rx="5" fill="#7c2d12" stroke="#292524" strokeWidth="3" />
              </svg>
            }
          />
          <IngredientTile
            num="4"
            title="Kelapa Parut"
            sub="Kukus + sedikit garam"
            iconBg="#fef9c3"
            popFrame={204}
            icon={
              <svg width="56" height="56" viewBox="0 0 64 64">
                <ellipse cx="32" cy="40" rx="22" ry="12" fill="#ffffff" stroke="#292524" strokeWidth="3" />
                <circle cx="25" cy="36" r="5" fill="#fef08a" />
                <circle cx="38" cy="35" r="4" fill="#fef08a" />
                <circle cx="32" cy="32" r="5" fill="#ffffff" />
              </svg>
            }
          />
        </div>
      </CreamExplainerCard>

      <FloatingCaptions
        name="Scene 2 Captions"
        from={SCENE.voDelayFrames}
        captions={SCENE.captions}
        highlightColor="#fbbf24"
      />

      <Audio name="Card Whoosh" from={8} src={staticFile("shared/sfx/sfx-whoosh.wav")} volume={0.45} />
      <Audio name="Pop Bahan 1" from={66} src={staticFile("shared/sfx/sfx-pop.wav")} volume={0.55} />
      <Audio name="Pop Bahan 2" from={102} src={staticFile("shared/sfx/sfx-pop.wav")} volume={0.55} />
      <Audio name="Pop Bahan 3" from={156} src={staticFile("shared/sfx/sfx-pop.wav")} volume={0.55} />
      <Audio name="Pop Bahan 4" from={204} src={staticFile("shared/sfx/sfx-pop.wav")} volume={0.55} />
      <Audio
        name="Voiceover Scene 2"
        from={SCENE.voDelayFrames}
        src={staticFile(SCENE.audioFile)}
        volume={1}
      />
    </>
  );
};

export const Scene02Bahan = Interactive.create({
  Component: Scene02BahanInner,
  layout: "absolute-fill",
});
