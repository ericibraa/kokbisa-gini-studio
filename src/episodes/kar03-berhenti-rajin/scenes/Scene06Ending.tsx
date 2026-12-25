import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CinematicCameraRig, StudioCanvas3D, ThreePointLighting3D } from "../../../shared/three/StudioBase3D";
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import { OfficeDeskSet } from "../../../shared/three/sets/OfficeDeskSet3D";
import { PhoneChatOverlay } from "../Part3Overlays";
import { getKar03SceneTiming } from "../data";

const SCENE = getKar03SceneTiming("s6_ending");
const PHONE_CHAT_ENTER = 20;
const TYPING_START = 28;
const MSG_SENT_FRAME = 96; // +49 frames (~1.63s) PURE SILENCE through end (145)

const Scene06EndingWorld3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const headLookPhone = interpolate(frame, [0, 18, 32], [0.04, 0.12, 0.14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const phoneActive = frame >= PHONE_CHAT_ENTER - 4;

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      camera={{ position: [0.22, 1.4, 2.52], fov: 46 }}
    >
      <CinematicCameraRig
        fromPosition={[0.22, 1.4, 2.52]}
        toPosition={[0.26, 1.38, 2.36]}
        fromTarget={[0.72, 0.88, 0.12]}
        toTarget={[0.72, 0.88, 0.12]}
        startFrame={0}
        endFrame={SCENE.durationInFrames}
        easing="easeOut"
      />

      <ThreePointLighting3D
        mood="sunset_orange"
        keyPosition={[2.4, 4.4, 3.2]}
        rimPosition={[-1.4, 3.2, -2.0]}
      />
      <directionalLight position={[1.0, 3.0, 3.2]} intensity={0.45} color="#ffedd5" />

      <OfficeDeskSet
        mood="sunset_orange"
        overtimeLevel={0}
        loleChairPosition={[-1.25, 0, 0.12]}
        loleChairRotationY={Math.PI - 0.15}
        ijalChairPosition={[0.75, 0, 0.12]}
        ijalChairRotationY={-0.38}
      />

      <IjalCharacter3D
        position={[0.75, 0.08, 0.12]}
        rotation={[0, -0.38, 0]}
        expression="neutral"
        pose="sitting_holding_phone"
        mouthPreset="neutral"
        phoneScreenLit={phoneActive}
        glassesReflection={phoneActive}
        headPitch={headLookPhone}
        showLanyard
      />
    </StudioCanvas3D>
  );
};

export const Scene06Ending: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }}>
      <Scene06EndingWorld3D />

      <PhoneChatOverlay
        contactName="Mas Dimas"
        contactInitials="MD"
        statusText="Terakhir dilihat kemarin"
        avatarBg="#0f766e"
        messages={[]}
        enterFrame={PHONE_CHAT_ENTER}
        exitFrame={SCENE.durationInFrames + 10}
        typingText="Mas, di tempat sekarang ada lowongan gak?"
        typingStartFrame={TYPING_START}
        sentFrame={MSG_SENT_FRAME}
        positionMode="bottom-safe"
      />

      {/* Single subtle sent pop -> then 1.5s PURE SILENCE until Cut to Black TAMAT */}
      <Audio
        name="SFX Message Send Pop"
        from={MSG_SENT_FRAME}
        src={staticFile("episodes/kar03-berhenti-rajin/sfx/sfx-msg-send-pop.wav")}
        volume={0.72}
      />
    </AbsoluteFill>
  );
};
