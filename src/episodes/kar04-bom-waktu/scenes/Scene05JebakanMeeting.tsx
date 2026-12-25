import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FloatingCaptions } from "../../../shared/components/FloatingCaptions";
import {
  CinematicCameraRig,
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
  getKar04SceneTiming,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  KAR04_EMPHASIS_PHRASES,
  KAR04_EMPHASIS_WORDS,
  KAR04_SPEAKER_COLORS,
} from "../data";

const SCENE = getKar04SceneTiming("s5_jebakan_meeting");
const D1_END = SCENE.speakerTurns[0]?.endFrame ?? 217;
const HENDRA_START = SCENE.speakerTurns[1]?.startFrame ?? 229;
const HENDRA_END = SCENE.speakerTurns[1]?.endFrame ?? 398;
const RAKA_START = SCENE.speakerTurns[2]?.startFrame ?? 409;
const RAKA_END = SCENE.speakerTurns[2]?.endFrame ?? 655;
const D2_START = SCENE.speakerTurns[3]?.startFrame ?? 668;
const D2_END = SCENE.speakerTurns[3]?.endFrame ?? 846;
const IJAL_START = SCENE.speakerTurns[4]?.startFrame ?? 864;
const IJAL_END = SCENE.speakerTurns[4]?.endFrame ?? 1117;

const SLAM_FRAME = 15;
export const S5_BASS_DROP_FRAME = IJAL_END - 4;

export const Scene05World3D: React.FC<{ readonly freezeFinal?: boolean }> = ({
  freezeFinal = false,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const dirTalking = !freezeFinal && isSpeakerTurnActive(SCENE, "Direktur", frame);
  const hendraMouth = freezeFinal ? 0 : getSceneMouthOpen(SCENE, "Pak Hendra", frame);
  const hendraTalking = !freezeFinal && isSpeakerTurnActive(SCENE, "Pak Hendra", frame);
  const rakaMouth = freezeFinal ? 0 : getSceneMouthOpen(SCENE, "Raka", frame);
  const rakaTalking = !freezeFinal && isSpeakerTurnActive(SCENE, "Raka", frame);
  const ijalMouth = freezeFinal ? 0 : getSceneMouthOpen(SCENE, "Ijal", frame);
  const ijalTalking = !freezeFinal && isSpeakerTurnActive(SCENE, "Ijal", frame);

  const tableSlamProgress = freezeFinal
    ? 1
    : interpolate(frame, [13, 30], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
  const slamShake =
    !freezeFinal && frame >= SLAM_FRAME && frame <= SLAM_FRAME + 12
      ? interpolate(frame, [SLAM_FRAME, SLAM_FRAME + 12], [0.85, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  const shotTarget = (() => {
    if (freezeFinal) {
      return {
        fromPos: [0.72, 1.33, 0.12] as [number, number, number],
        toPos: [0.72, 1.33, 0.12] as [number, number, number],
        fromTgt: [0.88, 1.22, -1.18] as [number, number, number],
        toTgt: [0.88, 1.22, -1.18] as [number, number, number],
        s: 0,
        e: 1,
      };
    }
    if (frame < HENDRA_START - 6) {
      // Beat 1: Emergency Meeting wide over Direktur's back-left shoulder facing trio + KONTRAK BATAL board
      return {
        fromPos: [0.72, 1.86, 3.24] as [number, number, number],
        toPos: [0.64, 1.8, 3.02] as [number, number, number],
        fromTgt: [-0.02, 1.24, -1.12] as [number, number, number],
        toTgt: [-0.02, 1.24, -1.12] as [number, number, number],
        s: 0,
        e: HENDRA_START - 7,
      };
    }
    if (frame < RAKA_START - 6) {
      // Beat 2: Pak Hendra blaming & pointing straight toward Ijal
      return {
        fromPos: [-0.74, 1.44, 0.96] as [number, number, number],
        toPos: [-0.76, 1.42, 0.84] as [number, number, number],
        fromTgt: [-0.9, 1.2, -1.18] as [number, number, number],
        toTgt: [-0.9, 1.2, -1.18] as [number, number, number],
        s: HENDRA_START - 6,
        e: RAKA_START - 7,
      };
    }
    if (frame < D2_START - 6) {
      // Beat 3: Raka awkwardly slipping "Om—eh, Pak Hendra"
      return {
        fromPos: [-0.06, 1.42, 0.86] as [number, number, number],
        toPos: [-0.08, 1.4, 0.74] as [number, number, number],
        fromTgt: [-0.08, 1.2, -1.24] as [number, number, number],
        toTgt: [-0.08, 1.2, -1.24] as [number, number, number],
        s: RAKA_START - 6,
        e: D2_START - 7,
      };
    }
    if (frame < IJAL_START - 10) {
      // Beat 4: Direktur silhouette in lower-left foreground looking across toward Ijal ("IJAL!")
      return {
        fromPos: [-0.6, 1.64, 2.34] as [number, number, number],
        toPos: [-0.54, 1.6, 2.2] as [number, number, number],
        fromTgt: [0.38, 1.22, -1.18] as [number, number, number],
        toTgt: [0.42, 1.22, -1.18] as [number, number, number],
        s: D2_START - 6,
        e: IJAL_START - 11,
      };
    }
    // Beat 5: Slow cold push-in to Ijal's unblinking close-up straight into camera
    return {
      fromPos: [0.64, 1.36, 0.56] as [number, number, number],
      toPos: [0.72, 1.33, 0.12] as [number, number, number],
      fromTgt: [0.88, 1.22, -1.18] as [number, number, number],
      toTgt: [0.88, 1.22, -1.18] as [number, number, number],
      s: IJAL_START - 10,
      e: SCENE.durationInFrames,
    };
  })();

  const turnToIjal = frame >= D2_START - 8
    ? interpolate(frame, [D2_START - 8, D2_START + 10], [-0.12, -0.58], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : frame < HENDRA_START
      ? 0.2
      : -0.1;

  const isCloseUpIjal = freezeFinal || frame >= IJAL_START - 10;
  const dirTension = isCloseUpIjal ? 0.52 : 0.42;

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      camera={{ position: freezeFinal ? [0.72, 1.33, 0.12] : [0.54, 1.76, 2.75], fov: 46 }}
    >
      <CinematicCameraRig
        fromPosition={shotTarget.fromPos}
        toPosition={shotTarget.toPos}
        fromTarget={shotTarget.fromTgt}
        toTarget={shotTarget.toTgt}
        startFrame={shotTarget.s}
        endFrame={shotTarget.e}
        easing={isCloseUpIjal ? "linear" : "easeOut"}
        shakeAmount={slamShake}
      />

      <ThreePointLighting3D
        mood="tense_dim"
        tenseMix={dirTension}
        keyPosition={[1.8, 4.6, 2.8]}
        rimPosition={[-1.6, 3.2, -2.2]}
      />
      {/* Overhead harsh fluorescent conference spotlight */}
      <spotLight
        position={[0.0, 3.2, -0.35]}
        intensity={1.55}
        angle={0.78}
        penumbra={0.55}
        color="#e2e8f0"
        castShadow
      />

      <MeetingRoomSet boardHighlight="KONTRAK BATAL!" boardVariant="error_red" />

      <OfficeRollingChair3D position={[-0.64, 0, 0.68]} rotation={[0, Math.PI - 0.24, 0]} />
      <DirekturBackCharacter3D
        position={[-0.64, 0.08, 0.68]}
        rotation={[0, Math.PI - 0.24, 0]}
        isTalking={dirTalking}
        headYaw={turnToIjal}
        tableSlamProgress={tableSlamProgress}
      />

      <OfficeRollingChair3D position={[-0.95, 0, -1.18]} rotation={[0, 0.24, 0]} />
      <PakHendraCharacter3D
        position={[-0.95, 0.08, -1.18]}
        rotation={[0, 0.24, 0]}
        expression="neutral"
        pose={frame >= HENDRA_START - 6 && frame <= HENDRA_END + 8 ? "pointing" : "idle"}
        headYaw={frame >= HENDRA_START - 6 && frame <= HENDRA_END + 8 ? -0.18 : 0.05}
        sweating
        mouthPreset={hendraTalking ? "open_talk" : "neutral"}
        mouthOpen={hendraMouth}
      />

      <OfficeRollingChair3D position={[-0.08, 0, -1.24]} rotation={[0, 0.02, 0]} />
      <RakaCharacter3D
        position={[-0.08, 0.08, -1.24]}
        rotation={[0, 0.02, 0]}
        expression="polite"
        pose={frame >= RAKA_START - 6 && frame <= RAKA_END + 8 ? "talking" : "idle"}
        headYaw={frame >= RAKA_START - 6 && frame <= RAKA_END + 8 ? -0.1 : 0}
        mouthPreset={rakaTalking ? "open_talk" : "neutral"}
        mouthOpen={rakaMouth}
      />

      <OfficeRollingChair3D position={[0.88, 0, -1.18]} rotation={[0, -0.28, 0]} />
      <IjalCharacter3D
        position={[0.88, 0.08, -1.18]}
        rotation={[0, -0.28, 0]}
        expression="neutral"
        pose="sitting_idle"
        headYaw={freezeFinal || frame >= IJAL_START - 10 ? 0.14 : -0.12}
        mouthPreset={ijalTalking ? "open_talk" : "neutral"}
        mouthOpen={ijalMouth}
        showLanyard
      />
    </StudioCanvas3D>
  );
};

export const Scene05JebakanMeeting: React.FC = () => {
  const frame = useCurrentFrame();
  const angryActive =
    isSpeakerTurnActive(SCENE, "Direktur", frame) || frame < D1_END || (frame >= D2_START && frame <= D2_END);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0e1a" }}>
      <Scene05World3D />

      <Audio
        name="SFX Table Slam"
        from={SLAM_FRAME}
        src={staticFile("episodes/kar04-bom-waktu/sfx/sfx_table_slam.wav")}
        volume={0.95}
      />

      <Audio
        name="VO Scene 5 Jebakan Meeting"
        from={SCENE.voDelayFrames}
        src={staticFile(SCENE.audioFile)}
        volume={1.0}
      />

      <Audio
        name="SFX Ending Bass Drop"
        from={S5_BASS_DROP_FRAME}
        src={staticFile("episodes/kar04-bom-waktu/sfx/sfx_bass_drop.wav")}
        volume={0.95}
      />

      <FloatingCaptions
        captions={SCENE.captions}
        from={SCENE.voDelayFrames}
        showSpeakerLabel
        hiddenSpeakers={["Narator"]}
        speakerColors={KAR04_SPEAKER_COLORS}
        highlightColor={angryActive ? "#ef4444" : "#facc15"}
        spokenColor="#f8fafc"
        emphasisWords={KAR04_EMPHASIS_WORDS}
        emphasisPhrases={KAR04_EMPHASIS_PHRASES}
        emphasisPhraseColor={angryActive ? "#ef4444" : "#facc15"}
      />
    </AbsoluteFill>
  );
};
