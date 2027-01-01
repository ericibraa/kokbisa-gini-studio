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
  getSw03MouthOpen,
  getSw03SceneTiming,
  isSw03SpeakerActive,
  SW03_EMPHASIS_PHRASES,
  SW03_EMPHASIS_WORDS,
  SW03_SPEAKER_COLORS,
} from "../data";
import { BeatLabelPill } from "../Sw03Overlays";
import { WarehouseSet3D } from "../WarehouseSet3D";

const SCENE = getSw03SceneTiming("s3_pelan_rapi");
const MID_CUT = Math.round(SCENE.durationInFrames * 0.42);
const ARDI_TURN_START = Math.max(MID_CUT + 40, (SCENE.speakerTurns[1]?.startFrame ?? 340) - 16);

const Scene03World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const ardiMouth = getSw03MouthOpen(SCENE, "Ardi", frame);
  const ardiTalking = isSw03SpeakerActive(SCENE, "Ardi", frame);

  // Smoothly transform warehouse from messy (0.15) to neatly organized (1.0)
  const tidiness = interpolate(frame, [0, MID_CUT, ARDI_TURN_START], [0.15, 0.72, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const inScanBeat = frame < MID_CUT;
  const inArdiRelief = frame >= ARDI_TURN_START;

  const boxCarryX = interpolate(frame, [MID_CUT, ARDI_TURN_START], [-1.15, -0.35], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={1.08}
      camera={{ position: [-0.4, 1.55, 2.8], fov: 46 }}
    >
      {inScanBeat ? (
        <CinematicCameraRig
          fromPosition={[-0.3, 1.52, 1.85]}
          toPosition={[-0.85, 1.58, 1.65]}
          fromTarget={[-1.15, 1.32, -2.1]}
          toTarget={[-1.35, 1.35, -2.35]}
          startFrame={0}
          endFrame={MID_CUT}
          easing="easeInOut"
        />
      ) : inArdiRelief ? (
        <CinematicCameraRig
          fromPosition={[0.42, 1.48, 2.38]}
          toPosition={[0.28, 1.46, 2.15]}
          fromTarget={[-0.35, 1.28, 0.55]}
          toTarget={[-0.35, 1.3, 0.55]}
          startFrame={ARDI_TURN_START}
          endFrame={SCENE.durationInFrames}
          easing="easeOut"
        />
      ) : (
        <CinematicCameraRig
          fromPosition={[-0.9, 1.64, 3.65]}
          toPosition={[0.25, 1.54, 3.15]}
          fromTarget={[-0.75, 1.15, 0.0]}
          toTarget={[-0.35, 1.18, 0.2]}
          startFrame={MID_CUT}
          endFrame={ARDI_TURN_START}
          easing="easeOut"
        />
      )}
      <ThreePointLighting3D
        mood="office_day"
        keyPosition={[2.4, 5.0, 3.4]}
        rimPosition={[-2.2, 3.6, -2.0]}
      />
      <WarehouseSet3D tidiness={tidiness} mood="day" clockProgress={0.22} />

      {inScanBeat ? (
        <WarehouseWorker3D
          role="ardi"
          position={[-1.12, 0, -1.55]}
          rotation={[0, Math.PI - 0.18, 0]}
          pose="scanning_rack"
          expression="focused"
        />
      ) : inArdiRelief ? (
        <WarehouseWorker3D
          role="ardi"
          position={[-0.35, 0, 0.55]}
          rotation={[0, 0.28, 0]}
          pose="standing_clipboard"
          expression="relieved"
          isTalking={ardiTalking}
          mouthOpen={ardiMouth}
        />
      ) : (
        <WarehouseWorker3D
          role="ardi"
          position={[boxCarryX, 0, 0.45]}
          rotation={[0, 0.65, 0]}
          pose="carrying_box"
          expression="focused"
        />
      )}
    </StudioCanvas3D>
  );
};

export const Scene03PelanRapi: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }}>
      <Scene03World3D />

      {SCENE.audioFile ? (
        <Audio from={SCENE.voDelayFrames} src={staticFile(SCENE.audioFile)} volume={1.0} />
      ) : null}

      <Sequence from={36} durationInFrames={16}>
        <Audio src={staticFile("episodes/sw03-admin-gudang/sfx/sfx_barcode_scan.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={110} durationInFrames={16}>
        <Audio src={staticFile("episodes/sw03-admin-gudang/sfx/sfx_barcode_scan.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={MID_CUT + 24} durationInFrames={20}>
        <Audio src={staticFile("episodes/sw03-admin-gudang/sfx/sfx_box_thud.wav")} volume={0.42} />
      </Sequence>
      <Sequence from={ARDI_TURN_START - 6} durationInFrames={20}>
        <Audio src={staticFile("episodes/sw02-jebakan-odp-150jt/sfx/sfx_ui_pop.wav")} volume={0.3} />
      </Sequence>

      <BeatLabelPill
        enterFrame={ARDI_TURN_START - 8}
        exitFrame={SCENE.durationInFrames - 8}
        title="STOK & ARSIP TERTATA"
        subtitle="Pelan-pelan mulai rapi"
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
