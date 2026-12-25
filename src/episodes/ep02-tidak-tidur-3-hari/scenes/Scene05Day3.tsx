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
import {
  BedroomEnvironment3D,
  BedroomLighting3D,
  FloatingHallucinationShadows3D,
} from "../props3D";

const SCENE = getEp02SceneTiming("scene5");

const Scene5World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();

  const camX = -0.35 + Math.sin(frame * 0.035) * 0.35;
  const camZ = interpolate(frame, [0, durationInFrames], [2.15, 1.55], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lookShiftX = Math.sin(frame * 0.025) * 0.14;
  const headYaw = Math.sin(frame * 0.12) * 0.58;

  return (
    <ThreeCanvas
      width={width}
      height={height}
      camera={{ position: [camX, 1.62, camZ], fov: 46 }}
      shadows
    >
      <CameraRig position={[camX, 1.62, camZ]} target={[0.05 + lookShiftX, 1.05, -0.55]} />
      <BedroomLighting3D mood="hallucination" />
      <BedroomEnvironment3D mood="hallucination" clockText="72:00" />
      <FloatingHallucinationShadows3D />
      {/* Ijal stands startled beside his chair looking nervously around the room */}
      <IjalCharacter3D
        position={[0.08, 0.02, -0.35]}
        rotation={[0, -0.15, 0]}
        expression="shocked"
        pose={frame >= 225 ? "talking" : "idle"}
        headYaw={headYaw}
        isTalking={frame >= SCENE.voDelayFrames && frame < SCENE.durationInFrames - 18}
      />
    </ThreeCanvas>
  );
};

const Scene05Day3Inner: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <>
      <div style={{ position: "absolute", inset: 0, backgroundColor: "#120b24" }}>
        <Scene5World3D />
      </div>

      {frame < 224 ? (
        <TopPillBadge text="72 JAM: DUNIA KABUR" enterFrame={8} top={118} bgColor="#c084fc" />
      ) : (
        <TopPillBadge
          text="MULAI HALUSINASI!"
          enterFrame={224}
          top={118}
          bgColor="#fb7185"
        />
      )}

      <FloatingCaptions
        name="Ep02 Scene 5 Captions"
        from={SCENE.voDelayFrames}
        captions={SCENE.captions}
        highlightColor="#fbbf24"
      />

      <Audio
        name="Midnight Eerie Drone"
        from={0}
        durationInFrames={SCENE.durationInFrames}
        loop
        src={staticFile("episodes/ep02-tidak-tidur-3-hari/sfx/sfx-eerie-drone.wav")}
        volume={0.42}
      />
      <Audio
        name="Hallucination Drop"
        from={226}
        src={staticFile("episodes/ep02-tidak-tidur-3-hari/sfx/sfx-glitch-drop.wav")}
        volume={0.55}
      />
      <Audio
        name="Voiceover Ep02 Scene 5"
        from={SCENE.voDelayFrames}
        src={staticFile(SCENE.audioFile)}
        volume={1}
      />
    </>
  );
};

export const Scene05Day3 = Interactive.create({
  Component: Scene05Day3Inner,
  layout: "absolute-fill",
});
