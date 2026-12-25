import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FloatingCaptions } from "../../../shared/components/FloatingCaptions";
import { CinematicCameraRig, StudioCanvas3D, ThreePointLighting3D } from "../../../shared/three/StudioBase3D";
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import { LoleCharacter3D } from "../../../shared/three/OfficeCharacters3D";
import { OfficeDeskSet } from "../../../shared/three/sets/OfficeDeskSet3D";
import { HookBannerOverlay, PartBadgeHud } from "../Part2Overlays";
import {
  getKar02SceneTiming,
  getPhraseStartFrame,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  KAR02_EMPHASIS_PHRASES,
  KAR02_EMPHASIS_WORDS,
  KAR02_SPEAKER_COLORS,
} from "../data";

const SCENE = getKar02SceneTiming("s1_rekap");
const IJAL_TURN_START = SCENE.speakerTurns[1]?.startFrame ?? 368;
const DIPERAS_FRAME = getPhraseStartFrame(SCENE, "diperas") ?? 339;
const REACTION_START = 216;
const REACTION_END = 290;

const Scene01World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const loleMouth = getSceneMouthOpen(SCENE, "Lole", frame);
  const ijalMouth = getSceneMouthOpen(SCENE, "Ijal", frame);
  const loleTalking = isSpeakerTurnActive(SCENE, "Lole", frame);
  const ijalTalking = isSpeakerTurnActive(SCENE, "Ijal", frame);

  const inReactionCut = frame >= REACTION_START && frame < REACTION_END;
  const inPushShot = frame >= REACTION_END && frame < IJAL_TURN_START;
  const inIjalShot = frame >= IJAL_TURN_START;

  // Brief tense coolness only near Lole's punchline; keep opening bright & vivid while scrolling
  const tenseMix =
    frame < IJAL_TURN_START
      ? interpolate(frame, [DIPERAS_FRAME - 20, DIPERAS_FRAME + 8], [0, 0.48], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : interpolate(frame, [IJAL_TURN_START, IJAL_TURN_START + 16], [0.48, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  // Extra scroll-stopping opening key exposure (00:00..00:15)
  const hookLightBoost = interpolate(frame, [0, 320, 420], [0.85, 0.85, 0.3], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      camera={{ position: [0.28, 1.38, 2.02], fov: 44 }}
    >
      {!inReactionCut && !inPushShot && !inIjalShot && (
        <CinematicCameraRig
          fromPosition={[0.28, 1.38, 2.02]}
          toPosition={[0.10, 1.36, 1.84]}
          fromTarget={[-0.22, 1.18, 0.14]}
          toTarget={[-0.25, 1.18, 0.14]}
          startFrame={0}
          endFrame={REACTION_START - 1}
          easing="easeInOut"
        />
      )}
      {inReactionCut && (
        <CinematicCameraRig
          fromPosition={[0.14, 1.38, 2.08]}
          toPosition={[0.18, 1.36, 1.92]}
          fromTarget={[0.60, 1.18, 0.12]}
          toTarget={[0.64, 1.19, 0.12]}
          startFrame={REACTION_START}
          endFrame={REACTION_END - 1}
          easing="easeOut"
        />
      )}
      {inPushShot && (
        <CinematicCameraRig
          fromPosition={[0.10, 1.36, 1.84]}
          toPosition={[0.14, 1.35, 1.70]}
          fromTarget={[-0.25, 1.18, 0.14]}
          toTarget={[-0.20, 1.18, 0.14]}
          startFrame={REACTION_END}
          endFrame={IJAL_TURN_START - 1}
          easing="easeOut"
        />
      )}
      {inIjalShot && (
        <CinematicCameraRig
          fromPosition={[0.16, 1.42, 2.96]}
          toPosition={[0.18, 1.35, 1.78]}
          fromTarget={[0.18, 1.16, 0.13]}
          toTarget={[0.60, 1.20, 0.12]}
          startFrame={IJAL_TURN_START}
          endFrame={SCENE.durationInFrames}
          easing="easeOut"
        />
      )}

      <ThreePointLighting3D
        mood="office_day"
        tenseMix={tenseMix}
        keyPosition={[2.4, 4.5, 3.4]}
        rimPosition={[-1.2, 3.2, -1.8]}
      />

      {/* Bright crisp opening front key boost so first 15s pop while scrolling */}
      <directionalLight position={[1.1, 3.4, 3.6]} intensity={hookLightBoost} color="#fff7ed" />

      <OfficeDeskSet
        mood="office_day"
        overtimeLevel={0}
        tenseMix={tenseMix}
        loleChairPosition={[-0.3, 0, 0.14]}
        loleChairRotationY={0.62}
        ijalChairPosition={[0.66, 0, 0.12]}
        ijalChairRotationY={-0.6}
      />

      <LoleCharacter3D
        position={[-0.3, 0.08, 0.14]}
        rotation={[0, 0.62, 0]}
        torsoPitch={0.07}
        expression="whisper"
        pose="whisper_lean"
        mouthPreset={loleTalking ? "open_talk" : "neutral"}
        mouthOpen={loleMouth}
      />

      <IjalCharacter3D
        position={[0.66, 0.08, 0.12]}
        rotation={[0, -0.6, 0]}
        expression={inIjalShot ? "proud" : inReactionCut ? "shocked" : "curious"}
        pose="sitting_idle"
        mouthPreset={ijalTalking ? "open_talk" : inReactionCut ? "neutral" : "smile"}
        mouthOpen={inReactionCut ? 0 : ijalMouth}
        showLanyard
      />
    </StudioCanvas3D>
  );
};

export const Scene01Rekap: React.FC = () => {
  const frame = useCurrentFrame();
  const badgeOpacity = interpolate(frame, [0, 8, 120, 150], [1, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#dce4ef" }}>
      <Scene01World3D />
      <PartBadgeHud label="PART 2" opacity={badgeOpacity} />
      <HookBannerOverlay text="ALASAN MAS DIMAS RESIGN" endFrame={105} />

      <Audio
        name="VO Scene 1 Rekap"
        from={SCENE.voDelayFrames}
        src={staticFile(SCENE.audioFile)}
        volume={1.0}
      />

      <FloatingCaptions
        captions={SCENE.captions}
        from={SCENE.voDelayFrames}
        showSpeakerLabel
        hiddenSpeakers={["Narator"]}
        speakerColors={KAR02_SPEAKER_COLORS}
        highlightColor="#38bdf8"
        spokenColor="#e2e8f0"
        emphasisWords={KAR02_EMPHASIS_WORDS}
        emphasisPhrases={KAR02_EMPHASIS_PHRASES}
        emphasisPhraseColor="#fbbf24"
      />
    </AbsoluteFill>
  );
};
