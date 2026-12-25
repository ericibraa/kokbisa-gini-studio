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
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import { OfficeDeskSet } from "../../../shared/three/sets/OfficeDeskSet3D";
import {
  getKeywordStartFrame,
  getS2WeekendEp01SceneTiming,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  S2_WEEKEND_EP01_EMPHASIS_PHRASES,
  S2_WEEKEND_EP01_EMPHASIS_WORDS,
  S2_WEEKEND_EP01_SPEAKER_COLORS,
} from "../data";
import { WeekendNextCtaCard } from "../WeekendEp01Overlays";

const SCENE = getS2WeekendEp01SceneTiming("s5_closing_cta");
const DM_CUE_FRAME = getKeywordStartFrame(SCENE, "dm", 300);

const Scene05World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const ijalMouth = getSceneMouthOpen(SCENE, "Ijal", frame);
  const ijalTalking = isSpeakerTurnActive(SCENE, "Ijal", frame);

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={1.08}
      camera={{ position: [0.54, 1.38, 2.08], fov: 46 }}
    >
      <CinematicCameraRig
        fromPosition={[0.5, 1.44, 2.52]}
        toPosition={[0.46, 1.42, 2.38]}
        fromTarget={[0.74, 1.32, 0.14]}
        toTarget={[0.74, 1.32, 0.14]}
        startFrame={0}
        endFrame={SCENE.durationInFrames}
        easing="easeOut"
      />

      <ThreePointLighting3D
        mood="sunset_orange"
        keyPosition={[2.4, 4.6, 3.2]}
        rimPosition={[-1.6, 3.4, -2.0]}
      />

      <OfficeDeskSet
        mood="sunset_orange"
        overtimeLevel={0}
        loleChairPosition={[-1.42, 0, 0.16]}
        loleChairRotationY={Math.PI - 0.15}
        ijalChairPosition={[0.75, 0, 0.14]}
        ijalChairRotationY={-0.16}
      />

      <IjalCharacter3D
        position={[0.75, 0.08, 0.14]}
        rotation={[0, -0.16, 0]}
        pose="sitting_idle"
        sitProgress={1}
        expression="proud"
        isTalking={ijalTalking}
        mouthPreset={ijalTalking ? "open_talk" : "smile"}
        mouthOpen={ijalMouth}
        browLift={0.012}
        eyeGaze={[0, 0.06]}
        showLanyard
        season2Quality
      />
    </StudioCanvas3D>
  );
};

export const Scene05ClosingCta: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }}>
      <Scene05World3D />

      {SCENE.audioFile ? (
        <Audio from={SCENE.voDelayFrames} src={staticFile(SCENE.audioFile)} volume={1.0} />
      ) : null}

      <Sequence from={DM_CUE_FRAME} durationInFrames={18}>
        <Audio src={staticFile("episodes/s2-weekend-ep01-rotasi-it/sfx/sfx_ui_pop.wav")} volume={0.38} />
      </Sequence>
      <WeekendNextCtaCard enterFrame={Math.max(24, DM_CUE_FRAME - 16)} />

      <FloatingCaptions
        captions={SCENE.captions}
        from={SCENE.voDelayFrames}
        showSpeakerLabel
        speakerColors={S2_WEEKEND_EP01_SPEAKER_COLORS}
        emphasisWords={S2_WEEKEND_EP01_EMPHASIS_WORDS}
        emphasisPhrases={S2_WEEKEND_EP01_EMPHASIS_PHRASES}
        style={{ bottom: 440, left: 80, right: 140 }}
      />
    </AbsoluteFill>
  );
};
