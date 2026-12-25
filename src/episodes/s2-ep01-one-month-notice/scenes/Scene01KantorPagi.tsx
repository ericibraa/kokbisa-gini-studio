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
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import { LoleCharacter3D } from "../../../shared/three/OfficeCharacters3D";
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import { OfficeDeskSet } from "../../../shared/three/sets/OfficeDeskSet3D";
import {
  getS2Ep01SceneTiming,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  S2_EP01_EMPHASIS_PHRASES,
  S2_EP01_EMPHASIS_WORDS,
  S2_EP01_SPEAKER_COLORS,
} from "../data";

const SCENE = getS2Ep01SceneTiming("s1_kantor_pagi");
const L1_START = SCENE.speakerTurns[0]?.startFrame ?? 36;
const I1_START = SCENE.speakerTurns[1]?.startFrame ?? 111;
const L2_START = SCENE.speakerTurns[2]?.startFrame ?? 220;
const I2_START = SCENE.speakerTurns[3]?.startFrame ?? 307;
const L3_START = SCENE.speakerTurns[4]?.startFrame ?? 343;
const L3_END = SCENE.speakerTurns[4]?.endFrame ?? 406;

const LOLE_WALK_START = 0;
const LOLE_WALK_END = Math.max(18, L1_START - 2);

const Scene01DeskWorld3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const loleMouth = getSceneMouthOpen(SCENE, "Lole", frame);
  const ijalMouth = getSceneMouthOpen(SCENE, "Ijal", frame);
  const loleTalking = isSpeakerTurnActive(SCENE, "Lole", frame);
  const ijalTalking = isSpeakerTurnActive(SCENE, "Ijal", frame);

  // Lole walks briskly up to Ijal's cubicle desk holding coffee right at Scene 1 open
  const walkT = interpolate(frame, [LOLE_WALK_START, LOLE_WALK_END], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const isWalking = frame >= LOLE_WALK_START && frame < LOLE_WALK_END - 2;
  const walkPhase = isWalking ? Math.sin(walkT * Math.PI * 2.5) : 0;
  const walkVelocity = isWalking ? Math.cos(walkT * Math.PI * 2.5) : 0;
  const loleX = interpolate(walkT, [0, 1], [-1.18, -0.24]);
  const loleZ = interpolate(walkT, [0, 1], [0.42, 0.25]);
  const loleRotY = interpolate(walkT, [0, 1], [0.82, 0.56]);

  const ijalTurnToLole = interpolate(frame, [6, LOLE_WALK_END], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ijalRotY = interpolate(ijalTurnToLole, [0, 1], [-0.34, -0.54]);

  const inChuckleBeat = frame >= L3_END - 6;
  const chuckleNod = inChuckleBeat ? Math.sin((frame - (L3_END - 6)) * 0.65) * 0.045 : 0;

  // Dynamic editorial shot switcher (Medium2Shot -> CloseUp Lole -> CloseUp Ijal -> Medium2Shot)
  const shot = (() => {
    if (frame < L2_START - 2) {
      return {
        fromPos: [0.24, 1.42, 3.68] as [number, number, number],
        toPos: [0.24, 1.41, 3.45] as [number, number, number],
        fromTgt: [0.25, 1.18, 0.18] as [number, number, number],
        toTgt: [0.25, 1.18, 0.18] as [number, number, number],
        s: 0,
        e: Math.max(1, L2_START - 3),
        easing: "easeOut" as const,
      };
    }
    if (frame < I2_START - 2) {
      return {
        fromPos: [-0.08, 1.38, 1.98] as [number, number, number],
        toPos: [-0.12, 1.36, 1.84] as [number, number, number],
        fromTgt: [-0.22, 1.18, 0.24] as [number, number, number],
        toTgt: [-0.22, 1.18, 0.24] as [number, number, number],
        s: L2_START - 2,
        e: Math.max(L2_START, I2_START - 3),
        easing: "easeOut" as const,
      };
    }
    if (frame < L3_START - 2) {
      return {
        fromPos: [0.48, 1.36, 1.96] as [number, number, number],
        toPos: [0.52, 1.35, 1.82] as [number, number, number],
        fromTgt: [0.74, 1.18, 0.14] as [number, number, number],
        toTgt: [0.74, 1.18, 0.14] as [number, number, number],
        s: I2_START - 2,
        e: Math.max(I2_START, L3_START - 3),
        easing: "easeOut" as const,
      };
    }
    return {
      fromPos: [0.24, 1.41, 3.55] as [number, number, number],
      toPos: [0.24, 1.4, 3.38] as [number, number, number],
      fromTgt: [0.25, 1.18, 0.18] as [number, number, number],
      toTgt: [0.25, 1.18, 0.18] as [number, number, number],
      s: L3_START - 2,
      e: Math.max(L3_START, SCENE.durationInFrames),
      easing: "easeOut" as const,
    };
  })();

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={1.07}
      camera={{ position: [0.24, 1.42, 3.68], fov: 46 }}
    >
      <CinematicCameraRig
        fromPosition={shot.fromPos}
        toPosition={shot.toPos}
        fromTarget={shot.fromTgt}
        toTarget={shot.toTgt}
        startFrame={shot.s}
        endFrame={shot.e}
        easing={shot.easing}
      />

      <ThreePointLighting3D
        mood="morning_bright"
        keyPosition={[2.8, 5.2, 3.6]}
        rimPosition={[-1.8, 3.6, -2.0]}
      />
      <directionalLight position={[1.4, 3.6, 3.2]} intensity={0.48} color="#fff7ed" />

      <OfficeDeskSet
        mood="morning_bright"
        overtimeLevel={0}
        loleChairPosition={[-1.48, 0, 0.1]}
        loleChairRotationY={Math.PI - 0.18}
        ijalChairPosition={[0.76, 0, 0.14]}
        ijalChairRotationY={ijalRotY}
      />

      <LoleCharacter3D
        position={[loleX, 0, loleZ]}
        rotation={[0, loleRotY, 0]}
        pose={isWalking ? "walking" : "holding_coffee"}
        walkPhaseOverride={walkPhase}
        walkVelocityOverride={walkVelocity}
        holdingCup
        gesture={frame >= L3_START ? "toast_coffee" : "default"}
        expression={frame >= L2_START && frame < L3_START ? "flat" : "relaxed"}
        mouthPreset={loleTalking ? "open_talk" : "smile"}
        mouthOpen={loleMouth}
        headYaw={isWalking ? -0.1 : 0.08}
      />

      <IjalCharacter3D
        position={[0.76, 0.08, 0.14]}
        rotation={[0, ijalRotY, 0]}
        expression={
          frame >= I2_START && frame < L3_START
            ? "aha"
            : frame >= I1_START
              ? "proud"
              : "curious"
        }
        pose="holding_mug"
        isTalking={ijalTalking}
        mouthPreset={ijalTalking ? "open_talk" : "smile"}
        mouthOpen={ijalMouth}
        headPitch={chuckleNod}
        headYaw={frame >= I2_START && frame < L3_START ? 0.06 : 0}
        browLift={frame >= I2_START && frame < L3_START ? 0.015 : 0.008}
        eyeGaze={[-0.26, 0.05]}
        showLanyard
        season2Quality
      />
    </StudioCanvas3D>
  );
};

export const Scene01KantorPagi: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#e2e8f0" }}>
      <Scene01DeskWorld3D />

      {SCENE.audioFile ? (
        <Audio from={SCENE.voDelayFrames} src={staticFile(SCENE.audioFile)} volume={1.0} />
      ) : null}

      <Sequence durationInFrames={36}>
        <Audio src={staticFile("episodes/s2-ep01-one-month-notice/sfx/sfx_footsteps_calm.wav")} volume={0.34} />
      </Sequence>

      <FloatingCaptions
        captions={SCENE.captions}
        from={SCENE.voDelayFrames}
        showSpeakerLabel
        speakerColors={S2_EP01_SPEAKER_COLORS}
        emphasisWords={S2_EP01_EMPHASIS_WORDS}
        emphasisPhrases={S2_EP01_EMPHASIS_PHRASES}
        style={{ bottom: 440, left: 80, right: 140 }}
      />
    </AbsoluteFill>
  );
};
