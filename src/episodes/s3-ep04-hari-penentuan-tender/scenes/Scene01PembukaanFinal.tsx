import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FloatingCaptions } from "../../../shared/components/FloatingCaptions";
import {
  ProposalSlideOverlay,
  S3HookHeadline,
} from "../../../shared/components/Season3Overlays";
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import {
  MasDimasCharacter3D,
  PakHendraCharacter3D,
  RakaCharacter3D,
} from "../../../shared/three/OfficeCharacters3D";
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import {
  MeetingRoomSet,
  OfficeRollingChair3D,
} from "../../../shared/three/sets/MeetingRoomSet3D";
import {
  getS3Ep04SceneTiming,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  S3_EP04_EMPHASIS_PHRASES,
  S3_EP04_EMPHASIS_WORDS,
  S3_EP04_SPEAKER_COLORS,
} from "../data";

const SCENE = getS3Ep04SceneTiming("s1_pembukaan_final");
const T_HENDRA_JAB = SCENE.speakerTurns[1]?.startFrame ?? 358;
const T_IJAL_COUNTERS = SCENE.speakerTurns[2]?.startFrame ?? 540;
const T_DIMAS = SCENE.speakerTurns[3]?.startFrame ?? 700;
const T_HENDRA2 = SCENE.speakerTurns[4]?.startFrame ?? 900;
const END_F = SCENE.durationInFrames;

// Snappy highlight reveal (~1.53s after slide enter) right before Pak Hendra's alumni jab!
export const S3_EP04_SLIDE_ENTER = 86;
export const S3_EP04_SLIDE_HIGHLIGHT = 132;
export const S3_EP04_SLIDE_EXIT = Math.max(S3_EP04_SLIDE_HIGHLIGHT + 60, T_HENDRA_JAB - 4);

const Scene01World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const hendraMouth = getSceneMouthOpen(SCENE, "Pak Hendra", frame);
  const ijalMouth = getSceneMouthOpen(SCENE, "Ijal", frame);
  const dimasMouth = getSceneMouthOpen(SCENE, "Mas Dimas", frame);

  const hendraTalking = isSpeakerTurnActive(SCENE, "Pak Hendra", frame);
  const ijalTalking = isSpeakerTurnActive(SCENE, "Ijal", frame);
  const dimasTalking = isSpeakerTurnActive(SCENE, "Mas Dimas", frame);

  const shot = (() => {
    if (frame < T_HENDRA_JAB - 4) {
      // Frame 0 Hook: confident Pak Hendra pitching final revised metrics (clear of table edge & Raka on right)
      return {
        fromPos: [0.98, 1.44, 1.88] as [number, number, number],
        toPos: [1.08, 1.42, 1.56] as [number, number, number],
        fromTgt: [1.68, 1.24, -0.62] as [number, number, number],
        toTgt: [1.68, 1.26, -0.62] as [number, number, number],
        fromFov: 44,
        toFov: 40,
        fromRoll: 0,
        toRoll: 0,
        s: 0,
        e: Math.max(1, T_HENDRA_JAB - 5),
        drift: 0,
      };
    }
    if (frame < T_IJAL_COUNTERS - 4) {
      // Smug alumni nostalgia jab: tight angled MCU on Pak Hendra with subtle 1.5° Dutch tilt
      return {
        fromPos: [1.02, 1.42, 1.54] as [number, number, number],
        toPos: [1.1, 1.4, 1.32] as [number, number, number],
        fromTgt: [1.78, 1.24, -0.62] as [number, number, number],
        toTgt: [1.78, 1.26, -0.62] as [number, number, number],
        fromFov: 41,
        toFov: 38,
        fromRoll: 0.8,
        toRoll: 1.6,
        s: T_HENDRA_JAB - 4,
        e: Math.max(T_HENDRA_JAB, T_IJAL_COUNTERS - 5),
        drift: 0.005,
      };
    }
    if (frame < T_DIMAS - 4) {
      // Calm, sharp level MCU on Ijal shutting down nostalgia instantly!
      return {
        fromPos: [0.64, 1.26, 0.94] as [number, number, number],
        toPos: [0.54, 1.26, 0.7] as [number, number, number],
        fromTgt: [0.02, 1.2, -1.34] as [number, number, number],
        toTgt: [0.02, 1.22, -1.34] as [number, number, number],
        fromFov: 40,
        toFov: 37,
        fromRoll: 0,
        toRoll: 0,
        s: T_IJAL_COUNTERS - 4,
        e: Math.max(T_IJAL_COUNTERS, T_DIMAS - 5),
        drift: 0,
      };
    }
    if (frame < T_HENDRA2 - 4) {
      // Calm low-angle level tripod MCU on Mas Dimas ("ada tiga hal yang perlu dikonfirmasi")
      return {
        fromPos: [-0.14, 1.22, 1.16] as [number, number, number],
        toPos: [-0.24, 1.22, 0.86] as [number, number, number],
        fromTgt: [-0.86, 1.2, -1.34] as [number, number, number],
        toTgt: [-0.86, 1.22, -1.34] as [number, number, number],
        fromFov: 40,
        toFov: 38,
        fromRoll: 0,
        toRoll: 0,
        s: T_DIMAS - 4,
        e: Math.max(T_DIMAS, T_HENDRA2 - 5),
        drift: 0,
      };
    }
    // Slight Dutch tilt as Pak Hendra's smile stiffens ("Oh, silakan.")
    return {
      fromPos: [1.08, 1.4, 1.46] as [number, number, number],
      toPos: [1.14, 1.4, 1.28] as [number, number, number],
      fromTgt: [1.78, 1.24, -0.62] as [number, number, number],
      toTgt: [1.78, 1.26, -0.62] as [number, number, number],
      fromFov: 40,
      toFov: 38,
      fromRoll: 0.6,
      toRoll: 2.0,
      s: T_HENDRA2 - 4,
      e: END_F,
      drift: 0.005,
    };
  })();

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={1.08}
      camera={{ position: shot.fromPos, fov: shot.fromFov }}
    >
      <CinematicCameraRig
        fromPosition={shot.fromPos}
        toPosition={shot.toPos}
        fromTarget={shot.fromTgt}
        toTarget={shot.toTgt}
        fromFov={shot.fromFov}
        toFov={shot.toFov}
        fromRollDeg={shot.fromRoll}
        toRollDeg={shot.toRoll}
        startFrame={shot.s}
        endFrame={shot.e}
        handheldDrift={shot.drift}
      />

      <ThreePointLighting3D
        mood="morning_bright"
        keyPosition={[-2.4, 4.4, 3.6]}
        rimPosition={[2.2, 3.4, -1.8]}
      />
      <ambientLight intensity={0.28} color="#fff7eb" />

      <MeetingRoomSet
        preset="modern_bright"
        season3Quality
        showResignationLetter={false}
        doorOpenAngle={0.12}
      />

      <OfficeRollingChair3D
        position={[-0.86, 0, -1.42]}
        rotation={[0, 0.24, 0]}
        seatColor="#334155"
        backColor="#5c7d78"
      />
      <OfficeRollingChair3D
        position={[0.02, 0, -1.42]}
        rotation={[0, 0.12, 0]}
        seatColor="#334155"
        backColor="#5c7d78"
      />

      <MasDimasCharacter3D
        position={[-0.86, 0.1, -1.34]}
        rotation={[0, 0.42, 0]}
        expression={dimasTalking ? "professional" : "warm"}
        pose={dimasTalking ? "talking" : "sitting_idle"}
        leftArmOverride={{ shoulder: [-0.62, -0.06, -0.14], elbowPitch: -0.92 }}
        rightArmOverride={dimasTalking ? undefined : { shoulder: [-0.54, 0.06, 0.14], elbowPitch: -0.82 }}
        isTalking={dimasTalking}
        mouthOpen={dimasMouth}
        season3Quality
      />
      <IjalCharacter3D
        position={[0.02, 0.1, -1.34]}
        rotation={[0, 0.14, 0]}
        expression={ijalTalking ? "neutral" : "curious"}
        pose="sitting_idle"
        isTalking={ijalTalking}
        mouthOpen={ijalMouth}
        headYaw={0.18}
        showLanyard
        season3Quality
      />
      <PakHendraCharacter3D
        position={[1.78, 0, -0.62]}
        rotation={[0, -0.56, 0]}
        scale={1.04}
        expression={frame >= T_HENDRA2 - 4 ? "neutral" : "warm_smile"}
        pose={frame < T_DIMAS ? "persuasive" : "idle"}
        isTalking={hendraTalking}
        mouthOpen={hendraMouth}
        season3Quality
      />
      <RakaCharacter3D
        position={[2.58, 0, -0.22]}
        rotation={[0, -0.62, 0]}
        scale={0.98}
        expression="awkward"
        pose="idle"
        headPitch={0.12}
        season3Quality
      />
    </StudioCanvas3D>
  );
};

export const Scene01PembukaanFinal: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#e2e8f0" }}>
      <Scene01World3D />

      <Sequence from={SCENE.voDelayFrames} durationInFrames={SCENE.voDurationFrames + 10}>
        <Audio src={staticFile(SCENE.audioFile)} volume={1} />
      </Sequence>

      <Sequence durationInFrames={32}>
        <Audio
          src={staticFile("episodes/s3-ep04-hari-penentuan-tender/sfx/sfx_hook_tension_sting.wav")}
          volume={0.16}
        />
      </Sequence>
      <Sequence from={S3_EP04_SLIDE_ENTER} durationInFrames={22}>
        <Audio
          src={staticFile("episodes/s3-ep04-hari-penentuan-tender/sfx/sfx_ui_pop.wav")}
          volume={0.44}
        />
      </Sequence>

      <ProposalSlideOverlay
        variant="ep4_rev_38"
        enterFrame={S3_EP04_SLIDE_ENTER}
        highlightFrame={S3_EP04_SLIDE_HIGHLIGHT}
        exitFrame={S3_EP04_SLIDE_EXIT}
      />

      <S3HookHeadline
        text={"3 PERTANYAAN BONGKAR\nDATA PALSU BOS"}
        subtext="FINAL REVIEW • +38%"
        enterFrame={0}
        exitFrame={Math.max(58, S3_EP04_SLIDE_ENTER - 4)}
        accentColor="#dc2626"
        subtextColor="#ffffff"
        top={162}
        centered
      />

      <Sequence from={SCENE.voDelayFrames}>
        <FloatingCaptions
          captions={SCENE.captions}
          showSpeakerLabel
          speakerColors={S3_EP04_SPEAKER_COLORS}
          emphasisWords={S3_EP04_EMPHASIS_WORDS}
          emphasisPhrases={S3_EP04_EMPHASIS_PHRASES}
          style={{
            bottom: 420,
            left: 60,
            right: 60,
            filter: "drop-shadow(0 6px 14px rgba(0, 0, 0, 0.86))",
          }}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
