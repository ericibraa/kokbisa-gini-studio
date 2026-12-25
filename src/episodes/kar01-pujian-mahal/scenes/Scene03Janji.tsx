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
import { PakHendraCharacter3D } from "../../../shared/three/OfficeCharacters3D";
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import { MeetingRoomSet, OfficeRollingChair3D } from "../../../shared/three/sets/MeetingRoomSet3D";
import {
  getKar01SceneTiming,
  getKeywordStartFrame,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  KAR01_SPEAKER_COLORS,
} from "../data";

const SCENE = getKar01SceneTiming("s3_janji");
const DING_FRAME = getKeywordStartFrame(SCENE, "evaluasi", 234);

const Scene03World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();

  const hendraMouth = getSceneMouthOpen(SCENE, "Pak Hendra", frame);
  const ijalMouth = getSceneMouthOpen(SCENE, "Ijal", frame);
  const ijalActive = isSpeakerTurnActive(SCENE, "Ijal", frame);

  // Beat 1: OTS from beside Ijal looking at persuasive Pak Hendra
  // Beat 2 (after "evaluasi", f >= 246): Medium Close-Up on eager nodding Ijal
  const isIjalCut = frame >= 246;
  const eagerNod = isIjalCut ? Math.abs(Math.sin((frame - 246) * 0.24)) * 0.12 : 0;

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      camera={{ position: [-0.36, 1.46, -0.05], fov: 44 }}
    >
      {isIjalCut ? (
        <CinematicCameraRig
          fromPosition={[0.48, 1.44, 1.38]}
          toPosition={[0.38, 1.42, 1.2]}
          fromTarget={[0.02, 1.2, -0.82]}
          toTarget={[0.0, 1.2, -0.82]}
          startFrame={246}
          endFrame={durationInFrames}
          easing="easeOut"
        />
      ) : (
        <CinematicCameraRig
          fromPosition={[-0.78, 1.66, 0.88]}
          toPosition={[-0.68, 1.62, 0.68]}
          fromTarget={[0.42, 1.36, -1.25]}
          toTarget={[0.44, 1.36, -1.25]}
          startFrame={0}
          endFrame={245}
          easing="easeInOut"
        />
      )}

      <ThreePointLighting3D
        mood="warm_bright"
        keyPosition={[-3.2, 4.9, 3.6]}
        rimPosition={[1.6, 3.4, -2.8]}
      />
      <MeetingRoomSet boardHighlight="EVALUASI Q3" />

      <OfficeRollingChair3D position={[0, 0, -0.82]} rotation={[0, 0, 0]} />
      <IjalCharacter3D
        position={[0, 0.08, -0.82]}
        rotation={[0, isIjalCut ? 0.14 : 0.48, 0]}
        headPitch={eagerNod}
        expression={ijalActive || frame >= 225 ? "proud" : "curious"}
        pose="sitting_idle"
        mouthPreset="smile"
        mouthOpen={ijalMouth}
        showLanyard
      />

      {/* Pak Hendra standing clear center-right in OTS view beneath board */}
      <PakHendraCharacter3D
        position={[0.62, 0, -1.34]}
        rotation={[0, -0.48, 0]}
        expression="persuasive"
        pose="persuasive"
        mouthPreset="open_talk"
        mouthOpen={hendraMouth}
      />
    </StudioCanvas3D>
  );
};

const Scene03JanjiInner: React.FC = () => {
  return (
    <>
      <div style={{ position: "absolute", inset: 0, backgroundColor: "#e5dfd3" }}>
        <Scene03World3D />
      </div>

      {/* Special Highlight on "evaluasi" per PRD */}
      <FloatingCaptions
        name="KAR01 Scene 3 Captions"
        captions={SCENE.captions}
        from={SCENE.voDelayFrames}
        highlightColor="#fef9c3"
        spokenColor="#fef9c3"
        emphasisWords={{ evaluasi: "#fbbf24" }}
        showSpeakerLabel
        speakerColors={KAR01_SPEAKER_COLORS}
      />

      {/* Pointed Ding! SFX exactly on keyword "evaluasi" */}
      <Audio
        name="S3 Evaluasi Ding SFX"
        from={DING_FRAME}
        src={staticFile("episodes/kar01-pujian-mahal/sfx/sfx-ding.wav")}
        volume={0.55}
      />
      <Audio
        name="S3 Multi-Voice Dialogue"
        from={SCENE.voDelayFrames}
        src={staticFile(SCENE.audioFile)}
      />
    </>
  );
};

export const Scene03Janji = Interactive.create({
  Component: Scene03JanjiInner,
  layout: "absolute-fill",
});
