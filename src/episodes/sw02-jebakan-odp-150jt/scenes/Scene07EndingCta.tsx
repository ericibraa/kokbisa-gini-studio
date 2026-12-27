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
import { RakaCharacter3D } from "../../../shared/three/OfficeCharacters3D";
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import { OfficeDeskSet } from "../../../shared/three/sets/OfficeDeskSet3D";
import { OfficeExteriorStreetSet } from "../../../shared/three/sets/OfficeExteriorStreetSet3D";
import {
  getKeywordStartFrame,
  getSceneMouthOpen,
  getSw02SceneTiming,
  isSpeakerTurnActive,
  SW02_EMPHASIS_PHRASES,
  SW02_EMPHASIS_WORDS,
  SW02_SPEAKER_COLORS,
} from "../data";
import { ClosingCtaCard, ComparisonVerdictCard } from "../Sw02Overlays";

const SCENE = getSw02SceneTiming("s7_ending_cta");
const CUT_TO_IJAL = getKeywordStartFrame(SCENE, "denda", Math.round(SCENE.durationInFrames * 0.48));
const CTA_CARD_FRAME = Math.max(CUT_TO_IJAL, SCENE.durationInFrames - 90);

const Scene07World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const ijalMouth = getSceneMouthOpen(SCENE, "Ijal", frame);
  const ijalTalking = isSpeakerTurnActive(SCENE, "Ijal", frame);
  const inIjalOutro = frame >= CUT_TO_IJAL;

  if (!inIjalOutro) {
    return (
      <StudioCanvas3D
        width={width}
        height={height}
        cinematicToneMapping
        toneMappingExposure={1.1}
        camera={{ position: [0.0, 1.54, 3.8], fov: 46 }}
      >
        <CinematicCameraRig
          fromPosition={[0.14, 1.56, 3.9]}
          toPosition={[0.0, 1.48, 3.45]}
          fromTarget={[0.0, 1.28, 0.25]}
          toTarget={[0.0, 1.3, 0.25]}
          startFrame={0}
          endFrame={Math.max(1, CUT_TO_IJAL)}
          easing="easeOut"
        />
        <ThreePointLighting3D
          mood="sunset_orange"
          keyPosition={[1.6, 5.6, 4.8]}
          rimPosition={[-2.0, 3.4, -2.0]}
        />
        <OfficeExteriorStreetSet enhancedLook lightingPreset="sunset_orange" doorOpenProgress={0.65} />
        <RakaCharacter3D
          position={[0.0, 0, 0.34]}
          rotation={[0, 0.08, 0]}
          pose="idle"
          expression="friendly"
          headset={false}
          season3Quality
        />
      </StudioCanvas3D>
    );
  }

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={1.08}
      camera={{ position: [0.5, 1.44, 2.52], fov: 46 }}
    >
      <CinematicCameraRig
        fromPosition={[0.5, 1.44, 2.54]}
        toPosition={[0.46, 1.42, 2.38]}
        fromTarget={[0.74, 1.32, 0.14]}
        toTarget={[0.74, 1.32, 0.14]}
        startFrame={CUT_TO_IJAL}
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
        officeVariant="legacy"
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
        season3Quality
      />
    </StudioCanvas3D>
  );
};

export const Scene07EndingCta: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }}>
      <Scene07World3D />

      {SCENE.audioFile ? (
        <Audio from={SCENE.voDelayFrames} src={staticFile(SCENE.audioFile)} volume={1.0} />
      ) : null}

      <Sequence from={CTA_CARD_FRAME} durationInFrames={18}>
        <Audio src={staticFile("episodes/sw02-jebakan-odp-150jt/sfx/sfx_ui_pop.wav")} volume={0.4} />
      </Sequence>

      <ComparisonVerdictCard enterFrame={4} exitFrame={CUT_TO_IJAL - 4} />
      <ClosingCtaCard enterFrame={CTA_CARD_FRAME} />

      <FloatingCaptions
        captions={SCENE.captions}
        from={SCENE.voDelayFrames}
        showSpeakerLabel
        speakerColors={SW02_SPEAKER_COLORS}
        emphasisWords={SW02_EMPHASIS_WORDS}
        emphasisPhrases={SW02_EMPHASIS_PHRASES}
        style={{ bottom: 440, left: 64, right: 148 }}
      />
    </AbsoluteFill>
  );
};
