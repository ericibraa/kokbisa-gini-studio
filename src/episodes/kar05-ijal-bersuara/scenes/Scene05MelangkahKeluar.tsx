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
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import { LoleCharacter3D } from "../../../shared/three/OfficeCharacters3D";
import { OfficeDeskSet } from "../../../shared/three/sets/OfficeDeskSet3D";
import { PhoneChatOverlay, type PhoneChatMessage } from "../Part5Overlays";
import {
  getKar05SceneTiming,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  KAR05_EMPHASIS_PHRASES,
  KAR05_EMPHASIS_WORDS,
  KAR05_SPEAKER_COLORS,
} from "../data";

const SCENE = getKar05SceneTiming("s5_melangkah_keluar");
const LOLE_END = SCENE.speakerTurns[0]?.endFrame ?? 119;
const WALK_STOP_FRAME = Math.max(96, LOLE_END - 6);
const PHONE_PULL_START = LOLE_END;
const PHONE_PULL_END = PHONE_PULL_START + 48; // reach pocket (0..0.34) -> pull out -> unlock & light screen
const CHAT_ENTER = PHONE_PULL_END + 10; // short beat seeing open lit phone before WhatsApp chat pops up
const CHAT_EXIT = SCENE.durationInFrames - 2;

const MAS_DIMAS_FINAL_CHAT: readonly PhoneChatMessage[] = [
  {
    id: "dimas-signed",
    text: "Mas, signed offering letter sudah saya kirim ke email HR ya. Sampai ketemu!",
    timeStr: "11:28",
    accent: "outgoing",
  },
];

const Scene05World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const loleMouth = getSceneMouthOpen(SCENE, "Lole", frame);
  const loleTalking = isSpeakerTurnActive(SCENE, "Lole", frame);

  // Ijal walks cheerfully along open office aisle past Lole's desk, then pauses to pull out his phone
  const walkT = interpolate(frame, [0, WALK_STOP_FRAME], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ijalX = interpolate(walkT, [0, 1], [1.22, -0.06]);
  const ijalZ = interpolate(walkT, [0, 1], [0.88, 0.86]);
  const walkStop = frame >= WALK_STOP_FRAME;

  const phoneOpenProgress = interpolate(frame, [PHONE_PULL_START, PHONE_PULL_END], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const isPullingPhone = frame >= PHONE_PULL_START;

  const nodLole =
    frame >= LOLE_END - 22 && frame < PHONE_PULL_START + 6
      ? Math.sin(
          interpolate(frame, [LOLE_END - 22, PHONE_PULL_START + 6], [0, Math.PI], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        ) * 0.14
      : 0;

  // Ijal tilts head gently down onto the glowing phone screen once unlocked
  const phoneLookPitch = interpolate(frame, [PHONE_PULL_END - 14, PHONE_PULL_END + 4], [0, 0.22], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Smoothly turns toward camera before reaching into pocket so pull-out & screen unlock read clearly
  const ijalRotY = interpolate(frame, [WALK_STOP_FRAME - 14, PHONE_PULL_START + 6], [-1.18, -0.22], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const ijalHeadYaw = interpolate(frame, [WALK_STOP_FRAME - 10, PHONE_PULL_START + 8], [0.42, 0.04], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      camera={{ position: [0.24, 1.56, 3.24], fov: 46 }}
    >
      <CinematicCameraRig
        fromPosition={[0.24, 1.56, 3.24]}
        toPosition={[-0.04, 1.5, 2.88]}
        fromTarget={[0.2, 1.18, 0.45]}
        toTarget={[-0.06, 1.22, 0.72]}
        startFrame={0}
        endFrame={CHAT_ENTER}
        easing="easeInOut"
      />

      <ThreePointLighting3D
        mood="morning_bright"
        keyPosition={[2.4, 5.0, 3.6]}
        rimPosition={[-1.4, 3.4, -2.0]}
      />
      <directionalLight position={[1.4, 3.2, 3.0]} intensity={0.48} color="#fef3c7" />

      <OfficeDeskSet
        mood="morning_bright"
        overtimeLevel={0}
        loleChairPosition={[-0.95, 0, 0.12]}
        loleChairRotationY={0.22}
        ijalChairPosition={[0.75, 0, 0.12]}
        ijalChairRotationY={-0.36}
      />

      {/* Lole leaning casually near left desk cheering proudly */}
      <LoleCharacter3D
        position={[-0.78, 0, 0.38]}
        rotation={[0, 0.42, 0]}
        expression="relaxed"
        pose="holding_coffee"
        headYaw={0.28}
        mouthPreset={loleTalking ? "open_talk" : "smile"}
        mouthOpen={loleMouth}
      />

      <IjalCharacter3D
        position={[ijalX, 0, ijalZ]}
        rotation={[0, ijalRotY, 0]}
        expression="proud"
        pose={isPullingPhone ? "standing_pull_phone" : walkStop ? "idle" : "walking"}
        phoneOpenProgress={phoneOpenProgress}
        phoneScreenLit={phoneOpenProgress >= 0.8}
        phoneGlowScale={0.48}
        headPitch={nodLole + phoneLookPitch}
        headYaw={ijalHeadYaw}
        mouthPreset="smile"
        carryBackpack
      />
    </StudioCanvas3D>
  );
};

export const Scene05MelangkahKeluar: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#edf5ff" }}>
      <Scene05World3D />

      <Audio
        name="VO Scene 5 Lole"
        from={SCENE.voDelayFrames}
        src={staticFile(SCENE.audioFile)}
        volume={1.0}
      />

      <Audio
        name="SFX Chat Pop After Phone Open"
        from={CHAT_ENTER}
        src={staticFile("episodes/kar05-ijal-bersuara/sfx/sfx_ui_pop.wav")}
        volume={0.78}
      />

      <PhoneChatOverlay
        contactName="Mas Dimas"
        contactInitials="MD"
        statusText="Online • WhatsApp"
        avatarBg="#0f766e"
        messages={MAS_DIMAS_FINAL_CHAT}
        enterFrame={CHAT_ENTER}
        exitFrame={CHAT_EXIT}
        positionMode="bottom-safe"
      />

      <FloatingCaptions
        captions={SCENE.captions}
        from={SCENE.voDelayFrames}
        showSpeakerLabel
        hiddenSpeakers={["Narator"]}
        speakerColors={KAR05_SPEAKER_COLORS}
        highlightColor="#facc15"
        spokenColor="#f8fafc"
        emphasisWords={KAR05_EMPHASIS_WORDS}
        emphasisPhrases={KAR05_EMPHASIS_PHRASES}
        emphasisPhraseColor="#facc15"
      />
    </AbsoluteFill>
  );
};
