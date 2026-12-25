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
import { CinematicCameraRig, StudioCanvas3D, ThreePointLighting3D } from "../../../shared/three/StudioBase3D";
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import { OfficeDeskSet } from "../../../shared/three/sets/OfficeDeskSet3D";
import {
  getKar02SceneTiming,
  KAR02_EMPHASIS_PHRASES,
  KAR02_EMPHASIS_WORDS,
  KAR02_SPEAKER_COLORS,
} from "../data";

const SCENE = getKar02SceneTiming("s6b_shock_cut");

export const Scene06BWorld3D: React.FC<{ readonly freezeFinal?: boolean }> = ({
  freezeFinal = false,
}) => {
  const { width, height } = useVideoConfig();

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      camera={{ position: freezeFinal ? [0.46, 1.30, 1.72] : [0.40, 1.32, 1.92], fov: 44 }}
    >
      <CinematicCameraRig
        fromPosition={freezeFinal ? [0.46, 1.30, 1.72] : [0.40, 1.32, 1.92]}
        toPosition={[0.46, 1.30, 1.72]}
        fromTarget={[0.72, 1.18, 0.12]}
        toTarget={[0.72, 1.18, 0.12]}
        startFrame={0}
        endFrame={freezeFinal ? 1 : SCENE.durationInFrames}
        easing="easeOut"
      />

      <ThreePointLighting3D
        mood="night_overtime"
        tenseMix={1}
        keyPosition={[1.8, 3.8, 2.2]}
        rimPosition={[-1.2, 2.8, -1.6]}
      />

      {/* Cold glowing laptop screen bounce illuminating shocked Ijal's pale face */}
      <pointLight
        position={[0.45, 1.24, 0.85]}
        intensity={1.7}
        color="#38bdf8"
        decay={1}
        distance={2.6}
      />

      <OfficeDeskSet
        mood="night_overtime"
        overtimeLevel={0}
        showRakaLaptop
        tenseMix={1}
        loleChairPosition={[-0.95, 0, 0.12]}
        loleChairRotationY={Math.PI - 0.15}
        ijalChairPosition={[0.75, 0, 0.12]}
        ijalChairRotationY={-0.22}
      />

      <IjalCharacter3D
        position={[0.75, 0.08, 0.12]}
        rotation={[0, -0.22, 0]}
        expression="shocked"
        pose="sitting_idle"
        mouthPreset="shock_o"
        mouthOpen={0.42}
        shockFreeze
        glassesReflection
        showLanyard
      />
    </StudioCanvas3D>
  );
};

export const Scene06BShockCut: React.FC = () => {
  const frame = useCurrentFrame();
  const flashDrop = interpolate(frame, [0, 8], [0.28, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#040814" }}>
      <Scene06BWorld3D />

      {/* Dark tunnel-vision psychological betrayal vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 52% 45%, rgba(2,6,23,0) 24%, rgba(2,6,23,0.92) 96%)",
          pointerEvents: "none",
        }}
      />

      {flashDrop > 0.01 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: `rgba(248, 250, 252, ${flashDrop})`,
            pointerEvents: "none",
          }}
        />
      )}

      <Sequence durationInFrames={SCENE.durationInFrames}>
        <Audio
          name="SFX Dug & Tinnitus Ringing"
          src={staticFile("episodes/kar02-lembur-janji/sfx/sfx-dug-tinnitus.wav")}
          volume={0.82}
        />
      </Sequence>

      <Audio
        name="VO Scene 6B Cliffhanger"
        from={SCENE.voDelayFrames}
        src={staticFile(SCENE.audioFile)}
        volume={1.0}
      />

      <FloatingCaptions
        captions={SCENE.captions}
        from={SCENE.voDelayFrames}
        showSpeakerLabel
        hiddenSpeakers={["Narator"]}
        speakerColors={KAR02_SPEAKER_COLORS}
        highlightColor="#f87171"
        spokenColor="#f1f5f9"
        emphasisWords={KAR02_EMPHASIS_WORDS}
        emphasisPhrases={KAR02_EMPHASIS_PHRASES}
        emphasisPhraseColor="#fbbf24"
      />
    </AbsoluteFill>
  );
};
