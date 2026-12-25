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
  HandoverChecklistOverlay,
  HookBannerOverlay,
} from "../../../shared/components/Season2Overlays";
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import {
  BuSintaCharacter3D,
  PakHendraCharacter3D,
} from "../../../shared/three/OfficeCharacters3D";
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import { MeetingRoomSet, OfficeRollingChair3D } from "../../../shared/three/sets/MeetingRoomSet3D";
import {
  getKeywordStartFrame,
  getS2Ep04SceneTiming,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  S2_EP04_EMPHASIS_PHRASES,
  S2_EP04_EMPHASIS_WORDS,
  S2_EP04_SPEAKER_COLORS,
} from "../data";

const SCENE = getS2Ep04SceneTiming("s1_ruang_hrd");
const I1_START = SCENE.speakerTurns[1]?.startFrame ?? 181;
const P1_START = SCENE.speakerTurns[2]?.startFrame ?? 234;
const I2_START = SCENE.speakerTurns[3]?.startFrame ?? 569;
const P2_START = SCENE.speakerTurns[4]?.startFrame ?? 732;
const I3_START = SCENE.speakerTurns[5]?.startFrame ?? 885;
const I3_END = SCENE.speakerTurns[5]?.endFrame ?? 1188;
const B2_START = SCENE.speakerTurns[6]?.startFrame ?? 1209;
const I4_START = SCENE.speakerTurns[7]?.startFrame ?? 1335;
const I4B_START = SCENE.speakerTurns[8]?.startFrame ?? 1591;
const P3_START = SCENE.speakerTurns[9]?.startFrame ?? 1726;
const I5_START = SCENE.speakerTurns[10]?.startFrame ?? 1830;
const I5_END = SCENE.speakerTurns[10]?.endFrame ?? 2135;
const B3_START = SCENE.speakerTurns[11]?.startFrame ?? 2155;
const I6_START = SCENE.speakerTurns[12]?.startFrame ?? 2456;

const IJAL_FOLDER_FRAME = I4_START - 4;
const DOC_CHECK_FRAME = getKeywordStartFrame(SCENE, "dokumentasi", I4_START + 70);
const AKSES_CHECK_FRAME = getKeywordStartFrame(SCENE, "akses", DOC_CHECK_FRAME + 24);
const HANDOVER_CHECK_FRAME = getKeywordStartFrame(SCENE, "handover", AKSES_CHECK_FRAME + 28);
const CHECKLIST_ENTER = Math.max(I4_START + 6, DOC_CHECK_FRAME - 14);
const I4_CUTAWAY_START = Math.max(HANDOVER_CHECK_FRAME + 26, I4B_START - 4);
const I4_RETURN_START = Math.min(P3_START - 42, I4_CUTAWAY_START + 66);
const CHECKLIST_EXIT = I4_CUTAWAY_START + 6;

const I5_CUTAWAY_START = getKeywordStartFrame(SCENE, "keberlanjutan", I5_START + 115);
const I5_RETURN_START = Math.min(B3_START - 54, I5_CUTAWAY_START + 72);

const HANDOVER_ITEMS = [
  { label: "Dokumentasi", checkFrame: DOC_CHECK_FRAME },
  { label: "Daftar Akses", checkFrame: AKSES_CHECK_FRAME },
  { label: "Sesi Handover", checkFrame: HANDOVER_CHECK_FRAME },
];

const Scene01World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const buSintaMouth = getSceneMouthOpen(SCENE, "Bu Sinta", frame);
  const hendraMouth = getSceneMouthOpen(SCENE, "Pak Hendra", frame);
  const ijalMouth = getSceneMouthOpen(SCENE, "Ijal", frame);

  const buSintaTalking = isSpeakerTurnActive(SCENE, "Bu Sinta", frame);
  const hendraTalking = isSpeakerTurnActive(SCENE, "Pak Hendra", frame);
  const ijalTalking = isSpeakerTurnActive(SCENE, "Ijal", frame);

  const shot = (() => {
    if (frame < I1_START - 2) {
      // Cinematic Over-the-Shoulder 3-shot opening while yellow Hook Banner sits cleanly over board
      return {
        fromPos: [-0.82, 1.66, 2.58] as [number, number, number],
        toPos: [-0.68, 1.62, 2.34] as [number, number, number],
        fromTgt: [0.0, 1.22, -0.75] as [number, number, number],
        toTgt: [0.0, 1.22, -0.82] as [number, number, number],
        s: 0,
        e: Math.max(1, I1_START - 3),
      };
    }
    if (frame < P1_START - 2) {
      // Quick responsive CloseUp on Ijal ("Baik, Bu. Ada apa ya?")
      return {
        fromPos: [0.18, 1.38, -0.68] as [number, number, number],
        toPos: [0.22, 1.36, -0.78] as [number, number, number],
        fromTgt: [0.56, 1.18, 0.68] as [number, number, number],
        toTgt: [0.56, 1.18, 0.68] as [number, number, number],
        s: I1_START - 2,
        e: Math.max(I1_START, P1_START - 3),
      };
    }
    if (frame < I2_START - 2) {
      // Medium-close Pak Hendra with extra vertical lanyard/badge clearance & clean headroom
      return {
        fromPos: [-0.28, 1.46, 1.18] as [number, number, number],
        toPos: [-0.24, 1.44, 1.04] as [number, number, number],
        fromTgt: [0.42, 1.12, -1.16] as [number, number, number],
        toTgt: [0.42, 1.12, -1.16] as [number, number, number],
        s: P1_START - 2,
        e: Math.max(P1_START, I2_START - 3),
      };
    }
    if (frame < P2_START - 2) {
      // Close-up Ijal ("hak gaji saya ditahan kalau saya tidak standby?")
      return {
        fromPos: [0.16, 1.38, -0.68] as [number, number, number],
        toPos: [0.22, 1.36, -0.8] as [number, number, number],
        fromTgt: [0.56, 1.18, 0.68] as [number, number, number],
        toTgt: [0.56, 1.18, 0.68] as [number, number, number],
        s: I2_START - 2,
        e: Math.max(I2_START, P2_START - 3),
      };
    }
    if (frame < I3_START - 2) {
      // Medium-close Pak Hendra ("Bukan ditahan, cuma jaminan transisi...")
      return {
        fromPos: [-0.24, 1.45, 1.12] as [number, number, number],
        toPos: [-0.2, 1.43, 0.98] as [number, number, number],
        fromTgt: [0.42, 1.12, -1.16] as [number, number, number],
        toTgt: [0.42, 1.12, -1.16] as [number, number, number],
        s: P2_START - 2,
        e: Math.max(P2_START, I3_START - 3),
      };
    }
    if (frame < B2_START - 2) {
      if (frame >= I3_END + 2) {
        // Visual Pause: Over-Ijal's-left-shoulder 2-shot of Bu Sinta and Pak Hendra exchanging an awkward look
        return {
          fromPos: [-0.72, 1.62, 1.72] as [number, number, number],
          toPos: [-0.66, 1.6, 1.56] as [number, number, number],
          fromTgt: [-0.04, 1.24, -1.16] as [number, number, number],
          toTgt: [-0.04, 1.24, -1.16] as [number, number, number],
          s: I3_END + 2,
          e: Math.max(I3_END + 4, B2_START - 3),
        };
      }
      // Close-up Ijal asking for written policy
      return {
        fromPos: [0.18, 1.36, -0.72] as [number, number, number],
        toPos: [0.24, 1.34, -0.82] as [number, number, number],
        fromTgt: [0.56, 1.18, 0.68] as [number, number, number],
        toTgt: [0.56, 1.18, 0.68] as [number, number, number],
        s: I3_START - 2,
        e: Math.max(I3_START, I3_END + 1),
      };
    }
    if (frame < I4_START - 2) {
      // Close-up Bu Sinta ("kebutuhan operasional tim")
      return {
        fromPos: [-0.22, 1.42, 0.36] as [number, number, number],
        toPos: [-0.26, 1.4, 0.22] as [number, number, number],
        fromTgt: [-0.44, 1.22, -1.16] as [number, number, number],
        toTgt: [-0.44, 1.22, -1.16] as [number, number, number],
        s: B2_START - 2,
        e: Math.max(B2_START, I4_START - 3),
      };
    }
    if (frame < P3_START - 2) {
      if (frame < I4_CUTAWAY_START) {
        // Monolog 1 Beat 1: Shift aim slightly toward +X so Ijal sits right-of-center leaving clean top-left space for HandoverChecklistOverlay
        return {
          fromPos: [0.34, 1.42, -0.78] as [number, number, number],
          toPos: [0.38, 1.39, -0.88] as [number, number, number],
          fromTgt: [0.64, 1.2, 0.68] as [number, number, number],
          toTgt: [0.64, 1.2, 0.68] as [number, number, number],
          s: I4_START - 2,
          e: Math.max(I4_START, I4_CUTAWAY_START - 1),
        };
      }
      if (frame < I4_RETURN_START) {
        // Monolog 1 Beat 2 (Cutaway ~2.2s): 2-shot Bu Sinta listening calmly at handover docs + Pak Hendra cornered
        return {
          fromPos: [-0.66, 1.58, 1.62] as [number, number, number],
          toPos: [-0.6, 1.56, 1.46] as [number, number, number],
          fromTgt: [-0.02, 1.22, -1.16] as [number, number, number],
          toTgt: [-0.02, 1.22, -1.16] as [number, number, number],
          s: I4_CUTAWAY_START,
          e: Math.max(I4_CUTAWAY_START + 2, I4_RETURN_START - 1),
        };
      }
      // Monolog 1 Beat 3: Angled 3/4 Medium-Close Ijal ("supaya pekerjaan bisa dilanjutkan tanpa bergantung pada satu orang")
      return {
        fromPos: [-0.06, 1.38, -0.58] as [number, number, number],
        toPos: [0.06, 1.35, -0.78] as [number, number, number],
        fromTgt: [0.56, 1.18, 0.68] as [number, number, number],
        toTgt: [0.56, 1.18, 0.68] as [number, number, number],
        s: I4_RETURN_START,
        e: Math.max(I4_RETURN_START + 2, P3_START - 3),
      };
    }
    if (frame < I5_START - 2) {
      // 2-shot HRD & Pak Hendra from left OTS angle (both clearly framed)
      return {
        fromPos: [-0.68, 1.6, 1.68] as [number, number, number],
        toPos: [-0.62, 1.58, 1.52] as [number, number, number],
        fromTgt: [-0.02, 1.24, -1.16] as [number, number, number],
        toTgt: [-0.02, 1.24, -1.16] as [number, number, number],
        s: P3_START - 2,
        e: Math.max(P3_START, I5_START - 3),
      };
    }
    if (frame < B3_START - 2) {
      if (frame < I5_CUTAWAY_START) {
        // Monolog 2 Beat 1: Subtle 6-8% dolly zoom-in on Ijal from slightly softer left-front angle
        return {
          fromPos: [0.1, 1.4, -0.52] as [number, number, number],
          toPos: [0.22, 1.35, -0.8] as [number, number, number],
          fromTgt: [0.56, 1.18, 0.68] as [number, number, number],
          toTgt: [0.56, 1.18, 0.68] as [number, number, number],
          s: I5_START - 2,
          e: Math.max(I5_START, I5_CUTAWAY_START - 1),
        };
      }
      if (frame < I5_RETURN_START) {
        // Monolog 2 Beat 2 (Cutaway ~2.4s): Clean Close-Up Bu Sinta listening and nodding in agreement
        return {
          fromPos: [-0.22, 1.42, 0.36] as [number, number, number],
          toPos: [-0.26, 1.4, 0.22] as [number, number, number],
          fromTgt: [-0.44, 1.22, -1.16] as [number, number, number],
          toTgt: [-0.44, 1.22, -1.16] as [number, number, number],
          s: I5_CUTAWAY_START,
          e: Math.max(I5_CUTAWAY_START + 2, I5_RETURN_START - 1),
        };
      }
      // Monolog 2 Beat 3: Firm right-angled hero Close-up Ijal closing point cleanly
      return {
        fromPos: [0.28, 1.34, -0.72] as [number, number, number],
        toPos: [0.34, 1.33, -0.88] as [number, number, number],
        fromTgt: [0.56, 1.18, 0.68] as [number, number, number],
        toTgt: [0.56, 1.18, 0.68] as [number, number, number],
        s: I5_RETURN_START,
        e: Math.max(I5_RETURN_START + 2, B3_START - 3),
      };
    }
    if (frame < I6_START - 2) {
      // Close-up Bu Sinta resolving exit payout cleanly
      return {
        fromPos: [-0.24, 1.42, 0.34] as [number, number, number],
        toPos: [-0.28, 1.4, 0.18] as [number, number, number],
        fromTgt: [-0.44, 1.22, -1.16] as [number, number, number],
        toTgt: [-0.44, 1.22, -1.16] as [number, number, number],
        s: B3_START - 2,
        e: Math.max(B3_START, I6_START - 3),
      };
    }
    // Closing shot Ijal ("Terima kasih, Bu.")
    return {
      fromPos: [0.2, 1.36, -0.74] as [number, number, number],
      toPos: [0.24, 1.35, -0.82] as [number, number, number],
      fromTgt: [0.56, 1.18, 0.68] as [number, number, number],
      toTgt: [0.56, 1.18, 0.68] as [number, number, number],
      s: I6_START - 2,
      e: Math.max(I6_START, SCENE.durationInFrames),
    };
  })();

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={1.04}
      camera={{ position: [0.06, 1.54, 2.96], fov: 46 }}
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
        mood="day_neutral"
        tenseMix={frame >= B3_START ? 0.08 : 0.28}
        keyPosition={[2.4, 5.0, 3.6]}
        rimPosition={[-2.2, 3.8, -2.4]}
      />
      <directionalLight position={[1.8, 3.2, 2.8]} intensity={0.44} color="#e0f2fe" />

      <MeetingRoomSet
        preset="hrd_formal"
        showHandoverFolder={frame >= IJAL_FOLDER_FRAME}
      />

      <OfficeRollingChair3D position={[-0.44, 0, -1.24]} rotation={[0, 0.16, 0]} />
      <OfficeRollingChair3D position={[0.42, 0, -1.24]} rotation={[0, -0.2, 0]} />
      <OfficeRollingChair3D position={[0.56, 0, 0.74]} rotation={[0, Math.PI + 0.28, 0]} />

      {/* Bu Sinta (HRD) */}
      <BuSintaCharacter3D
        position={[-0.44, 0.08, -1.16]}
        rotation={[0, 0.18, 0]}
        pose={buSintaTalking ? "talking" : frame >= I4_CUTAWAY_START ? "reading_doc" : "sitting_idle"}
        expression={
          frame >= B3_START || (frame >= I5_CUTAWAY_START && frame < I5_RETURN_START)
            ? "polite"
            : "serious"
        }
        isTalking={buSintaTalking}
        mouthPreset={buSintaTalking ? "open_talk" : frame >= B3_START ? "smile" : "neutral"}
        mouthOpen={buSintaMouth}
        headPitch={
          (frame >= I5_END && frame < B3_START) ||
          (frame >= I5_CUTAWAY_START + 10 && frame < I5_RETURN_START)
            ? 0.14
            : 0
        }
        headYaw={
          frame >= I3_END && frame < B2_START
            ? 0.24
            : frame >= B2_START && frame < I4_START
              ? 0.06
              : 0.12
        }
      />

      {/* Pak Hendra */}
      <PakHendraCharacter3D
        position={[0.42, 0.08, -1.16]}
        rotation={[0, -0.2, 0]}
        pose={hendraTalking ? "persuasive" : "hands_hips"}
        expression={frame >= B3_START ? "neutral" : "persuasive"}
        isTalking={hendraTalking}
        mouthPreset={hendraTalking ? "open_talk" : "neutral"}
        mouthOpen={hendraMouth}
        headYaw={
          frame >= I3_END && frame < B2_START
            ? -0.24
            : frame >= I5_END && frame < B3_START
              ? 0.22
              : -0.12
        }
      />

      {/* Ijal */}
      <IjalCharacter3D
        position={[0.56, 0.08, 0.68]}
        rotation={[0, Math.PI + 0.28, 0]}
        pose="sitting_idle"
        expression={frame >= I6_START ? "aha" : frame >= I3_START && frame < B3_START ? "neutral" : "curious"}
        isTalking={ijalTalking}
        mouthPreset={ijalTalking ? "open_talk" : frame >= I6_START ? "smile" : "neutral"}
        mouthOpen={ijalMouth}
        browLift={frame >= I2_START && frame < P2_START ? 0.012 : 0.004}
        showLanyard
        season2Quality
      />
    </StudioCanvas3D>
  );
};

export const Scene01RuangHRD: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#cbd5e1" }}>
      <Scene01World3D />

      {/* Subtle opening bass/tension sting right at frame 0 (no from={0}) before Bu Sinta enters */}
      <Audio
        src={staticFile("episodes/s2-ep04-drama-paklaring/sfx/sfx_hook_tension_sting.wav")}
        volume={(f) => (f <= 12 ? 0.24 : f <= 26 ? 0.24 * (1 - (f - 12) / 14) : 0)}
      />

      {SCENE.audioFile ? (
        <Audio from={SCENE.voDelayFrames} src={staticFile(SCENE.audioFile)} volume={1.0} />
      ) : null}

      <Sequence from={IJAL_FOLDER_FRAME} durationInFrames={24}>
        <Audio src={staticFile("episodes/s2-ep04-drama-paklaring/sfx/sfx_paper_slide.wav")} volume={0.48} />
      </Sequence>

      <HookBannerOverlay
        text="Bos tahan gaji terakhir kalau gak mau standby 3 bulan setelah resign 💀"
        endFrame={105}
        top={310}
        fontSize={34}
        maxWidth={760}
      />

      <HandoverChecklistOverlay
        items={HANDOVER_ITEMS}
        enterFrame={CHECKLIST_ENTER}
        exitFrame={CHECKLIST_EXIT}
      />

      <FloatingCaptions
        captions={SCENE.captions}
        from={SCENE.voDelayFrames}
        showSpeakerLabel
        speakerColors={S2_EP04_SPEAKER_COLORS}
        emphasisWords={S2_EP04_EMPHASIS_WORDS}
        emphasisPhrases={S2_EP04_EMPHASIS_PHRASES}
        style={{ bottom: 440, left: 80, right: 140 }}
      />
    </AbsoluteFill>
  );
};
