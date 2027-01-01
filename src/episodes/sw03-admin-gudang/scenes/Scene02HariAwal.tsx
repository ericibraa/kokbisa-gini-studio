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
import { HostStudioLighting3D, HostStudioSet3D, WarehouseSet3D } from "../WarehouseSet3D";

const SCENE = getSw03SceneTiming("s2_hari_awal");
const CUT_TO_WAREHOUSE = getSw03KeywordFrame(SCENE, "waktu", 85);
const CUT_TO_ARDI_CU = Math.max(CUT_TO_WAREHOUSE + 60, (SCENE.speakerTurns[1]?.startFrame ?? 250) - 14);

const Scene02World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const ijalMouth = getSw03MouthOpen(SCENE, "Ijal", frame);
  const ijalTalking = isSw03SpeakerActive(SCENE, "Ijal", frame);
  const ardiMouth = getSw03MouthOpen(SCENE, "Ardi", frame);
  const ardiTalking = isSw03SpeakerActive(SCENE, "Ardi", frame);

  // Beat 1: Brief Host Ijal V2.5 intro in warm sunlit studio with natural depth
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

  // Beat 2: Wide warehouse establishing messy stock & archives -> Beat 3: Ardi MCU resolving to fix it
  const isClose = frame >= CUT_TO_ARDI_CU;

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={1.05}
      camera={{ position: [0.0, 1.65, 4.1], fov: 46 }}
    >
      {isClose ? (
        <CinematicCameraRig
          fromPosition={[0.32, 1.48, 2.25]}
          toPosition={[0.18, 1.44, 2.0]}
          fromTarget={[-0.22, 1.32, 0.65]}
          toTarget={[-0.22, 1.32, 0.65]}
          startFrame={CUT_TO_ARDI_CU}
          endFrame={SCENE.durationInFrames}
          easing="easeOut"
        />
      ) : (
        <CinematicCameraRig
          fromPosition={[-0.75, 1.78, 4.35]}
          toPosition={[0.45, 1.56, 3.45]}
          fromTarget={[-0.45, 1.15, -1.2]}
          toTarget={[-0.25, 1.18, -0.2]}
          startFrame={CUT_TO_WAREHOUSE}
          endFrame={CUT_TO_ARDI_CU}
          easing="easeInOut"
        />
      )}
      <ThreePointLighting3D
        mood="office_day"
        keyPosition={[2.4, 4.8, 3.4]}
        rimPosition={[-2.4, 3.6, -2.0]}
      />
      <WarehouseSet3D tidiness={0.05} mood="day" clockProgress={0.12} />
      <WarehouseWorker3D
        role="ardi"
        position={[-0.22, 0, 0.65]}
        rotation={[0, isClose ? 0.24 : -0.55, 0]}
        pose="standing_clipboard"
        expression={isClose ? "focused" : "annoyed"}
        isTalking={ardiTalking}
        mouthOpen={ardiMouth}
        headYaw={isClose ? -0.05 : -0.22}
      />
    </StudioCanvas3D>
  );
};

export const Scene02HariAwal: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }}>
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
