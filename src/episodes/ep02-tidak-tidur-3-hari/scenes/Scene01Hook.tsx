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
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import { CameraRig } from "../../../shared/three/StudioBase3D";
import { getEp02SceneTiming } from "../data";
import { BedroomEnvironment3D, BedroomLighting3D } from "../props3D";

const SCENE = getEp02SceneTiming("scene1");

const Scene1World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();

  // Cinematic camera cut: pulled-back OTS (f=0..112) -> crisp centered front-3/4 bedroom view (f=112..428)
  const isOts = frame < 112;
  const camX = isOts
    ? interpolate(frame, [0, 112], [-0.45, -0.25], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
    : interpolate(frame, [112, durationInFrames], [2.25, 1.95], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
  const camY = isOts ? 1.72 : 1.56;
  const camZ = isOts
    ? interpolate(frame, [0, 112], [0.85, 0.6], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
    : interpolate(frame, [112, durationInFrames], [1.95, 1.65], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
  const targetX = isOts ? 0.98 : 0.96;

  const expression =
    frame >= 295 ? "shocked" : frame >= 185 ? "sleepy" : "curious";
  const torsoPitch = interpolate(frame, [175, 275, 295, 310], [0.08, 0.22, 0.22, 0.04], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const isTalking = frame >= SCENE.voDelayFrames && frame < SCENE.durationInFrames - 18;

  return (
    <ThreeCanvas
      width={width}
      height={height}
      camera={{ position: [camX, camY, camZ], fov: 46 }}
      shadows
    >
      <CameraRig position={[camX, camY, camZ]} target={[targetX, 0.98, -0.35]} />
      <BedroomLighting3D mood="midnight" />
      <BedroomEnvironment3D
        mood="midnight"
        clockText={frame >= 295 ? "24:00" : "03:00"}
      />
      <IjalCharacter3D
        position={[0.75, 0.08, -0.35]}
        rotation={[0, Math.PI / 2, 0]}
        expression={expression}
        pose="sitting_typing"
        torsoPitch={torsoPitch}
        isTalking={isTalking}
      />
    </ThreeCanvas>
  );
};

const Scene01HookInner: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <>
      <div style={{ position: "absolute", inset: 0, backgroundColor: "#0d1224" }}>
        <Scene1World3D />
      </div>

      {frame < 292 ? (
        <TopPillBadge text="GAK TIDUR 3 HARI?" enterFrame={8} top={115} />
      ) : (
        <TopPillBadge
          text="OTAK MULAI ANEH!"
          enterFrame={292}
          top={115}
          bgColor="#fb923c"
        />
      )}

      <FloatingCaptions
        name="Ep02 Scene 1 Captions"
        from={SCENE.voDelayFrames}
        captions={SCENE.captions}
        highlightColor="#fbbf24"
      />

      <Audio
        name="Laptop Typing Foley"
        from={0}
        durationInFrames={275}
        loop
        src={staticFile("episodes/ep02-tidak-tidur-3-hari/sfx/sfx-typing.wav")}
        volume={0.28}
      />
      <Audio
        name="Clock Tick Ambient"
        from={0}
        durationInFrames={SCENE.durationInFrames}
        loop
        src={staticFile("episodes/ep02-tidak-tidur-3-hari/sfx/sfx-clock-tick.wav")}
        volume={0.22}
      />
      <Audio name="Pop 24h Shift" from={292} src={staticFile("shared/sfx/sfx-pop.wav")} volume={0.55} />
      <Audio
        name="Voiceover Ep02 Scene 1"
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
