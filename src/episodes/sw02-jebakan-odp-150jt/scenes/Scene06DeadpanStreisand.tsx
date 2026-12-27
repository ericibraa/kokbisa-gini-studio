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
  getSw02SceneTiming,
  SW02_EMPHASIS_PHRASES,
  SW02_EMPHASIS_WORDS,
  SW02_SPEAKER_COLORS,
} from "../data";
import { StreisandDiagramCard } from "../Sw02Overlays";

const SCENE = getSw02SceneTiming("s6_deadpan_streisand");
const DIREAD_FRAME = getKeywordStartFrame(SCENE, "di-read", Math.round(SCENE.durationInFrames * 0.22));
const STREISAND_FRAME = getKeywordStartFrame(SCENE, "dugaannya", Math.round(SCENE.durationInFrames * 0.4));

const Scene06World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const showSweatingHrd = frame >= STREISAND_FRAME;
  const dtHrd = Math.max(0, frame - STREISAND_FRAME);
  const hrdYaw = Math.sin(dtHrd * 0.05) * 0.1;
  const hrdShockPeak = dtHrd < 40 || (dtHrd >= 115 && dtHrd < 165);

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={1.06}
      camera={{ position: showSweatingHrd ? [0.68, 1.46, 2.75] : [-0.66, 1.46, 2.6], fov: 46 }}
    >
      <CinematicCameraRig
        fromPosition={showSweatingHrd ? [0.68, 1.48, 2.82] : [-0.66, 1.46, 2.65]}
        toPosition={showSweatingHrd ? [0.6, 1.44, 2.48] : [-0.62, 1.44, 2.42]}
        fromTarget={showSweatingHrd ? [0.72, 1.32, 0.16] : [-0.72, 1.32, 0.26]}
        toTarget={showSweatingHrd ? [0.72, 1.32, 0.16] : [-0.72, 1.32, 0.26]}
        startFrame={showSweatingHrd ? STREISAND_FRAME : 0}
        endFrame={showSweatingHrd ? SCENE.durationInFrames : Math.max(1, STREISAND_FRAME)}
        easing="easeOut"
      />
      <ThreePointLighting3D
        mood="tense_dim"
        tenseMix={showSweatingHrd ? 0.38 : 0.18}
        keyPosition={[2.2, 4.9, 3.8]}
        rimPosition={[-2.2, 3.5, -2.4]}
      />
      {showSweatingHrd ? (
        <>
          {/* Soft neutral fill + gentle side coral accent so Pak Anton reads nervous without overly red face */}
          <pointLight position={[0.55, 1.75, 1.65]} intensity={0.7} distance={4.2} decay={1.2} color="#fff1e6" />
          <pointLight position={[1.45, 1.9, 0.4]} intensity={0.55} distance={3.8} decay={1.2} color="#fca5a5" />
        </>
      ) : (
        <>
          {/* Warm neutral key directly on Fajar for natural peach skin; subtle emerald rim ONLY behind him */}
          <pointLight position={[-0.68, 1.75, 1.7]} intensity={0.9} distance={4.0} decay={1.2} color="#fff1e6" />
          <pointLight position={[-0.95, 1.9, -1.6]} intensity={0.65} distance={4.2} decay={1.2} color="#22c55e" />
        </>
      )}
      <MeetingRoomSet preset="hrd_formal" season3Quality showResignationLetter={false} />
      <RakaCharacter3D
        position={[-0.72, 0, 0.26]}
        rotation={[0, 0.28, 0]}
        pose="idle"
        expression="friendly"
        headYaw={Math.sin(frame * 0.04) * 0.07}
        headset={false}
        season3Quality
      />
      <PakHendraCharacter3D
        position={[0.72, 0, 0.16]}
        rotation={[0, -0.34, 0]}
        sweating={showSweatingHrd}
        expression={showSweatingHrd && hrdShockPeak ? "shocked" : "neutral"}
        mouthPreset={showSweatingHrd && hrdShockPeak ? "shock_o" : "neutral"}
        headYaw={showSweatingHrd ? hrdYaw : 0}
        season3Quality
      />
    </StudioCanvas3D>
  );
};

export const Scene06DeadpanStreisand: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }}>
      <Scene06World3D />

      {SCENE.audioFile ? (
        <Audio from={SCENE.voDelayFrames} src={staticFile(SCENE.audioFile)} volume={1.0} />
      ) : null}

      <Sequence from={DIREAD_FRAME} durationInFrames={30}>
        <Audio src={staticFile("episodes/sw02-jebakan-odp-150jt/sfx/sfx_ding_ironic.wav")} volume={0.5} />
      </Sequence>
      <Sequence from={STREISAND_FRAME + 18} durationInFrames={18}>
        <Audio src={staticFile("episodes/sw02-jebakan-odp-150jt/sfx/sfx_ui_pop.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={STREISAND_FRAME + 26} durationInFrames={18}>
        <Audio src={staticFile("episodes/sw02-jebakan-odp-150jt/sfx/sfx_ui_pop.wav")} volume={0.4} />
      </Sequence>
      <Sequence from={STREISAND_FRAME + 34} durationInFrames={18}>
        <Audio src={staticFile("episodes/sw02-jebakan-odp-150jt/sfx/sfx_ui_pop.wav")} volume={0.42} />
      </Sequence>

      <StreisandDiagramCard
        enterFrame={STREISAND_FRAME}
        exitFrame={SCENE.durationInFrames - 4}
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
