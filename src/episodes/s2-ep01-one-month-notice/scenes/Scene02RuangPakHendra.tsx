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
import { PakHendraCharacter3D } from "../../../shared/three/OfficeCharacters3D";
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
  getS2Ep01SceneTiming,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  S2_EP01_EMPHASIS_PHRASES,
  S2_EP01_EMPHASIS_WORDS,
  S2_EP01_SPEAKER_COLORS,
} from "../data";

const SCENE = getS2Ep01SceneTiming("s2_ruang_hendra");
const H1_END = SCENE.speakerTurns[0]?.endFrame ?? 198;
const I1_START = SCENE.speakerTurns[1]?.startFrame ?? 208;
const H2_START = SCENE.speakerTurns[2]?.startFrame ?? 356;
const I2_START = SCENE.speakerTurns[3]?.startFrame ?? 500;
const H3_START = SCENE.speakerTurns[4]?.startFrame ?? 646;
const H3_END = SCENE.speakerTurns[4]?.endFrame ?? 780;

const HENDRA_CLOSEUP_CUT = Math.max(40, Math.round(H1_END * 0.56));
const SILENT_REACTION_START = H3_END + 6;

const Scene02World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const hendraMouth = getSceneMouthOpen(SCENE, "Pak Hendra", frame);
  const ijalMouth = getSceneMouthOpen(SCENE, "Ijal", frame);
  const hendraTalking = isSpeakerTurnActive(SCENE, "Pak Hendra", frame);
  const ijalTalking = isSpeakerTurnActive(SCENE, "Ijal", frame);

  // Subtle shift from warm business-like formality to uneasy tension as Pak Hendra brushes off handover
  const tenseMix = interpolate(
    frame,
    [0, H2_START, H3_START, SCENE.durationInFrames],
    [0.08, 0.2, 0.36, 0.52],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  // Ijal's silent reaction drop at the end when Pak Hendra dismisses handover ("Ya, itu nanti...")
  const silentWorryPitch =
    frame >= SILENT_REACTION_START
      ? interpolate(frame, [SILENT_REACTION_START, SILENT_REACTION_START + 22], [0, 0.065], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  const shot = (() => {
    // Beat 1: High OverTheShoulder behind Ijal overlooking ResignationLetterProp3D & Pak Hendra
    if (frame < HENDRA_CLOSEUP_CUT) {
      return {
        fromPos: [1.14, 1.76, 2.08] as [number, number, number],
        toPos: [1.04, 1.72, 1.92] as [number, number, number],
        fromTgt: [-0.08, 1.16, -0.58] as [number, number, number],
        toTgt: [-0.08, 1.18, -0.68] as [number, number, number],
        s: 0,
        e: Math.max(1, HENDRA_CLOSEUP_CUT - 1),
        fov: 48,
        easing: "easeInOut" as const,
      };
    }
    // Beat 2: Chest-Up CloseUp on Pak Hendra delivering "one month notice?" (fov 46 avoids ear crop)
    if (frame < I1_START - 4) {
      return {
        fromPos: [0.14, 1.5, 0.72] as [number, number, number],
        toPos: [0.1, 1.49, 0.56] as [number, number, number],
        fromTgt: [-0.1, 1.28, -1.3] as [number, number, number],
        toTgt: [-0.1, 1.28, -1.3] as [number, number, number],
        s: HENDRA_CLOSEUP_CUT,
        e: Math.max(HENDRA_CLOSEUP_CUT + 1, I1_START - 5),
        fov: 46,
        easing: "easeOut" as const,
      };
    }
    // Beat 3: Chest-Up CloseUp on Ijal committed ("Saya siap menyelesaikan masa transisi 30 hari.")
    if (frame < H2_START - 4) {
      return {
        fromPos: [-0.26, 1.48, -1.1] as [number, number, number],
        toPos: [-0.22, 1.46, -0.96] as [number, number, number],
        fromTgt: [0.24, 1.2, 0.88] as [number, number, number],
        toTgt: [0.24, 1.2, 0.88] as [number, number, number],
        s: I1_START - 4,
        e: Math.max(I1_START - 3, H2_START - 5),
        fov: 46,
        easing: "easeOut" as const,
      };
    }
    // Beat 4: Pak Hendra subtly locking full workload
    if (frame < I2_START - 4) {
      return {
        fromPos: [0.12, 1.5, 0.66] as [number, number, number],
        toPos: [0.1, 1.49, 0.52] as [number, number, number],
        fromTgt: [-0.1, 1.28, -1.3] as [number, number, number],
        toTgt: [-0.1, 1.28, -1.3] as [number, number, number],
        s: H2_START - 4,
        e: Math.max(H2_START - 3, I2_START - 5),
        fov: 46,
        easing: "easeOut" as const,
      };
    }
    // Beat 5: Ijal pushing politely for handover focus
    if (frame < H3_START - 4) {
      return {
        fromPos: [-0.26, 1.48, -1.1] as [number, number, number],
        toPos: [-0.22, 1.46, -0.96] as [number, number, number],
        fromTgt: [0.24, 1.2, 0.88] as [number, number, number],
        toTgt: [0.24, 1.2, 0.88] as [number, number, number],
        s: I2_START - 4,
        e: Math.max(I2_START - 3, H3_START - 5),
        fov: 46,
        easing: "easeOut" as const,
      };
    }
    // Beat 6: Pak Hendra brushes it off
    if (frame < SILENT_REACTION_START) {
      return {
        fromPos: [0.1, 1.49, 0.6] as [number, number, number],
        toPos: [0.08, 1.48, 0.46] as [number, number, number],
        fromTgt: [-0.1, 1.28, -1.3] as [number, number, number],
        toTgt: [-0.1, 1.28, -1.3] as [number, number, number],
        s: H3_START - 4,
        e: Math.max(H3_START - 3, SILENT_REACTION_START - 1),
        fov: 45,
        easing: "easeOut" as const,
      };
    }
    // Beat 7: Silent lingering CloseUp on Ijal realizing the 30-day trap
    return {
      fromPos: [-0.24, 1.48, -1.04] as [number, number, number],
      toPos: [-0.2, 1.46, -0.9] as [number, number, number],
      fromTgt: [0.24, 1.19, 0.88] as [number, number, number],
      toTgt: [0.24, 1.18, 0.88] as [number, number, number],
      s: SILENT_REACTION_START,
      e: Math.max(SILENT_REACTION_START + 1, SCENE.durationInFrames),
      fov: 45,
      easing: "easeOut" as const,
    };
  })();

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={1.04}
      camera={{ position: [1.14, 1.76, 2.08], fov: 48 }}
    >
      <CinematicCameraRig
        fromPosition={shot.fromPos}
        toPosition={shot.toPos}
        fromTarget={shot.fromTgt}
        toTarget={shot.toTgt}
        startFrame={shot.s}
        endFrame={shot.e}
        fov={shot.fov}
        easing={shot.easing}
      />

      <ThreePointLighting3D
        mood="day_neutral"
        tenseMix={tenseMix}
        keyPosition={[-2.4, 4.8, 2.8]}
        rimPosition={[2.2, 3.4, -2.6]}
      />

      <MeetingRoomSet preset="boss_office" showResignationLetter />

      {/* Executive High Chair Slightly Angled Behind Desk + Pak Hendra Standing Authoritatively */}
      <OfficeRollingChair3D position={[0.42, 0, -1.58]} rotation={[0, -0.45, 0]} />
      <PakHendraCharacter3D
        position={[-0.12, 0, -1.32]}
        rotation={[0, 0.1, 0]}
        expression={frame >= H3_START ? "neutral" : "persuasive"}
        pose={hendraTalking ? "persuasive" : "hands_hips"}
        isTalking={hendraTalking}
        mouthPreset={hendraTalking ? "open_talk" : frame >= H3_START ? "neutral" : "smile"}
        mouthOpen={hendraMouth}
        headPitch={frame >= H3_START ? 0.03 : 0}
      />

      {/* Ijal Seated Respectfully Across Mahogany Desk Facing Pak Hendra */}
      <OfficeRollingChair3D position={[0.24, 0, 0.88]} rotation={[0, Math.PI - 0.14, 0]} />
      <IjalCharacter3D
        position={[0.24, 0.08, 0.88]}
        rotation={[0, Math.PI - 0.14, 0]}
        expression={frame >= SILENT_REACTION_START ? "curious" : "neutral"}
        pose="sitting_idle"
        isTalking={ijalTalking}
        mouthPreset={ijalTalking ? "open_talk" : "neutral"}
        mouthOpen={ijalMouth}
        headPitch={silentWorryPitch}
        browLift={frame >= SILENT_REACTION_START ? 0 : 0.008}
        eyeGaze={frame >= SILENT_REACTION_START ? [-0.1, -0.25] : [0, 0.05]}
        showLanyard
        season2Quality
      />
    </StudioCanvas3D>
  );
};

export const Scene02RuangPakHendra: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#1e293b" }}>
      <Scene02World3D />

      {SCENE.audioFile ? (
        <Audio from={SCENE.voDelayFrames} src={staticFile(SCENE.audioFile)} volume={1.0} />
      ) : null}

      <Sequence from={16} durationInFrames={36}>
        <Audio src={staticFile("episodes/s2-ep01-one-month-notice/sfx/sfx_paper_slide.wav")} volume={0.38} />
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
