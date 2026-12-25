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
import { CliffhangerEndCard } from "../../../shared/components/Season2Overlays";
import { ProposalSlideOverlay } from "../../../shared/components/Season3Overlays";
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
  getS3Ep01SceneTiming,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  S3_EP01_EMPHASIS_PHRASES,
  S3_EP01_EMPHASIS_WORDS,
  S3_EP01_SPEAKER_COLORS,
} from "../data";

const SCENE = getS3Ep01SceneTiming("s3_slide_cliffhanger");
const T_HENDRA_END = SCENE.speakerTurns[0]?.endFrame ?? 170;
const T_DIMAS_START = SCENE.speakerTurns[1]?.startFrame ?? 215;
const T_DIMAS_END = SCENE.speakerTurns[1]?.endFrame ?? 380;

export const S3_EP01_SLIDE_ENTER = Math.max(24, Math.round(T_HENDRA_END * 0.36));
export const S3_EP01_SLIDE_HIGHLIGHT = Math.max(S3_EP01_SLIDE_ENTER + 40, T_HENDRA_END - 8);
export const S3_EP01_SLIDE_EXIT = T_DIMAS_START + 6;
export const S3_EP01_SHOCK_CUT_FRAME = T_DIMAS_END + 2;
export const S3_EP01_ENDCARD_FRAME = S3_EP01_SHOCK_CUT_FRAME + 72;

const Scene03World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const hendraMouth = getSceneMouthOpen(SCENE, "Pak Hendra", frame);
  const dimasMouth = getSceneMouthOpen(SCENE, "Mas Dimas", frame);
  const hendraTalking = isSpeakerTurnActive(SCENE, "Pak Hendra", frame);
  const dimasTalking = isSpeakerTurnActive(SCENE, "Mas Dimas", frame);

  const isShockBeat = frame >= S3_EP01_SHOCK_CUT_FRAME;

  // Cinematic climax progression:
  // 1. Confident Pak Hendra standing & pitching
  // 2. Sharp low-angle level CloseUp on Mas Dimas cutting in
  // 3. Dolly/crash zoom + 4° Dutch angle on pale sweating Pak Hendra glancing sharply at Raka!
  const shot = (() => {
    if (frame < S3_EP01_SLIDE_EXIT - 6) {
      // Tight confident pitch MCU straight on Pak Hendra's face (clear of table right edge x=1.375!)
      return {
        fromPos: [0.68, 1.44, 1.62] as [number, number, number],
        toPos: [0.84, 1.42, 1.28] as [number, number, number],
        fromTgt: [1.78, 1.22, -0.62] as [number, number, number],
        toTgt: [1.78, 1.24, -0.62] as [number, number, number],
        fromFov: 42,
        toFov: 38,
        fromRoll: 0,
        toRoll: 0,
        s: 0,
        e: Math.max(1, S3_EP01_SLIDE_EXIT - 7),
        drift: 0,
        shake: 0,
      };
    }
    if (frame < S3_EP01_SHOCK_CUT_FRAME) {
      // Sharp low-angle level MCU on razor-sharp Mas Dimas cutting in
      return {
        fromPos: [-0.14, 1.2, 1.12] as [number, number, number],
        toPos: [-0.24, 1.22, 0.78] as [number, number, number],
        fromTgt: [-0.86, 1.18, -1.24] as [number, number, number],
        toTgt: [-0.86, 1.2, -1.24] as [number, number, number],
        fromFov: 40,
        toFov: 38,
        fromRoll: 0,
        toRoll: 0,
        s: S3_EP01_SLIDE_EXIT - 6,
        e: Math.max(S3_EP01_SLIDE_EXIT, S3_EP01_SHOCK_CUT_FRAME - 1),
        drift: 0,
        shake: 0,
      };
    }
    // Vertigo dolly-zoom + 3.5° Dutch angle centered cleanly on Pak Hendra [1.78,-0.62]
    // Zero table clipping on right arm, zero board "SYNC" corner ("WC"), zero Raka peeking edge!
    return {
      fromPos: [1.74, 1.42, 1.56] as [number, number, number],
      toPos: [1.76, 1.4, 1.86] as [number, number, number],
      fromTgt: [1.78, 1.26, -0.62] as [number, number, number],
      toTgt: [1.78, 1.28, -0.62] as [number, number, number],
      fromFov: 42,
      toFov: 32,
      fromRoll: 0,
      toRoll: 3.5,
      s: S3_EP01_SHOCK_CUT_FRAME,
      e: S3_EP01_ENDCARD_FRAME,
      drift: 0.008,
      shake: frame < S3_EP01_SHOCK_CUT_FRAME + 14 ? 0.01 : 0,
    };
  })();

  // When shocked, Pak Hendra pivots body open toward camera (-0.22) and glances right-front (+0.36) toward Raka
  // Total head angle = +0.14 rad -> dramatic front-3/4 horrified face straight toward camera!
  const hendraGlareYaw = isShockBeat ? 0.36 : 0;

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
        shakeAmount={shot.shake}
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
        expression={dimasTalking ? "stressed" : "professional"}
        pose={dimasTalking ? "pointing" : "sitting_idle"}
        isTalking={dimasTalking}
        mouthOpen={dimasMouth}
        season3Quality
      />
      <IjalCharacter3D
        position={[0.02, 0.08, -1.24]}
        rotation={[0, 0.14, 0]}
        expression="neutral"
        pose="sitting_idle"
        headYaw={0.18}
        showLanyard
        season3Quality
      />
      <PakHendraCharacter3D
        position={[1.78, 0, -0.62]}
        rotation={[0, isShockBeat ? -0.22 : -0.56, 0]}
        scale={1.04}
        expression={isShockBeat ? "shocked" : hendraTalking ? "warm_smile" : "neutral"}
        pose={isShockBeat ? "idle" : "persuasive"}
        sweating={isShockBeat}
        headYaw={hendraGlareYaw}
        isTalking={hendraTalking}
        mouthOpen={hendraMouth}
        mouthPreset={isShockBeat ? "shock_o" : undefined}
        season3Quality
      />
      <RakaCharacter3D
        position={[2.58, 0, -0.22]}
        rotation={[0, -0.62, 0]}
        scale={0.98}
        expression={isShockBeat ? "shocked" : "awkward"}
        pose="idle"
        headPitch={isShockBeat ? 0.16 : 0.08}
        season3Quality
      />
    </StudioCanvas3D>
  );
};

export const Scene03SlideCliffhanger: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      {frame < S3_EP01_ENDCARD_FRAME && <Scene03World3D />}

      <Sequence from={SCENE.voDelayFrames} durationInFrames={SCENE.voDurationFrames + 10}>
        <Audio src={staticFile(SCENE.audioFile)} volume={1} />
      </Sequence>

      <Sequence from={S3_EP01_SLIDE_ENTER} durationInFrames={22}>
        <Audio src={staticFile("episodes/s3-ep01-salah-meja-pak/sfx/sfx_ui_pop.wav")} volume={0.44} />
      </Sequence>
      <Sequence from={S3_EP01_SLIDE_HIGHLIGHT} durationInFrames={36}>
        <Audio src={staticFile("episodes/s3-ep01-salah-meja-pak/sfx/sfx_hook_tension_sting.wav")} volume={0.4} />
      </Sequence>
      <Sequence from={S3_EP01_SHOCK_CUT_FRAME} durationInFrames={46}>
        <Audio src={staticFile("episodes/s3-ep01-salah-meja-pak/sfx/sfx_bass_drop.wav")} volume={0.85} />
      </Sequence>

      {frame < S3_EP01_ENDCARD_FRAME && (
        <>
          <ProposalSlideOverlay
            variant="ep1_old_template"
            enterFrame={S3_EP01_SLIDE_ENTER}
            highlightFrame={S3_EP01_SLIDE_HIGHLIGHT}
            exitFrame={S3_EP01_SLIDE_EXIT}
          />
          <Sequence from={SCENE.voDelayFrames}>
            <FloatingCaptions
              captions={SCENE.captions}
              showSpeakerLabel
              speakerColors={S3_EP01_SPEAKER_COLORS}
              emphasisWords={S3_EP01_EMPHASIS_WORDS}
              emphasisPhrases={S3_EP01_EMPHASIS_PHRASES}
              style={{ bottom: 420, left: 80, right: 140 }}
            />
          </Sequence>
        </>
      )}

      {frame >= S3_EP01_ENDCARD_FRAME && (
        <Sequence from={S3_EP01_ENDCARD_FRAME} durationInFrames={Math.max(30, SCENE.durationInFrames - S3_EP01_ENDCARD_FRAME)}>
          <CliffhangerEndCard
            headline="BERSAMBUNG..."
            dayTag="CERITA IJAL • SEASON 3 • EPS 2"
            accentColor="#ef4444"
          />
        </Sequence>
      )}
    </AbsoluteFill>
  );
};
