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
import {
  Part4HookBanner,
  PhoneChatOverlay,
  type PhoneChatMessage,
  TimeSkipCard,
} from "../Part4Overlays";

const HOOK_END = 105;
const TIMESKIP_START = 150;
const TIMESKIP_END = 190;
const OFFER_CHAT_ENTER = 190;
const IJAL_DESK_CUT = 300;

const FIRST_CHAT_MSGS: readonly PhoneChatMessage[] = [
  {
    id: "p3-end",
    text: "Mas, di tempat sekarang ada lowongan gak?",
    timeStr: "Kemarin • 17:42",
    accent: "outgoing",
  },
  {
    id: "dimas-1",
    text: "Ada banget, Jal. Langsung kirim CV, minggu depan user interview.",
    timeStr: "09:12",
    accent: "incoming",
    enterFrame: 30,
  },
];

const SECOND_CHAT_MSGS: readonly PhoneChatMessage[] = [
  {
    id: "dimas-2",
    text: "Lolos Jal! Offering udah masuk email, tinggal tanda tangan.",
    timeStr: "11:04",
    accent: "incoming",
    enterFrame: 195,
  },
];

const Scene01World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const isDeskCloseUp = frame >= IJAL_DESK_CUT;
  const subtleNod = isDeskCloseUp
    ? interpolate(frame, [300, 345, 390, 420], [0.02, 0.08, 0.02, 0.04], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      camera={{ position: [0.34, 1.44, 1.98], fov: 46 }}
    >
      {isDeskCloseUp ? (
        <CinematicCameraRig
          fromPosition={[0.32, 1.42, 2.02]}
          toPosition={[0.38, 1.38, 1.82]}
          fromTarget={[0.75, 1.18, 0.12]}
          toTarget={[0.75, 1.2, 0.12]}
          startFrame={IJAL_DESK_CUT}
          endFrame={420}
          easing="easeOut"
        />
      ) : (
        <CinematicCameraRig
          fromPosition={[0.42, 1.5, 2.55]}
          toPosition={[0.36, 1.48, 2.42]}
          fromTarget={[0.25, 1.16, 0.05]}
          toTarget={[0.25, 1.16, 0.05]}
          startFrame={0}
          endFrame={IJAL_DESK_CUT - 1}
          easing="easeOut"
        />
      )}

      <ThreePointLighting3D
        mood="office_day"
        keyPosition={[2.4, 4.8, 3.6]}
        rimPosition={[-1.4, 3.4, -2.0]}
      />
      <directionalLight position={[1.0, 3.2, 3.2]} intensity={0.42} color="#fef3c7" />

      <OfficeDeskSet
        mood="office_day"
        overtimeLevel={0}
        loleChairPosition={[-1.25, 0, 0.12]}
        loleChairRotationY={Math.PI - 0.15}
        ijalChairPosition={[0.75, 0, 0.12]}
        ijalChairRotationY={-0.36}
      />

      <IjalCharacter3D
        position={[0.75, 0.08, 0.12]}
        rotation={[0, -0.36, 0]}
        expression="proud"
        pose={isDeskCloseUp ? "sitting_idle" : "sitting_holding_phone"}
        mouthPreset="smile"
        phoneScreenLit={!isDeskCloseUp}
        glassesReflection={!isDeskCloseUp}
        headPitch={subtleNod}
        showLanyard
      />
    </StudioCanvas3D>
  );
};

export const Scene01Hook: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#dce4ef" }}>
      <Scene01World3D />

      <Part4HookBanner
        text='KETIKA "ORANG DALAM" DISURUH KERJA BENERAN'
        endFrame={HOOK_END}
      />

      {/* First Beat: Mas Dimas replies encouraging interview */}
      <PhoneChatOverlay
        contactName="Mas Dimas"
        contactInitials="MD"
        statusText="Online • WhatsApp"
        avatarBg="#0f766e"
        messages={FIRST_CHAT_MSGS}
        enterFrame={0}
        exitFrame={TIMESKIP_START}
        positionMode="bottom-safe"
      />

      <TimeSkipCard
        subLabel="LOMPAT WAKTU"
        label="3 MINGGU KEMUDIAN"
        enterFrame={TIMESKIP_START}
        exitFrame={TIMESKIP_END}
      />

      {/* Second Beat: Offering Letter arrives */}
      <PhoneChatOverlay
        contactName="Mas Dimas"
        contactInitials="MD"
        statusText="Online • WhatsApp"
        avatarBg="#0f766e"
        messages={SECOND_CHAT_MSGS}
        enterFrame={OFFER_CHAT_ENTER}
        exitFrame={IJAL_DESK_CUT}
        positionMode="bottom-safe"
      />

      <Audio
        name="SFX WA Bubble 1"
        from={30}
        src={staticFile("episodes/kar04-bom-waktu/sfx/sfx_wa_ting.wav")}
        volume={0.72}
      />
      <Audio
        name="SFX TimeSkip Whip"
        from={TIMESKIP_START}
        src={staticFile("episodes/kar04-bom-waktu/sfx/sfx_whoosh_cut.wav")}
        volume={0.78}
      />
      <Audio
        name="SFX WA Bubble 2"
        from={195}
        src={staticFile("episodes/kar04-bom-waktu/sfx/sfx_wa_ting.wav")}
        volume={0.72}
      />
    </AbsoluteFill>
  );
};
