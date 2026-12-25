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
import {
  getKar01SceneTiming,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  KAR01_SPEAKER_COLORS,
} from "../data";

const SCENE = getKar01SceneTiming("s5_lole");

const Scene05World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();

  const loleMouth = getSceneMouthOpen(SCENE, "Lole", frame);
  const ijalMouth = getSceneMouthOpen(SCENE, "Ijal", frame);
  const ijalActive = isSpeakerTurnActive(SCENE, "Ijal", frame);

  // Lole smoothly scoots rolling chair closer to Ijal in first 45 frames
  const scootProgress = interpolate(frame, [0, 44], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const loleX = interpolate(scootProgress, [0, 1], [-0.88, -0.34]);
  const loleRotY = interpolate(scootProgress, [0, 1], [0.3, 0.56]);

  // Subtle sip head dip right before talking
  const sipDip = interpolate(frame, [2, 10, 16], [0, 0.16, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Ijal turns gladly from his desk toward Lole
  const ijalRotY = interpolate(frame, [52, 92], [-1.15, -0.58], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      camera={{ position: [0.14, 1.38, 2.75], fov: 44 }}
    >
      {/* Medium 2-Shot framing both Lole & Ijal cleanly inside 9:16 */}
      <CinematicCameraRig
        fromPosition={[0.14, 1.38, 2.78]}
        toPosition={[0.12, 1.36, 2.52]}
        fromTarget={[0.14, 1.0, 0.1]}
        toTarget={[0.14, 1.02, 0.1]}
        startFrame={0}
        endFrame={durationInFrames}
        easing="easeInOut"
      />

      <ThreePointLighting3D
        mood="day_neutral"
        keyPosition={[2.6, 5.0, 3.6]}
        rimPosition={[-1.4, 3.3, -2.0]}
      />

      <OfficeDeskSet
        tenseMix={0}
        loleChairPosition={[loleX, 0, 0.14]}
        loleChairRotationY={loleRotY}
        ijalChairPosition={[0.66, 0, 0.12]}
        ijalChairRotationY={ijalRotY}
      />

      <LoleCharacter3D
        position={[loleX, 0.08, 0.14]}
        rotation={[0, loleRotY, 0]}
        headPitch={sipDip}
        expression="flat"
        pose="sitting_coffee"
        mouthPreset="neutral"
        mouthOpen={loleMouth}
      />

      <IjalCharacter3D
        position={[0.66, 0.08, 0.12]}
        rotation={[0, ijalRotY, 0]}
        expression="proud"
        pose={ijalActive ? "sitting_idle" : "sitting_typing"}
        mouthPreset="smile"
        mouthOpen={ijalMouth}
        showLanyard
      />
    </StudioCanvas3D>
  );
};

const Scene05LoleInner: React.FC = () => {
  return (
    <>
      <div style={{ position: "absolute", inset: 0, backgroundColor: "#dce6f2" }}>
        <Scene05World3D />
      </div>

      <OfficeClockHud timeText="10:15 AM" enterFrame={0} opacity={1} />

      <FloatingCaptions
        name="KAR01 Scene 5 Captions"
        captions={SCENE.captions}
        from={SCENE.voDelayFrames}
        highlightColor="#fbbf24"
        emphasisWords={{ evaluasi: "#fbbf24" }}
        showSpeakerLabel
        speakerColors={KAR01_SPEAKER_COLORS}
      />

      <Audio
        name="S5 Lole Chair Scoot"
        from={0}
        src={staticFile("episodes/kar01-pujian-mahal/sfx/sfx-chair-roll.wav")}
        volume={0.36}
      />
      <Audio
        name="S5 Coffee Sip"
        from={6}
        src={staticFile("episodes/kar01-pujian-mahal/sfx/sfx-coffee-sip.wav")}
        volume={0.42}
      />
      <Audio
        name="S5 Multi-Voice Dialogue"
        from={SCENE.voDelayFrames}
        src={staticFile(SCENE.audioFile)}
      />
    </>
  );
};

export const Scene05Lole = Interactive.create({
  Component: Scene05LoleInner,
  layout: "absolute-fill",
});
