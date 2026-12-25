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
import { S3HookHeadline } from "../../../shared/components/Season3Overlays";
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
import { MeetingRoomSet, OfficeRollingChair3D } from "../../../shared/three/sets/MeetingRoomSet3D";
import {
  getS3Ep02SceneTiming,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  S3_EP02_EMPHASIS_PHRASES,
  S3_EP02_EMPHASIS_WORDS,
  S3_EP02_SPEAKER_COLORS,
} from "../data";

const SCENE = getS3Ep02SceneTiming("s0_ngeles_pak_hendra");
const T_RAKA = SCENE.speakerTurns[1]?.startFrame ?? 250;
const T_HENDRA2 = SCENE.speakerTurns[2]?.startFrame ?? 335;
const T_DIMAS = SCENE.speakerTurns[3]?.startFrame ?? 540;
const END_F = SCENE.durationInFrames;

const Scene00World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const hendraMouth = getSceneMouthOpen(SCENE, "Pak Hendra", frame);
  const rakaMouth = getSceneMouthOpen(SCENE, "Raka", frame);
  const dimasMouth = getSceneMouthOpen(SCENE, "Mas Dimas", frame);

  const hendraTalking = isSpeakerTurnActive(SCENE, "Pak Hendra", frame);
  const rakaTalking = isSpeakerTurnActive(SCENE, "Raka", frame);
  const dimasTalking = isSpeakerTurnActive(SCENE, "Mas Dimas", frame);

  // Exact verified S3 Ep 1 Scene 3 continuity coordinates:
  // Pak Hendra [1.78, 0, -0.62] (+10cm arm clearance from table x=1.375), Raka [2.58, 0, -0.22],
  // Mas Dimas [-0.86, 0.08, -1.24], Ijal [0.02, 0.08, -1.24].
  const shot = (() => {
    if (frame < T_RAKA - 4) {
      // Frame 0 direct pickup on sweating forced-smile Pak Hendra scrambling to blame Raka!
      return {
        fromPos: [1.74, 1.42, 1.66] as [number, number, number],
        toPos: [1.76, 1.4, 1.44] as [number, number, number],
        fromTgt: [1.78, 1.24, -0.62] as [number, number, number],
        toTgt: [1.78, 1.26, -0.62] as [number, number, number],
        fromFov: 42,
        toFov: 38,
        fromRoll: 3.0,
        toRoll: 2.0,
        s: 0,
        e: Math.max(1, T_RAKA - 5),
        drift: 0.008,
      };
    }
    if (frame < T_HENDRA2 - 4) {
      // Tight hurt reaction CloseUp on Raka trying to speak up
      return {
        fromPos: [1.94, 1.38, 1.66] as [number, number, number],
        toPos: [2.04, 1.36, 1.44] as [number, number, number],
        fromTgt: [2.58, 1.2, -0.22] as [number, number, number],
        toTgt: [2.58, 1.22, -0.22] as [number, number, number],
        fromFov: 40,
        toFov: 37,
        fromRoll: 0,
        toRoll: 0,
        s: T_RAKA - 4,
        e: Math.max(T_RAKA, T_HENDRA2 - 5),
        drift: 0,
      };
    }
    if (frame < T_DIMAS - 4) {
      // Vendor 2-shot: Pak Hendra abruptly silencing Raka & pivoting back with fake authority
      return {
        fromPos: [0.58, 1.44, 2.75] as [number, number, number],
        toPos: [0.72, 1.42, 2.52] as [number, number, number],
        fromTgt: [2.16, 1.16, -0.44] as [number, number, number],
        toTgt: [2.16, 1.18, -0.44] as [number, number, number],
        fromFov: 48,
        toFov: 46,
        fromRoll: 1.8,
        toRoll: 1.4,
        s: T_HENDRA2 - 4,
        e: Math.max(T_HENDRA2, T_DIMAS - 5),
        drift: 0.006,
      };
    }
    // Calm level tripod 2-shot on unbothered Mas Dimas & quiet composed Ijal
    return {
      fromPos: [0.02, 1.42, 1.82] as [number, number, number],
      toPos: [-0.04, 1.4, 1.62] as [number, number, number],
      fromTgt: [-0.42, 1.14, -1.24] as [number, number, number],
      toTgt: [-0.42, 1.16, -1.24] as [number, number, number],
      fromFov: 48,
      toFov: 46,
      fromRoll: 0,
      toRoll: 0,
      s: T_DIMAS - 4,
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
      <ambientLight intensity={0.26} color="#fff7eb" />

      <MeetingRoomSet
        preset="modern_bright"
        season3Quality
        showResignationLetter={false}
        doorOpenAngle={0.12}
      />

      <OfficeRollingChair3D position={[-0.86, 0, -1.32]} rotation={[0, 0.24, 0]} seatColor="#334155" backColor="#5c7d78" />
      <OfficeRollingChair3D position={[0.02, 0, -1.32]} rotation={[0, 0.12, 0]} seatColor="#334155" backColor="#5c7d78" />

      <MasDimasCharacter3D
        position={[-0.86, 0.08, -1.24]}
        rotation={[0, 0.42, 0]}
        expression="professional"
        pose="sitting_idle"
        isTalking={dimasTalking}
        mouthOpen={dimasMouth}
        season3Quality
      />
      <IjalCharacter3D
        position={[0.02, 0.08, -1.24]}
        rotation={[0, 0.14, 0]}
        expression="neutral"
        pose="sitting_idle"
        headYaw={0.16}
        showLanyard
        season3Quality
      />
      <PakHendraCharacter3D
        position={[1.78, 0, -0.62]}
        rotation={[0, frame >= T_HENDRA2 && frame < T_DIMAS ? -0.44 : -0.26, 0]}
        scale={1.04}
        expression={frame < T_HENDRA2 ? "warm_smile" : "persuasive"}
        pose={frame >= T_HENDRA2 && frame < T_DIMAS ? "pointing" : "persuasive"}
        sweating={frame < T_DIMAS}
        isTalking={hendraTalking}
        mouthOpen={hendraMouth}
        season3Quality
      />
      <RakaCharacter3D
        position={[2.58, 0, -0.22]}
        rotation={[0, -0.62, 0]}
        scale={0.98}
        expression={frame < T_HENDRA2 ? "shocked" : "awkward"}
        pose="idle"
        headPitch={frame >= T_HENDRA2 ? 0.14 : 0.0}
        isTalking={rakaTalking}
        mouthOpen={rakaMouth}
        season3Quality
      />
    </StudioCanvas3D>
  );
};

export const Scene00NgelesHendra: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#e2e8f0" }}>
      <Scene00World3D />

      <Sequence from={SCENE.voDelayFrames} durationInFrames={SCENE.voDurationFrames + 10}>
        <Audio src={staticFile(SCENE.audioFile)} volume={1} />
      </Sequence>

      <Sequence durationInFrames={34}>
        <Audio src={staticFile("episodes/s3-ep02-culture-shock-wa-malam/sfx/sfx_hook_tension_sting.wav")} volume={0.38} />
      </Sequence>

      <S3HookHeadline
        text="KETAHUAN! PAK HENDRA NGELES APA?"
        subtext="SALAH KIRIM FILE?"
        enterFrame={0}
        exitFrame={Math.min(115, Math.max(60, T_RAKA - 8))}
        top={184}
        centered
      />

      <Sequence from={SCENE.voDelayFrames}>
        <FloatingCaptions
          captions={SCENE.captions}
          showSpeakerLabel
          speakerColors={S3_EP02_SPEAKER_COLORS}
          emphasisWords={S3_EP02_EMPHASIS_WORDS}
          emphasisPhrases={S3_EP02_EMPHASIS_PHRASES}
          style={{ bottom: 420, left: 80, right: 140 }}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
