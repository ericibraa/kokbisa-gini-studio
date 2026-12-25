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
import {
  DirekturBackCharacter3D,
  LoleCharacter3D,
  PakHendraCharacter3D,
  RakaCharacter3D,
} from "../../../shared/three/OfficeCharacters3D";
import { MeetingRoomSet, OfficeRollingChair3D } from "../../../shared/three/sets/MeetingRoomSet3D";
import {
  getKar03SceneTiming,
  isSpeakerTurnActive,
  KAR03_EMPHASIS_PHRASES,
  KAR03_EMPHASIS_WORDS,
  KAR03_SPEAKER_COLORS,
} from "../data";

const SCENE = getKar03SceneTiming("s5_sistem");
const D1_START = SCENE.speakerTurns[1]?.startFrame ?? 295;
const D1_END = SCENE.speakerTurns[1]?.endFrame ?? 375;
const NARATOR_START = SCENE.speakerTurns[2]?.startFrame ?? 452;

// Exported so Video.tsx stops BGM 4 cold on "sama Om kamu."
export const S5_OM_KAMU_DROP_FRAME = D1_END;

const Scene05World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const dirTalking = isSpeakerTurnActive(SCENE, "Direktur", frame);

  // Rapid quiet reaction beats right after Direktur drops "sama Om kamu."
  const r1Start = D1_END;
  const r2Start = D1_END + 14;
  const r3Start = D1_END + 28;
  const r4Start = D1_END + 42;

  const isQuoteShot = frame >= NARATOR_START;
  const inSilenceReactions = frame >= r1Start && frame < NARATOR_START;

  const shotTarget = (() => {
    if (frame < D1_START) {
      return {
        fromPos: [0.58, 1.82, 3.24] as [number, number, number],
        toPos: [0.52, 1.8, 3.04] as [number, number, number],
        fromTgt: [0.0, 1.36, -1.35] as [number, number, number],
        toTgt: [0.0, 1.36, -1.35] as [number, number, number],
        s: 0,
        e: D1_START - 1,
      };
    }
    if (frame < r1Start) {
      return {
        fromPos: [1.22, 1.62, 1.48] as [number, number, number],
        toPos: [1.12, 1.58, 1.36] as [number, number, number],
        fromTgt: [-0.36, 1.24, -0.82] as [number, number, number],
        toTgt: [-0.36, 1.24, -0.82] as [number, number, number],
        s: D1_START,
        e: r1Start - 1,
      };
    }
    if (frame < r2Start) {
      // Cut to Ijal slightly surprised
      return {
        fromPos: [0.5, 1.38, 0.62] as [number, number, number],
        toPos: [0.54, 1.36, 0.54] as [number, number, number],
        fromTgt: [0.88, 1.2, -1.18] as [number, number, number],
        toTgt: [0.88, 1.2, -1.18] as [number, number, number],
        s: r1Start,
        e: r2Start - 1,
      };
    }
    if (frame < r3Start) {
      // Cut to Pak Hendra subtly relieved / unbothered
      return {
        fromPos: [-0.74, 1.38, 0.66] as [number, number, number],
        toPos: [-0.78, 1.36, 0.58] as [number, number, number],
        fromTgt: [-0.95, 1.2, -1.18] as [number, number, number],
        toTgt: [-0.95, 1.2, -1.18] as [number, number, number],
        s: r2Start,
        e: r3Start - 1,
      };
    }
    if (frame < r4Start) {
      // Cut to Raka awkwardly relieved
      return {
        fromPos: [-0.08, 1.38, 0.58] as [number, number, number],
        toPos: [-0.08, 1.36, 0.5] as [number, number, number],
        fromTgt: [-0.1, 1.2, -1.24] as [number, number, number],
        toTgt: [-0.1, 1.2, -1.24] as [number, number, number],
        s: r3Start,
        e: r4Start - 1,
      };
    }
    if (inSilenceReactions) {
      // Cut to Lole quietly understanding from side chair
      return {
        fromPos: [-1.42, 1.38, 0.85] as [number, number, number],
        toPos: [-1.46, 1.36, 0.78] as [number, number, number],
        fromTgt: [-1.62, 1.18, -0.58] as [number, number, number],
        toTgt: [-1.62, 1.18, -0.58] as [number, number, number],
        s: r4Start,
        e: NARATOR_START - 1,
      };
    }
    // Final emotional Narator quote on calm resigned Ijal
    return {
      fromPos: [0.52, 1.42, 0.78] as [number, number, number],
      toPos: [0.56, 1.4, 0.64] as [number, number, number],
      fromTgt: [0.88, 1.2, -1.18] as [number, number, number],
      toTgt: [0.88, 1.2, -1.18] as [number, number, number],
      s: NARATOR_START,
      e: SCENE.durationInFrames,
    };
  })();

  const tenseFade = isQuoteShot
    ? interpolate(frame, [NARATOR_START, SCENE.durationInFrames], [0.55, 0.72], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : frame >= D1_END
      ? 0.55
      : 0.25;

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      camera={{ position: [0.58, 1.82, 3.24], fov: 46 }}
    >
      <CinematicCameraRig
        fromPosition={shotTarget.fromPos}
        toPosition={shotTarget.toPos}
        fromTarget={shotTarget.fromTgt}
        toTarget={shotTarget.toTgt}
        startFrame={shotTarget.s}
        endFrame={shotTarget.e}
        easing="easeOut"
      />

      <ThreePointLighting3D
        mood="day_neutral"
        tenseMix={tenseFade}
        keyPosition={[2.4, 4.8, 3.4]}
        rimPosition={[-1.6, 3.4, -2.4]}
      />

      <MeetingRoomSet boardHighlight="DATA ERROR!" boardVariant="error_red" />

      <OfficeRollingChair3D position={[-0.64, 0, 0.68]} rotation={[0, Math.PI - 0.24, 0]} />
      <DirekturBackCharacter3D
        position={[-0.64, 0.08, 0.68]}
        rotation={[0, Math.PI - 0.24, 0]}
        isTalking={dirTalking}
      />

      <OfficeRollingChair3D position={[-0.95, 0, -1.18]} rotation={[0, 0.24, 0]} />
      <PakHendraCharacter3D
        position={[-0.95, 0.08, -1.18]}
        rotation={[0, 0.24, 0]}
        expression={frame >= r2Start ? "warm_smile" : "neutral"}
        pose="idle"
      />

      <OfficeRollingChair3D position={[-0.1, 0, -1.24]} rotation={[0, 0.02, 0]} />
      <RakaCharacter3D
        position={[-0.1, 0.08, -1.24]}
        rotation={[0, 0.02, 0]}
        expression={frame >= r3Start ? "polite" : "neutral"}
        pose="idle"
      />

      {/* Lole sitting near left edge of room quietly taking it in */}
      <OfficeRollingChair3D position={[-1.62, 0, -0.58]} rotation={[0, 0.72, 0]} />
      <LoleCharacter3D
        position={[-1.62, 0.08, -0.58]}
        rotation={[0, 0.72, 0]}
        expression="serious"
        pose="sitting_coffee"
        mouthPreset="neutral"
      />

      <OfficeRollingChair3D position={[0.88, 0, -1.18]} rotation={[0, -0.28, 0]} />
      <IjalCharacter3D
        position={[0.88, 0.08, -1.18]}
        rotation={[0, -0.28, 0]}
        expression={inSilenceReactions && frame < r2Start ? "shocked" : "neutral"}
        pose="sitting_idle"
        mouthPreset="neutral"
        headPitch={isQuoteShot ? 0.05 : 0}
        showLanyard
      />
    </StudioCanvas3D>
  );
};

export const Scene05Sistem: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#1e293b" }}>
      <Scene05World3D />

      <Audio
        name="VO Scene 5 Sistem"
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
        spokenColor="#f1f5f9"
        emphasisWords={KAR03_EMPHASIS_WORDS}
        emphasisPhrases={KAR03_EMPHASIS_PHRASES}
        emphasisPhraseColor="#fbbf24"
      />
    </AbsoluteFill>
  );
};
