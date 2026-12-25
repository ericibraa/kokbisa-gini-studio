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
  getKar05SceneTiming,
  getS3EvaluasiCueFrame,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  KAR05_EMPHASIS_PHRASES,
  KAR05_EMPHASIS_WORDS,
  KAR05_SPEAKER_COLORS,
} from "../data";

const SCENE = getKar05SceneTiming("s3_counter_offer");
const HENDRA_START = SCENE.speakerTurns[1]?.startFrame ?? 306;
const EVALUASI_CUE_FRAME = getS3EvaluasiCueFrame();

const Scene03World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const dirTalking = isSpeakerTurnActive(SCENE, "Direktur", frame);
  const hendraMouth = getSceneMouthOpen(SCENE, "Pak Hendra", frame);
  const hendraTalking = isSpeakerTurnActive(SCENE, "Pak Hendra", frame);

  // Direktur sighs & softens turning from Hendra side back toward Ijal
  const dirYawToIjal = interpolate(frame, [10, 46], [0.32, -0.44], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dirSighPitch = Math.sin(interpolate(frame, [0, 32], [0, Math.PI], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })) * 0.1;

  const inDirLine = frame < HENDRA_START - 6;

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      camera={{ position: [-0.52, 1.62, 2.28], fov: 46 }}
    >
      {inDirLine ? (
        <CinematicCameraRig
          fromPosition={[-0.56, 1.64, 2.34]}
          toPosition={[-0.48, 1.58, 2.18]}
          fromTarget={[0.38, 1.22, -1.18]}
          toTarget={[0.44, 1.22, -1.18]}
          startFrame={0}
          endFrame={HENDRA_START - 7}
          easing="easeOut"
        />
      ) : (
        <CinematicCameraRig
          fromPosition={[-0.74, 1.44, 1.04]}
          toPosition={[-0.78, 1.42, 0.88]}
          fromTarget={[-0.92, 1.2, -1.18]}
          toTarget={[-0.92, 1.2, -1.18]}
          startFrame={HENDRA_START - 6}
          endFrame={SCENE.durationInFrames}
          easing="easeOut"
        />
      )}

      <ThreePointLighting3D
        mood="tense_dim"
        tenseMix={0.44}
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

      <OfficeRollingChair3D position={[-0.64, 0, 0.68]} rotation={[0, Math.PI - 0.24, 0]} />
      <DirekturBackCharacter3D
        position={[-0.64, 0.08, 0.68]}
        rotation={[0, Math.PI - 0.24, 0]}
        isTalking={dirTalking}
        headYaw={dirYawToIjal}
        headPitch={dirSighPitch}
      />

      <OfficeRollingChair3D position={[-0.95, 0, -1.18]} rotation={[0, 0.24, 0]} />
      <PakHendraCharacter3D
        position={[-0.95, 0.08, -1.18]}
        rotation={[0, 0.24, 0]}
        expression={inDirLine ? "neutral" : "warm_smile"}
        pose={inDirLine ? "idle" : "persuasive"}
        torsoPitch={inDirLine ? 0 : 0.14}
        headYaw={inDirLine ? 0.08 : -0.22}
        sweating
        mouthPreset={hendraTalking ? "open_talk" : inDirLine ? "neutral" : "smile"}
        mouthOpen={hendraMouth}
      />

      <OfficeRollingChair3D position={[-0.08, 0, -1.24]} rotation={[0, 0.02, 0]} />
      <RakaCharacter3D
        position={[-0.08, 0.08, -1.24]}
        rotation={[0, 0.02, 0]}
        expression="neutral"
        pose="idle"
        headPitch={0.18}
      />

      <OfficeRollingChair3D position={[0.88, 0, -1.18]} rotation={[0, -0.28, 0]} />
      <IjalCharacter3D
        position={[0.88, 0.08, -1.18]}
        rotation={[0, -0.28, 0]}
        expression="neutral"
        pose="sitting_idle"
        headYaw={0.14}
        mouthPreset="neutral"
        showLanyard
      />
    </StudioCanvas3D>
  );
};

export const Scene03CounterOffer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0e1a" }}>
      <Scene03World3D />

      {/* Ironic Part 1 callback ding triggered on the exact syllable "evaluasi" */}
      <Audio
        name="SFX Ironic Ding (Evaluasi)"
        from={EVALUASI_CUE_FRAME}
        src={staticFile("episodes/kar05-ijal-bersuara/sfx/sfx_ding_ironic.wav")}
        volume={0.78}
      />

      <Audio
        name="VO Scene 3 Counter-Offer"
        from={SCENE.voDelayFrames}
        src={staticFile(SCENE.audioFile)}
        volume={1.0}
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
