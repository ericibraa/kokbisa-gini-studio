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
import { S3HookHeadline } from "../../../shared/components/Season3Overlays";
import {
  LoleCharacter3D,
  PakHendraCharacter3D,
  RakaCharacter3D,
} from "../../../shared/three/OfficeCharacters3D";
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import { OfficeDeskSet } from "../../../shared/three/sets/OfficeDeskSet3D";
import {
  getS3Ep03SceneTiming,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  S3_EP03_EMPHASIS_PHRASES,
  S3_EP03_EMPHASIS_WORDS,
  S3_EP03_SPEAKER_COLORS,
} from "../data";

const SCENE = getS3Ep03SceneTiming("s1_lembur_kantor_lama");
const T_LOLE1 = SCENE.speakerTurns[1]?.startFrame ?? 170;
const T_HENDRA2 = SCENE.speakerTurns[2]?.startFrame ?? 330;
const T_HENDRA2_END = SCENE.speakerTurns[2]?.endFrame ?? 540;
const T_DOOR_SHUT = T_HENDRA2_END + 20;
const T_LOLE2 = SCENE.speakerTurns[3]?.startFrame ?? 580;
const T_LOLE3 = SCENE.speakerTurns[4]?.startFrame ?? 700;
const T_CUCI_START = SCENE.voDelayFrames + Math.round(35.25 * 30); // "bagian cuci piring doang" micro zoom-in
const T_RAKA = SCENE.speakerTurns[5]?.startFrame ?? 930;
const END_F = SCENE.durationInFrames;

const Scene01World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const hendraMouth = getSceneMouthOpen(SCENE, "Pak Hendra", frame);
  const loleMouth = getSceneMouthOpen(SCENE, "Lole", frame);
  const rakaMouth = getSceneMouthOpen(SCENE, "Raka", frame);

  const hendraTalking = isSpeakerTurnActive(SCENE, "Pak Hendra", frame);
  const loleTalking = isSpeakerTurnActive(SCENE, "Lole", frame);
  const rakaTalking = isSpeakerTurnActive(SCENE, "Raka", frame);

  const hendraPresent = frame < T_DOOR_SHUT + 2;
  const hendraWalkT = interpolate(frame, [T_HENDRA2_END + 2, T_DOOR_SHUT], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const hendraX = interpolate(hendraWalkT, [0, 1], [-0.14, 1.88]);

  // Harsh legacy night-overtime grammar with subtle Dutch tension when Pak Hendra looms
  const shot = (() => {
    if (frame < T_LOLE1 - 4) {
      // Frame 0 Hook: tight centered tense angle on Pak Hendra barking overtime orders
      return {
        fromPos: [-0.18, 1.44, 2.74] as [number, number, number],
        toPos: [-0.16, 1.42, 2.52] as [number, number, number],
        fromTgt: [-0.14, 1.26, 0.72] as [number, number, number],
        toTgt: [-0.14, 1.26, 0.72] as [number, number, number],
        fromFov: 44,
        toFov: 41,
        fromRoll: -2.2,
        toRoll: -2.2,
        s: 0,
        e: Math.max(1, T_LOLE1 - 5),
        drift: 0.008,
      };
    }
    if (frame < T_HENDRA2 - 4) {
      // Tired Lole holding BELUM DI-SPONSOR coffee cup at cluttered desk
      return {
        fromPos: [-0.62, 1.38, 2.18] as [number, number, number],
        toPos: [-0.68, 1.36, 1.98] as [number, number, number],
        fromTgt: [-0.95, 1.18, 0.14] as [number, number, number],
        toTgt: [-0.95, 1.2, 0.14] as [number, number, number],
        fromFov: 42,
        toFov: 40,
        fromRoll: 0,
        toRoll: 0,
        s: T_LOLE1 - 4,
        e: Math.max(T_LOLE1, T_HENDRA2 - 5),
        drift: 0,
      };
    }
    if (frame < T_LOLE2 - 4) {
      // Medium tense shot as Pak Hendra dismisses Lole & walks out
      return {
        fromPos: [-0.05, 1.46, 2.86] as [number, number, number],
        toPos: [0.06, 1.44, 2.66] as [number, number, number],
        fromTgt: [-0.12, 1.22, 0.42] as [number, number, number],
        toTgt: [-0.12, 1.22, 0.42] as [number, number, number],
        fromFov: 46,
        toFov: 44,
        fromRoll: -2.2,
        toRoll: -1.4,
        s: T_HENDRA2 - 4,
        e: Math.max(T_HENDRA2, T_LOLE2 - 5),
        drift: 0.006,
      };
    }
    if (frame < T_LOLE3 - 4) {
      // Tight wry MCU on Lole turning toward Raka ("giliran gua jadi Ijal dulu")
      return {
        fromPos: [-0.46, 1.36, 2.08] as [number, number, number],
        toPos: [-0.54, 1.36, 1.88] as [number, number, number],
        fromTgt: [-0.95, 1.18, 0.14] as [number, number, number],
        toTgt: [-0.95, 1.2, 0.14] as [number, number, number],
        fromFov: 40,
        toFov: 38,
        fromRoll: 0,
        toRoll: 0,
        s: T_LOLE2 - 4,
        e: Math.max(T_LOLE2, T_LOLE3 - 5),
        drift: 0,
      };
    }
    if (frame < T_RAKA - 4) {
      // Punchline hero MCU on Lole + subtle micro zoom-in right on "bagian cuci piring doang"!
      if (frame >= T_CUCI_START - 4) {
        return {
          fromPos: [-0.64, 1.34, 1.92] as [number, number, number],
          toPos: [-0.68, 1.33, 1.72] as [number, number, number],
          fromTgt: [-0.95, 1.18, 0.14] as [number, number, number],
          toTgt: [-0.95, 1.19, 0.14] as [number, number, number],
          fromFov: 39,
          toFov: 36,
          fromRoll: 0,
          toRoll: 0,
          s: T_CUCI_START - 4,
          e: Math.max(T_CUCI_START, T_RAKA - 5),
          drift: 0,
        };
      }
      return {
        fromPos: [-0.58, 1.34, 2.12] as [number, number, number],
        toPos: [-0.64, 1.34, 1.92] as [number, number, number],
        fromTgt: [-0.95, 1.16, 0.14] as [number, number, number],
        toTgt: [-0.95, 1.18, 0.14] as [number, number, number],
        fromFov: 42,
        toFov: 39,
        fromRoll: 0,
        toRoll: 0,
        s: T_LOLE3 - 4,
        e: Math.max(T_LOLE3, T_CUCI_START - 5),
        drift: 0,
      };
    }
    // Remorseful quiet CloseUp on humbled Raka
    return {
      fromPos: [0.42, 1.38, 2.28] as [number, number, number],
      toPos: [0.48, 1.36, 2.06] as [number, number, number],
      fromTgt: [0.75, 1.22, 0.36] as [number, number, number],
      toTgt: [0.75, 1.24, 0.36] as [number, number, number],
      fromFov: 40,
      toFov: 38,
      fromRoll: 1.4,
      toRoll: 1.4,
      s: T_RAKA - 4,
      e: END_F,
      drift: 0,
    };
  })();

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={1.06}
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
        mood="night_overtime"
        keyPosition={[-2.0, 3.8, 3.0]}
        rimPosition={[2.2, 3.2, -1.8]}
      />
      <ambientLight intensity={0.34} color="#94a3b8" />
      <pointLight position={[-1.4, 2.0, 1.4]} intensity={1.7} distance={4.8} color="#fde68a" />
      <pointLight position={[1.4, 2.0, 1.5]} intensity={1.6} distance={4.8} color="#93c5fd" />
      <pointLight position={[0.45, 1.55, 2.1]} intensity={0.95} distance={4.2} color="#cbd5e1" />

      <OfficeDeskSet
        officeVariant="legacy"
        mood="night_overtime"
        overtimeLevel={2}
        coffeeSleeveLabel="BELUM DI-SPONSOR"
        hideLoleNotebook
        loleChairPosition={[-0.95, 0, 0.08]}
        loleChairRotationY={0.22}
        ijalChairPosition={[0.98, 0, -0.02]}
        ijalChairRotationY={-0.38}
      />

      {hendraPresent && (
        <PakHendraCharacter3D
          position={[hendraX, 0, 0.72]}
          rotation={[0, hendraWalkT > 0.02 ? 1.45 : -0.62, 0]}
          scale={1.04}
          expression="neutral"
          pose={hendraWalkT > 0.02 ? "walking" : "pointing"}
          isTalking={hendraTalking}
          mouthOpen={hendraMouth}
          season3Quality
        />
      )}

      <LoleCharacter3D
        position={[-0.95, 0.08, 0.14]}
        rotation={[0, 0.24, 0]}
        pose="sitting_coffee"
        holdingCup
        coffeeSleeveLabel="BELUM DI-SPONSOR"
        expression={frame >= T_LOLE2 ? "flat" : "serious"}
        isTalking={loleTalking}
        mouthOpen={loleMouth}
        tiredEyes
        season3Quality
      />

      <RakaCharacter3D
        position={[0.75, 0, 0.36]}
        rotation={[0, -0.42, 0]}
        scale={0.98}
        pose={frame < T_RAKA ? "scratching_head" : "idle"}
        expression="awkward"
        headPitch={frame < T_RAKA ? 0.1 : 0.06}
        isTalking={rakaTalking}
        mouthOpen={rakaMouth}
        season3Quality
      />
    </StudioCanvas3D>
  );
};

export const Scene01LemburKantorLama: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }}>
      <Scene01World3D />

      <Sequence from={SCENE.voDelayFrames} durationInFrames={SCENE.voDurationFrames + 10}>
        <Audio src={staticFile(SCENE.audioFile)} volume={1} />
      </Sequence>

      <Sequence durationInFrames={32}>
        <Audio src={staticFile("episodes/s3-ep03-giliran-lole-pengakuan-raka/sfx/sfx_hook_tension_sting.wav")} volume={0.14} />
      </Sequence>
      <Sequence from={Math.max(1, T_LOLE1)} durationInFrames={54}>
        <Audio src={staticFile("episodes/s3-ep03-giliran-lole-pengakuan-raka/sfx/sfx_keyboard_panic.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={T_DOOR_SHUT} durationInFrames={24}>
        <Audio src={staticFile("episodes/s3-ep03-giliran-lole-pengakuan-raka/sfx/sfx_door_shut.wav")} volume={0.62} />
      </Sequence>
      <Sequence from={T_CUCI_START + 20} durationInFrames={36}>
        <Audio src={staticFile("episodes/s3-ep03-giliran-lole-pengakuan-raka/sfx/sfx_ding_ironic.wav")} volume={0.28} />
      </Sequence>

      <S3HookHeadline
        text="IJAL PERGI, SIAPA JADI TAMENG?"
        subtext="KANTOR LAMA • 20:45"
        enterFrame={0}
        exitFrame={112}
        accentColor="#dc2626"
        subtextColor="#ffffff"
        top={168}
        centered
      />

      <Sequence from={SCENE.voDelayFrames}>
        <FloatingCaptions
          captions={SCENE.captions}
          showSpeakerLabel
          speakerColors={S3_EP03_SPEAKER_COLORS}
          emphasisWords={S3_EP03_EMPHASIS_WORDS}
          emphasisPhrases={S3_EP03_EMPHASIS_PHRASES}
          style={{
            bottom: 420,
            left: 60,
            right: 60,
            filter: "drop-shadow(0 6px 14px rgba(0, 0, 0, 0.94))",
          }}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
