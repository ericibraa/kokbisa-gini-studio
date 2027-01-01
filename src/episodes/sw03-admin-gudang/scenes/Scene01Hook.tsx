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
  getSw03SceneTiming,
  SW03_EMPHASIS_PHRASES,
  SW03_EMPHASIS_WORDS,
  SW03_SPEAKER_COLORS,
} from "../data";
import { HookTitleCard } from "../Sw03Overlays";
import { WarehouseSet3D } from "../WarehouseSet3D";

const SCENE = getSw03SceneTiming("s1_hook");

const Scene01World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Subtle handheld push-in toward Ardi carrying a heavy box past his cluttered admin desk
  const swayX = Math.sin(frame * 0.14) * 0.035;
  const swayY = Math.cos(frame * 0.11) * 0.02;
  const ardiX = interpolate(frame, [0, 95, SCENE.durationInFrames], [0.85, -0.1, -0.25], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const carrying = frame < 105;

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={1.06}
      camera={{ position: [0.3, 1.56, 3.65], fov: 46 }}
    >
      <CinematicCameraRig
        fromPosition={[0.35 + swayX, 1.62 + swayY, 3.85]}
        toPosition={[-0.18 + swayX * 0.5, 1.48 + swayY * 0.5, 2.95]}
        fromTarget={[0.05, 1.24, -0.1]}
        toTarget={[-0.25, 1.26, 0.05]}
        startFrame={0}
        endFrame={SCENE.durationInFrames}
        easing="easeOut"
      />
      <ThreePointLighting3D
        mood="office_day"
        keyPosition={[2.2, 4.6, 3.2]}
        rimPosition={[-2.2, 3.4, -2.0]}
      />
      <WarehouseSet3D tidiness={0.08} mood="day" clockProgress={0.1} />
      <WarehouseWorker3D
        role="ardi"
        position={[ardiX, 0, 0.72]}
        rotation={[0, carrying ? -0.35 : -0.12, 0]}
        pose={carrying ? "carrying_box" : "standing_clipboard"}
        expression={frame > 95 ? "annoyed" : "focused"}
        headYaw={carrying ? -0.18 : 0.15}
      />
    </StudioCanvas3D>
  );
};

export const Scene01Hook: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }}>
      <Scene01World3D />

      {SCENE.audioFile ? (
        <Audio from={SCENE.voDelayFrames} src={staticFile(SCENE.audioFile)} volume={1.0} />
      ) : null}

      <Sequence from={12} durationInFrames={20}>
        <Audio src={staticFile("episodes/sw03-admin-gudang/sfx/sfx_box_thud.wav")} volume={0.48} />
      </Sequence>
      <Sequence from={102} durationInFrames={24}>
        <Audio src={staticFile("episodes/sw02-jebakan-odp-150jt/sfx/sfx_paper_slide.wav")} volume={0.35} />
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
