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
  getSw03KeywordFrame,
  getSw03MouthOpen,
  getSw03SceneTiming,
  isSw03SpeakerActive,
  SW03_EMPHASIS_PHRASES,
  SW03_EMPHASIS_WORDS,
  SW03_SPEAKER_COLORS,
} from "../data";
import { BeatLabelPill } from "../Sw03Overlays";
import {
  NewWorkplaceLighting3D,
  NewWorkplaceSet3D,
  WarehouseLighting3D,
  WarehouseSet3D,
} from "../WarehouseSet3D";

const SCENE = getSw03SceneTiming("s6_pintu_baru");
const DOOR_CUT = getSw03KeywordFrame(
  SCENE,
  "jabatannya",
  Math.round(SCENE.durationInFrames * 0.4),
);
const ARDI_TURN_START = Math.max(
  DOOR_CUT + 72,
  (SCENE.speakerTurns[1]?.startFrame ?? 310) - 24,
);

const Scene06World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const ardiMouth = getSw03MouthOpen(SCENE, "Ardi", frame);
  const ardiTalking = isSw03SpeakerActive(SCENE, "Ardi", frame);

  // Beat 1: Open-aisle front-3/4 exit walk — Ardi carries his work bag (lanyard off) across the sunlit aisle toward the exit with warm golden light behind!
  if (frame < DOOR_CUT) {
    const walkT = interpolate(frame, [0, DOOR_CUT], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.quad),
    });
    const walkX = interpolate(walkT, [0, 1], [-0.46, 0.42]);
    const walkZ = interpolate(walkT, [0, 1], [0.46, 0.86]);
    const doorOpen = interpolate(frame, [Math.max(0, DOOR_CUT - 72), DOOR_CUT - 6], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    const walkPhase = frame * 0.25;

    return (
      <StudioCanvas3D
        width={width}
        height={height}
        backgroundColor="#b4a798"
        cinematicToneMapping
        toneMappingExposure={1.08}
        supportsFastPreview
        fullQualityPass={<MiniatureLens smoothAO profile="production" focus={2.95} />}
        camera={{ position: [0.18, 1.48, 3.68], fov: 43 }}
      >
        <CinematicCameraRig
          fromPosition={[0.12, 1.5, 3.75]}
          toPosition={[0.52, 1.46, 3.35]}
          fromTarget={[-0.32, 1.14, 0.48]}
          toTarget={[0.36, 1.16, 0.82]}
          fov={43}
          startFrame={0}
          endFrame={DOOR_CUT}
          easing="easeInOut"
          handheldDrift={0.012}
        />
        <WarehouseLighting3D mood="evening" />
        <WarehouseSet3D
          tidiness={1}
          mood="evening"
          clockProgress={0.55}
          doorOpenProgress={doorOpen}
          deskLayout="side"
        />
        <WarehouseWorker3D
          role="ardi"
          position={[walkX, 0, walkZ]}
          rotation={[0, 0.56, 0]}
          pose="walking_out"
          expression="relieved"
          feeling={{ smile: 0.54 + doorOpen * 0.28 }}
          showLanyard={false}
          walkPhase={walkPhase}
          walkVelocity={Math.cos(walkPhase)}
          headYaw={-0.14}
          eyeGaze={[-0.12, 0.05]}
        />
      </StudioCanvas3D>
    );
  }

  // Beat 2: Bright, sunlit, completely UNOCCLUDED new workplace — Ardi exhales with genuine relief & says "Alhamdulillah."
  const reliefT = interpolate(frame, [DOOR_CUT, DOOR_CUT + 52], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const gratitudeNod = interpolate(
    frame,
    [ARDI_TURN_START + 10, ARDI_TURN_START + 28, ARDI_TURN_START + 52],
    [0, 1, 0.2],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      backgroundColor="#efe7d8"
      cinematicToneMapping
      toneMappingExposure={1.08}
      supportsFastPreview
      fullQualityPass={<MiniatureLens smoothAO profile="cinematic" focus={2.55} />}
      camera={{ position: [0.22, 1.4, 2.86], fov: 41.5 }}
    >
      <CinematicCameraRig
        fromPosition={[0.24, 1.42, 2.92]}
        toPosition={[0.04, 1.36, 2.48]}
        fromTarget={[0.0, 1.15, 0.02]}
        toTarget={[0.0, 1.17, 0.02]}
        fromFov={41.5}
        toFov={39}
        startFrame={DOOR_CUT}
        endFrame={SCENE.durationInFrames}
        easing="easeOut"
        handheldDrift={0.01}
      />
      <NewWorkplaceLighting3D />
      <NewWorkplaceSet3D />
      <WarehouseWorker3D
        role="ardi"
        position={[0, 0, -0.02]}
        rotation={[0, 0.08, 0]}
        pose="new_office_smile"
        expression="happy"
        feeling={{ smile: 0.65 + reliefT * 0.28 }}
        showLanyard={false}
        isTalking={ardiTalking}
        mouthOpen={ardiMouth}
        torsoPitch={interpolate(reliefT, [0, 1], [0.06, -0.02])}
        headYaw={interpolate(reliefT, [0, 1], [-0.24, 0.03])}
        headPitch={interpolate(reliefT, [0, 1], [0.04, -0.03]) + gratitudeNod * 0.08}
        eyeGaze={[interpolate(reliefT, [0, 1], [-0.28, 0.04]), 0.05]}
      />
    </StudioCanvas3D>
  );
};

export const Scene06PintuBaru: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#efe7d8" }}>
      <Scene06World3D />

      {SCENE.audioFile ? (
        <Audio from={SCENE.voDelayFrames} src={staticFile(SCENE.audioFile)} volume={1.0} />
      ) : null}

      <Sequence from={10} durationInFrames={18}>
        <Audio src={staticFile("episodes/sw03-admin-gudang/sfx/sfx_footstep_concrete.wav")} volume={0.3} />
      </Sequence>
      <Sequence from={46} durationInFrames={18}>
        <Audio src={staticFile("episodes/sw03-admin-gudang/sfx/sfx_footstep_concrete.wav")} volume={0.28} />
      </Sequence>
      <Sequence from={Math.max(0, DOOR_CUT - 18)} durationInFrames={24}>
        <Audio src={staticFile("episodes/sw02-jebakan-odp-150jt/sfx/sfx_door_shut.wav")} volume={0.36} />
      </Sequence>

      <BeatLabelPill
        enterFrame={DOOR_CUT + 6}
        exitFrame={SCENE.durationInFrames - 10}
        title="TEMPAT KERJA BARU"
        subtitle="Kesempatan baru • mulai lagi"
        accent="green"
      />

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
