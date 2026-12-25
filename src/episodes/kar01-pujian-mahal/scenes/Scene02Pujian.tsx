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
  LoleCharacter3D,
  OfficeExtraCharacter3D,
  PakHendraCharacter3D,
} from "../../../shared/three/OfficeCharacters3D";
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import { MeetingRoomSet, OfficeRollingChair3D } from "../../../shared/three/sets/MeetingRoomSet3D";
import {
  getKar01SceneTiming,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  KAR01_SPEAKER_COLORS,
} from "../data";

const SCENE = getKar01SceneTiming("s2_pujian");

const Scene02World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();

  const hendraMouth = getSceneMouthOpen(SCENE, "Pak Hendra", frame);
  const ijalMouth = getSceneMouthOpen(SCENE, "Ijal", frame);
  const hendraActive = isSpeakerTurnActive(SCENE, "Pak Hendra", frame);
  const ijalActive = isSpeakerTurnActive(SCENE, "Ijal", frame);

  // Camera Switch at frame 175 (~5.8s): MediumWide 2-shot -> Close-Up reaction on blushing Ijal
  const isCloseCut = frame >= 175;
  const isPatting = frame >= 45 && frame <= 145;
  const teamClap = frame >= 60 && frame <= 185;

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      camera={{ position: [0.35, 1.56, 2.38], fov: 44 }}
    >
      {isCloseCut ? (
        <CinematicCameraRig
          fromPosition={[-0.62, 1.44, 1.38]}
          toPosition={[-0.54, 1.42, 1.24]}
          fromTarget={[0.04, 1.2, -0.82]}
          toTarget={[0.02, 1.2, -0.82]}
          startFrame={175}
          endFrame={durationInFrames}
          easing="easeOut"
        />
      ) : (
        <CinematicCameraRig
          fromPosition={[0.35, 1.56, 2.62]}
          toPosition={[0.22, 1.52, 2.32]}
          fromTarget={[0.28, 1.18, -0.78]}
          toTarget={[0.28, 1.18, -0.78]}
          startFrame={0}
          endFrame={174}
          easing="easeInOut"
        />
      )}

      <ThreePointLighting3D
        mood="warm_bright"
        keyPosition={[-3.2, 4.9, 3.6]}
        rimPosition={[1.6, 3.4, -2.8]}
      />
      <MeetingRoomSet boardHighlight="EVALUASI Q3" />

      {/* Ijal seated at conference table */}
      <OfficeRollingChair3D position={[0, 0, -0.82]} rotation={[0, 0, 0]} />
      <IjalCharacter3D
        position={[0, 0.08, -0.82]}
        rotation={[0, ijalActive ? 0.12 : 0.24, 0]}
        headYaw={isPatting ? 0.22 : 0}
        expression={ijalActive || frame >= 165 ? "shy" : "proud"}
        pose="sitting_idle"
        mouthPreset="smile"
        mouthOpen={ijalMouth}
        showLanyard
      />

      {/* Pak Hendra standing cleanly beside Ijal (zero cheek collision) reaching left hand to shoulder */}
      <PakHendraCharacter3D
        position={[0.68, 0, -0.78]}
        rotation={[0, -0.62, 0]}
        expression="warm_smile"
        pose={isPatting ? "pat_shoulder" : hendraActive ? "persuasive" : "hands_hips"}
        mouthPreset="smile"
        mouthOpen={hendraMouth}
      />

      {/* Background Colleagues + Lole pushed well clear of foreground camera paths */}
      <OfficeRollingChair3D position={[-0.98, 0, -0.88]} rotation={[0, 0.32, 0]} />
      <LoleCharacter3D
        position={[-0.98, 0.08, -0.88]}
        rotation={[0, 0.32, 0]}
        expression="flat"
        pose="sitting_coffee"
      />
      <OfficeRollingChair3D position={[-1.18, 0, 0.22]} rotation={[0, Math.PI - 0.65, 0]} />
      <OfficeExtraCharacter3D
        position={[-1.18, 0.08, 0.22]}
        rotation={[0, Math.PI - 0.65, 0]}
        isClapping={teamClap}
        shirtColor="#0f766e"
      />
      <OfficeRollingChair3D position={[1.05, 0, 0.35]} rotation={[0, Math.PI + 0.55, 0]} />
      <OfficeExtraCharacter3D
        position={[1.05, 0.08, 0.35]}
        rotation={[0, Math.PI + 0.55, 0]}
        isClapping={teamClap}
        shirtColor="#475569"
        idleSeed={55}
      />
    </StudioCanvas3D>
  );
};

const Scene02PujianInner: React.FC = () => {
  return (
    <>
      <div style={{ position: "absolute", inset: 0, backgroundColor: "#e5dfd3" }}>
        <Scene02World3D />
      </div>

      <FloatingCaptions
        name="KAR01 Scene 2 Captions"
        captions={SCENE.captions}
        from={SCENE.voDelayFrames}
        highlightColor="#fbbf24"
        showSpeakerLabel
        speakerColors={KAR01_SPEAKER_COLORS}
      />

      {/* Polite team applause after Pak Hendra asks to appreciate Ijal */}
      <Audio
        name="S2 Office Applause"
        from={62}
        src={staticFile("episodes/kar01-pujian-mahal/sfx/sfx-applause.wav")}
        volume={0.28}
      />
      <Audio
        name="S2 Multi-Voice Dialogue"
        from={SCENE.voDelayFrames}
        src={staticFile(SCENE.audioFile)}
      />
    </>
  );
};

export const Scene02Pujian = Interactive.create({
  Component: Scene02PujianInner,
  layout: "absolute-fill",
});
