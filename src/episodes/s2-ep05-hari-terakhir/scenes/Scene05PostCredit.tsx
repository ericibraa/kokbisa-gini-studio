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
import { Season3TeaserCard } from "../../../shared/components/Season2Overlays";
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
  getS2Ep05SceneTiming,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  S2_EP05_EMPHASIS_PHRASES,
  S2_EP05_EMPHASIS_WORDS,
  S2_EP05_SPEAKER_COLORS,
} from "../data";

const SCENE = getS2Ep05SceneTiming("s5_post_credit");
const M1_START = SCENE.speakerTurns[0]?.startFrame ?? 24;
const I1_START = SCENE.speakerTurns[1]?.startFrame ?? 140;
const I1_END = SCENE.speakerTurns[1]?.endFrame ?? 172;
const P1_END = SCENE.speakerTurns[2]?.endFrame ?? 250;
const R1_START = SCENE.speakerTurns[3]?.startFrame ?? 292;
const R1_END = SCENE.speakerTurns[3]?.endFrame ?? 316;

// After Raka's "J... Jal?", hold 0.9s shocked reaction shot on Ijal before instant hard cut to Season 3 card
export const S5_DOOR_OPEN_FRAME = I1_END + 5;
export const S5_FREEZE_SHOCK_FRAME = P1_END + 2;
export const S5_RAKA_CU_FRAME = Math.max(P1_END + 16, R1_START - 6);
export const S5_IJAL_REACT_FRAME = R1_END + 1;
export const S5_HARD_CUT_FRAME = S5_IJAL_REACT_FRAME + 27;

const Scene05World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const dimasMouth = getSceneMouthOpen(SCENE, "Mas Dimas", frame);
  const ijalMouth = getSceneMouthOpen(SCENE, "Ijal", frame);
  const hendraMouth = getSceneMouthOpen(SCENE, "Pak Hendra", frame);
  const rakaMouth = getSceneMouthOpen(SCENE, "Raka", frame);

  const dimasTalking = isSpeakerTurnActive(SCENE, "Mas Dimas", frame);
  const ijalTalking = isSpeakerTurnActive(SCENE, "Ijal", frame);
  const hendraTalking = isSpeakerTurnActive(SCENE, "Pak Hendra", frame);
  const rakaTalking = isSpeakerTurnActive(SCENE, "Raka", frame);

  // Swing modern wooden conference door wide open (>= 104 deg) FIRST before either walks through doorway
  const doorOpenAngle = interpolate(frame, [S5_DOOR_OPEN_FRAME, S5_DOOR_OPEN_FRAME + 18], [0, 1.82], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Enter staggered along open left-center channel [1.50..1.70] until clear inside room, so Raka never touches open door leaf
  const enterT = interpolate(frame, [S5_DOOR_OPEN_FRAME + 13, S5_FREEZE_SHOCK_FRAME], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const areWalkingIn = frame >= S5_DOOR_OPEN_FRAME + 13 && frame < S5_FREEZE_SHOCK_FRAME - 2;
  const isShockFrozen = frame >= S5_FREEZE_SHOCK_FRAME;

  const hendraX = interpolate(enterT, [0, 1], [1.5, 1.28]);
  const hendraZ = interpolate(enterT, [0, 1], [-3.65, -1.68]);
  const rakaX = interpolate(enterT, [0, 0.56, 1], [1.62, 1.7, 2.06]);
  const rakaZ = interpolate(enterT, [0, 1], [-4.12, -1.52]);

  const isReactionBeat = frame >= S5_IJAL_REACT_FRAME && frame < S5_HARD_CUT_FRAME;

  // Turn head left toward Ijal & Mas Dimas right as they notice who is sitting across the table
  const spotIjalYaw = interpolate(
    frame,
    [S5_FREEZE_SHOCK_FRAME - 4, S5_FREEZE_SHOCK_FRAME + 8],
    [0.08, -0.52],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const shot = (() => {
    if (frame < I1_START - 2) {
      // Angled 3/4 Medium2Shot from left + slight SlowDollyIn so PT NUSANTARA board & diamond logo fit cleanly inside left margin
      return {
        fromPos: [-1.06, 1.56, 2.1] as [number, number, number],
        toPos: [-0.88, 1.52, 1.82] as [number, number, number],
        fromTgt: [-0.46, 1.44, -1.78] as [number, number, number],
        toTgt: [-0.46, 1.42, -1.74] as [number, number, number],
        s: 0,
        e: Math.max(1, I1_START - 3),
      };
    }
    if (frame < S5_DOOR_OPEN_FRAME) {
      // Clean angled CloseUp confident smiling Ijal: "Siap, Mas."
      return {
        fromPos: [0.4, 1.4, 0.36] as [number, number, number],
        toPos: [0.34, 1.38, 0.2] as [number, number, number],
        fromTgt: [0.02, 1.24, -1.24] as [number, number, number],
        toTgt: [0.02, 1.24, -1.24] as [number, number, number],
        s: I1_START - 2,
        e: Math.max(I1_START, S5_DOOR_OPEN_FRAME - 1),
      };
    }
    if (frame < S5_FREEZE_SHOCK_FRAME + 2) {
      // Wider Medium2Shot of doorway so BOTH Pak Hendra & Raka plus open door fit cleanly inside frame
      return {
        fromPos: [1.28, 1.54, 1.56] as [number, number, number],
        toPos: [1.38, 1.48, 1.06] as [number, number, number],
        fromTgt: [1.68, 1.24, -1.78] as [number, number, number],
        toTgt: [1.68, 1.24, -1.68] as [number, number, number],
        s: S5_DOOR_OPEN_FRAME,
        e: S5_FREEZE_SHOCK_FRAME + 1,
      };
    }
    if (frame < S5_RAKA_CU_FRAME) {
      // Quick CloseUp: Pak Hendra eyes popping wide open in shock (clear headroom)
      return {
        fromPos: [0.84, 1.42, 0.22] as [number, number, number],
        toPos: [0.82, 1.4, 0.08] as [number, number, number],
        fromTgt: [1.3, 1.26, -1.68] as [number, number, number],
        toTgt: [1.3, 1.26, -1.68] as [number, number, number],
        s: S5_FREEZE_SHOCK_FRAME + 2,
        e: Math.max(S5_FREEZE_SHOCK_FRAME + 4, S5_RAKA_CU_FRAME - 1),
      };
    }
    if (frame < S5_IJAL_REACT_FRAME) {
      // Quick CloseUp from front-left on Raka so BOTH shocked eyes & stammer are unobstructed: "J... Jal?"
      return {
        fromPos: [1.58, 1.38, 0.08] as [number, number, number],
        toPos: [1.6, 1.36, -0.06] as [number, number, number],
        fromTgt: [2.08, 1.24, -1.52] as [number, number, number],
        toTgt: [2.08, 1.24, -1.52] as [number, number, number],
        s: S5_RAKA_CU_FRAME,
        e: Math.max(S5_RAKA_CU_FRAME + 2, S5_IJAL_REACT_FRAME - 1),
      };
    }
    // Quick whip zoom-in reaction shot (~0.9s) on silent shocked Ijal at the presentation table
    return {
      fromPos: [0.58, 1.42, 0.52] as [number, number, number],
      toPos: [0.46, 1.39, 0.16] as [number, number, number],
      fromTgt: [-0.04, 1.24, -1.24] as [number, number, number],
      toTgt: [-0.04, 1.24, -1.24] as [number, number, number],
      s: S5_IJAL_REACT_FRAME,
      e: S5_HARD_CUT_FRAME,
    };
  })();

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={1.08}
      camera={{ position: [-0.26, 1.56, 1.88], fov: 46 }}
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
        mood="warm_bright"
        keyPosition={[2.4, 5.4, 3.8]}
        rimPosition={[-2.2, 4.0, -2.0]}
      />
      <directionalLight position={[1.2, 3.6, 3.2]} intensity={0.55} color="#f0f9ff" />

      <MeetingRoomSet
        preset="modern_bright"
        doorOpenAngle={doorOpenAngle}
        centerLaptopVariant="dashboard"
      />

      {/* Team seats behind bright oak conference desk */}
      <OfficeRollingChair3D position={[-0.86, 0, -1.32]} rotation={[0, 0.24, 0]} />
      <OfficeRollingChair3D position={[0.02, 0, -1.32]} rotation={[0, 0.12, 0]} />

      {/* Mas Dimas (New Modern Tech/Project Lead) */}
      <MasDimasCharacter3D
        position={[-0.86, 0.08, -1.24]}
        rotation={[0, 0.42, 0]}
        pose={dimasTalking ? "talking" : "sitting_idle"}
        expression="warm"
        isTalking={dimasTalking}
        mouthPreset={dimasTalking ? "open_talk" : "smile"}
        mouthOpen={dimasMouth}
        headYaw={frame >= M1_START && frame < I1_START ? 0.34 : 0.14}
      />

      {/* Confident Professional Ijal -> Shocked Reaction Beat on spotting Pak Hendra & Raka */}
      <IjalCharacter3D
        position={[0.02, 0.08, -1.24]}
        rotation={[0, 0.12, 0]}
        pose={isReactionBeat ? "sitting_idle" : ijalTalking ? "talking" : "sitting_idle"}
        expression={isReactionBeat ? "shocked" : "proud"}
        shockFreeze={isReactionBeat}
        isTalking={!isReactionBeat && ijalTalking}
        mouthPreset={isReactionBeat ? "neutral" : ijalTalking ? "open_talk" : "smile"}
        mouthOpen={isReactionBeat ? 0 : ijalMouth}
        browLift={isReactionBeat ? 0.042 : 0}
        eyeGaze={isReactionBeat ? [0.28, 0.04] : [0, 0]}
        headYaw={
          isReactionBeat
            ? -0.36
            : frame >= M1_START && frame < S5_DOOR_OPEN_FRAME
              ? -0.32
              : -0.26
        }
        showLanyard
        season2Quality
      />

      {/* Former Boss Pak Hendra walking in confident -> FROZEN in shock */}
      <PakHendraCharacter3D
        position={[hendraX, 0, hendraZ]}
        rotation={[0, isShockFrozen ? -0.35 : -0.14, 0]}
        pose={areWalkingIn ? "walking" : isShockFrozen ? "idle" : hendraTalking ? "persuasive" : "idle"}
        expression={isShockFrozen ? "shocked" : "warm_smile"}
        isTalking={hendraTalking}
        mouthPreset={isShockFrozen ? "shock_o" : hendraTalking ? "open_talk" : "smile"}
        mouthOpen={isShockFrozen ? 0.18 : hendraMouth}
        headYaw={spotIjalYaw}
      />

      {/* Former Senior Lead Raka walking in -> FROZEN stammering "J... Jal?" */}
      <RakaCharacter3D
        position={[rakaX, 0, rakaZ]}
        rotation={[0, isShockFrozen ? -0.4 : -0.18, 0]}
        pose={areWalkingIn ? "walking" : isShockFrozen ? "idle" : "idle"}
        expression={isShockFrozen ? "shocked" : "friendly"}
        isTalking={rakaTalking}
        mouthPreset={rakaTalking ? "open_talk" : isShockFrozen ? "shock_o" : "neutral"}
        mouthOpen={rakaTalking ? rakaMouth : isShockFrozen ? 0.24 : 0}
        headYaw={spotIjalYaw}
      />
    </StudioCanvas3D>
  );
};

export const Scene05PostCredit: React.FC = () => {
  const frame = useCurrentFrame();
  const showTeaserCut = frame >= S5_HARD_CUT_FRAME;

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000", overflow: "hidden" }}>
      {!showTeaserCut && <Scene05World3D />}

      {/* Strictly stop VO track on exact hard cut frame after "J... Jal?" */}
      {SCENE.audioFile ? (
        <Sequence
          from={SCENE.voDelayFrames}
          durationInFrames={Math.max(1, S5_HARD_CUT_FRAME - SCENE.voDelayFrames)}
        >
          <Audio src={staticFile(SCENE.audioFile)} volume={1.0} />
        </Sequence>
      ) : null}

      <Sequence from={S5_DOOR_OPEN_FRAME} durationInFrames={32}>
        <Audio src={staticFile("episodes/s2-ep05-hari-terakhir/sfx/sfx_door_open.wav")} volume={0.55} />
      </Sequence>

      <Sequence from={S5_IJAL_REACT_FRAME} durationInFrames={28}>
        <Audio src={staticFile("episodes/s2-ep05-hari-terakhir/sfx/sfx_hook_tension_sting.wav")} volume={0.34} />
      </Sequence>

      <Sequence from={S5_HARD_CUT_FRAME} durationInFrames={Math.max(30, SCENE.durationInFrames - S5_HARD_CUT_FRAME)}>
        <Audio src={staticFile("episodes/s2-ep05-hari-terakhir/sfx/sfx_bass_drop.wav")} volume={0.92} />
      </Sequence>

      {!showTeaserCut && (
        <FloatingCaptions
          captions={SCENE.captions}
          from={SCENE.voDelayFrames}
          showSpeakerLabel
          speakerColors={S2_EP05_SPEAKER_COLORS}
          emphasisWords={S2_EP05_EMPHASIS_WORDS}
          emphasisPhrases={S2_EP05_EMPHASIS_PHRASES}
          style={{ bottom: 440, left: 80, right: 140 }}
        />
      )}

      {showTeaserCut && <Season3TeaserCard title="SEASON 3 — COMING SOON" />}
    </AbsoluteFill>
  );
};
