import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FloatingCaptions } from "../../../shared/components/FloatingCaptions";
import { CliffhangerEndCard } from "../../../shared/components/Season2Overlays";
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import { RakaCharacter3D } from "../../../shared/three/OfficeCharacters3D";
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import { OfficeDeskSet } from "../../../shared/three/sets/OfficeDeskSet3D";
import {
  getS2Ep04SceneTiming,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  S2_EP04_EMPHASIS_PHRASES,
  S2_EP04_EMPHASIS_WORDS,
  S2_EP04_SPEAKER_COLORS,
} from "../data";

const SCENE = getS2Ep04SceneTiming("s3_h_min_1");
const RAKA_LINE_START = SCENE.speakerTurns[0]?.startFrame ?? 48;
const RAKA_LINE_END = SCENE.speakerTurns[0]?.endFrame ?? 170;

export const S3_BASS_DROP_FRAME = RAKA_LINE_END + 6;
const BERSAMBUNG_START = S3_BASS_DROP_FRAME + 28;

const Scene03World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const rakaMouth = getSceneMouthOpen(SCENE, "Raka", frame);
  const rakaTalking = isSpeakerTurnActive(SCENE, "Raka", frame);

  const walkT = interpolate(frame, [0, Math.max(18, RAKA_LINE_START - 4)], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const isWalking = frame < RAKA_LINE_START - 6;

  const rakaX = interpolate(walkT, [0, 1], [-1.15, -0.18]);
  const rakaZ = interpolate(walkT, [0, 1], [0.58, 0.24]);
  const rakaRotY = interpolate(walkT, [0, 1], [0.85, 0.56]);

  const isCliffhangerDrop = frame >= S3_BASS_DROP_FRAME;

  const shot = (() => {
    if (isCliffhangerDrop) {
      // Dramatic close-up of Ijal frozen suspicious/surprised
      return {
        fromPos: [0.46, 1.32, 1.46] as [number, number, number],
        toPos: [0.48, 1.3, 1.24] as [number, number, number],
        fromTgt: [0.76, 1.18, 0.14] as [number, number, number],
        toTgt: [0.76, 1.18, 0.14] as [number, number, number],
        s: S3_BASS_DROP_FRAME,
        e: Math.max(S3_BASS_DROP_FRAME + 24, SCENE.durationInFrames),
      };
    }
    if (frame >= RAKA_LINE_START - 4) {
      // Tense medium-close on pale, dead-serious Raka
      return {
        fromPos: [0.12, 1.4, 2.02] as [number, number, number],
        toPos: [0.06, 1.38, 1.82] as [number, number, number],
        fromTgt: [-0.16, 1.24, 0.24] as [number, number, number],
        toTgt: [-0.16, 1.24, 0.24] as [number, number, number],
        s: RAKA_LINE_START - 4,
        e: S3_BASS_DROP_FRAME - 1,
      };
    }
    return {
      fromPos: [0.28, 1.44, 3.55] as [number, number, number],
      toPos: [0.24, 1.42, 3.3] as [number, number, number],
      fromTgt: [0.26, 1.16, 0.18] as [number, number, number],
      toTgt: [0.26, 1.16, 0.18] as [number, number, number],
      s: 0,
      e: Math.max(1, RAKA_LINE_START - 5),
    };
  })();

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={1.04}
      camera={{ position: [0.28, 1.44, 3.55], fov: 46 }}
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
        tenseMix={frame >= RAKA_LINE_START - 6 ? 0.38 : 0.1}
        keyPosition={[2.6, 5.0, 3.6]}
        rimPosition={[-1.8, 3.6, -2.0]}
      />
      <directionalLight position={[1.4, 3.4, 3.0]} intensity={0.44} color="#fff7ed" />

      <OfficeDeskSet
        mood="office_day"
        tenseMix={frame >= RAKA_LINE_START - 6 ? 0.35 : 0.05}
        overtimeLevel={0}
        loleChairPosition={[-1.48, 0, 0.12]}
        loleChairRotationY={Math.PI - 0.18}
        ijalChairPosition={[0.76, 0, 0.14]}
        ijalChairRotationY={-0.5}
      />

      {/* Pale, Dead-Serious Raka Approaching Ijal's Desk */}
      <RakaCharacter3D
        position={[rakaX, 0, rakaZ]}
        rotation={[0, rakaRotY, 0]}
        pose={isWalking ? "walking" : rakaTalking ? "talking" : "idle"}
        expression="neutral"
        isTalking={rakaTalking}
        mouthPreset={rakaTalking ? "open_talk" : "neutral"}
        mouthOpen={rakaMouth}
        headPitch={0.08}
        headYaw={0.04}
      />

      {/* Ijal Seated Relieved -> Frozen Suspicious/Surprised */}
      <IjalCharacter3D
        position={[0.76, 0.08, 0.14]}
        rotation={[0, -0.5, 0]}
        pose="sitting_idle"
        expression={isCliffhangerDrop ? "curious" : frame < RAKA_LINE_START ? "aha" : "neutral"}
        shockFreeze={isCliffhangerDrop}
        mouthPreset={isCliffhangerDrop ? "neutral" : frame < RAKA_LINE_START ? "smile" : "neutral"}
        eyeGaze={[-0.28, 0.06]}
        showLanyard
        season2Quality
      />
    </StudioCanvas3D>
  );
};

export const Scene03HMin1: React.FC = () => {
  const frame = useCurrentFrame();
  const showCliffhangerCard = frame >= BERSAMBUNG_START;
  const blurT = showCliffhangerCard
    ? interpolate(frame, [BERSAMBUNG_START, BERSAMBUNG_START + 10], [0, 1], {
        easing: Easing.out(Easing.cubic),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;
  const blurPx = blurT * 28;
  const bgBrightness = 1 - blurT * 0.56;
  const bgSaturate = 1 - blurT * 0.18;
  const bgScale = 1 + blurT * 0.1;

  return (
    <AbsoluteFill style={{ backgroundColor: "#040814", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          filter: showCliffhangerCard
            ? `blur(${blurPx}px) brightness(${bgBrightness}) saturate(${bgSaturate})`
            : undefined,
          transform: showCliffhangerCard ? `scale(${bgScale})` : undefined,
          pointerEvents: "none",
        }}
      >
        <Scene03World3D />
      </div>

      {SCENE.audioFile ? (
        <Audio from={SCENE.voDelayFrames} src={staticFile(SCENE.audioFile)} volume={1.0} />
      ) : null}

      <Sequence from={4} durationInFrames={36}>
        <Audio src={staticFile("episodes/s2-ep04-drama-paklaring/sfx/sfx_footsteps_calm.wav")} volume={0.34} />
      </Sequence>
      <Sequence from={S3_BASS_DROP_FRAME} durationInFrames={64}>
        <Audio src={staticFile("episodes/s2-ep04-drama-paklaring/sfx/sfx_bass_drop.wav")} volume={0.86} />
      </Sequence>

      {!showCliffhangerCard && (
        <FloatingCaptions
          captions={SCENE.captions}
          from={SCENE.voDelayFrames}
          showSpeakerLabel
          speakerColors={S2_EP04_SPEAKER_COLORS}
          emphasisWords={S2_EP04_EMPHASIS_WORDS}
          emphasisPhrases={S2_EP04_EMPHASIS_PHRASES}
          style={{ bottom: 440, left: 80, right: 140 }}
        />
      )}

      {showCliffhangerCard && (
        <CliffhangerEndCard headline="BERSAMBUNG..." transparentBackdrop />
      )}
    </AbsoluteFill>
  );
};
