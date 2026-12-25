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
import { PhoneChatOverlay } from "../../../shared/components/Season2Overlays";
import { PakHendraCharacter3D } from "../../../shared/three/OfficeCharacters3D";
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import {
  MeetingRoomSet,
  OfficeRollingChair3D,
} from "../../../shared/three/sets/MeetingRoomSet3D";
import { getS2Ep03SceneTiming } from "../data";

const SCENE = getS2Ep03SceneTiming("s2_ruang_hendra");
const CHAT_ENTER_FRAME = 14;
const TYPING_START_FRAME = 22;
export const S2_CHAT_SENT_FRAME = 198;
const CHAT_EXIT_FRAME = 348;

const HENDRA_HRD_MESSAGE =
  "Bu Sinta, tolong tahan dulu pencairan gaji terakhir Ijal. Sisa cuti 4 harinya juga jangan diuangkan dulu. Dia mulai nggak kooperatif dan nolak tugas penting.";

const Scene02World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const tenseMix = interpolate(frame, [0, S2_CHAT_SENT_FRAME, SCENE.durationInFrames], [0.22, 0.45, 0.6], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Subtle head tilt / glare down while typing & after hitting Send
  const headPitch = interpolate(frame, [0, TYPING_START_FRAME, S2_CHAT_SENT_FRAME, 260], [0.06, 0.14, 0.12, 0.02], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={1.02}
      camera={{ position: [0.58, 1.52, 0.96], fov: 46 }}
    >
      <CinematicCameraRig
        fromPosition={[0.64, 1.56, 1.24]}
        toPosition={[0.42, 1.52, 0.88]}
        fromTarget={[-0.1, 1.44, -1.26]}
        toTarget={[-0.1, 1.46, -1.26]}
        startFrame={0}
        endFrame={SCENE.durationInFrames}
        easing="easeInOut"
      />

      <ThreePointLighting3D
        mood="sunset_orange"
        tenseMix={tenseMix}
        keyPosition={[-2.2, 4.6, 2.6]}
        rimPosition={[2.2, 3.4, -2.5]}
      />

      <MeetingRoomSet preset="boss_office" showResignationLetter centerLaptopVariant="chat" />

      <OfficeRollingChair3D position={[0.38, 0, -1.56]} rotation={[0, -0.45, 0]} />
      <PakHendraCharacter3D
        position={[-0.1, 0, -1.26]}
        rotation={[0, 0.12, 0]}
        expression="neutral"
        pose={frame >= S2_CHAT_SENT_FRAME ? "hands_hips" : "idle"}
        mouthPreset="neutral"
        headPitch={headPitch}
        headYaw={-0.06}
      />
    </StudioCanvas3D>
  );
};

export const Scene02RuangPakHendra: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }}>
      <Scene02World3D />

      <Sequence from={S2_CHAT_SENT_FRAME} durationInFrames={20}>
        <Audio src={staticFile("episodes/s2-ep03-seni-pulang-teng-go/sfx/sfx_wa_outgoing.wav")} volume={0.56} />
      </Sequence>

      <PhoneChatOverlay
        contactName="Bu Sinta (HRD)"
        contactInitials="BS"
        statusText="Online"
        avatarBg="#0f766e"
        headerTag="HRD"
        messages={[]}
        typingText={HENDRA_HRD_MESSAGE}
        typingStartFrame={TYPING_START_FRAME}
        sentFrame={S2_CHAT_SENT_FRAME}
        typingTimeStr="18:04"
        enterFrame={CHAT_ENTER_FRAME}
        exitFrame={CHAT_EXIT_FRAME}
        positionMode="upper-mid"
      />
    </AbsoluteFill>
  );
};
