import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FloatingCaptions } from "../../../shared/components/FloatingCaptions";
import { CinematicCameraRig, StudioCanvas3D, ThreePointLighting3D } from "../../../shared/three/StudioBase3D";
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import {
  LoleCharacter3D,
  PakHendraCharacter3D,
  RakaCharacter3D,
} from "../../../shared/three/OfficeCharacters3D";
import { OfficeDeskSet } from "../../../shared/three/sets/OfficeDeskSet3D";
import { Part3ClockHud } from "../Part3Overlays";
import {
  getKar03SceneTiming,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  KAR03_EMPHASIS_PHRASES,
  KAR03_EMPHASIS_WORDS,
  KAR03_SPEAKER_COLORS,
} from "../data";

const SCENE = getKar03SceneTiming("s3_sindiran");
const LOLE_END = SCENE.speakerTurns[0]?.endFrame ?? 100;
const HENDRA_START = SCENE.speakerTurns[1]?.startFrame ?? 114;
const HENDRA_END = SCENE.speakerTurns[1]?.endFrame ?? 265;
const IJAL_START = SCENE.speakerTurns[2]?.startFrame ?? 275;
const IJAL_END = SCENE.speakerTurns[2]?.endFrame ?? 430;

const Scene03World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const loleMouth = getSceneMouthOpen(SCENE, "Lole", frame);
  const hendraMouth = getSceneMouthOpen(SCENE, "Pak Hendra", frame);
  const ijalMouth = getSceneMouthOpen(SCENE, "Ijal", frame);

  const loleTalking = isSpeakerTurnActive(SCENE, "Lole", frame);
  const hendraTalking = isSpeakerTurnActive(SCENE, "Pak Hendra", frame);
  const ijalTalking = isSpeakerTurnActive(SCENE, "Ijal", frame);

  const inLole = frame < LOLE_END + 10;
  const inHendra = frame >= LOLE_END + 10 && frame < IJAL_START - 4;
  const inIjalJab = frame >= IJAL_START - 4 && frame < IJAL_END + 6;
  const inReactHendra = frame >= IJAL_END + 6 && frame < IJAL_END + 34;
  const inReactLole = frame >= IJAL_END + 34;

  const walkHendra = interpolate(frame, [LOLE_END - 8, HENDRA_START + 12], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const hendraX = interpolate(walkHendra, [0, 1], [-1.75, -0.32]);
  const hendraZ = interpolate(walkHendra, [0, 1], [0.58, 0.42]);

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      camera={{ position: [-0.92, 1.36, 1.88], fov: 46 }}
    >
      {inLole && (
        <CinematicCameraRig
          fromPosition={[-0.92, 1.36, 1.88]}
          toPosition={[-0.98, 1.35, 1.76]}
          fromTarget={[-1.22, 1.18, 0.14]}
          toTarget={[-1.22, 1.18, 0.14]}
          startFrame={0}
          endFrame={LOLE_END + 9}
          easing="easeOut"
        />
      )}
      {inHendra && (
        <CinematicCameraRig
          fromPosition={[0.24, 1.52, 3.88]}
          toPosition={[0.2, 1.5, 3.68]}
          fromTarget={[0.22, 1.16, 0.16]}
          toTarget={[0.22, 1.16, 0.16]}
          startFrame={LOLE_END + 10}
          endFrame={IJAL_START - 5}
          easing="easeOut"
        />
      )}
      {inIjalJab && (
        <CinematicCameraRig
          fromPosition={[0.26, 1.36, 2.02]}
          toPosition={[0.3, 1.35, 1.86]}
          fromTarget={[0.78, 1.18, 0.12]}
          toTarget={[0.78, 1.18, 0.12]}
          startFrame={IJAL_START - 4}
          endFrame={IJAL_END + 5}
          easing="easeOut"
        />
      )}
      {inReactHendra && (
        <CinematicCameraRig
          fromPosition={[0.1, 1.56, 4.32]}
          toPosition={[0.08, 1.54, 4.12]}
          fromTarget={[0.18, 1.16, 0.14]}
          toTarget={[0.18, 1.16, 0.14]}
          startFrame={IJAL_END + 6}
          endFrame={IJAL_END + 33}
          easing="easeOut"
        />
      )}
      {inReactLole && (
        <CinematicCameraRig
          fromPosition={[-0.92, 1.36, 1.92]}
          toPosition={[-0.98, 1.35, 1.8]}
          fromTarget={[-1.22, 1.18, 0.14]}
          toTarget={[-1.22, 1.18, 0.14]}
          startFrame={IJAL_END + 34}
          endFrame={SCENE.durationInFrames}
          easing="easeOut"
        />
      )}

      <ThreePointLighting3D
        mood="morning_bright"
        keyPosition={[2.5, 5.0, 3.6]}
        rimPosition={[-1.4, 3.4, -2.0]}
      />

      <OfficeDeskSet
        mood="morning_bright"
        overtimeLevel={0}
        loleChairPosition={[-1.22, 0, 0.14]}
        loleChairRotationY={0.48}
        ijalChairPosition={[0.82, 0, 0.12]}
        ijalChairRotationY={-0.46}
      />

      <LoleCharacter3D
        position={[-1.22, 0.08, 0.14]}
        rotation={[0, 0.48, 0]}
        expression="relaxed"
        pose="sitting_coffee"
        mouthPreset={loleTalking ? "open_talk" : "smile"}
        mouthOpen={loleMouth}
      />

      {frame >= LOLE_END - 8 && (
        <PakHendraCharacter3D
          position={[hendraX, 0, hendraZ]}
          rotation={[0, 0.56, 0]}
          expression={frame >= IJAL_END ? "neutral" : "persuasive"}
          pose={
            frame < HENDRA_START + 12
              ? "walking"
              : frame <= HENDRA_END + 6
                ? "hands_hips"
                : "idle"
          }
          mouthPreset={hendraTalking ? "open_talk" : "neutral"}
          mouthOpen={hendraMouth}
        />
      )}

      {/* Raka silently standing back-right clearly separated from Pak Hendra & Ijal */}
      {inReactHendra && (
        <RakaCharacter3D
          position={[0.24, 0, 0.06]}
          rotation={[0, -0.35, 0]}
          expression="neutral"
          pose="idle"
          headPitch={0.14}
          headYaw={0.38}
        />
      )}

      <IjalCharacter3D
        position={[0.82, 0.08, 0.12]}
        rotation={[0, -0.46, 0]}
        expression="proud"
        pose="sitting_idle"
        mouthPreset={ijalTalking ? "open_talk" : "smile"}
        mouthOpen={ijalMouth}
        showLanyard
      />
    </StudioCanvas3D>
  );
};

export const Scene03Sindiran: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#f8fafc" }}>
      <Scene03World3D />
      <Part3ClockHud mainText="09:05" subLabel="ESOK PAGI" accentColor="#fbbf24" />

      <Audio
        name="VO Scene 3 Sindiran"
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
        highlightColor="#fbbf24"
        spokenColor="#f8fafc"
        emphasisWords={KAR03_EMPHASIS_WORDS}
        emphasisPhrases={KAR03_EMPHASIS_PHRASES}
        emphasisPhraseColor="#fbbf24"
      />
    </AbsoluteFill>
  );
};
