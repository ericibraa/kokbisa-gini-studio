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
import { atDesk } from "../blocking";
import { WarehouseWorker3D } from "../CastSamaran";
import {
  getSw03KeywordFrame,
  getSw03SceneTiming,
  SW03_EMPHASIS_PHRASES,
  SW03_EMPHASIS_WORDS,
  SW03_SPEAKER_COLORS,
} from "../data";
import { WarehouseLighting3D, WarehouseSet3D } from "../WarehouseSet3D";

const SCENE = getSw03SceneTiming("s5_pulang_malam");
const CUT_WORKING_MID = Math.min(115, getSw03KeywordFrame(SCENE, "lembur", 112));
const CUT_EXHAUSTED_CU = getSw03KeywordFrame(SCENE, "lama-lama", 268);

const Scene05World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Wall clock visibly sweeps from late afternoon into deep night
  const clockProgress = interpolate(frame, [0, CUT_WORKING_MID], [0.25, 0.96], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const inWideEstablish = frame < CUT_WORKING_MID;
  const inWorkingMid = frame >= CUT_WORKING_MID && frame < CUT_EXHAUSTED_CU;
  const inExhaustedCu = frame >= CUT_EXHAUSTED_CU;

  // Progressive fatigue droop during Beat 3 ("Lama-lama, orang yang awalnya semangat pun mulai jenuh.")
  const droop = interpolate(frame, [CUT_EXHAUSTED_CU, CUT_EXHAUSTED_CU + 75], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const focusDist = inWideEstablish ? 3.55 : inWorkingMid ? 2.45 : 2.1;

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      backgroundColor="#1c2536"
      cinematicToneMapping
      toneMappingExposure={1.04}
      supportsFastPreview
      fullQualityPass={
        <MiniatureLens
          smoothAO
          profile={inWideEstablish ? "production" : "cinematic"}
          focus={focusDist}
        />
      }
      camera={{ position: [0.52, 1.92, 4.12], fov: 44 }}
    >
      {inWideEstablish ? (
        /* Elevated wide-medium establishing BOTH the sweeping wall clock AND Ardi working alone in his warm desk-lamp pool! */
        <CinematicCameraRig
          fromPosition={[0.52, 1.94, 4.15]}
          toPosition={[0.26, 1.66, 3.45]}
          fromTarget={[0.04, 1.44, -0.45]}
          toTarget={[-0.04, 1.28, -0.15]}
          fov={44.5}
          startFrame={0}
          endFrame={CUT_WORKING_MID}
          easing="easeInOut"
          handheldDrift={0.01}
        />
      ) : inWorkingMid ? (
        /* Front-3/4 medium shot across desk: warm lamp lights Ardi's tired face & typing hands clearly against the dark warehouse */
        <CinematicCameraRig
          fromPosition={[0.42, 1.46, 2.86]}
          toPosition={[0.24, 1.42, 2.58]}
          fromTarget={[-0.1, 1.18, 0.14]}
          toTarget={[-0.12, 1.18, 0.12]}
          fromFov={41}
          toFov={39.5}
          startFrame={CUT_WORKING_MID}
          endFrame={CUT_EXHAUSTED_CU}
          easing="easeOut"
          handheldDrift={0.01}
        />
      ) : (
        /* Intimate emotional close-up: Ardi slows to a halt, shoulders slump, visibly exhausted yet 100% readable */
        <CinematicCameraRig
          fromPosition={[0.28, 1.42, 2.48]}
          toPosition={[0.14, 1.38, 2.24]}
          fromTarget={[-0.12, 1.2, 0.1]}
          toTarget={[-0.12, 1.18, 0.1]}
          fromFov={39.5}
          toFov={38.5}
          startFrame={CUT_EXHAUSTED_CU}
          endFrame={SCENE.durationInFrames}
          easing="easeOut"
          handheldDrift={0.008}
        />
      )}

      {/* Deep cool night ambience + localized warm golden desk-lamp key illuminating Ardi's face & keyboard */}
      <WarehouseLighting3D mood="night" deskLampPos={[0.36, 1.42, 0.72]} />

      <WarehouseSet3D
        tidiness={0.34}
        mood="night"
        clockProgress={clockProgress}
        deskLayout="front_work"
        deskLampOn
        extraWorkloadStack
      />

      {/* Ardi seated cleanly behind front-facing desk, genuinely typing then slowly burning out */}
      <WarehouseWorker3D
        role="ardi"
        {...atDesk(-0.12, 0.64, 0.08, -0.075)}
        pose={inExhaustedCu ? "exhausted_desk" : "working_desk"}
        expression="tired"
        feeling={
          inExhaustedCu
            ? { tired: 0.72 + droop * 0.25, focus: 0.15 * (1 - droop) }
            : { tired: 0.62, focus: 0.45 }
        }
        torsoPitch={inExhaustedCu ? 0.1 + droop * 0.09 : 0.07}
        headPitch={inExhaustedCu ? 0.04 + droop * 0.12 : 0.06}
        headYaw={
          inWorkingMid
            ? interpolate(frame, [CUT_WORKING_MID, CUT_WORKING_MID + 55, CUT_EXHAUSTED_CU], [-0.18, 0.14, -0.06], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            : interpolate(droop, [0, 1], [-0.08, 0.05])
        }
        headRoll={inExhaustedCu ? droop * 0.05 : 0}
        eyeGaze={inExhaustedCu ? [0.02, -0.25 - droop * 0.2] : [-0.22, -0.14]}
      />

      {/* Commuter work bag waiting beside his desk chair */}
      <mesh position={[0.68, 0.14, 0.1]} rotation={[0, -0.32, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.16, 0.28, 0.34]} />
        <meshStandardMaterial color="#1f2937" roughness={0.8} />
      </mesh>
    </StudioCanvas3D>
  );
};

export const Scene05PulangMalam: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#1c2536" }}>
      <Scene05World3D />

      {SCENE.audioFile ? (
        <Audio from={SCENE.voDelayFrames} src={staticFile(SCENE.audioFile)} volume={1.0} />
      ) : null}

      <Sequence durationInFrames={88}>
        <Audio src={staticFile("episodes/sw02-jebakan-odp-150jt/sfx/sfx_clock_tick.wav")} volume={0.28} />
      </Sequence>
      <Sequence from={CUT_WORKING_MID + 14} durationInFrames={24}>
        <Audio src={staticFile("episodes/sw02-jebakan-odp-150jt/sfx/sfx_paper_slide.wav")} volume={0.26} />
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
