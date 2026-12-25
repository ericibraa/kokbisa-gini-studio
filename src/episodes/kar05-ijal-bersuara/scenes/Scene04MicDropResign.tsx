import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FloatingCaptions } from "../../../shared/components/FloatingCaptions";
import {
  CinematicCameraRig,
  ResignationLetterProp3D,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import {
  DirekturBackCharacter3D,
  PakHendraCharacter3D,
  RakaCharacter3D,
} from "../../../shared/three/OfficeCharacters3D";
import {
  MeetingRoomSet,
  OfficeRollingChair3D,
} from "../../../shared/three/sets/MeetingRoomSet3D";
import {
  getKar05SceneTiming,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  KAR05_EMPHASIS_PHRASES,
  KAR05_EMPHASIS_WORDS,
  KAR05_SPEAKER_COLORS,
} from "../data";

const SCENE = getKar05SceneTiming("s4_mic_drop_resign");
const IJAL_END = SCENE.speakerTurns[0]?.endFrame ?? 253;

// Dynamic choreography anchored to end of Ijal's mic-drop line
const SLIDE_START = IJAL_END + 6;
const SLIDE_END = SLIDE_START + 15;
const INSERT_START = SLIDE_END + 10;
const INSERT_END = INSERT_START + 30;
const WALKOUT_START = INSERT_END;

const Scene04World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const ijalMouth = getSceneMouthOpen(SCENE, "Ijal", frame);
  const ijalTalking = isSpeakerTurnActive(SCENE, "Ijal", frame);

  const inCloseUp = frame < SLIDE_START;
  const inPlaceSlide = frame >= SLIDE_START && frame < INSERT_START;
  const inTopDownInsert = frame >= INSERT_START && frame < WALKOUT_START;

  const slideProgress = interpolate(frame, [SLIDE_START, SLIDE_END], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const letterZ = interpolate(slideProgress, [0, 1], [-0.94, -0.72]);

  // Ijal stands behind his chair, gives a calm polite nod, turns, and walks out toward back exit
  const standT = interpolate(frame, [WALKOUT_START, WALKOUT_START + 14], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const walkT = interpolate(frame, [WALKOUT_START + 22, SCENE.durationInFrames], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const politeNod =
    frame >= WALKOUT_START + 8 && frame < WALKOUT_START + 24
      ? Math.sin(interpolate(frame, [WALKOUT_START + 8, WALKOUT_START + 24], [0, Math.PI], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * 0.22
      : 0;

  const ijalStanding = frame >= WALKOUT_START + 2;
  const ijalPosX = interpolate(walkT, [0, 1], [0.88, 1.68]);
  const ijalPosZ = ijalStanding ? interpolate(walkT, [0, 1], [-1.34, -2.02]) : -1.18;
  const ijalPosY = ijalStanding ? 0 : 0.08;
  const ijalRotY =
    frame >= WALKOUT_START + 18
      ? interpolate(frame, [WALKOUT_START + 18, WALKOUT_START + 30], [-0.28, -2.4], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : -0.28;
  const ijalChairZ = interpolate(standT, [0, 1], [-1.18, -1.56]);

  const shotTarget = (() => {
    if (inCloseUp) {
      return {
        fromPos: [0.68, 1.35, 0.42] as [number, number, number],
        toPos: [0.7, 1.34, 0.26] as [number, number, number],
        fromTgt: [0.88, 1.22, -1.18] as [number, number, number],
        toTgt: [0.88, 1.22, -1.18] as [number, number, number],
        s: 0,
        e: SLIDE_START - 1,
        fov: 44,
      };
    }
    if (inPlaceSlide) {
      return {
        fromPos: [0.22, 1.48, -0.02] as [number, number, number],
        toPos: [0.28, 1.44, -0.14] as [number, number, number],
        fromTgt: [0.66, 0.82, -0.8] as [number, number, number],
        toTgt: [0.66, 0.8, -0.72] as [number, number, number],
        s: SLIDE_START,
        e: INSERT_START - 1,
        fov: 44,
      };
    }
    if (inTopDownInsert) {
      // Crisp vertical top-down insert completely clear of laptops so "SURAT PENGUNDURAN DIRI" fills phone screen cleanly
      return {
        fromPos: [0.66, 1.32, -0.71] as [number, number, number],
        toPos: [0.66, 1.26, -0.72] as [number, number, number],
        fromTgt: [0.66, 0.782, -0.72] as [number, number, number],
        toTgt: [0.66, 0.782, -0.72] as [number, number, number],
        s: INSERT_START,
        e: WALKOUT_START - 1,
        fov: 38,
      };
    }
    // Wide farewell shot: Pak Hendra, Raka, and Ijal walking out cleanly visible
    return {
      fromPos: [0.16, 1.78, 3.08] as [number, number, number],
      toPos: [0.28, 1.74, 2.98] as [number, number, number],
      fromTgt: [0.05, 1.18, -1.32] as [number, number, number],
      toTgt: [0.22, 1.18, -1.42] as [number, number, number],
      s: WALKOUT_START,
      e: SCENE.durationInFrames,
      fov: 48,
    };
  })();

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      camera={{ position: [0.68, 1.35, 0.42], fov: 44 }}
    >
      <CinematicCameraRig
        fromPosition={shotTarget.fromPos}
        toPosition={shotTarget.toPos}
        fromTarget={shotTarget.fromTgt}
        toTarget={shotTarget.toTgt}
        startFrame={shotTarget.s}
        endFrame={shotTarget.e}
        fov={shotTarget.fov}
        easing="easeOut"
      />

      <ThreePointLighting3D
        mood="tense_dim"
        tenseMix={0.4}
        keyPosition={[1.8, 4.6, 2.8]}
        rimPosition={[-1.6, 3.2, -2.2]}
      />
      <spotLight
        position={[0.0, 3.2, -0.35]}
        intensity={1.55}
        angle={0.78}
        penumbra={0.55}
        color="#e2e8f0"
        castShadow
      />

      <MeetingRoomSet boardHighlight="KONTRAK BATAL!" boardVariant="error_red" />

      {/* Resignation letter placed and slid smoothly to the open conference table */}
      {frame >= SLIDE_START - 2 && (
        <ResignationLetterProp3D
          position={[0.66, 0.782, letterZ]}
          rotation={[0, -0.06, 0]}
        />
      )}

      <OfficeRollingChair3D position={[-0.64, 0, 0.68]} rotation={[0, Math.PI - 0.24, 0]} />
      <DirekturBackCharacter3D
        position={[-0.64, 0.08, 0.68]}
        rotation={[0, Math.PI - 0.24, 0]}
        headYaw={-0.36}
      />

      <OfficeRollingChair3D position={[-0.95, 0, -1.18]} rotation={[0, 0.24, 0]} />
      <PakHendraCharacter3D
        position={[-0.95, 0.08, -1.18]}
        rotation={[0, 0.24, 0]}
        expression="shocked"
        pose="idle"
        sweating
        headYaw={frame >= SLIDE_START ? -0.45 : -0.18}
        mouthPreset="shock_o"
      />

      <OfficeRollingChair3D position={[-0.08, 0, -1.24]} rotation={[0, 0.02, 0]} />
      <RakaCharacter3D
        position={[-0.08, 0.08, -1.24]}
        rotation={[0, 0.02, 0]}
        expression="neutral"
        pose="idle"
        headYaw={frame >= SLIDE_START ? -0.38 : -0.14}
      />

      <OfficeRollingChair3D position={[0.88, 0, ijalChairZ]} rotation={[0, -0.28, 0]} />
      <IjalCharacter3D
        position={[ijalPosX, ijalPosY, ijalPosZ]}
        rotation={[0, ijalRotY, 0]}
        expression="proud"
        pose={
          frame >= WALKOUT_START + 22
            ? "walking"
            : ijalStanding
              ? "idle"
              : "sitting_idle"
        }
        headPitch={politeNod}
        headYaw={ijalStanding ? 0 : 0.14}
        mouthPreset={ijalTalking ? "open_talk" : "smile"}
        mouthOpen={ijalMouth}
        showLanyard={!ijalStanding}
      />
    </StudioCanvas3D>
  );
};

export const Scene04MicDropResign: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0e1a" }}>
      <Scene04World3D />

      <Audio
        name="VO Scene 4 Mic Drop"
        from={SCENE.voDelayFrames}
        src={staticFile(SCENE.audioFile)}
        volume={1.0}
      />

      <Audio
        name="SFX Resignation Paper Slide"
        from={SLIDE_START}
        src={staticFile("episodes/kar05-ijal-bersuara/sfx/sfx_paper_slide.wav")}
        volume={0.85}
      />

      <Audio
        name="SFX Calm Footsteps"
        from={WALKOUT_START + 18}
        src={staticFile("episodes/kar05-ijal-bersuara/sfx/sfx_footsteps_calm.wav")}
        volume={0.65}
      />

      <FloatingCaptions
        captions={SCENE.captions}
        from={SCENE.voDelayFrames}
        showSpeakerLabel
        hiddenSpeakers={["Narator"]}
        speakerColors={KAR05_SPEAKER_COLORS}
        highlightColor="#facc15"
        spokenColor="#f8fafc"
        emphasisWords={KAR05_EMPHASIS_WORDS}
        emphasisPhrases={KAR05_EMPHASIS_PHRASES}
        emphasisPhraseColor="#facc15"
      />
    </AbsoluteFill>
  );
};
