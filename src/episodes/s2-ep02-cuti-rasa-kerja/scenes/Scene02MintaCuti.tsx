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
import { LoleCharacter3D, PakHendraCharacter3D } from "../../../shared/three/OfficeCharacters3D";
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import { OfficeDeskSet } from "../../../shared/three/sets/OfficeDeskSet3D";
import {
  getS2Ep02SceneTiming,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  S2_EP02_EMPHASIS_PHRASES,
  S2_EP02_EMPHASIS_WORDS,
  S2_EP02_SPEAKER_COLORS,
} from "../data";

const SCENE = getS2Ep02SceneTiming("s2_minta_cuti");
const I1_START = SCENE.speakerTurns[0]?.startFrame ?? 24;
const P2_START = SCENE.speakerTurns[3]?.startFrame ?? 390;
const I3_START = SCENE.speakerTurns[4]?.startFrame ?? 510;
const P3_START = SCENE.speakerTurns[5]?.startFrame ?? 650;
const P3_END = SCENE.speakerTurns[5]?.endFrame ?? 760;
const L1_START = SCENE.speakerTurns[6]?.startFrame ?? 790;
const I4_START = SCENE.speakerTurns[7]?.startFrame ?? 900;

const HENDRA_LEAVE_START = P3_END + 4;
const HENDRA_LEAVE_END = Math.max(HENDRA_LEAVE_START + 28, L1_START + 12);

const Scene02World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const ijalMouth = getSceneMouthOpen(SCENE, "Ijal", frame);
  const hendraMouth = getSceneMouthOpen(SCENE, "Pak Hendra", frame);
  const loleMouth = getSceneMouthOpen(SCENE, "Lole", frame);

  const ijalTalking = isSpeakerTurnActive(SCENE, "Ijal", frame);
  const hendraTalking = isSpeakerTurnActive(SCENE, "Pak Hendra", frame);
  const loleTalking = isSpeakerTurnActive(SCENE, "Lole", frame);

  // Pak Hendra walks past Ijal's desk, stops when called, then leaves displeased after P3_END
  const enterT = interpolate(frame, [0, Math.max(16, I1_START - 2)], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const leaveT = interpolate(frame, [HENDRA_LEAVE_START, HENDRA_LEAVE_END], [0, 1], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const hendraEntering = frame < Math.max(16, I1_START - 4);
  const hendraLeaving = frame >= HENDRA_LEAVE_START && frame < HENDRA_LEAVE_END;
  const hendraVisible = frame < HENDRA_LEAVE_END + 6;
  const hendraWalking = hendraEntering || hendraLeaving;

  const hendraX = hendraLeaving
    ? interpolate(leaveT, [0, 1], [-0.16, 1.35])
    : interpolate(enterT, [0, 1], [-1.05, -0.16]);
  const hendraZ = hendraLeaving
    ? interpolate(leaveT, [0, 1], [0.28, 0.72])
    : interpolate(enterT, [0, 1], [0.58, 0.28]);
  const hendraRotY = hendraLeaving
    ? interpolate(leaveT, [0, 0.35, 1], [0.56, 1.25, 1.48])
    : interpolate(enterT, [0, 1], [0.95, 0.56]);

  const ijalLookAtLole = interpolate(frame, [L1_START - 6, L1_START + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ijalRotY = interpolate(ijalLookAtLole, [0, 1], [-0.52, -0.68]);

  const shot = (() => {
    if (frame < P2_START - 2) {
      return {
        fromPos: [0.28, 1.42, 3.6] as [number, number, number],
        toPos: [0.26, 1.4, 3.4] as [number, number, number],
        fromTgt: [0.28, 1.16, 0.18] as [number, number, number],
        toTgt: [0.28, 1.16, 0.18] as [number, number, number],
        s: 0,
        e: Math.max(1, P2_START - 3),
      };
    }
    if (frame < I3_START - 2) {
      // Close-up Pak Hendra sighing passive-aggressively
      return {
        fromPos: [0.06, 1.42, 1.98] as [number, number, number],
        toPos: [0.02, 1.4, 1.84] as [number, number, number],
        fromTgt: [-0.15, 1.26, 0.26] as [number, number, number],
        toTgt: [-0.15, 1.26, 0.26] as [number, number, number],
        s: P2_START - 2,
        e: Math.max(P2_START, I3_START - 3),
      };
    }
    if (frame < P3_START - 2) {
      // Close-up Ijal politely holding his ground
      return {
        fromPos: [0.46, 1.36, 1.96] as [number, number, number],
        toPos: [0.5, 1.34, 1.82] as [number, number, number],
        fromTgt: [0.74, 1.18, 0.14] as [number, number, number],
        toTgt: [0.74, 1.18, 0.14] as [number, number, number],
        s: I3_START - 2,
        e: Math.max(I3_START, P3_START - 3),
      };
    }
    if (frame < L1_START - 4) {
      // Medium 2-shot Pak Hendra reluctantly agreeing then walking away
      return {
        fromPos: [0.26, 1.4, 3.45] as [number, number, number],
        toPos: [0.26, 1.39, 3.28] as [number, number, number],
        fromTgt: [0.28, 1.16, 0.18] as [number, number, number],
        toTgt: [0.28, 1.16, 0.18] as [number, number, number],
        s: P3_START - 2,
        e: Math.max(P3_START, L1_START - 5),
      };
    }
    if (frame < I4_START - 2) {
      // Cut to Lole chiming in from next cubicle
      return {
        fromPos: [-1.02, 1.38, 2.08] as [number, number, number],
        toPos: [-1.06, 1.36, 1.92] as [number, number, number],
        fromTgt: [-1.42, 1.16, 0.12] as [number, number, number],
        toTgt: [-1.42, 1.16, 0.12] as [number, number, number],
        s: L1_START - 4,
        e: Math.max(L1_START, I4_START - 3),
      };
    }
    // Closing shot Ijal smiling lightly ("Yang penting besok gua nggak usah lihat Excel seharian, Le.")
    return {
      fromPos: [0.44, 1.36, 1.98] as [number, number, number],
      toPos: [0.48, 1.34, 1.82] as [number, number, number],
      fromTgt: [0.74, 1.18, 0.14] as [number, number, number],
      toTgt: [0.74, 1.18, 0.14] as [number, number, number],
      s: I4_START - 2,
      e: Math.max(I4_START, SCENE.durationInFrames),
    };
  })();

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={1.06}
      camera={{ position: [0.28, 1.42, 3.6], fov: 46 }}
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
        keyPosition={[2.6, 5.0, 3.6]}
        rimPosition={[-1.8, 3.6, -2.0]}
      />
      <directionalLight position={[1.4, 3.4, 3.0]} intensity={0.45} color="#fff7ed" />

      <OfficeDeskSet
        mood="office_day"
        overtimeLevel={0}
        loleChairPosition={[-1.48, 0, 0.12]}
        loleChairRotationY={0.42}
        ijalChairPosition={[0.76, 0, 0.14]}
        ijalChairRotationY={ijalRotY}
      />

      {/* Lole at Next Cubicle Chiming In */}
      <LoleCharacter3D
        position={[-1.48, 0.08, 0.12]}
        rotation={[0, 0.42, 0]}
        pose="sitting_coffee"
        expression={frame >= L1_START ? "flat" : "relaxed"}
        isTalking={loleTalking}
        mouthPreset={loleTalking ? "open_talk" : "neutral"}
        mouthOpen={loleMouth}
        headYaw={frame >= L1_START ? -0.18 : 0.12}
      />

      {/* Pak Hendra Walking Up & Leaving Displeased */}
      {hendraVisible && (
        <PakHendraCharacter3D
          position={[hendraX, 0, hendraZ]}
          rotation={[0, hendraRotY, 0]}
          pose={hendraWalking ? "walking" : hendraTalking ? "persuasive" : "hands_hips"}
          expression={frame >= P2_START ? "neutral" : "persuasive"}
          isTalking={hendraTalking}
          mouthPreset={hendraTalking ? "open_talk" : "neutral"}
          mouthOpen={hendraMouth}
          headPitch={0.04}
        />
      )}

      {/* Ijal Seated */}
      <IjalCharacter3D
        position={[0.76, 0.08, 0.14]}
        rotation={[0, ijalRotY, 0]}
        pose="sitting_idle"
        expression={frame >= I4_START ? "aha" : frame >= P2_START && frame < L1_START ? "neutral" : "curious"}
        isTalking={ijalTalking}
        mouthPreset={ijalTalking ? "open_talk" : frame >= I4_START ? "smile" : "neutral"}
        mouthOpen={ijalMouth}
        browLift={frame >= I4_START ? 0.014 : 0.004}
        eyeGaze={[-0.28, 0.04]}
        showLanyard
        season2Quality
      />
    </StudioCanvas3D>
  );
};

export const Scene02MintaCuti: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#e2e8f0" }}>
      <Scene02World3D />

      {SCENE.audioFile ? (
        <Audio from={SCENE.voDelayFrames} src={staticFile(SCENE.audioFile)} volume={1.0} />
      ) : null}

      <Sequence from={2} durationInFrames={22}>
        <Audio src={staticFile("episodes/s2-ep02-cuti-rasa-kerja/sfx/sfx_footsteps_calm.wav")} volume={0.3} />
      </Sequence>
      <Sequence from={HENDRA_LEAVE_START} durationInFrames={36}>
        <Audio src={staticFile("episodes/s2-ep02-cuti-rasa-kerja/sfx/sfx_footsteps_calm.wav")} volume={0.32} />
      </Sequence>

      <FloatingCaptions
        captions={SCENE.captions}
        from={SCENE.voDelayFrames}
        showSpeakerLabel
        speakerColors={S2_EP02_SPEAKER_COLORS}
        emphasisWords={S2_EP02_EMPHASIS_WORDS}
        emphasisPhrases={S2_EP02_EMPHASIS_PHRASES}
        style={{ bottom: 440, left: 80, right: 140 }}
      />
    </AbsoluteFill>
  );
};
