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
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import { WarehouseWorker3D } from "../CastSamaran";
import {
  getSw03KeywordFrame,
  getSw03SceneTiming,
  SW03_EMPHASIS_PHRASES,
  SW03_EMPHASIS_WORDS,
  SW03_SPEAKER_COLORS,
} from "../data";
import { WarehouseSet3D } from "../WarehouseSet3D";

const SCENE = getSw03SceneTiming("s5_pulang_malam");
const CLOCK_END = Math.min(110, getSw03KeywordFrame(SCENE, "lembur", 110));

const Scene05World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Wall clock sweeps smoothly from late afternoon to night (no specific digits)
  const clockProgress = interpolate(frame, [0, CLOCK_END], [0.25, 0.95], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const inClockShot = frame < 72;

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={0.94}
      camera={{ position: [0.25, 2.55, -0.9], fov: 44 }}
    >
      {inClockShot ? (
        <CinematicCameraRig
          fromPosition={[0.25, 2.65, -0.75]}
          toPosition={[0.25, 2.72, -1.25]}
          fromTarget={[0.25, 2.75, -3.32]}
          toTarget={[0.25, 2.75, -3.32]}
          startFrame={0}
          endFrame={72}
          easing="easeInOut"
        />
      ) : (
        <CinematicCameraRig
          fromPosition={[0.45, 1.56, 3.2]}
          toPosition={[0.18, 1.44, 2.28]}
          fromTarget={[-0.35, 1.18, 0.45]}
          toTarget={[-0.35, 1.14, 0.52]}
          startFrame={72}
          endFrame={SCENE.durationInFrames}
          easing="easeOut"
        />
      )}
      <ThreePointLighting3D
        mood="tense_dim"
        tenseMix={0.62}
        keyPosition={[1.6, 4.2, 2.4]}
        rimPosition={[-2.0, 3.2, -1.8]}
      />
      <pointLight position={[-0.3, 1.6, 0.3]} intensity={0.9} distance={3.2} color="#60a5fa" />

      <WarehouseSet3D tidiness={0.45} mood="night" clockProgress={clockProgress} />

      {/* Ardi still at desk late at night, visibly exhausted; work bag resting on floor */}
      <WarehouseWorker3D
        role="ardi"
        position={[-0.35, 0, 0.68]}
        rotation={[0, Math.PI, 0]}
        pose="exhausted_desk"
        expression="tired"
        headPitch={0.14}
      />
      {/* Work bag resting beside desk */}
      <mesh position={[0.48, 0.14, 0.56]} rotation={[0, -0.3, 0]} castShadow>
        <boxGeometry args={[0.16, 0.28, 0.34]} />
        <meshStandardMaterial color="#1e293b" roughness={0.78} />
      </mesh>
    </StudioCanvas3D>
  );
};

export const Scene05PulangMalam: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#090d16" }}>
      <Scene05World3D />

      {SCENE.audioFile ? (
        <Audio from={SCENE.voDelayFrames} src={staticFile(SCENE.audioFile)} volume={1.0} />
      ) : null}

      <Sequence durationInFrames={78}>
        <Audio src={staticFile("episodes/sw02-jebakan-odp-150jt/sfx/sfx_clock_tick.wav")} volume={0.28} />
      </Sequence>

      <FloatingCaptions
        captions={SCENE.captions}
        from={SCENE.voDelayFrames}
        showSpeakerLabel
        speakerColors={SW03_SPEAKER_COLORS}
        emphasisWords={SW03_EMPHASIS_WORDS}
        emphasisPhrases={SW03_EMPHASIS_PHRASES}
        style={{ bottom: 350, left: 64, right: 148 }}
      />
    </AbsoluteFill>
  );
};
