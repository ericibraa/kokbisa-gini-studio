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
import { Part2ClockHud } from "../Part2Overlays";
import {
  getKar02SceneTiming,
  getPhraseStartFrame,
  KAR02_EMPHASIS_PHRASES,
  KAR02_EMPHASIS_WORDS,
  KAR02_SPEAKER_COLORS,
} from "../data";

const SCENE = getKar02SceneTiming("s2_montase");
const KEYBOARD_FRAME = getPhraseStartFrame(SCENE, "keyboard") ?? 300;
const IJAL_ROT_Y = 2.24;

const Scene02World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const nightBlend = interpolate(frame, [55, 225], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const overtimeLevel: 1 | 2 = frame >= 200 ? 2 : 1;

  const shot2Start = 145;
  const shot3Start = 285;
  const isShot1 = frame < shot2Start;
  const isShot2 = frame >= shot2Start && frame < shot3Start;
  const isShot3 = frame >= shot3Start;

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      camera={{ position: [0.02, 1.62, 4.48], fov: 48 }}
    >
      {isShot1 && (
        <CinematicCameraRig
          fromPosition={[0.02, 1.62, 4.48]}
          toPosition={[0.16, 1.58, 4.05]}
          fromTarget={[-0.08, 1.06, -0.28]}
          toTarget={[0.06, 1.06, -0.28]}
          startFrame={0}
          endFrame={shot2Start - 1}
          easing="easeInOut"
        />
      )}
      {isShot2 && (
        <CinematicCameraRig
          fromPosition={[1.76, 1.46, 1.25]}
          toPosition={[1.50, 1.42, 0.86]}
          fromTarget={[0.62, 1.02, -0.42]}
          toTarget={[0.62, 1.02, -0.42]}
          startFrame={shot2Start}
          endFrame={shot3Start - 1}
          easing="easeInOut"
        />
      )}
      {isShot3 && (
        <CinematicCameraRig
          fromPosition={[2.36, 1.46, 0.30]}
          toPosition={[2.22, 1.44, 0.25]}
          fromTarget={[0.75, 1.16, 0.12]}
          toTarget={[0.75, 1.16, 0.12]}
          startFrame={shot3Start}
          endFrame={SCENE.durationInFrames}
          easing="easeOut"
        />
      )}

      <ThreePointLighting3D
        mood="sunset_orange"
        blendToMood="night_overtime"
        blendMix={nightBlend}
        keyPosition={[2.2, 4.4, 3.2]}
        rimPosition={[-1.4, 3.0, -1.8]}
      />

      <OfficeDeskSet
        mood="sunset_orange"
        blendToMood="night_overtime"
        blendMix={nightBlend}
        overtimeLevel={overtimeLevel}
        loleChairPosition={[-0.95, 0, 0.12]}
        loleChairRotationY={Math.PI - 0.15}
        ijalChairPosition={[0.75, 0, 0.12]}
        ijalChairRotationY={IJAL_ROT_Y}
      />

      <IjalCharacter3D
        position={[0.75, 0.08, 0.12]}
        rotation={[0, IJAL_ROT_Y, 0]}
        expression={frame >= 245 ? "curious" : "proud"}
        pose="sitting_typing"
        mouthPreset="neutral"
        tiredEyes={frame >= 150}
        showLanyard
      />
    </StudioCanvas3D>
  );
};

export const Scene02Montase: React.FC = () => {
  const frame = useCurrentFrame();

  const clockPhase =
    frame < 120
      ? { mainText: "17:30", subLabel: "MINGGU KE-1", accentColor: "#fb923c" }
      : frame < 255
        ? { mainText: "20:45", subLabel: "MINGGU KE-3", accentColor: "#fbbf24" }
        : { mainText: "21:30", subLabel: "BULAN KE-2", accentColor: "#60a5fa" };

  const typingDur = Math.max(30, SCENE.durationInFrames - KEYBOARD_FRAME);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0e1526" }}>
      <Scene02World3D />
      <Part2ClockHud
        mainText={clockPhase.mainText}
        subLabel={clockPhase.subLabel}
        accentColor={clockPhase.accentColor}
      />

      <Audio
        name="VO Scene 2 Montase"
        from={SCENE.voDelayFrames}
        src={staticFile(SCENE.audioFile)}
        volume={1.0}
      />

      <Sequence from={18} durationInFrames={220}>
        <Audio
          name="SFX Clock Tick Montage"
          src={staticFile("episodes/ep02-tidak-tidur-3-hari/sfx/sfx-clock-tick.wav")}
          volume={0.18}
        />
      </Sequence>

      <Sequence from={KEYBOARD_FRAME} durationInFrames={typingDur}>
        <Audio
          name="SFX Keyboard Typing"
          src={staticFile("episodes/ep02-tidak-tidur-3-hari/sfx/sfx-typing.wav")}
          volume={0.28}
        />
      </Sequence>

      <FloatingCaptions
        captions={SCENE.captions}
        from={SCENE.voDelayFrames}
        showSpeakerLabel
        hiddenSpeakers={["Narator"]}
        speakerColors={KAR02_SPEAKER_COLORS}
        highlightColor="#fbbf24"
        spokenColor="#cbd5e1"
        emphasisWords={KAR02_EMPHASIS_WORDS}
        emphasisPhrases={KAR02_EMPHASIS_PHRASES}
        emphasisPhraseColor="#fbbf24"
      />
    </AbsoluteFill>
  );
};
