import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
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
  getSw03MouthOpen,
  getSw03SceneTiming,
  isSw03SpeakerActive,
  SW03_EMPHASIS_PHRASES,
  SW03_EMPHASIS_WORDS,
  SW03_SPEAKER_COLORS,
} from "../data";
import { BeatLabelPill } from "../Sw03Overlays";
import { WarehouseSet3D } from "../WarehouseSet3D";

const SCENE = getSw03SceneTiming("s4_beban_bertambah");
const CUT_PURCHASING = getSw03KeywordFrame(SCENE, "pembelian", Math.round(SCENE.durationInFrames * 0.45));
const ARDI_TURN_START = Math.max(CUT_PURCHASING + 28, (SCENE.speakerTurns[1]?.startFrame ?? 310) - 16);

const Scene04World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const ardiMouth = getSw03MouthOpen(SCENE, "Ardi", frame);
  const ardiTalking = isSw03SpeakerActive(SCENE, "Ardi", frame);

  const inBossChairReveal = frame < CUT_PURCHASING;
  const inArdiAnnoyed = frame >= ARDI_TURN_START;

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={1.04}
      camera={{ position: [0.6, 1.64, 3.85], fov: 46 }}
    >
      {inBossChairReveal ? (
        <CinematicCameraRig
          fromPosition={[-0.25, 1.62, 3.75]}
          toPosition={[1.25, 1.56, 3.35]}
          fromTarget={[-0.35, 1.15, 0.15]}
          toTarget={[1.32, 1.08, 0.18]}
          startFrame={0}
          endFrame={CUT_PURCHASING}
          easing="easeInOut"
        />
      ) : inArdiAnnoyed ? (
        <CinematicCameraRig
          fromPosition={[0.25, 1.48, 2.38]}
          toPosition={[0.1, 1.45, 2.15]}
          fromTarget={[-0.35, 1.24, 0.55]}
          toTarget={[-0.35, 1.26, 0.55]}
          startFrame={ARDI_TURN_START}
          endFrame={SCENE.durationInFrames}
          easing="easeOut"
        />
      ) : (
        <CinematicCameraRig
          fromPosition={[1.75, 1.62, 2.85]}
          toPosition={[2.45, 1.54, 2.25]}
          fromTarget={[2.7, 1.15, -0.35]}
          toTarget={[2.8, 1.18, -0.35]}
          startFrame={CUT_PURCHASING}
          endFrame={ARDI_TURN_START}
          easing="easeOut"
        />
      )}
      <ThreePointLighting3D
        mood="office_day"
        keyPosition={[2.2, 4.6, 3.2]}
        rimPosition={[-2.0, 3.4, -2.0]}
      />
      <WarehouseSet3D
        tidiness={0.55}
        mood="evening"
        showEmptyBossChair
        showPurchasingDesk
        clockProgress={0.45}
      />

      {/* Same Ardi handling every station: admin desk -> purchasing desk -> back to admin */}
      {inBossChairReveal || inArdiAnnoyed ? (
        <WarehouseWorker3D
          role="ardi"
          position={[-0.35, 0, 0.68]}
          rotation={[0, inArdiAnnoyed ? 0.25 : Math.PI, 0]}
          pose={inArdiAnnoyed ? "working_desk" : "working_desk"}
          expression={inArdiAnnoyed ? "annoyed" : "focused"}
          isTalking={ardiTalking}
          mouthOpen={ardiMouth}
          headYaw={inArdiAnnoyed ? 0.22 : 0}
        />
      ) : (
        <WarehouseWorker3D
          role="ardi"
          position={[2.85, 0, 0.08]}
          rotation={[0, Math.PI, 0]}
          pose="working_desk"
          expression="annoyed"
        />
      )}
    </StudioCanvas3D>
  );
};

export const Scene04BebanBertambah: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }}>
      <Scene04World3D />

      {SCENE.audioFile ? (
        <Audio from={SCENE.voDelayFrames} src={staticFile(SCENE.audioFile)} volume={1.0} />
      ) : null}

      <Sequence from={CUT_PURCHASING - 6} durationInFrames={22}>
        <Audio src={staticFile("episodes/sw02-jebakan-odp-150jt/sfx/sfx_wa_incoming.wav")} volume={0.36} />
      </Sequence>
      <Sequence from={ARDI_TURN_START - 10} durationInFrames={20}>
        <Audio src={staticFile("episodes/sw03-admin-gudang/sfx/sfx_box_thud.wav")} volume={0.42} />
      </Sequence>

      <BeatLabelPill
        enterFrame={18}
        exitFrame={CUT_PURCHASING - 6}
        title="KURSI KEPALA GUDANG KOSONG"
        subtitle="Stok • Penyimpanan • Pembelian"
        accent="amber"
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
