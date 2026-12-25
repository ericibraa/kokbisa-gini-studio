import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FloatingCaptions } from "../../../shared/components/FloatingCaptions";
import { CinematicCameraRig, StudioCanvas3D, ThreePointLighting3D } from "../../../shared/three/StudioBase3D";
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import {
  DirekturBackCharacter3D,
  PakHendraCharacter3D,
  RakaCharacter3D,
} from "../../../shared/three/OfficeCharacters3D";
import { MeetingRoomSet, OfficeRollingChair3D } from "../../../shared/three/sets/MeetingRoomSet3D";
import { EmailDetailOverlay, FileVersionHistoryOverlay } from "../Part3Overlays";
import {
  getKar03SceneTiming,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  KAR03_EMPHASIS_PHRASES,
  KAR03_EMPHASIS_WORDS,
  KAR03_SPEAKER_COLORS,
} from "../data";

const SCENE = getKar03SceneTiming("s4_bukti");
const DIR_END = SCENE.speakerTurns[0]?.endFrame ?? 175;
const HENDRA_START = SCENE.speakerTurns[1]?.startFrame ?? 185;
const HENDRA_END = SCENE.speakerTurns[1]?.endFrame ?? 345;
const IJAL_START = SCENE.speakerTurns[2]?.startFrame ?? 355;
const IJAL_END = SCENE.speakerTurns[2]?.endFrame ?? 540;

const EMAIL_ENTER = Math.min(IJAL_END - 65, IJAL_START + 80);
const HISTORY_ENTER = IJAL_END + 14;
const HISTORY_RED_HIGHLIGHT = HISTORY_ENTER + 14;

const Scene04World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const hendraMouth = getSceneMouthOpen(SCENE, "Pak Hendra", frame);
  const ijalMouth = getSceneMouthOpen(SCENE, "Ijal", frame);

  const dirTalking = isSpeakerTurnActive(SCENE, "Direktur", frame);
  const hendraTalking = isSpeakerTurnActive(SCENE, "Pak Hendra", frame);
  const ijalTalking = isSpeakerTurnActive(SCENE, "Ijal", frame);

  const inWideOts = frame < HENDRA_START - 4;
  const inHendraShot = frame >= HENDRA_START - 4 && frame < IJAL_START - 4;
  const inIjalShot = frame >= IJAL_START - 4 && frame < HISTORY_ENTER;
  const inRakaPanic = frame >= HISTORY_ENTER;

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      camera={{ position: [0.58, 1.82, 3.28], fov: 46 }}
    >
      {inWideOts && (
        <CinematicCameraRig
          fromPosition={[0.58, 1.82, 3.28]}
          toPosition={[0.52, 1.8, 3.08]}
          fromTarget={[0.0, 1.36, -1.35]}
          toTarget={[0.0, 1.36, -1.35]}
          startFrame={0}
          endFrame={Math.max(1, DIR_END + 6)}
          easing="easeOut"
        />
      )}
      {inHendraShot && (
        <CinematicCameraRig
          fromPosition={[-0.78, 1.4, 0.78]}
          toPosition={[-0.84, 1.38, 0.65]}
          fromTarget={[-0.92, 1.2, -1.18]}
          toTarget={[-0.92, 1.2, -1.18]}
          startFrame={HENDRA_START - 4}
          endFrame={IJAL_START - 5}
          easing="easeOut"
        />
      )}
      {inIjalShot && (
        <CinematicCameraRig
          fromPosition={[0.52, 1.38, 0.68]}
          toPosition={[0.56, 1.35, 0.56]}
          fromTarget={[0.88, 1.18, -1.18]}
          toTarget={[0.88, 1.18, -1.18]}
          startFrame={IJAL_START - 4}
          endFrame={HISTORY_ENTER - 1}
          easing="easeOut"
        />
      )}
      {inRakaPanic && (
        <CinematicCameraRig
          fromPosition={[0.14, 1.46, 0.34]}
          toPosition={[0.1, 1.44, 0.18]}
          fromTarget={[-0.1, 1.12, -1.24]}
          toTarget={[-0.1, 1.12, -1.24]}
          startFrame={HISTORY_ENTER}
          endFrame={SCENE.durationInFrames}
          easing="easeOut"
        />
      )}

      <ThreePointLighting3D
        mood="day_neutral"
        tenseMix={frame >= HISTORY_ENTER ? 0.52 : 0.22}
        keyPosition={[2.4, 4.8, 3.4]}
        rimPosition={[-1.6, 3.4, -2.4]}
      />

      <MeetingRoomSet boardHighlight="DATA ERROR!" boardVariant="error_red" />

      {/* Direktur Silhouette angled from Front-Left OTS without occluding board/team */}
      <OfficeRollingChair3D position={[-0.64, 0, 0.68]} rotation={[0, Math.PI - 0.24, 0]} />
      <DirekturBackCharacter3D
        position={[-0.64, 0.08, 0.68]}
        rotation={[0, Math.PI - 0.24, 0]}
        isTalking={dirTalking}
      />

      {/* Pak Hendra, Raka, and Ijal along far side of Conference Table */}
      <OfficeRollingChair3D position={[-0.95, 0, -1.18]} rotation={[0, 0.24, 0]} />
      <PakHendraCharacter3D
        position={[-0.95, 0.08, -1.18]}
        rotation={[0, 0.24, 0]}
        expression="neutral"
        pose={frame <= HENDRA_END + 10 ? "persuasive" : "idle"}
        mouthPreset={hendraTalking ? "open_talk" : "neutral"}
        mouthOpen={hendraMouth}
      />

      <OfficeRollingChair3D position={[-0.1, 0, -1.24]} rotation={[0, 0.02, 0]} />
      <RakaCharacter3D
        position={[-0.1, 0.08, -1.24]}
        rotation={[0, 0.02, 0]}
        expression="neutral"
        pose="idle"
        mouthPreset="neutral"
        headPitch={frame >= HISTORY_RED_HIGHLIGHT ? 0.14 : 0}
      />

      <OfficeRollingChair3D position={[0.88, 0, -1.18]} rotation={[0, -0.28, 0]} />
      <IjalCharacter3D
        position={[0.88, 0.08, -1.18]}
        rotation={[0, -0.28, 0]}
        expression="proud"
        pose="sitting_idle"
        mouthPreset={ijalTalking ? "open_talk" : "neutral"}
        mouthOpen={ijalMouth}
        showLanyard
      />
    </StudioCanvas3D>
  );
};

export const Scene04Bukti: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#cbd5e1" }}>
      <Scene04World3D />

      <EmailDetailOverlay enterFrame={EMAIL_ENTER} exitFrame={HISTORY_ENTER} />
      <FileVersionHistoryOverlay
        enterFrame={HISTORY_ENTER}
        highlightFrame={HISTORY_RED_HIGHLIGHT}
        exitFrame={SCENE.durationInFrames + 10}
      />

      <Audio
        name="SFX Evidence Stamp"
        from={HISTORY_RED_HIGHLIGHT}
        src={staticFile("episodes/kar03-berhenti-rajin/sfx/sfx-evidence-hit.wav")}
        volume={0.78}
      />

      <Audio
        name="VO Scene 4 Bukti"
        from={SCENE.voDelayFrames}
        src={staticFile(SCENE.audioFile)}
        volume={1.0}
      />

      <FloatingCaptions
        captions={SCENE.captions}
        from={SCENE.voDelayFrames}
        showSpeakerLabel
        hiddenSpeakers={["Narator"]}
        speakerColors={KAR03_SPEAKER_COLORS}
        highlightColor="#f87171"
        spokenColor="#f8fafc"
        emphasisWords={KAR03_EMPHASIS_WORDS}
        emphasisPhrases={KAR03_EMPHASIS_PHRASES}
        emphasisPhraseColor="#fbbf24"
      />
    </AbsoluteFill>
  );
};
