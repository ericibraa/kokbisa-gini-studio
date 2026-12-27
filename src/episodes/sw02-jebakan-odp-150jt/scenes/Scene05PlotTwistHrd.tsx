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
import { PakHendraCharacter3D, RakaCharacter3D } from "../../../shared/three/OfficeCharacters3D";
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import { MeetingRoomSet } from "../../../shared/three/sets/MeetingRoomSet3D";
import {
  getKeywordStartFrame,
  getSceneMouthOpen,
  getSw02SceneTiming,
  isSpeakerTurnActive,
  SW02_EMPHASIS_PHRASES,
  SW02_EMPHASIS_WORDS,
  SW02_SPEAKER_COLORS,
} from "../data";
import { InvoiceEnvelopeOverlay } from "../Sw02Overlays";

const SCENE = getSw02SceneTiming("s5_plot_twist_hrd");
export const S5_INVOICE_DROP_FRAME = getKeywordStartFrame(
  SCENE,
  "tagihan",
  Math.round(SCENE.voDelayFrames + SCENE.voDurationFrames * 0.55),
);

const Scene05World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const antonMouth = getSceneMouthOpen(SCENE, "Pak Anton", frame);
  const antonTalking = isSpeakerTurnActive(SCENE, "Pak Anton", frame);

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={1.04}
      camera={{ position: [0.08, 1.5, 3.85], fov: 46 }}
    >
      <CinematicCameraRig
        fromPosition={[-0.04, 1.5, 4.24]}
        toPosition={[0.04, 1.46, 3.86]}
        fromTarget={[0.0, 1.3, 0.14]}
        toTarget={[0.04, 1.3, 0.14]}
        startFrame={0}
        endFrame={SCENE.durationInFrames}
        easing="easeOut"
      />
      <ThreePointLighting3D
        mood="tense_dim"
        tenseMix={0.62}
        keyPosition={[2.4, 4.8, 3.2]}
        rimPosition={[-2.2, 3.5, -2.4]}
      />
      <pointLight position={[1.05, 1.8, 1.05]} intensity={0.75} distance={4.2} decay={1.2} color="#fca5a5" />
      <MeetingRoomSet preset="hrd_formal" season3Quality showResignationLetter={false} />
      <RakaCharacter3D
        position={[-0.74, 0, 0.28]}
        rotation={[0, 0.36, 0]}
        pose="idle"
        expression={frame >= S5_INVOICE_DROP_FRAME ? "shocked" : "neutral"}
        headset={false}
        season3Quality
      />
      <PakHendraCharacter3D
        position={[0.72, 0, 0.16]}
        rotation={[0, -0.38, 0]}
        carryingPapers
        expression="neutral"
        isTalking={antonTalking}
        mouthPreset={antonTalking ? "open_talk" : "neutral"}
        mouthOpen={antonMouth}
        season3Quality
      />
    </StudioCanvas3D>
  );
};

export const Scene05PlotTwistHrd: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }}>
      <Scene05World3D />

      {SCENE.audioFile ? (
        <Audio from={SCENE.voDelayFrames} src={staticFile(SCENE.audioFile)} volume={1.0} />
      ) : null}

      {/* Paper slide right as Pak Anton starts speaking / pushing envelope */}
      <Sequence from={Math.max(4, S5_INVOICE_DROP_FRAME - 16)} durationInFrames={28}>
        <Audio src={staticFile("episodes/sw02-jebakan-odp-150jt/sfx/sfx_paper_slide.wav")} volume={0.55} />
      </Sequence>
      {/* Bass drop when Rp 150.000.000 invoice appears */}
      <Sequence from={S5_INVOICE_DROP_FRAME} durationInFrames={36}>
        <Audio src={staticFile("episodes/sw02-jebakan-odp-150jt/sfx/sfx_bass_drop.wav")} volume={0.56} />
      </Sequence>

      <InvoiceEnvelopeOverlay
        enterFrame={S5_INVOICE_DROP_FRAME}
        exitFrame={SCENE.durationInFrames - 2}
      />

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
