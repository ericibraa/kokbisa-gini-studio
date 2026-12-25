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
import { type EvidenceCardSpec, EvidenceToastOverlay } from "../Part5Overlays";
import {
  getKar05SceneTiming,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  KAR05_EMPHASIS_PHRASES,
  KAR05_EMPHASIS_WORDS,
  KAR05_SPEAKER_COLORS,
} from "../data";

const SCENE = getKar05SceneTiming("s2_membongkar_sistem");
const IJAL1_START = SCENE.speakerTurns[0]?.startFrame ?? 36;
const IJAL2_START = SCENE.speakerTurns[1]?.startFrame ?? 244;
const IJAL2_END = SCENE.speakerTurns[1]?.endFrame ?? 481;
const IJAL3_START = SCENE.speakerTurns[2]?.startFrame ?? 494;
const IJAL3_END = SCENE.speakerTurns[2]?.endFrame ?? 900;
const DIR_START = SCENE.speakerTurns[3]?.startFrame ?? 930;

// Dynamic cue frames anchored cleanly to spoken evidence lines
const CARD1_ENTER = IJAL1_START + 26;
const CARD1_EXIT = IJAL2_START - 12;
const CARD2_ENTER = IJAL2_START + 42;
const CARD2_EXIT = IJAL2_END + 10;

const EVIDENCE_CARDS: readonly EvidenceCardSpec[] = [
  {
    id: "draft-xlsx",
    iconKind: "doc",
    title: "Draft PT_Nusantara.xlsx",
    subtitle: "Author: Ijal • Lembur 22:14 WIB",
    enterFrame: CARD1_ENTER,
    exitFrame: CARD1_EXIT,
  },
  {
    id: "final-raka",
    iconKind: "chart_drop",
    title: "Presentasi Final: Raka",
    subtitle: "Revisi Data: 0 • Status: Kontrak Terancam Batal",
    enterFrame: CARD2_ENTER,
    exitFrame: CARD2_EXIT,
  },
];

const Scene02World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const ijalMouth = getSceneMouthOpen(SCENE, "Ijal", frame);
  const ijalTalking = isSpeakerTurnActive(SCENE, "Ijal", frame);
  const dirTalking = isSpeakerTurnActive(SCENE, "Direktur", frame);

  const inMonologue12 = frame < IJAL3_START - 4;
  const inDolly3 = frame >= IJAL3_START - 4 && frame < IJAL3_END + 6;
  const inReact = frame >= IJAL3_END + 6 && frame < DIR_START - 4;

  const dirTurnToHendra =
    frame >= DIR_START - 10
      ? interpolate(frame, [DIR_START - 10, DIR_START + 12], [-0.46, 0.36], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : -0.46;

  const shotTarget = (() => {
    if (inMonologue12) {
      return {
        fromPos: [0.68, 1.4, 0.72] as [number, number, number],
        toPos: [0.64, 1.38, 0.6] as [number, number, number],
        fromTgt: [0.86, 1.24, -1.18] as [number, number, number],
        toTgt: [0.86, 1.24, -1.18] as [number, number, number],
        s: 0,
        e: IJAL3_START - 5,
      };
    }
    if (inDolly3) {
      // Slow determined dolly-in while delivering the systemic critique
      return {
        fromPos: [0.64, 1.38, 0.6] as [number, number, number],
        toPos: [0.7, 1.35, 0.3] as [number, number, number],
        fromTgt: [0.88, 1.22, -1.18] as [number, number, number],
        toTgt: [0.88, 1.22, -1.18] as [number, number, number],
        s: IJAL3_START - 4,
        e: IJAL3_END + 5,
      };
    }
    if (inReact) {
      // Quiet OTS two-shot from Direktur's right clearing both guilty Raka & sweating Pak Hendra cleanly
      return {
        fromPos: [0.24, 1.64, 1.32] as [number, number, number],
        toPos: [0.18, 1.6, 1.18] as [number, number, number],
        fromTgt: [-0.52, 1.22, -1.2] as [number, number, number],
        toTgt: [-0.52, 1.22, -1.2] as [number, number, number],
        s: IJAL3_END + 6,
        e: DIR_START - 5,
        fov: 50,
      };
    }
    // Directeur silhouette turning toward Pak Hendra with suppressed fury
    return {
      fromPos: [0.34, 1.72, 2.66] as [number, number, number],
      toPos: [0.22, 1.66, 2.48] as [number, number, number],
      fromTgt: [-0.66, 1.22, -0.82] as [number, number, number],
      toTgt: [-0.76, 1.22, -0.96] as [number, number, number],
      s: DIR_START - 4,
      e: SCENE.durationInFrames,
    };
  })();

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      camera={{ position: [0.68, 1.4, 0.72], fov: 46 }}
    >
      <CinematicCameraRig
        fromPosition={shotTarget.fromPos}
        toPosition={shotTarget.toPos}
        fromTarget={shotTarget.fromTgt}
        toTarget={shotTarget.toTgt}
        startFrame={shotTarget.s}
        endFrame={shotTarget.e}
        fov={"fov" in shotTarget ? shotTarget.fov : 46}
        easing={inDolly3 ? "linear" : "easeOut"}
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
        headYaw={dirTurnToHendra}
      />

      <OfficeRollingChair3D position={[-0.95, 0, -1.18]} rotation={[0, 0.24, 0]} />
      <PakHendraCharacter3D
        position={[-0.95, 0.08, -1.18]}
        rotation={[0, 0.24, 0]}
        expression={frame >= IJAL3_END ? "shocked" : "neutral"}
        pose="idle"
        sweating
        headPitch={frame >= DIR_START ? 0.14 : 0.04}
        mouthPreset="neutral"
      />

      <OfficeRollingChair3D position={[-0.08, 0, -1.24]} rotation={[0, 0.02, 0]} />
      <RakaCharacter3D
        position={[-0.08, 0.08, -1.24]}
        rotation={[0, 0.02, 0]}
        expression="neutral"
        pose="idle"
        headPitch={frame >= IJAL2_START + 25 ? 0.26 : 0.08}
        headYaw={frame >= IJAL3_END ? 0.14 : 0}
      />

      <OfficeRollingChair3D position={[0.88, 0, -1.18]} rotation={[0, -0.28, 0]} />
      <IjalCharacter3D
        position={[0.88, 0.08, -1.18]}
        rotation={[0, -0.28, 0]}
        expression="neutral"
        pose="sitting_idle"
        headYaw={0.14}
        mouthPreset={ijalTalking ? "open_talk" : "neutral"}
        mouthOpen={ijalMouth}
        showLanyard
      />
    </StudioCanvas3D>
  );
};

export const Scene02MembongkarSistem: React.FC = () => {
  const frame = useCurrentFrame();
  const dirActive = isSpeakerTurnActive(SCENE, "Direktur", frame) || frame >= DIR_START;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0e1a" }}>
      <Scene02World3D />

      <EvidenceToastOverlay cards={EVIDENCE_CARDS} />

      <Audio
        name="SFX Evidence Pop 1"
        from={CARD1_ENTER}
        src={staticFile("episodes/kar05-ijal-bersuara/sfx/sfx_ui_pop.wav")}
        volume={0.75}
      />
      <Audio
        name="SFX Evidence Pop 2"
        from={CARD2_ENTER}
        src={staticFile("episodes/kar05-ijal-bersuara/sfx/sfx_ui_pop.wav")}
        volume={0.75}
      />

      <Audio
        name="VO Scene 2 Membongkar Sistem"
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
        highlightColor={dirActive ? "#ef4444" : "#facc15"}
        spokenColor="#f8fafc"
        emphasisWords={KAR05_EMPHASIS_WORDS}
        emphasisPhrases={KAR05_EMPHASIS_PHRASES}
        emphasisPhraseColor={dirActive ? "#ef4444" : "#facc15"}
      />
    </AbsoluteFill>
  );
};
