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
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import {
  DirekturBackCharacter3D,
  PakHendraCharacter3D,
  RakaCharacter3D,
} from "../../../shared/three/OfficeCharacters3D";
import {
  MeetingRoomSet,
  OfficeRollingChair3D,
} from "../../../shared/three/sets/MeetingRoomSet3D";
import { Part5HookBanner } from "../Part5Overlays";
import {
  getKar05SceneTiming,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  KAR05_EMPHASIS_PHRASES,
  KAR05_EMPHASIS_WORDS,
  KAR05_SPEAKER_COLORS,
} from "../data";

const SCENE = getKar05SceneTiming("s1_izin_bicara");
const D1_END = SCENE.speakerTurns[0]?.endFrame ?? 50;
const HENDRA_START = SCENE.speakerTurns[1]?.startFrame ?? 61;
const HENDRA_END = SCENE.speakerTurns[1]?.endFrame ?? 124;
const D2_START = SCENE.speakerTurns[2]?.startFrame ?? 128;
const D2_END = SCENE.speakerTurns[2]?.endFrame ?? 194;

const Scene01World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const dirTalking = isSpeakerTurnActive(SCENE, "Direktur", frame);
  const hendraMouth = getSceneMouthOpen(SCENE, "Pak Hendra", frame);
  const hendraTalking = isSpeakerTurnActive(SCENE, "Pak Hendra", frame);

  // Directeur silhouette gives a measured, menacing slow nod during [S1_DIREKTUR_01]
  const dirNod =
    frame <= D1_END + 6
      ? Math.sin(interpolate(frame, [10, D1_END], [0, Math.PI], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * 0.14
      : 0;

  // Direkturs turns head briskly toward Pak Hendra to cut him off at D2_START
  const dirYaw =
    frame >= D2_START - 6 && frame <= D2_END + 10
      ? interpolate(frame, [D2_START - 6, D2_START + 6], [-0.46, 0.34], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : -0.46;

  // Ijal calm deep inhale / straightens posture in Beat 3 (after D2_END)
  const ijalBreathIn =
    frame >= D2_END
      ? interpolate(frame, [D2_END, D2_END + 20, SCENE.durationInFrames], [0.04, -0.05, -0.02], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  const shotTarget = (() => {
    if (frame < HENDRA_START - 5) {
      // Beat 1: Connects seamlessly from Part 4 final Ijal close-up, pulling slightly back to reveal Direktur's nodding silhouette
      return {
        fromPos: [0.72, 1.33, 0.12] as [number, number, number],
        toPos: [-0.48, 1.62, 2.26] as [number, number, number],
        fromTgt: [0.88, 1.22, -1.18] as [number, number, number],
        toTgt: [0.36, 1.22, -1.18] as [number, number, number],
        s: 0,
        e: HENDRA_START - 6,
      };
    }
    if (frame < D2_START - 4) {
      // Beat 2A: Pak Hendra panicking interrupting from left seat
      return {
        fromPos: [-0.74, 1.44, 0.96] as [number, number, number],
        toPos: [-0.78, 1.42, 0.84] as [number, number, number],
        fromTgt: [-0.92, 1.2, -1.18] as [number, number, number],
        toTgt: [-0.92, 1.2, -1.18] as [number, number, number],
        s: HENDRA_START - 5,
        e: D2_START - 5,
      };
    }
    if (frame < D2_END + 6) {
      // Beat 2B: Direktur silhouette foreground left cutting Pak Hendra off across the table
      return {
        fromPos: [0.36, 1.7, 2.54] as [number, number, number],
        toPos: [0.28, 1.66, 2.4] as [number, number, number],
        fromTgt: [-0.62, 1.22, -0.84] as [number, number, number],
        toTgt: [-0.68, 1.22, -0.92] as [number, number, number],
        s: D2_START - 4,
        e: D2_END + 5,
      };
    }
    // Beat 3: Clean cut back to Ijal sitting upright, taking a quiet breath
    return {
      fromPos: [0.64, 1.38, 0.72] as [number, number, number],
      toPos: [0.68, 1.36, 0.52] as [number, number, number],
      fromTgt: [0.88, 1.22, -1.18] as [number, number, number],
      toTgt: [0.88, 1.22, -1.18] as [number, number, number],
      s: D2_END + 6,
      e: SCENE.durationInFrames,
    };
  })();

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      camera={{ position: [0.72, 1.33, 0.12], fov: 46 }}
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
        mood="tense_dim"
        tenseMix={0.5}
        keyPosition={[1.8, 4.6, 2.8]}
        rimPosition={[-1.6, 3.2, -2.2]}
      />
      <spotLight
        position={[0.0, 3.2, -0.35]}
        intensity={1.55}
        angle={0.78}
        penumbra={0.55}
        color="#e2e8f0"
        castShadow
      />

      <MeetingRoomSet boardHighlight="KONTRAK BATAL!" boardVariant="error_red" />

      <OfficeRollingChair3D position={[-0.64, 0, 0.68]} rotation={[0, Math.PI - 0.24, 0]} />
      <DirekturBackCharacter3D
        position={[-0.64, 0.08, 0.68]}
        rotation={[0, Math.PI - 0.24, 0]}
        isTalking={dirTalking}
        headPitch={dirNod}
        headYaw={dirYaw}
      />

      <OfficeRollingChair3D position={[-0.95, 0, -1.18]} rotation={[0, 0.24, 0]} />
      <PakHendraCharacter3D
        position={[-0.95, 0.08, -1.18]}
        rotation={[0, 0.24, 0]}
        expression={frame >= HENDRA_START && frame <= HENDRA_END + 8 ? "shocked" : "neutral"}
        pose={frame >= HENDRA_START - 4 && frame <= D2_END ? "pointing" : "idle"}
        sweating
        mouthPreset={hendraTalking ? "open_talk" : "neutral"}
        mouthOpen={hendraMouth}
      />

      <OfficeRollingChair3D position={[-0.08, 0, -1.24]} rotation={[0, 0.02, 0]} />
      <RakaCharacter3D
        position={[-0.08, 0.08, -1.24]}
        rotation={[0, 0.02, 0]}
        expression="neutral"
        pose="idle"
      />

      <OfficeRollingChair3D position={[0.88, 0, -1.18]} rotation={[0, -0.28, 0]} />
      <IjalCharacter3D
        position={[0.88, 0.08, -1.18]}
        rotation={[0, -0.28, 0]}
        expression="neutral"
        pose="sitting_idle"
        torsoPitch={ijalBreathIn}
        headYaw={0.14}
        mouthPreset="neutral"
        showLanyard
      />
    </StudioCanvas3D>
  );
};

export const Scene01IzinBicara: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0e1a" }}>
      <Scene01World3D />

      <Part5HookBanner
        text="AKHIRNYA ANAK RAJIN ANGKAT BICARA"
        endFrame={105}
      />

      <Audio
        name="VO Scene 1 Izin Bicara"
        from={SCENE.voDelayFrames}
        src={staticFile(SCENE.audioFile)}
        volume={1.0}
      />

      <FloatingCaptions
        captions={SCENE.captions}
        from={SCENE.voDelayFrames}
        showSpeakerLabel
        hiddenSpeakers={["Narator"]}
        speakerColors={KAR05_SPEAKER_COLORS}
        highlightColor="#facc15"
        spokenColor="#f8fafc"
        emphasisWords={KAR05_EMPHASIS_WORDS}
        emphasisPhrases={KAR05_EMPHASIS_PHRASES}
        emphasisPhraseColor="#facc15"
      />
    </AbsoluteFill>
  );
};
