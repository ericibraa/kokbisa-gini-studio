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
import { HostStudioSet3D, NewWorkplaceSet3D, WarehouseSet3D } from "../WarehouseSet3D";

const SCENE = getSw03SceneTiming("s8_payoff_closing");
const CUT_TO_HOST = getSw03KeywordFrame(SCENE, "kalau", Math.round(SCENE.durationInFrames * 0.38));
const CUT_TO_ARDI_FINAL = Math.max(CUT_TO_HOST + 90, SCENE.durationInFrames - 100);

const Scene08World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const ijalMouth = getSw03MouthOpen(SCENE, "Ijal", frame);
  const ijalTalking = isSw03SpeakerActive(SCENE, "Ijal", frame);

  // Beat 1: Clear visual payoff of 2 workers at 2 desks
  if (frame < CUT_TO_HOST) {
    return (
      <StudioCanvas3D
        width={width}
        height={height}
        cinematicToneMapping
        toneMappingExposure={1.08}
        camera={{ position: [0.0, 1.68, 3.65], fov: 48 }}
      >
        <CinematicCameraRig
          fromPosition={[-0.18, 1.68, 3.75]}
          toPosition={[0.18, 1.62, 3.45]}
          fromTarget={[0.0, 1.18, 0.25]}
          toTarget={[0.0, 1.18, 0.25]}
          startFrame={0}
          endFrame={CUT_TO_HOST}
          easing="easeOut"
        />
        <ThreePointLighting3D mood="office_day" keyPosition={[2.4, 4.8, 3.4]} />
        <WarehouseSet3D tidiness={1} mood="day" dualDeskMode />
        <WarehouseWorker3D
          role="pekerjaA"
          position={[-0.86, 0, 0.65]}
          rotation={[0, Math.PI + 0.14, 0]}
          pose="working_desk"
          expression="focused"
        />
        <WarehouseWorker3D
          role="pekerjaB"
          position={[0.86, 0, 0.65]}
          rotation={[0, Math.PI - 0.14, 0]}
          pose="working_desk"
          expression="focused"
        />
      </StudioCanvas3D>
    );
  }

  // Beat 2: Host Ijal V2.5 warm closing question
  if (frame < CUT_TO_ARDI_FINAL) {
    return (
      <StudioCanvas3D
        width={width}
        height={height}
        cinematicToneMapping
        toneMappingExposure={1.08}
        camera={{ position: [0.0, 1.44, 2.34], fov: 44 }}
      >
        <CinematicCameraRig
          fromPosition={[0.04, 1.45, 2.4]}
          toPosition={[0.0, 1.43, 2.22]}
          fromTarget={[0.0, 1.32, 0.14]}
          toTarget={[0.0, 1.32, 0.14]}
          startFrame={CUT_TO_HOST}
          endFrame={CUT_TO_ARDI_FINAL}
          easing="easeOut"
        />
        <ThreePointLighting3D mood="sunset_orange" keyPosition={[2.0, 4.2, 3.0]} />
        <pointLight position={[-1.0, 1.9, 1.4]} intensity={1.1} distance={4.5} color="#14b8a6" />
        <HostStudioSet3D />
        <IjalHostV25 isTalking={ijalTalking} mouthOpen={ijalMouth} expression="proud" />
      </StudioCanvas3D>
    );
  }

  // Beat 3: Close warmly on Ardi at his new bright desk (calm & dignified, not gloating)
  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={1.12}
      camera={{ position: [0.15, 1.46, 2.38], fov: 44 }}
    >
      <CinematicCameraRig
        fromPosition={[0.2, 1.48, 2.48]}
        toPosition={[0.08, 1.45, 2.24]}
        fromTarget={[0.0, 1.24, 0.45]}
        toTarget={[0.0, 1.26, 0.48]}
        startFrame={CUT_TO_ARDI_FINAL}
        endFrame={SCENE.durationInFrames}
        easing="easeOut"
      />
      <ThreePointLighting3D mood="sunset_orange" keyPosition={[2.2, 4.8, 3.4]} />
      <pointLight position={[1.1, 2.1, -1.2]} intensity={1.3} distance={5} color="#fef08a" />
      <NewWorkplaceSet3D />
      <WarehouseWorker3D
        role="ardi"
        position={[0, 0, 0.54]}
        rotation={[0, 0.12, 0]}
        pose="new_office_smile"
        expression="relieved"
        showLanyard={false}
      />
    </StudioCanvas3D>
  );
};

export const Scene08PayoffClosing: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }}>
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
        style={{ bottom: 430, left: 64, right: 148 }}
      />
    </AbsoluteFill>
  );
};
