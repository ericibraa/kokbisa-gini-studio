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
  MasDimasCharacter3D,
  PakHendraCharacter3D,
  RakaCharacter3D,
} from "../../../shared/three/OfficeCharacters3D";
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import {
  MeetingRoomSet,
  OfficeRollingChair3D,
} from "../../../shared/three/sets/MeetingRoomSet3D";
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
import { HomelabSkillCard } from "../WeekendEp01Overlays";

const SCENE = getS2WeekendEp01SceneTiming("s2_usul_rotasi");
const B1_START = SCENE.beatTurns[0]?.startFrame ?? 10;
const B2_START = SCENE.beatTurns[1]?.startFrame ?? 267;
const B3_START = SCENE.beatTurns[2]?.startFrame ?? 412;
const B4_START = SCENE.beatTurns[3]?.startFrame ?? 592;
const B5_START = SCENE.beatTurns[4]?.startFrame ?? 748;
const HOMELAB_CARD_FRAME = getKeywordStartFrame(SCENE, "jago", B5_START + 45);

const Scene02World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const doniMouth = getSceneMouthOpen(SCENE, "Doni", frame);
  const bimaMouth = getSceneMouthOpen(SCENE, "Pak Bima", frame);
  const bayuMouth = getSceneMouthOpen(SCENE, "Bayu", frame);

  const doniTalking = isSpeakerTurnActive(SCENE, "Doni", frame);
  const bimaTalking = isSpeakerTurnActive(SCENE, "Pak Bima", frame);
  const bayuTalking = isSpeakerTurnActive(SCENE, "Bayu", frame);
  const inHomelabShot = frame >= B5_START - 2;
  const homelabDt = Math.max(0, frame - B5_START);

  const shot = (() => {
    if (frame < B2_START - 2) {
      // Beat 1: Wider 2-shot with Doni cleanly in front of desk (+Z > 0.34) and Pak Bima behind
      return {
        fromPos: [-0.36, 1.58, 3.35] as [number, number, number],
        toPos: [-0.34, 1.54, 3.15] as [number, number, number],
        fromTgt: [-0.42, 1.2, -0.35] as [number, number, number],
        toTgt: [-0.42, 1.2, -0.35] as [number, number, number],
        s: 0,
        e: Math.max(1, B2_START - 3),
      };
    }
    if (frame < B3_START - 2) {
      // Beat 2: Pak Bima agreeing casually behind executive desk
      return {
        fromPos: [0.34, 1.52, 0.92] as [number, number, number],
        toPos: [0.28, 1.48, 0.72] as [number, number, number],
        fromTgt: [-0.1, 1.28, -1.26] as [number, number, number],
        toTgt: [-0.1, 1.28, -1.26] as [number, number, number],
        s: B2_START - 2,
        e: Math.max(B2_START, B3_START - 3),
      };
    }
    if (frame < B4_START - 2) {
      // Beat 3: Clean CloseUp on Bayu standing cleanly to the right of the executive desk
      return {
        fromPos: [1.18, 1.46, 1.56] as [number, number, number],
        toPos: [1.24, 1.44, 1.44] as [number, number, number],
        fromTgt: [1.74, 1.24, -0.35] as [number, number, number],
        toTgt: [1.74, 1.24, -0.35] as [number, number, number],
        s: B3_START - 2,
        e: Math.max(B3_START, B4_START - 3),
      };
    }
    if (frame < B5_START - 2) {
      // Beat 4: Pak Bima waving it off dismissively
      return {
        fromPos: [0.28, 1.5, 0.82] as [number, number, number],
        toPos: [0.22, 1.46, 0.66] as [number, number, number],
        fromTgt: [-0.1, 1.28, -1.26] as [number, number, number],
        toTgt: [-0.1, 1.28, -1.26] as [number, number, number],
        s: B4_START - 2,
        e: Math.max(B4_START, B5_START - 3),
      };
    }
    // Beat 5: Lively slow zoom-in on Bayu seated at his workstation/laptop below HomelabSkillCard
    return {
      fromPos: [0.06, 1.48, 3.04] as [number, number, number],
      toPos: [0.42, 1.4, 2.22] as [number, number, number],
      fromTgt: [0.68, 1.28, 0.14] as [number, number, number],
      toTgt: [0.74, 1.26, 0.14] as [number, number, number],
      s: B5_START - 2,
      e: SCENE.durationInFrames,
    };
  })();

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={1.06}
      camera={{ position: [-0.46, 1.54, 1.48], fov: 46 }}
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

      {inHomelabShot ? (
        <>
          <ThreePointLighting3D
            mood="morning_bright"
            keyPosition={[2.4, 4.8, 3.2]}
            rimPosition={[-1.8, 3.6, -2.2]}
          />
          <pointLight
            position={[-0.08, 1.42, -0.32]}
            intensity={0.35 + Math.abs(Math.sin(homelabDt * 0.1)) * 0.18}
            distance={2.6}
            decay={1.4}
            color="#2dd4bf"
          />

          <OfficeDeskSet
            mood="morning_bright"
            overtimeLevel={0}
            leftMonitorVariant="dashboard"
            loleChairPosition={[-1.42, 0, 0.16]}
            loleChairRotationY={Math.PI - 0.15}
            ijalChairPosition={[0.75, 0, 0.14]}
            ijalChairRotationY={-0.34}
          />

          {/* Bayu seated at his workstation nodding & typing while Ijal narrates his homelab skills */}
          <MasDimasCharacter3D
            position={[0.75, 0.08, 0.14]}
            rotation={[0, -0.34, 0]}
            pose="typing_seated"
            expression="proud"
            mouthPreset="smile"
            headPitch={0.03 + Math.sin(homelabDt * 0.18) * 0.055}
            headYaw={-0.14 + Math.sin(homelabDt * 0.075) * 0.1}
          />
        </>
      ) : (
        <>
          <ThreePointLighting3D
            mood="office_day"
            keyPosition={[-2.2, 4.8, 2.8]}
            rimPosition={[2.4, 3.6, -2.4]}
          />

          <MeetingRoomSet
            preset="boss_office"
            showResignationLetter={false}
            centerLaptopVariant="dashboard"
          />

          <OfficeRollingChair3D position={[-0.14, 0, -1.62]} rotation={[0, 0.12, 0]} />

          {/* Pak Bima (Manager) behind executive desk */}
          <PakHendraCharacter3D
            position={[-0.1, 0, -1.26]}
            rotation={[0, 0.12, 0]}
            expression={frame >= B2_START && frame < B3_START ? "warm_smile" : "neutral"}
            pose={bimaTalking ? "persuasive" : "hands_hips"}
            isTalking={bimaTalking}
            mouthPreset={bimaTalking ? "open_talk" : "neutral"}
            mouthOpen={bimaMouth}
            headYaw={frame < B2_START ? -0.35 : 0.16}
          />

          {/* Doni (smug coworker) standing cleanly in front-left of executive desk */}
          <RakaCharacter3D
            position={[-0.68, 0, 0.56]}
            rotation={[0, 1.05, 0]}
            pose={doniTalking ? "talking" : "leaning_desk"}
            expression="friendly"
            isTalking={doniTalking}
            mouthPreset={doniTalking ? "open_talk" : "smile"}
            mouthOpen={doniMouth}
            headYaw={-0.18}
          />

          {/* Bayu (IT specialist) standing cleanly to the right of executive desk (x > 1.375) */}
          <MasDimasCharacter3D
            position={[1.76, 0, -0.35]}
            rotation={[0, -0.82, 0]}
            pose="idle"
            expression="professional"
            isTalking={bayuTalking}
            mouthPreset={bayuTalking ? "open_talk" : "neutral"}
            mouthOpen={bayuMouth}
            headYaw={0.08}
          />
        </>
      )}
    </StudioCanvas3D>
  );
};

export const Scene02UsulRotasi: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }}>
      <Scene02World3D />

      {SCENE.audioFile ? (
        <Audio from={SCENE.voDelayFrames} src={staticFile(SCENE.audioFile)} volume={1.0} />
      ) : null}

      <Sequence from={B1_START} durationInFrames={20}>
        <Audio src={staticFile("episodes/s2-weekend-ep01-rotasi-it/sfx/sfx_ui_pop.wav")} volume={0.28} />
      </Sequence>

      <Sequence from={HOMELAB_CARD_FRAME} durationInFrames={20}>
        <Audio src={staticFile("episodes/s2-weekend-ep01-rotasi-it/sfx/sfx_ui_pop.wav")} volume={0.4} />
      </Sequence>
      <HomelabSkillCard
        enterFrame={HOMELAB_CARD_FRAME}
        exitFrame={SCENE.durationInFrames - 4}
      />

      <FloatingCaptions
        captions={SCENE.captions}
        from={SCENE.voDelayFrames}
        showSpeakerLabel
        speakerColors={S2_WEEKEND_EP01_SPEAKER_COLORS}
        emphasisWords={S2_WEEKEND_EP01_EMPHASIS_WORDS}
        emphasisPhrases={S2_WEEKEND_EP01_EMPHASIS_PHRASES}
        style={{ bottom: 440, left: 80, right: 140 }}
      />
    </AbsoluteFill>
  );
};
