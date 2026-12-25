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
  PakHendraCharacter3D,
  RakaCharacter3D,
} from "../../../shared/three/OfficeCharacters3D";
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import { ClayLaptop3D } from "../../../shared/three/sets/MeetingRoomSet3D";
import { OfficeDeskSet } from "../../../shared/three/sets/OfficeDeskSet3D";
import {
  getS2Ep03SceneTiming,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  S2_EP03_EMPHASIS_PHRASES,
  S2_EP03_EMPHASIS_WORDS,
  S2_EP03_SPEAKER_COLORS,
} from "../data";

const SCENE = getS2Ep03SceneTiming("s0_klarifikasi_sabotase");
const I1_START = SCENE.speakerTurns[0]?.startFrame ?? 48;
const P1_START = SCENE.speakerTurns[1]?.startFrame ?? 283;
const P1_END = SCENE.speakerTurns[1]?.endFrame ?? 379;

export const S0_HISTORY_CLICK_FRAME = 26;
const MEDIUM_CUT_FRAME = 86;
const IJAL_CLOSEUP_FRAME = 178;
const HENDRA_CLOSEUP_FRAME = Math.max(272, P1_START - 8);
const LAPTOP_CLOSE_START = Math.max(P1_END - 8, 372);

const Scene00World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const ijalMouth = getSceneMouthOpen(SCENE, "Ijal", frame);
  const hendraMouth = getSceneMouthOpen(SCENE, "Pak Hendra", frame);
  const ijalTalking = isSpeakerTurnActive(SCENE, "Ijal", frame);
  const hendraTalking = isSpeakerTurnActive(SCENE, "Pak Hendra", frame);

  const laptopClose = interpolate(
    frame,
    [LAPTOP_CLOSE_START, Math.min(SCENE.durationInFrames - 2, LAPTOP_CLOSE_START + 22)],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Animated pointer inside the 3D laptop screen moving to click "Version History" at frame 26
  const cursorT = interpolate(frame, [4, S0_HISTORY_CLICK_FRAME - 2], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const screenCursor =
    frame < MEDIUM_CUT_FRAME - 6
      ? {
          x: interpolate(cursorT, [0, 1], [0.42, 0.82]),
          y: interpolate(cursorT, [0, 1], [0.64, 0.08]),
          clicking: frame >= S0_HISTORY_CLICK_FRAME - 2 && frame <= S0_HISTORY_CLICK_FRAME + 4,
        }
      : undefined;

  const laptopVariant =
    frame >= S0_HISTORY_CLICK_FRAME ? "excel_version_history" : "excel_ref_error";

  const shot = (() => {
    if (frame < MEDIUM_CUT_FRAME) {
      // Beat 1 (Hook 0-2.8s): Perpendicular shot showing the full 3D laptop bezel + screen (#REF! -> Version History)
      return {
        fromPos: [0.54, 1.05, 0.78] as [number, number, number],
        toPos: [0.49, 1.02, 0.68] as [number, number, number],
        fromTgt: [0.225, 0.89, 0.014] as [number, number, number],
        toTgt: [0.225, 0.89, 0.014] as [number, number, number],
        s: 0,
        e: MEDIUM_CUT_FRAME - 1,
        fov: 44,
      };
    }
    if (frame < IJAL_CLOSEUP_FRAME) {
      // Beat 2: Medium shot showing Ijal calmly pointing at Version History before Hendra & Raka
      return {
        fromPos: [0.24, 1.44, 3.55] as [number, number, number],
        toPos: [0.22, 1.42, 3.35] as [number, number, number],
        fromTgt: [0.18, 1.16, 0.18] as [number, number, number],
        toTgt: [0.18, 1.16, 0.18] as [number, number, number],
        s: MEDIUM_CUT_FRAME,
        e: IJAL_CLOSEUP_FRAME - 1,
        fov: 46,
      };
    }
    if (frame < HENDRA_CLOSEUP_FRAME) {
      // Beat 3: Close-up Ijal calmly stating formula was intact before Raka edited
      return {
        fromPos: [0.44, 1.38, 1.98] as [number, number, number],
        toPos: [0.48, 1.36, 1.84] as [number, number, number],
        fromTgt: [0.74, 1.18, 0.14] as [number, number, number],
        toTgt: [0.74, 1.18, 0.14] as [number, number, number],
        s: IJAL_CLOSEUP_FRAME,
        e: HENDRA_CLOSEUP_FRAME - 1,
        fov: 46,
      };
    }
    if (frame < LAPTOP_CLOSE_START) {
      // Beat 4: Close-up Pak Hendra caught off-guard + Raka looking down sheepishly behind
      return {
        fromPos: [0.02, 1.44, 2.02] as [number, number, number],
        toPos: [-0.04, 1.42, 1.88] as [number, number, number],
        fromTgt: [-0.26, 1.24, 0.24] as [number, number, number],
        toTgt: [-0.26, 1.24, 0.24] as [number, number, number],
        s: HENDRA_CLOSEUP_FRAME,
        e: LAPTOP_CLOSE_START - 1,
        fov: 46,
      };
    }
    // Beat 5: Medium shot as Ijal calmly closes laptop lid
    return {
      fromPos: [0.3, 1.42, 3.28] as [number, number, number],
      toPos: [0.28, 1.4, 3.12] as [number, number, number],
      fromTgt: [0.24, 1.14, 0.14] as [number, number, number],
      toTgt: [0.24, 1.14, 0.14] as [number, number, number],
      s: LAPTOP_CLOSE_START,
      e: SCENE.durationInFrames,
      fov: 46,
    };
  })();

  const rakaSheepish = frame >= I1_START + 40;

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={1.06}
      camera={{ position: [0.36, 1.24, 1.28], fov: 46 }}
    >
      <CinematicCameraRig
        fromPosition={shot.fromPos}
        toPosition={shot.toPos}
        fromTarget={shot.fromTgt}
        toTarget={shot.toTgt}
        startFrame={shot.s}
        endFrame={shot.e}
        fov={shot.fov}
        easing="easeOut"
      />

      <ThreePointLighting3D
        mood="office_day"
        keyPosition={[2.6, 5.0, 3.6]}
        rimPosition={[-1.8, 3.6, -2.0]}
      />
      <directionalLight position={[1.4, 3.4, 3.0]} intensity={0.44} color="#fff7ed" />

      <OfficeDeskSet
        mood="office_day"
        overtimeLevel={0}
        loleChairPosition={[-1.48, 0, 0.12]}
        loleChairRotationY={Math.PI - 0.18}
        ijalChairPosition={[0.76, 0, 0.14]}
        ijalChairRotationY={-0.52}
      />

      {/* Open Laptop showing #REF! -> Version History directly inside 3D screen -> closes cleanly at end */}
      <group position={[0.26, 0.785, 0.1]} rotation={[0, 0.42, 0]} scale={0.62}>
        <ClayLaptop3D
          variant={laptopVariant}
          glowIntensity={0.85}
          lidCloseProgress={laptopClose}
          screenCursor={screenCursor}
        />
      </group>

      {/* Pak Hendra standing slightly left-back so Beat 1 laptop view stays 100% unobstructed */}
      <PakHendraCharacter3D
        position={[-0.34, 0, 0.26]}
        rotation={[0, 0.62, 0]}
        expression={frame >= HENDRA_CLOSEUP_FRAME ? "neutral" : "persuasive"}
        pose={hendraTalking ? "idle" : "hands_hips"}
        isTalking={hendraTalking}
        mouthPreset={hendraTalking ? "open_talk" : "neutral"}
        mouthOpen={hendraMouth}
        headPitch={frame >= HENDRA_CLOSEUP_FRAME ? 0.08 : 0.02}
        headYaw={frame >= HENDRA_CLOSEUP_FRAME ? -0.14 : 0.04}
      />

      {/* Raka standing just behind Pak Hendra, bowing head awkwardly when exposed */}
      <RakaCharacter3D
        position={[-0.82, 0, -0.04]}
        rotation={[0, 0.42, 0]}
        pose="idle"
        expression="neutral"
        headPitch={rakaSheepish ? 0.18 : 0.05}
        headYaw={rakaSheepish ? -0.08 : 0.05}
      />

      {/* Ijal seated calmly at his desk */}
      <IjalCharacter3D
        position={[0.76, 0.08, 0.14]}
        rotation={[0, -0.52, 0]}
        pose={frame >= LAPTOP_CLOSE_START ? "sitting_idle" : "sitting_typing"}
        expression={frame >= I1_START && frame < HENDRA_CLOSEUP_FRAME ? "neutral" : "neutral"}
        isTalking={ijalTalking}
        mouthPreset={ijalTalking ? "open_talk" : "neutral"}
        mouthOpen={ijalMouth}
        eyeGaze={[-0.25, 0.04]}
        showLanyard
        season2Quality
      />
    </StudioCanvas3D>
  );
};

export const Scene00KlarifikasiSabotase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#e2e8f0" }}>
      <Scene00World3D />

      {SCENE.audioFile ? (
        <Audio from={SCENE.voDelayFrames} src={staticFile(SCENE.audioFile)} volume={1.0} />
      ) : null}

      <Sequence from={S0_HISTORY_CLICK_FRAME} durationInFrames={14}>
        <Audio src={staticFile("episodes/s2-ep03-seni-pulang-teng-go/sfx/sfx_mouse_click.wav")} volume={0.62} />
      </Sequence>

      <FloatingCaptions
        captions={SCENE.captions}
        from={SCENE.voDelayFrames}
        showSpeakerLabel
        speakerColors={S2_EP03_SPEAKER_COLORS}
        emphasisWords={S2_EP03_EMPHASIS_WORDS}
        emphasisPhrases={S2_EP03_EMPHASIS_PHRASES}
        style={{ bottom: 440, left: 80, right: 140 }}
      />
    </AbsoluteFill>
  );
};
