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
import { ClosingCardSw03, OneVsTwoStrip } from "../Sw03Overlays";
import {
  HostStudioLighting3D,
  HostStudioSet3D,
  NewWorkplaceLighting3D,
  NewWorkplaceSet3D,
  WarehouseLighting3D,
  WarehouseSet3D,
} from "../WarehouseSet3D";

const SCENE = getSw03SceneTiming("s8_payoff_closing");
const CUT_TO_HOST = getSw03KeywordFrame(SCENE, "kalau", Math.round(SCENE.durationInFrames * 0.38));
const CUT_TO_ARDI_FINAL = Math.max(CUT_TO_HOST + 96, SCENE.durationInFrames - 96);

const Scene08World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const ijalMouth = getSw03MouthOpen(SCENE, "Ijal", frame);
  const ijalTalking = isSw03SpeakerActive(SCENE, "Ijal", frame);

  // Beat 1: Full UTUH 2-worker payoff framed cleanly beneath OneVsTwoStrip (1 Admin vs 2 Orang)
  if (frame < CUT_TO_HOST) {
    return (
      <StudioCanvas3D
        width={width}
        height={height}
        backgroundColor="#cfd6dd"
        cinematicToneMapping
        toneMappingExposure={1.08}
        supportsFastPreview
        fullQualityPass={<MiniatureLens smoothAO profile="production" focus={4.65} />}
        camera={{ position: [0.06, 1.72, 4.98], fov: 46.5 }}
      >
        <CinematicCameraRig
          fromPosition={[0.1, 1.72, 5.02]}
          toPosition={[-0.08, 1.68, 4.82]}
          fromTarget={[0.02, 1.1, 0.1]}
          toTarget={[0.02, 1.1, 0.1]}
          fov={46.5}
          startFrame={0}
          endFrame={CUT_TO_HOST}
          easing="easeOut"
          handheldDrift={0.01}
        />
        <WarehouseLighting3D mood="day" />
        <WarehouseSet3D tidiness={1} mood="day" dualDeskMode />
        <WarehouseWorker3D
          role="pekerjaA"
          position={[-0.46, 0, 0.4]}
          rotation={[0, 0.16, 0]}
          pose="working_desk"
          expression="focused"
          feeling={{ focus: 0.85 }}
          headYaw={Math.sin(frame * 0.1) * 0.12 - 0.08}
          headPitch={0.05}
        />
        <WarehouseWorker3D
          role="pekerjaB"
          position={[0.52, 0, -0.48]}
          rotation={[0, -0.18, 0]}
          pose="working_desk"
          expression="focused"
          feeling={{ focus: 0.82, smile: 0.15 }}
          headYaw={Math.cos(frame * 0.09) * 0.12 + 0.08}
          headPitch={0.05}
        />
      </StudioCanvas3D>
    );
  }

  // Beat 2: Host Ijal V2.5 in consistent warm slate-teal studio asking closing question
  if (frame < CUT_TO_ARDI_FINAL) {
    return (
      <StudioCanvas3D
        width={width}
        height={height}
        backgroundColor="#e6ddd0"
        cinematicToneMapping
        toneMappingExposure={1.06}
        supportsFastPreview
        fullQualityPass={<MiniatureLens smoothAO profile="cinematic" focus={2.55} />}
        camera={{ position: [0.1, 1.38, 2.76], fov: 41.5 }}
      >
        <CinematicCameraRig
          fromPosition={[0.1, 1.38, 2.76]}
          toPosition={[0.0, 1.35, 2.52]}
          fromTarget={[0.0, 1.15, 0.08]}
          toTarget={[0.0, 1.15, 0.08]}
          fromFov={41.5}
          toFov={40}
          startFrame={CUT_TO_HOST}
          endFrame={CUT_TO_ARDI_FINAL}
          easing="easeOut"
          handheldDrift={0.01}
        />
        <HostStudioLighting3D />
        <HostStudioSet3D />
        <IjalHostV25
          position={[0, 0, 0.08]}
          rotation={[0, -0.05, 0]}
          pose="sitting_qna_talk"
          qnaGesture="explain"
          isTalking={ijalTalking}
          mouthOpen={ijalMouth}
          expression="proud"
          feeling={{ smile: 0.56, surprise: 0.12, doubt: 0.1, laugh: 0 }}
          browLift={0.016}
          headYaw={Math.sin((frame - CUT_TO_HOST) * 0.07) * 0.06}
          eyeGaze={[0.02, 0.04]}
        />
      </StudioCanvas3D>
    );
  }

  // Beat 3: Warm dignified closing on Ardi at his bright new unoccluded desk
  return (
    <StudioCanvas3D
      width={width}
      height={height}
      backgroundColor="#efe7d8"
      cinematicToneMapping
      toneMappingExposure={1.08}
      supportsFastPreview
      fullQualityPass={<MiniatureLens smoothAO profile="cinematic" focus={2.55} />}
      camera={{ position: [0.16, 1.4, 2.8], fov: 41 }}
    >
      <CinematicCameraRig
        fromPosition={[0.18, 1.4, 2.84]}
        toPosition={[0.04, 1.37, 2.56]}
        fromTarget={[0.0, 1.12, 0.02]}
        toTarget={[0.0, 1.14, 0.02]}
        fromFov={41}
        toFov={39.5}
        startFrame={CUT_TO_ARDI_FINAL}
        endFrame={SCENE.durationInFrames}
        easing="easeOut"
        handheldDrift={0.008}
      />
      <NewWorkplaceLighting3D />
      <NewWorkplaceSet3D />
      <WarehouseWorker3D
        role="ardi"
        position={[0, 0, -0.02]}
        rotation={[0, 0.08, 0]}
        pose="new_office_smile"
        expression="relieved"
        feeling={{ smile: 0.78 }}
        showLanyard={false}
        headYaw={Math.sin((frame - CUT_TO_ARDI_FINAL) * 0.05) * 0.05}
        eyeGaze={[0.04, 0.04]}
      />
    </StudioCanvas3D>
  );
};

export const Scene08PayoffClosing: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#cfd6dd" }}>
      <Scene08World3D />

      {SCENE.audioFile ? (
        <Audio from={SCENE.voDelayFrames} src={staticFile(SCENE.audioFile)} volume={1.0} />
      ) : null}

      <Sequence from={CUT_TO_ARDI_FINAL} durationInFrames={20}>
        <Audio src={staticFile("episodes/sw02-jebakan-odp-150jt/sfx/sfx_ui_pop.wav")} volume={0.32} />
      </Sequence>

      <OneVsTwoStrip enterFrame={6} exitFrame={CUT_TO_HOST - 4} />
      <ClosingCardSw03 enterFrame={CUT_TO_ARDI_FINAL + 4} />

      <FloatingCaptions
        captions={SCENE.captions}
        from={SCENE.voDelayFrames}
        showSpeakerLabel
        speakerColors={SW03_SPEAKER_COLORS}
        emphasisWords={SW03_EMPHASIS_WORDS}
        emphasisPhrases={SW03_EMPHASIS_PHRASES}
        style={{ bottom: 440, left: 64, right: 148 }}
      />
    </AbsoluteFill>
  );
};
