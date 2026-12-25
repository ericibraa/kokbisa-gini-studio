import React from "react";
import { Audio } from "@remotion/media";
import {
  Easing,
  Interactive,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FloatingCaptions } from "../../../shared/components/FloatingCaptions";
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import { LoleCharacter3D } from "../../../shared/three/OfficeCharacters3D";
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import { OfficeDeskSet } from "../../../shared/three/sets/OfficeDeskSet3D";
import { OfficeClockHud } from "../OfficeClockHud";
import { getKar01SceneTiming, KAR01_SPEAKER_COLORS } from "../data";

const SCENE = getKar01SceneTiming("s4_meja");

const Scene04World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();

  const walkProgress = interpolate(frame, [0, 86], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const isSeated = frame >= 86;

  // Walk proudly toward camera along aisle -> settle cleanly facing monitor & towering document stacks
  const ijalX = interpolate(walkProgress, [0, 1], [-0.15, 0.75]);
  const ijalZ = interpolate(walkProgress, [0, 1], [1.08, 0.12]);
  const ijalY = isSeated ? 0.08 : 0;
  // During walk (f=0..68) face camera (+0.22 rad), then turn into chair facing desk + folder stacks (+2.05 rad)
  const ijalRotY = interpolate(frame, [0, 68, 94], [0.22, 0.85, 2.05], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Pulled-back tracking & desk shot so Ijal's whole head + tall document stacks fit comfortably (<40% height rule)
  const isSettledCam = frame >= 95;

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      camera={{ position: [0.35, 1.48, 2.95], fov: 44 }}
    >
      {isSettledCam ? (
        <CinematicCameraRig
          fromPosition={[2.32, 1.54, 1.38]}
          toPosition={[2.18, 1.52, 1.24]}
          fromTarget={[0.88, 1.05, -0.22]}
          toTarget={[0.9, 1.05, -0.22]}
          startFrame={95}
          endFrame={durationInFrames}
          easing="easeOut"
        />
      ) : (
        <CinematicCameraRig
          fromPosition={[0.42, 1.48, 3.15]}
          toPosition={[2.32, 1.54, 1.38]}
          fromTarget={[0.16, 1.04, 0.72]}
          toTarget={[0.88, 1.05, -0.22]}
          startFrame={0}
          endFrame={94}
          easing="easeInOut"
        />
      )}

      <ThreePointLighting3D
        mood="day_neutral"
        keyPosition={[2.6, 5.2, 3.8]}
        rimPosition={[-1.8, 3.4, -2.4]}
      />

      <OfficeDeskSet
        tenseMix={0}
        loleChairPosition={[-0.95, 0, 0.12]}
        loleChairRotationY={Math.PI - 0.15}
        ijalChairPosition={[0.75, 0, 0.12]}
        ijalChairRotationY={isSeated ? 2.05 : Math.PI - 0.2}
      />

      {/* Lole sitting casually at left desk */}
      <LoleCharacter3D
        position={[-0.95, 0.08, 0.12]}
        rotation={[0, Math.PI - 0.15, 0]}
        expression="flat"
        pose="sitting_coffee"
      />

      {/* Ijal strutting proudly -> typing enthusiastically next to piled folders */}
      <IjalCharacter3D
        position={[ijalX, ijalY, ijalZ]}
        rotation={[0, ijalRotY, 0]}
        expression="proud"
        pose={isSeated ? "sitting_typing" : "walking"}
        mouthPreset="smile"
        showLanyard
      />
    </StudioCanvas3D>
  );
};

const Scene04MejaInner: React.FC = () => {
  return (
    <>
      <div style={{ position: "absolute", inset: 0, backgroundColor: "#dce6f2" }}>
        <Scene04World3D />
      </div>

      <OfficeClockHud timeText="10:15 AM" enterFrame={8} />

      <FloatingCaptions
        name="KAR01 Scene 4 Captions"
        captions={SCENE.captions}
        from={SCENE.voDelayFrames}
        highlightColor="#fbbf24"
        showSpeakerLabel
        speakerColors={KAR01_SPEAKER_COLORS}
      />

      <Audio
        name="S4 Transition Whoosh"
        from={0}
        src={staticFile("shared/sfx/sfx-whoosh.wav")}
        volume={0.34}
      />
      <Audio
        name="S4 Chair Sit SFX"
        from={78}
        src={staticFile("episodes/kar01-pujian-mahal/sfx/sfx-chair-roll.wav")}
        volume={0.38}
      />
      <Audio
        name="S4 Fast Keyboard Typing"
        from={98}
        durationInFrames={125}
        src={staticFile("episodes/ep02-tidak-tidur-3-hari/sfx/sfx-typing.wav")}
        volume={0.32}
      />
      <Audio
        name="S4 Narator VO"
        from={SCENE.voDelayFrames}
        src={staticFile(SCENE.audioFile)}
      />
    </>
  );
};

export const Scene04Meja = Interactive.create({
  Component: Scene04MejaInner,
  layout: "absolute-fill",
});
