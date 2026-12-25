import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FloatingCaptions } from "../../../shared/components/FloatingCaptions";
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import {
  MasDimasCharacter3D,
  PakHendraCharacter3D,
} from "../../../shared/three/OfficeCharacters3D";
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import { OfficeDeskSet } from "../../../shared/three/sets/OfficeDeskSet3D";
import {
  getKeywordStartFrame,
  getS2WeekendEp01SceneTiming,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  S2_WEEKEND_EP01_EMPHASIS_PHRASES,
  S2_WEEKEND_EP01_EMPHASIS_WORDS,
  S2_WEEKEND_EP01_SPEAKER_COLORS,
} from "../data";
import { CensorBarOverlay, DeploySuccessBadge } from "../WeekendEp01Overlays";

const SCENE = getS2WeekendEp01SceneTiming("s4_ditarik_balik_dan_punchline");
const B2_START = SCENE.beatTurns[1]?.startFrame ?? 204;
const B3_START = SCENE.beatTurns[2]?.startFrame ?? 270;

const PROD_FRAME = getKeywordStartFrame(SCENE, "production", B3_START + 120);
const IJAL_PUNCH_FRAME = Math.max(PROD_FRAME + 72, B3_START + 210);
const CENSOR_EVENT = SCENE.censorEvents[0];
export const S4_CENSOR_START_FRAME = CENSOR_EVENT?.startFrame ?? 680;
export const S4_CENSOR_END_FRAME = CENSOR_EVENT?.endFrame ?? 694;

const Scene04World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const bimaMouth = getSceneMouthOpen(SCENE, "Pak Bima", frame);
  const bayuMouth = getSceneMouthOpen(SCENE, "Bayu", frame);
  const ijalMouth = getSceneMouthOpen(SCENE, "Ijal", frame);

  const bimaTalking = isSpeakerTurnActive(SCENE, "Pak Bima", frame);
  const bayuTalking = isSpeakerTurnActive(SCENE, "Bayu", frame);
  const ijalTalking = isSpeakerTurnActive(SCENE, "Ijal", frame);

  const brightMix = interpolate(frame, [B3_START - 6, B3_START + 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const onIjalPunchline = frame >= IJAL_PUNCH_FRAME;
  const isCensorBeat = frame >= S4_CENSOR_START_FRAME && frame <= S4_CENSOR_END_FRAME;

  const shot = (() => {
    if (frame < B2_START - 2) {
      // Beat 1: Clean 2-shot centered squarely on Pak Bima & Bayu with zero left-edge character clip
      return {
        fromPos: [0.28, 1.5, 4.22] as [number, number, number],
        toPos: [0.28, 1.48, 4.0] as [number, number, number],
        fromTgt: [0.28, 1.2, 0.22] as [number, number, number],
        toTgt: [0.28, 1.2, 0.22] as [number, number, number],
        s: 0,
        e: Math.max(1, B2_START - 3),
      };
    }
    if (frame < B3_START - 2) {
      // Beat 2: Cool composed CloseUp on Bayu ("Siap, Pak. Langsung saya bereskan.")
      return {
        fromPos: [0.38, 1.4, 2.08] as [number, number, number],
        toPos: [0.42, 1.38, 1.92] as [number, number, number],
        fromTgt: [0.75, 1.2, 0.14] as [number, number, number],
        toTgt: [0.75, 1.2, 0.14] as [number, number, number],
        s: B2_START - 2,
        e: Math.max(B2_START, B3_START - 3),
      };
    }
    if (!onIjalPunchline) {
      // Beat 3a: Bright office shot of Bayu shipping directly to prod cleanly
      return {
        fromPos: [0.32, 1.42, 2.48] as [number, number, number],
        toPos: [0.38, 1.4, 2.18] as [number, number, number],
        fromTgt: [0.75, 1.18, 0.14] as [number, number, number],
        toTgt: [0.75, 1.18, 0.14] as [number, number, number],
        s: B3_START - 2,
        e: Math.max(B3_START, IJAL_PUNCH_FRAME - 1),
      };
    }
    // Beat 3b: CloseUp on Ijal delivering the censored punchline
    return {
      fromPos: [-0.82, 1.38, 1.96] as [number, number, number],
      toPos: [-0.86, 1.36, 1.82] as [number, number, number],
      fromTgt: [-0.95, 1.2, 0.14] as [number, number, number],
      toTgt: [-0.95, 1.2, 0.14] as [number, number, number],
      s: IJAL_PUNCH_FRAME,
      e: SCENE.durationInFrames,
    };
  })();

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={1.08}
      camera={{ position: [0.16, 1.44, 3.12], fov: 46 }}
    >
      <CinematicCameraRig
        fromPosition={shot.fromPos}
        toPosition={shot.toPos}
        fromTarget={shot.fromTgt}
        toTarget={shot.toTgt}
        startFrame={shot.s}
        endFrame={shot.e}
        easing="easeOut"
      />

      <ThreePointLighting3D
        mood="office_day"
        blendToMood="morning_bright"
        blendMix={brightMix}
        keyPosition={[2.6, 4.8, 3.4]}
        rimPosition={[-1.8, 3.6, -2.0]}
      />

      <OfficeDeskSet
        mood="office_day"
        blendToMood="morning_bright"
        blendMix={brightMix}
        overtimeLevel={0}
        leftMonitorVariant="dashboard"
        loleChairPosition={[-0.95, 0, 0.14]}
        loleChairRotationY={0.14}
        ijalChairPosition={[0.75, 0, 0.14]}
        ijalChairRotationY={-0.36}
      />

      {/* Pak Bima rushing up beside Bayu in Beat 1–2 */}
      {frame < B3_START + 6 && (
        <PakHendraCharacter3D
          position={[-0.18, 0, 0.34]}
          rotation={[0, 0.56, 0]}
          expression="neutral"
          pose={bimaTalking ? "persuasive" : "hands_hips"}
          sweating
          isTalking={bimaTalking}
          mouthPreset={bimaTalking ? "open_talk" : "neutral"}
          mouthOpen={bimaMouth}
          headYaw={0.1}
        />
      )}

      {/* Bayu seated at right workstation */}
      <MasDimasCharacter3D
        position={[0.75, 0.08, 0.14]}
        rotation={[0, -0.36, 0]}
        pose="sitting_idle"
        expression={frame >= B2_START ? "proud" : "professional"}
        isTalking={bayuTalking}
        mouthPreset={bayuTalking ? "open_talk" : "smile"}
        mouthOpen={bayuMouth}
      />

      {/* Ijal seated at left workstation only during his punchline + censored beep (prevents left-edge clip in Beat 1) */}
      {onIjalPunchline && (
        <IjalCharacter3D
          position={[-0.95, 0.08, 0.14]}
          rotation={[0, 0.14, 0]}
          pose="sitting_idle"
          sitProgress={1}
          expression={isCensorBeat ? "shy" : "curious"}
          isTalking={ijalTalking && !isCensorBeat}
          mouthPreset={isCensorBeat ? "neutral" : ijalTalking ? "open_talk" : "smile"}
          mouthOpen={isCensorBeat ? 0 : ijalMouth}
          browLift={0.015}
          eyeGaze={[0, 0.05]}
          showLanyard
          season2Quality
        />
      )}
    </StudioCanvas3D>
  );
};

export const Scene04BalikDanPunchline: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }}>
      <Scene04World3D />

      {SCENE.audioFile ? (
        <Audio from={SCENE.voDelayFrames} src={staticFile(SCENE.audioFile)} volume={1.0} />
      ) : null}

      <Sequence from={PROD_FRAME} durationInFrames={22}>
        <Audio src={staticFile("episodes/s2-weekend-ep01-rotasi-it/sfx/sfx_ding_success.wav")} volume={0.44} />
      </Sequence>
      <DeploySuccessBadge
        enterFrame={PROD_FRAME}
        exitFrame={IJAL_PUNCH_FRAME - 4}
      />

      {/* Sample-locked Opsi-1 1kHz censor beep + [SENSOR] bar over mouth */}
      <Sequence
        from={S4_CENSOR_START_FRAME}
        durationInFrames={Math.max(16, S4_CENSOR_END_FRAME - S4_CENSOR_START_FRAME + 6)}
      >
        <Audio src={staticFile("episodes/s2-weekend-ep01-rotasi-it/sfx/sfx_censor_beep.wav")} volume={0.58} />
      </Sequence>
      <CensorBarOverlay
        startFrame={S4_CENSOR_START_FRAME}
        endFrame={S4_CENSOR_END_FRAME}
      />

      {frame < S4_CENSOR_START_FRAME && (
        <FloatingCaptions
          captions={SCENE.captions}
          from={SCENE.voDelayFrames}
          showSpeakerLabel
          speakerColors={S2_WEEKEND_EP01_SPEAKER_COLORS}
          emphasisWords={S2_WEEKEND_EP01_EMPHASIS_WORDS}
          emphasisPhrases={S2_WEEKEND_EP01_EMPHASIS_PHRASES}
          style={{ bottom: 440, left: 80, right: 140 }}
        />
      )}
    </AbsoluteFill>
  );
};
