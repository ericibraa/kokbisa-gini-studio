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
  S3HookHeadline,
  TenderScoreCard,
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
  getS3Ep05SceneTiming,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  S3_EP05_EMPHASIS_PHRASES,
  S3_EP05_EMPHASIS_WORDS,
  S3_EP05_SPEAKER_COLORS,
} from "../data";

const SCENE = getS3Ep05SceneTiming("s1_keputusan_objektif");
const T_HENDRA = SCENE.speakerTurns[1]?.startFrame ?? 260;
const T_DIMAS2 = SCENE.speakerTurns[2]?.startFrame ?? 350;
const T_DIMAS2_END = SCENE.speakerTurns[2]?.endFrame ?? 540;
const T_RAKA = SCENE.speakerTurns[3]?.startFrame ?? 570;
const T_IJAL = SCENE.speakerTurns[4]?.startFrame ?? 720;
const END_F = SCENE.durationInFrames;

// Hold TenderScoreCard comfortably (~4.0s) right on opening rejection while hook headline sits cleanly above!
export const S3_EP05_SCORECARD_ENTER = 18;
export const S3_EP05_SCORECARD_EXIT = 138;

const Scene01World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const dimasMouth = getSceneMouthOpen(SCENE, "Mas Dimas", frame);
  const hendraMouth = getSceneMouthOpen(SCENE, "Pak Hendra", frame);
  const rakaMouth = getSceneMouthOpen(SCENE, "Raka", frame);
  const ijalMouth = getSceneMouthOpen(SCENE, "Ijal", frame);

  const dimasTalking = isSpeakerTurnActive(SCENE, "Mas Dimas", frame);
  const hendraTalking = isSpeakerTurnActive(SCENE, "Pak Hendra", frame);
  const rakaTalking = isSpeakerTurnActive(SCENE, "Raka", frame);
  const ijalTalking = isSpeakerTurnActive(SCENE, "Ijal", frame);

  // Pak Hendra leaves before Raka turns quietly to apologize to Ijal
  const hendraPresent = frame < T_RAKA - 8;

  const shot = (() => {
    if (frame < T_HENDRA - 4) {
      // Direct Fallout: composed level MCU on Mas Dimas delivering final rejection
      return {
        fromPos: [-0.14, 1.24, 1.18] as [number, number, number],
        toPos: [-0.22, 1.24, 0.9] as [number, number, number],
        fromTgt: [-0.86, 1.2, -1.34] as [number, number, number],
        toTgt: [-0.86, 1.22, -1.34] as [number, number, number],
        fromFov: 41,
        toFov: 38,
        fromRoll: 0,
        toRoll: 0,
        s: 0,
        e: Math.max(1, T_HENDRA - 5),
        drift: 0,
      };
    }
    if (frame < T_DIMAS2 - 4) {
      // Shaken sweating Pak Hendra weakly pleading (Dutch tilt 2.6°, ears & shoulders clear)
      return {
        fromPos: [1.02, 1.42, 1.58] as [number, number, number],
        toPos: [1.08, 1.42, 1.4] as [number, number, number],
        fromTgt: [1.78, 1.24, -0.62] as [number, number, number],
        toTgt: [1.78, 1.26, -0.62] as [number, number, number],
        fromFov: 42,
        toFov: 39,
        fromRoll: 1.8,
        toRoll: 2.6,
        s: T_HENDRA - 4,
        e: Math.max(T_HENDRA, T_DIMAS2 - 5),
        drift: 0.008,
      };
    }
    if (frame < T_RAKA - 4) {
      // Firm level MCU on Mas Dimas locking official notice to Pak Hendra's HQ (Twist 2 setup!)
      return {
        fromPos: [-0.14, 1.22, 1.08] as [number, number, number],
        toPos: [-0.24, 1.22, 0.82] as [number, number, number],
        fromTgt: [-0.86, 1.2, -1.34] as [number, number, number],
        toTgt: [-0.86, 1.22, -1.34] as [number, number, number],
        fromFov: 40,
        toFov: 37,
        fromRoll: 0,
        toRoll: 0,
        s: T_DIMAS2 - 4,
        e: Math.max(T_DIMAS2, T_RAKA - 5),
        drift: 0,
      };
    }
    if (frame < T_IJAL - 4) {
      // Dignified humbled level MCU on Raka offering quiet apology
      return {
        fromPos: [1.74, 1.36, 1.56] as [number, number, number],
        toPos: [1.78, 1.36, 1.38] as [number, number, number],
        fromTgt: [2.58, 1.24, -0.22] as [number, number, number],
        toTgt: [2.58, 1.26, -0.22] as [number, number, number],
        fromFov: 41,
        toFov: 39,
        fromRoll: 0,
        toRoll: 0,
        s: T_RAKA - 4,
        e: Math.max(T_RAKA, T_IJAL - 5),
        drift: 0,
      };
    }
    // Gentle sincere level MCU on Ijal ("lu udah berhenti bohong buat orang lain")
    return {
      fromPos: [0.62, 1.26, 0.94] as [number, number, number],
      toPos: [0.54, 1.26, 0.72] as [number, number, number],
      fromTgt: [0.02, 1.2, -1.34] as [number, number, number],
      toTgt: [0.02, 1.22, -1.34] as [number, number, number],
      fromFov: 40,
      toFov: 37,
      fromRoll: 0,
      toRoll: 0,
      s: T_IJAL - 4,
      e: END_F,
      drift: 0,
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
        doorOpenAngle={hendraPresent ? 0.14 : 0.42}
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
        expression="professional"
        pose={dimasTalking ? "talking" : "sitting_idle"}
        leftArmOverride={{ shoulder: [-0.62, -0.06, -0.14], elbowPitch: -0.92 }}
        rightArmOverride={dimasTalking ? undefined : { shoulder: [-0.54, 0.06, 0.14], elbowPitch: -0.82 }}
        isTalking={dimasTalking}
        mouthOpen={dimasMouth}
        season3Quality
      />
      <IjalCharacter3D
        position={[0.02, 0.1, -1.34]}
        rotation={[0, 0.16, 0]}
        expression={frame >= T_IJAL ? "proud" : "neutral"}
        pose="sitting_idle"
        isTalking={ijalTalking}
        mouthOpen={ijalMouth}
        headYaw={0.18}
        showLanyard
        season3Quality
      />
      {hendraPresent && (
        <PakHendraCharacter3D
          position={[1.78, 0, -0.62]}
          rotation={[0, -0.44, 0]}
          scale={1.04}
          expression="neutral"
          pose="idle"
          sweating
          isTalking={hendraTalking}
          mouthOpen={hendraMouth}
          season3Quality
        />
      )}
      <RakaCharacter3D
        position={[2.58, 0, -0.22]}
        rotation={[0, frame >= T_RAKA ? -0.58 : -0.62, 0]}
        scale={0.98}
        expression={frame >= T_RAKA ? "friendly" : "neutral"}
        pose={rakaTalking ? "talking" : "idle"}
        headPitch={frame >= T_RAKA ? 0.04 : 0.1}
        isTalking={rakaTalking}
        mouthOpen={rakaMouth}
        season3Quality
      />
    </StudioCanvas3D>
  );
};

export const Scene01KeputusanObjektif: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: "#e2e8f0" }}>
      <Scene01World3D />

      <Sequence from={SCENE.voDelayFrames} durationInFrames={SCENE.voDurationFrames + 10}>
        <Audio src={staticFile(SCENE.audioFile)} volume={1} />
      </Sequence>

      <Sequence durationInFrames={30}>
        <Audio
          src={staticFile("episodes/s3-ep05-posisi-berbalik/sfx/sfx_hook_tension_sting.wav")}
          volume={0.18}
        />
      </Sequence>
      <Sequence from={S3_EP05_SCORECARD_ENTER} durationInFrames={20}>
        <Audio
          src={staticFile("episodes/s3-ep05-posisi-berbalik/sfx/sfx_ui_pop.wav")}
          volume={0.44}
        />
      </Sequence>
      <Sequence from={Math.max(1, T_DIMAS2_END + 6)} durationInFrames={26}>
        <Audio
          src={staticFile("episodes/s3-ep05-posisi-berbalik/sfx/sfx_door_open.wav")}
          volume={0.28}
        />
      </Sequence>

      <TenderScoreCard enterFrame={S3_EP05_SCORECARD_ENTER} exitFrame={S3_EP05_SCORECARD_EXIT} />

      {/* Top readability scrim so Frame-0 Hook pops crisply above the background TV text */}
      {frame <= 136 && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 410,
            background:
              "linear-gradient(180deg, rgba(2, 6, 23, 0.88) 0%, rgba(2, 6, 23, 0.62) 62%, rgba(2, 6, 23, 0) 100%)",
            pointerEvents: "none",
            zIndex: 40,
          }}
        />
      )}

      <S3HookHeadline
        text="AKHIRNYA... POSISI BERBALIK"
        subtext="HASIL TENDER • DITOLAK"
        enterFrame={0}
        exitFrame={136}
        accentColor="#dc2626"
        subtextColor="#ffffff"
        top={156}
        centered
      />

      <Sequence from={SCENE.voDelayFrames}>
        <FloatingCaptions
          captions={SCENE.captions}
          showSpeakerLabel
          speakerColors={S3_EP05_SPEAKER_COLORS}
          emphasisWords={S3_EP05_EMPHASIS_WORDS}
          emphasisPhrases={S3_EP05_EMPHASIS_PHRASES}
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
