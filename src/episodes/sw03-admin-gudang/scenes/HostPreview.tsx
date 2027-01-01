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
  StudioCanvas3D,
} from "../../../shared/three/StudioBase3D";
import { MiniatureLens } from "../../../shared/three/universe/MiniatureLens";
import { IjalHostV25 } from "../CastSamaran";
import {
  getSw03MouthOpen,
  getSw03SceneTiming,
  isSw03SpeakerActive,
  SW03_EMPHASIS_PHRASES,
  SW03_EMPHASIS_WORDS,
  SW03_SPEAKER_COLORS,
} from "../data";
import { BeatLabelPill, WeekendBadgeSw03 } from "../Sw03Overlays";
import { HostStudioLighting3D, HostStudioSet3D } from "../WarehouseSet3D";

const SCENE = getSw03SceneTiming("s2_hari_awal");

/**
 * Dedicated Stage 1 Host Ijal V2.5 Preview (4.5s / 135 frames) using locked s2_hari_awal VO.
 * Showcases approved Premium Two-Block Ijal in the upgraded warm, sunlit, multi-layered studio
 * with natural overhead/45-degree lighting and MiniatureLens shallow depth of field.
 */
export const SW03_HOST_PREVIEW_FRAMES = 135;

const HostPreviewWorld3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const ijalMouth = getSw03MouthOpen(SCENE, "Ijal", frame);
  const ijalTalking = isSw03SpeakerActive(SCENE, "Ijal", frame);

  // Subtle conversational weight shift & head acting across "Ini cerita Ardi, nama samaran..."
  const beatShift = interpolate(frame, [42, 68], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const headYaw = interpolate(beatShift, [0, 1], [0.05, -0.06]) + Math.sin(frame * 0.08) * 0.025;
  const headPitch = interpolate(beatShift, [0, 1], [-0.02, 0.03]);
  const eyeGaze: [number, number] = [
    interpolate(beatShift, [0, 1], [-0.03, 0.04]),
    0.04,
  ];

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
        endFrame={SW03_HOST_PREVIEW_FRAMES}
        easing="easeOut"
        handheldDrift={0.01}
      />

      <HostStudioLighting3D />
      <HostStudioSet3D />

      <IjalHostV25
        position={[0, 0, 0.08]}
        rotation={[0, -0.06, 0]}
        pose="sitting_qna_talk"
        qnaGesture={frame < 72 ? "explain" : "nod_chuckle"}
        isTalking={ijalTalking}
        mouthOpen={ijalMouth}
        expression="curious"
        feeling={{
          smile: interpolate(frame, [0, 50, 95, 135], [0.45, 0.32, 0.18, 0.25], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          surprise: interpolate(frame, [68, 95, 128], [0, 0.28, 0.12], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          doubt: interpolate(frame, [72, 108], [0, 0.24], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          laugh: 0,
        }}
        browLift={0.014}
        headYaw={headYaw}
        headPitch={headPitch}
        eyeGaze={eyeGaze}
      />
    </StudioCanvas3D>
  );
};

export const HostPreview: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#e6ddd0" }}>
      <HostPreviewWorld3D />

      {SCENE.audioFile ? (
        <Audio
          from={SCENE.voDelayFrames}
          src={staticFile(SCENE.audioFile)}
          trimAfter={SW03_HOST_PREVIEW_FRAMES - SCENE.voDelayFrames}
          volume={1.0}
        />
      ) : null}

      <WeekendBadgeSw03 />
      <BeatLabelPill
        enterFrame={8}
        exitFrame={SW03_HOST_PREVIEW_FRAMES - 8}
        title="CURHAT ANONIM • DRAMATISASI"
        subtitle="Ardi (nama samaran) • Host Studio V2.5 Preview"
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
