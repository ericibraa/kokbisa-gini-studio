import React from "react";
import { Audio } from "@remotion/media";
import {
  Interactive,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FloatingCaptions } from "../../../shared/components/FloatingCaptions";
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import {
  OfficeExtraCharacter3D,
  PakHendraCharacter3D,
} from "../../../shared/three/OfficeCharacters3D";
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import { MeetingRoomSet, OfficeRollingChair3D } from "../../../shared/three/sets/MeetingRoomSet3D";
import { getKar01SceneTiming, KAR01_SPEAKER_COLORS } from "../data";

const SCENE = getKar01SceneTiming("s1_hook");

const Scene01World3D: React.FC = () => {
  const { width, height, durationInFrames } = useVideoConfig();

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      camera={{ position: [0.5, 1.44, 1.25], fov: 44 }}
    >
      {/* Front-3/4 Close-Up slowly pushing gently toward proud Ijal in bright meeting room */}
      <CinematicCameraRig
        fromPosition={[0.58, 1.46, 1.66]}
        toPosition={[0.48, 1.44, 1.42]}
        fromTarget={[0.02, 1.2, -0.82]}
        toTarget={[0.0, 1.22, -0.82]}
        startFrame={0}
        endFrame={durationInFrames}
        easing="easeOut"
      />
      <ThreePointLighting3D
        mood="warm_bright"
        keyPosition={[-3.2, 4.9, 3.6]}
        rimPosition={[1.6, 3.4, -2.8]}
      />
      <MeetingRoomSet boardHighlight="EVALUASI Q3" />

      <OfficeRollingChair3D position={[0, 0, -0.82]} rotation={[0, 0, 0]} />
      <IjalCharacter3D
        position={[0, 0.08, -0.82]}
        rotation={[0, 0.14, 0]}
        expression="proud"
        pose="sitting_idle"
        mouthPreset="smile"
        showLanyard
      />

      {/* Pak Hendra & team subtly framing the meeting context */}
      <PakHendraCharacter3D
        position={[-0.78, 0, -0.58]}
        rotation={[0, 0.85, 0]}
        expression="warm_smile"
        pose="persuasive"
      />
      <OfficeRollingChair3D position={[0.98, 0, -0.88]} rotation={[0, -0.25, 0]} />
      <OfficeExtraCharacter3D
        position={[0.98, 0.08, -0.88]}
        rotation={[0, -0.25, 0]}
        shirtColor="#0f766e"
      />
    </StudioCanvas3D>
  );
};

const Scene01HookInner: React.FC = () => {
  const frame = useCurrentFrame();
  void frame;

  return (
    <>
      <div style={{ position: "absolute", inset: 0, backgroundColor: "#e5dfd3" }}>
        <Scene01World3D />
      </div>

      <FloatingCaptions
        name="KAR01 Scene 1 Captions"
        captions={SCENE.captions}
        from={SCENE.voDelayFrames}
        highlightColor="#fbbf24"
        showSpeakerLabel
        speakerColors={KAR01_SPEAKER_COLORS}
      />

      <Audio
        name="S1 Sparkle SFX"
        from={4}
        src={staticFile("episodes/kar01-pujian-mahal/sfx/sfx-sparkle.wav")}
        volume={0.34}
      />
      <Audio
        name="S1 Narator VO"
        from={SCENE.voDelayFrames}
        src={staticFile(SCENE.audioFile)}
      />
    </>
  );
};

export const Scene01Hook = Interactive.create({
  Component: Scene01HookInner,
  layout: "absolute-fill",
});
