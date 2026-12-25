import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FloatingCaptions } from "../../../shared/components/FloatingCaptions";
import { CinematicCameraRig, StudioCanvas3D, ThreePointLighting3D } from "../../../shared/three/StudioBase3D";
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import { RakaCharacter3D } from "../../../shared/three/OfficeCharacters3D";
import { OfficeDeskSet } from "../../../shared/three/sets/OfficeDeskSet3D";
import { OmHendraDesktopChatOverlay } from "../Part2Overlays";
import {
  getKar02SceneTiming,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  KAR02_EMPHASIS_PHRASES,
  KAR02_EMPHASIS_WORDS,
  KAR02_SPEAKER_COLORS,
} from "../data";

const SCENE = getKar02SceneTiming("s6a_raka_laptop");
const BEAT2_START = 205;
const BEAT3_START = 255;
const MOUSE_CLICK_FRAME = 232;
const CHAT_BUBBLE1_FRAME = 260;
const CHAT_BUBBLE2_FRAME = 326;

const Scene06AWorld3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const rakaMouth = getSceneMouthOpen(SCENE, "Raka", frame);
  const rakaTalking = isSpeakerTurnActive(SCENE, "Raka", frame);

  // Raka leaves toward toilet around frame 165..215
  const exitProgress = interpolate(frame, [165, 212], [0, 1], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rakaX = interpolate(exitProgress, [0, 1], [-0.14, -2.05]);
  const rakaZ = interpolate(exitProgress, [0, 1], [0.20, 0.35]);
  const rakaRotY = interpolate(exitProgress, [0, 0.35, 1], [0.64, -1.4, -1.55]);
  const rakaVisible = frame < 214;

  const isBeat1 = frame < BEAT2_START;
  const isBeat2 = frame >= BEAT2_START && frame < BEAT3_START;

  const ijalRotY = interpolate(frame, [168, 204], [-0.46, 2.86], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      camera={{ position: [0.34, 1.48, 3.68], fov: 46 }}
    >
      {isBeat1 && (
        <CinematicCameraRig
          fromPosition={[0.34, 1.48, 3.68]}
          toPosition={[0.32, 1.46, 3.38]}
          fromTarget={[0.30, 1.14, 0.14]}
          toTarget={[0.30, 1.14, 0.14]}
          startFrame={0}
          endFrame={BEAT2_START - 1}
          easing="easeOut"
        />
      )}
      {isBeat2 && (
        <CinematicCameraRig
          fromPosition={[0.16, 1.24, 0.72]}
          toPosition={[0.32, 1.20, 0.56]}
          fromTarget={[0.39, 0.78, -0.36]}
          toTarget={[0.39, 0.72, -0.36]}
          startFrame={BEAT2_START}
          endFrame={BEAT3_START - 1}
          easing="easeOut"
        />
      )}
      {!isBeat1 && !isBeat2 && (
        <CinematicCameraRig
          fromPosition={[0.32, 1.20, 0.56]}
          toPosition={[0.42, 1.18, 0.44]}
          fromTarget={[0.39, 0.72, -0.36]}
          toTarget={[0.39, 0.64, -0.36]}
          startFrame={BEAT3_START}
          endFrame={SCENE.durationInFrames}
          easing="easeOut"
        />
      )}

      <ThreePointLighting3D
        mood="office_day"
        tenseMix={isBeat1 ? 0 : 0.28}
        keyPosition={[2.4, 4.8, 3.4]}
        rimPosition={[-1.4, 3.2, -1.8]}
      />

      <OfficeDeskSet
        mood="office_day"
        overtimeLevel={0}
        showRakaLaptop
        tenseMix={isBeat1 ? 0 : 0.28}
        loleChairPosition={[-1.25, 0, 0.12]}
        loleChairRotationY={Math.PI - 0.15}
        ijalChairPosition={[0.75, 0, 0.12]}
        ijalChairRotationY={ijalRotY}
      />

      {rakaVisible && (
        <RakaCharacter3D
          position={[rakaX, 0, rakaZ]}
          rotation={[0, rakaRotY, 0]}
          expression={frame < 165 ? "friendly" : "polite"}
          pose={frame < 165 ? "leaning_desk" : "walking"}
          mouthPreset={rakaTalking ? "open_talk" : "smile"}
          mouthOpen={rakaMouth}
        />
      )}

      <IjalCharacter3D
        position={[0.75, 0.08, 0.12]}
        rotation={[0, ijalRotY, 0]}
        expression="curious"
        pose="sitting_idle"
        mouthPreset="neutral"
        headYaw={isBeat1 ? 0.22 : 0.14}
        headPitch={isBeat1 ? 0 : 0.08}
        showLanyard
      />
    </StudioCanvas3D>
  );
};

export const Scene06ARakaLaptop: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#dce4ef" }}>
      <Scene06AWorld3D />

      <OmHendraDesktopChatOverlay
        bubble1Frame={CHAT_BUBBLE1_FRAME}
        bubble2Frame={CHAT_BUBBLE2_FRAME}
      />

      <Audio
        name="VO Scene 6A Raka"
        from={SCENE.voDelayFrames}
        src={staticFile(SCENE.audioFile)}
        volume={1.0}
      />

      <Audio
        name="SFX Mouse Click Raka Laptop"
        from={MOUSE_CLICK_FRAME}
        src={staticFile("episodes/kar02-lembur-janji/sfx/sfx-mouse-click.wav")}
        volume={0.7}
      />

      <Audio
        name="SFX Desktop Chat Bubble 1"
        from={CHAT_BUBBLE1_FRAME}
        src={staticFile("episodes/kar02-lembur-janji/sfx/sfx-notif-ting.wav")}
        volume={0.55}
      />

      <Audio
        name="SFX Desktop Chat Bubble 2"
        from={CHAT_BUBBLE2_FRAME}
        src={staticFile("episodes/kar02-lembur-janji/sfx/sfx-notif-ting.wav")}
        volume={0.62}
      />

      <FloatingCaptions
        captions={SCENE.captions}
        from={SCENE.voDelayFrames}
        showSpeakerLabel
        hiddenSpeakers={["Narator"]}
        speakerColors={KAR02_SPEAKER_COLORS}
        highlightColor="#38bdf8"
        spokenColor="#f8fafc"
        emphasisWords={KAR02_EMPHASIS_WORDS}
        emphasisPhrases={KAR02_EMPHASIS_PHRASES}
        emphasisPhraseColor="#fbbf24"
      />
    </AbsoluteFill>
  );
};
