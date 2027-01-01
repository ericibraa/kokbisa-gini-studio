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
import {
  CinematicCameraRig,
  StudioCanvas3D,
} from "../../../shared/three/StudioBase3D";
import { MiniatureLens } from "../../../shared/three/universe/MiniatureLens";
import { WarehouseWorker3D } from "../CastSamaran";
import {
  getSw03SceneTiming,
  SW03_EMPHASIS_PHRASES,
  SW03_EMPHASIS_WORDS,
  SW03_SPEAKER_COLORS,
} from "../data";
import { HookTitleCard } from "../Sw03Overlays";
import { WarehouseLighting3D, WarehouseSet3D } from "../WarehouseSet3D";

const SCENE = getSw03SceneTiming("s1_hook");
// Exact silent breath between "Jabatannya admin." and "Tapi yang ngurus satu gudang, cuma dia."
const CUT_TO_MCU = 66;

const Scene01World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const isClose = frame >= CUT_TO_MCU;

  // Shot A (0..65): Ardi walks steadily across the sunlit open aisle carrying a heavy carton
  const walkT = interpolate(frame, [0, CUT_TO_MCU - 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const ardiCarryX = interpolate(walkT, [0, 1], [0.58, 0.12]);
  const ardiCarryZ = interpolate(walkT, [0, 1], [0.84, 0.72]);
  const walkPhase = frame * 0.24 * (1 - walkT * 0.35);
  const walkVel = Math.cos(walkPhase) * (1 - walkT * 0.5);

  // Shot B (66..163): Ardi checks red-flagged stock clipboard -> glances up at towering racks on "cuma dia"
  const glanceUp = interpolate(frame, [100, 122], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const ardiMcuHeadPitch = interpolate(glanceUp, [0, 1], [0.16, -0.04]);
  const ardiMcuHeadYaw = interpolate(glanceUp, [0, 1], [-0.14, 0.18]);
  const ardiMcuHeadRoll = interpolate(glanceUp, [0, 1], [0.02, -0.05]);
  const ardiMcuGaze: [number, number] = [
    interpolate(glanceUp, [0, 1], [-0.18, 0.28]),
    interpolate(glanceUp, [0, 1], [-0.42, 0.12]),
  ];

  const focusDist = isClose ? 2.25 : 3.45;

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      backgroundColor="#cfd6dd"
      cinematicToneMapping
      toneMappingExposure={1.08}
      supportsFastPreview
      fullQualityPass={
        <MiniatureLens
          smoothAO
          profile={isClose ? "cinematic" : "production"}
          focus={focusDist}
        />
      }
      camera={{ position: [0.56, 1.48, 4.1], fov: 43 }}
    >
      {isClose ? (
        <CinematicCameraRig
          fromPosition={[0.48, 1.5, 3.04]}
          toPosition={[0.34, 1.48, 2.82]}
          fromTarget={[0.08, 1.28, 0.68]}
          toTarget={[0.06, 1.28, 0.68]}
          fromFov={41.5}
          toFov={40}
          startFrame={CUT_TO_MCU}
          endFrame={SCENE.durationInFrames}
          easing="easeOut"
          handheldDrift={0.012}
        />
      ) : (
        <CinematicCameraRig
          fromPosition={[0.58, 1.48, 4.1]}
          toPosition={[0.24, 1.44, 3.6]}
          fromTarget={[0.32, 1.08, 0.65]}
          toTarget={[0.1, 1.1, 0.65]}
          fov={43}
          startFrame={0}
          endFrame={CUT_TO_MCU}
          easing="easeOut"
          handheldDrift={0.018}
        />
      )}

      <WarehouseLighting3D mood="day" />

      <WarehouseSet3D
        tidiness={0.06}
        mood="day"
        clockProgress={0.1}
        deskLayout="side"
        showReceivingBox={isClose}
      />

      {isClose ? (
        <WarehouseWorker3D
          role="ardi"
          position={[0.04, 0, 0.7]}
          rotation={[0, 0.28, 0]}
          pose="standing_clipboard"
          expression={glanceUp > 0.45 ? "annoyed" : "focused"}
          feeling={{
            focus: 1 - glanceUp * 0.65,
            annoyed: glanceUp * 0.82,
            tired: glanceUp * 0.2,
          }}
          headPitch={ardiMcuHeadPitch}
          headYaw={ardiMcuHeadYaw}
          headRoll={ardiMcuHeadRoll}
          eyeGaze={ardiMcuGaze}
        />
      ) : (
        <WarehouseWorker3D
          role="ardi"
          position={[ardiCarryX, 0, ardiCarryZ]}
          rotation={[0, -0.44, 0]}
          pose="carrying_box"
          expression="focused"
          feeling={{ focus: 0.85, tired: 0.12 }}
          walkPhase={walkPhase}
          walkVelocity={walkVel}
          headYaw={0.22}
          headPitch={0.04}
          eyeGaze={[0.16, -0.04]}
        />
      )}
    </StudioCanvas3D>
  );
};

export const Scene01Hook: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#cfd6dd" }}>
      <Scene01World3D />

      {SCENE.audioFile ? (
        <Audio from={SCENE.voDelayFrames} src={staticFile(SCENE.audioFile)} volume={1.0} />
      ) : null}

      {/* Concrete footsteps while carrying carton in Shot A */}
      <Sequence from={6} durationInFrames={18}>
        <Audio src={staticFile("episodes/sw03-admin-gudang/sfx/sfx_footstep_concrete.wav")} volume={0.34} />
      </Sequence>
      <Sequence from={28} durationInFrames={18}>
        <Audio src={staticFile("episodes/sw03-admin-gudang/sfx/sfx_footstep_concrete.wav")} volume={0.32} />
      </Sequence>
      {/* Box thud right on the transition onto receiving pallet */}
      <Sequence from={CUT_TO_MCU - 6} durationInFrames={20}>
        <Audio src={staticFile("episodes/sw03-admin-gudang/sfx/sfx_box_thud.wav")} volume={0.46} />
      </Sequence>
      {/* Clipboard paper rustle in Shot B */}
      <Sequence from={CUT_TO_MCU + 14} durationInFrames={24}>
        <Audio src={staticFile("episodes/sw02-jebakan-odp-150jt/sfx/sfx_paper_slide.wav")} volume={0.34} />
      </Sequence>

      <HookTitleCard enterFrame={0} exitFrame={SCENE.durationInFrames - 6} />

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
