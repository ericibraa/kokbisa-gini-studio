import React from "react";
import { Audio } from "@remotion/media";
import { ThreeCanvas } from "@remotion/three";
import {
  Interactive,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { TopPillBadge } from "../../../shared/components/CreamExplainerCard";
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

const SCENE = getEp01SceneTiming("scene1");

const Scene1World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();

  const camZ = interpolate(frame, [0, durationInFrames], [5.8, 4.9], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const camX = Math.sin(frame * 0.025) * 0.2;
  const handY = interpolate(frame, [45, 95, 160], [0.18, 0.45, 0.35], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const whistleActive = frame < 95 || (frame >= 245 && frame < 290);

  return (
    <ThreeCanvas
      width={width}
      height={height}
      camera={{ position: [camX, 2.35, camZ], fov: 42 }}
      shadows
    >
      <CameraRig position={[camX, 2.35, camZ]} target={[0, 1.12, -0.35]} />
      <CozyLighting warmNight />
      <CozyRoomBackdrop3D warmNight />
      <SteamerPot3D position={[0, 0.1, -0.35]} showWhistle={whistleActive} />
      <BambooTube3D position={[0, 1.88, -0.35]} fillProgress={0.95} scale={0.95} />
      <PovArmHand3D position={[0.78, handY + 0.1, 1.35]} rotation={[0.1, 0.2, 0]} />
    </ThreeCanvas>
  );
};

const Scene01HookInner: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <>
      <div style={{ position: "absolute", inset: 0, backgroundColor: "#1b1726" }}>
        <Scene1World3D />
      </div>

      {frame < 155 ? (
        <TopPillBadge text="RAHASIA KUE PUTU" enterFrame={12} top={128} />
      ) : (
        <TopPillBadge text="SIMPEL BANGET!" enterFrame={158} top={128} bgColor="#fde047" />
      )}

      <FloatingCaptions
        name="Scene 1 Captions"
        from={SCENE.voDelayFrames}
        captions={SCENE.captions}
        highlightColor="#fbbf24"
      />

      <Audio
        name="Putu Cart Whistle Hook"
        from={0}
        durationInFrames={82}
        src={staticFile("episodes/ep01-kue-putu/sfx/sfx-putu-whistle.wav")}
        volume={0.78}
      />
      <Audio
        name="Steamer Ambient Hiss"
        from={0}
        durationInFrames={SCENE.durationInFrames}
        src={staticFile("episodes/ep01-kue-putu/sfx/sfx-steam-hiss.wav")}
        volume={0.18}
      />
      <Audio
        name="Voiceover Scene 1"
        from={SCENE.voDelayFrames}
        src={staticFile(SCENE.audioFile)}
        volume={1}
      />
    </>
  );
};

export const Scene01Hook = Interactive.create({
  Component: Scene01HookInner,
  layout: "absolute-fill",
});
