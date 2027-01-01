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
import { IjalHostV25, WarehouseWorker3D } from "../CastSamaran";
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
  HostStudioLighting3D,
  HostStudioSet3D,
  WarehouseLighting3D,
  WarehouseSet3D,
} from "../WarehouseSet3D";

const SCENE = getSw03SceneTiming("s2_hari_awal");
const CUT_TO_WAREHOUSE = getSw03KeywordFrame(SCENE, "waktu", 85);
const CUT_TO_ARDI_CU = Math.max(
  CUT_TO_WAREHOUSE + 60,
  (SCENE.speakerTurns[1]?.startFrame ?? 250) - 14,
);

const Scene02World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const ijalMouth = getSw03MouthOpen(SCENE, "Ijal", frame);
  const ijalTalking = isSw03SpeakerActive(SCENE, "Ijal", frame);
  const ardiMouth = getSw03MouthOpen(SCENE, "Ardi", frame);
  const ardiTalking = isSw03SpeakerActive(SCENE, "Ardi", frame);

  // Beat 1: Host Ijal V2.5 intro in consistent warm slate-teal studio
  if (frame < CUT_TO_WAREHOUSE) {
    return (
      <StudioCanvas3D
        width={width}
        height={height}
        backgroundColor="#e6ddd0"
        cinematicToneMapping
        toneMappingExposure={1.06}
        supportsFastPreview
        fullQualityPass={<MiniatureLens smoothAO profile="cinematic" focus={2.55} />}
        camera={{ position: [0.14, 1.38, 2.78], fov: 41.5 }}
      >
        <CinematicCameraRig
          fromPosition={[0.14, 1.38, 2.78]}
          toPosition={[0.0, 1.35, 2.54]}
          fromTarget={[0.0, 1.14, 0.08]}
          toTarget={[0.0, 1.15, 0.08]}
          fromFov={41.5}
          toFov={40}
          startFrame={0}
          endFrame={CUT_TO_WAREHOUSE}
          easing="easeOut"
          handheldDrift={0.01}
        />
        <HostStudioLighting3D />
        <HostStudioSet3D />
        <IjalHostV25
          position={[0, 0, 0.08]}
          rotation={[0, -0.06, 0]}
          pose="sitting_qna_talk"
          qnaGesture="explain"
          isTalking={ijalTalking}
          mouthOpen={ijalMouth}
          expression="curious"
          feeling={{ smile: 0.36, surprise: 0.1, doubt: 0.08, laugh: 0 }}
        />
      </StudioCanvas3D>
    );
  }

  // Beat 2 (wide aisle revealing messy stock & skewed archives) -> Beat 3 (Ardi MCU resolving to fix it)
  const isClose = frame >= CUT_TO_ARDI_CU;

  // Beat 2 head survey scanning across the cluttered racks & messy desk
  const survey = interpolate(frame, [CUT_TO_WAREHOUSE, CUT_TO_ARDI_CU], [-0.36, 0.24], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });

  // Beat 3 subtle confident resolve nod on "beresin dulu"
  const resolveT = interpolate(frame, [CUT_TO_ARDI_CU, CUT_TO_ARDI_CU + 34], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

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
          focus={isClose ? 2.25 : 3.35}
        />
      }
      camera={{ position: [-0.45, 1.56, 3.85], fov: 43 }}
    >
      {isClose ? (
        <CinematicCameraRig
          fromPosition={[0.58, 1.48, 2.98]}
          toPosition={[0.42, 1.46, 2.74]}
          fromTarget={[0.14, 1.26, 0.72]}
          toTarget={[0.14, 1.26, 0.72]}
          fromFov={41}
          toFov={39.5}
          startFrame={CUT_TO_ARDI_CU}
          endFrame={SCENE.durationInFrames}
          easing="easeOut"
          handheldDrift={0.012}
        />
      ) : (
        <CinematicCameraRig
          fromPosition={[-0.65, 1.58, 3.95]}
          toPosition={[0.38, 1.48, 3.32]}
          fromTarget={[-0.18, 1.15, 0.1]}
          toTarget={[0.14, 1.14, 0.52]}
          fov={43.5}
          startFrame={CUT_TO_WAREHOUSE}
          endFrame={CUT_TO_ARDI_CU}
          easing="easeInOut"
          handheldDrift={0.015}
        />
      )}
      <WarehouseLighting3D mood="day" />
      <WarehouseSet3D
        tidiness={0.04}
        mood="day"
        clockProgress={0.12}
        deskLayout="side"
        showReceivingBox
      />
      <WarehouseWorker3D
        role="ardi"
        position={[0.14, 0, 0.72]}
        rotation={[0, isClose ? 0.24 : -0.26, 0]}
        pose="standing_clipboard"
        expression={isClose ? "focused" : "annoyed"}
        feeling={
          isClose
            ? { focus: 0.9, annoyed: 0.12 * (1 - resolveT), smile: 0.14 * resolveT }
            : { annoyed: 0.65, focus: 0.35 }
        }
        isTalking={ardiTalking}
        mouthOpen={ardiMouth}
        headYaw={isClose ? interpolate(resolveT, [0, 1], [-0.14, 0.04]) : survey}
        headPitch={isClose ? interpolate(resolveT, [0, 1], [0.1, 0.01]) : 0.05}
        eyeGaze={isClose ? [0.06, 0.02] : [survey * 0.6, -0.08]}
      />
    </StudioCanvas3D>
  );
};

export const Scene02HariAwal: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#cfd6dd" }}>
      <Scene02World3D />

      {SCENE.audioFile ? (
        <Audio from={SCENE.voDelayFrames} src={staticFile(SCENE.audioFile)} volume={1.0} />
      ) : null}

      <Sequence from={CUT_TO_WAREHOUSE + 10} durationInFrames={26}>
        <Audio src={staticFile("episodes/sw02-jebakan-odp-150jt/sfx/sfx_paper_slide.wav")} volume={0.34} />
      </Sequence>
      <Sequence from={CUT_TO_ARDI_CU - 12} durationInFrames={24}>
        <Audio src={staticFile("episodes/sw03-admin-gudang/sfx/sfx_tape_zip.wav")} volume={0.32} />
      </Sequence>

      <BeatLabelPill
        enterFrame={8}
        exitFrame={CUT_TO_ARDI_CU - 8}
        title="CURHAT ANONIM • DRAMATISASI"
        subtitle="Ardi (nama samaran) • Hari-hari awal"
        accent="teal"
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
