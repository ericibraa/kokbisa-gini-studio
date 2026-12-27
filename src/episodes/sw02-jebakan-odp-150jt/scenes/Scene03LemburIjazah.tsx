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
import { RakaCharacter3D } from "../../../shared/three/OfficeCharacters3D";
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import { OfficeDeskSet } from "../../../shared/three/sets/OfficeDeskSet3D";
import {
  getKeywordStartFrame,
  getSw02SceneTiming,
  SW02_EMPHASIS_PHRASES,
  SW02_EMPHASIS_WORDS,
  SW02_SPEAKER_COLORS,
} from "../data";
import { ClockSpinHUD, OvertimeVaultCard } from "../Sw02Overlays";

const SCENE = getSw02SceneTiming("s3_lembur_ijazah");
const VAULT_FRAME = getKeywordStartFrame(SCENE, "lembur", Math.round(SCENE.durationInFrames * 0.34));
const IJAZAH_FRAME = getKeywordStartFrame(SCENE, "ijazah", Math.round(SCENE.durationInFrames * 0.78));

const Scene03World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const fajarYaw = Math.sin(frame * 0.04) * 0.11;
  const inShockBeat = frame >= IJAZAH_FRAME - 10 || (frame >= 90 && frame < 150);

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={1.04}
      camera={{ position: [-0.26, 1.48, 2.95], fov: 46 }}
    >
      <CinematicCameraRig
        fromPosition={[-0.26, 1.48, 3.0]}
        toPosition={[-0.36, 1.42, 2.66]}
        fromTarget={[-0.65, 1.24, 0.16]}
        toTarget={[-0.68, 1.24, 0.16]}
        startFrame={0}
        endFrame={SCENE.durationInFrames}
        easing="easeOut"
      />
      <ThreePointLighting3D
        mood="tense_dim"
        tenseMix={0.55}
        keyPosition={[2.4, 4.8, 3.2]}
        rimPosition={[-1.8, 3.6, -2.2]}
      />
      <pointLight position={[-0.9, 1.65, 0.9]} intensity={1.15} distance={3.5} decay={1.2} color="#f59e0b" />
      <OfficeDeskSet
        mood="tense_dim"
        officeVariant="legacy"
        overtimeLevel={2}
        loleChairPosition={[-1.42, 0, 0.16]}
        loleChairRotationY={Math.PI - 0.15}
        ijalChairPosition={[0.75, 0, 0.14]}
        ijalChairRotationY={-0.36}
      />
      <RakaCharacter3D
        position={[-0.68, 0, 0.24]}
        rotation={[0, 0.34, 0]}
        pose={frame >= VAULT_FRAME ? "scratching_head" : "idle"}
        expression={inShockBeat ? "shocked" : "awkward"}
        mouthPreset={inShockBeat ? "shock_o" : "neutral"}
        headYaw={fajarYaw}
        headset={false}
        season3Quality
      />
    </StudioCanvas3D>
  );
};

export const Scene03LemburIjazah: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }}>
      <Scene03World3D />

      {SCENE.audioFile ? (
        <Audio from={SCENE.voDelayFrames} src={staticFile(SCENE.audioFile)} volume={1.0} />
      ) : null}

      <Sequence from={4} durationInFrames={64}>
        <Audio src={staticFile("episodes/sw02-jebakan-odp-150jt/sfx/sfx_clock_tick.wav")} volume={0.34} />
      </Sequence>
      <Sequence from={IJAZAH_FRAME} durationInFrames={24}>
        <Audio src={staticFile("episodes/sw02-jebakan-odp-150jt/sfx/sfx_door_shut.wav")} volume={0.5} />
      </Sequence>

      <ClockSpinHUD enterFrame={4} exitFrame={VAULT_FRAME - 4} />
      <OvertimeVaultCard
        enterFrame={VAULT_FRAME}
        exitFrame={SCENE.durationInFrames - 4}
        showVaultLock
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
