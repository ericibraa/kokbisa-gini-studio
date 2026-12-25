import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FloatingCaptions } from "../../../shared/components/FloatingCaptions";
import { CinematicCameraRig, StudioCanvas3D, ThreePointLighting3D } from "../../../shared/three/StudioBase3D";
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import { OfficeDeskSet } from "../../../shared/three/sets/OfficeDeskSet3D";
import { Part2ClockHud } from "../Part2Overlays";
import {
  getKar02SceneTiming,
  KAR02_EMPHASIS_PHRASES,
  KAR02_EMPHASIS_WORDS,
  KAR02_SPEAKER_COLORS,
} from "../data";

const SCENE = getKar02SceneTiming("s4_harapan");

const Scene04World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const adjustPose = frame < 135 ? "sitting_adjust_collar" : "holding_mug";

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      camera={{ position: [0.16, 1.38, 2.12], fov: 44 }}
    >
      <CinematicCameraRig
        fromPosition={[0.16, 1.38, 2.12]}
        toPosition={[0.28, 1.36, 1.84]}
        fromTarget={[0.64, 1.18, 0.08]}
        toTarget={[0.72, 1.18, 0.12]}
        startFrame={0}
        endFrame={SCENE.durationInFrames}
        easing="easeOut"
      />

      <ThreePointLighting3D
        mood="morning_bright"
        keyPosition={[2.6, 5.2, 3.8]}
        rimPosition={[-1.4, 3.4, -2.0]}
      />

      <OfficeDeskSet
        mood="morning_bright"
        overtimeLevel={0}
        loleChairPosition={[-0.95, 0, 0.12]}
        loleChairRotationY={Math.PI - 0.15}
        ijalChairPosition={[0.75, 0, 0.12]}
        ijalChairRotationY={-0.52}
      />

      <IjalCharacter3D
        position={[0.75, 0.08, 0.12]}
        rotation={[0, -0.52, 0]}
        expression="proud"
        pose={adjustPose}
        mouthPreset="smile"
        tiredEyes={false}
        showLanyard
      />
    </StudioCanvas3D>
  );
};

export const Scene04Harapan: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#fff8eb" }}>
      <Scene04World3D />
      <Part2ClockHud mainText="08:30" subLabel="AKHIR KUARTAL" accentColor="#38bdf8" />

      <Audio
        name="VO Scene 4 Harapan"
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
        highlightColor="#fbbf24"
        spokenColor="#f8fafc"
        emphasisWords={KAR02_EMPHASIS_WORDS}
        emphasisPhrases={KAR02_EMPHASIS_PHRASES}
        emphasisPhraseColor="#fbbf24"
      />
    </AbsoluteFill>
  );
};
