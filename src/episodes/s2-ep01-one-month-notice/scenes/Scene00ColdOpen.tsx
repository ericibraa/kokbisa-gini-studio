import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FloatingCaptions } from "../../../shared/components/FloatingCaptions";
import {
  PhoneChatOverlay,
  type PhoneChatMessage,
} from "../../../shared/components/Season2Overlays";
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import { OfficeExteriorStreetSet } from "../../../shared/three/sets/OfficeExteriorStreetSet3D";
import {
  getS2Ep01SceneTiming,
  S2_EP01_EMPHASIS_PHRASES,
  S2_EP01_EMPHASIS_WORDS,
  S2_EP01_SPEAKER_COLORS,
} from "../data";

const SCENE = getS2Ep01SceneTiming("s0_cold_open");
const NAR1_END = SCENE.speakerTurns[0]?.endFrame ?? 190;
const NAR2_START = SCENE.speakerTurns[1]?.startFrame ?? 291;

export const S0_WA_VIBRATE_FRAME = Math.max(NAR1_END + 2, 192);
export const S0_WA_TING_FRAME = S0_WA_VIBRATE_FRAME + 6;
const REACTION_CUT_FRAME = S0_WA_TING_FRAME + 22;

const HRD_MESSAGES: readonly PhoneChatMessage[] = [
  {
    id: "hrd-notice",
    text: "Siang Jal, surat resign kamu sudah diterima ya. Sesuai perjanjian kerja, jangan lupa kewajiban One Month Notice selama 30 hari mulai besok pagi.",
    timeStr: "13:15",
    accent: "alert",
    enterFrame: S0_WA_TING_FRAME + 4,
  },
];

const Scene00World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Relieved skyward smile vanishes the moment HRD WA notification pops in
  const moodDropped = frame >= REACTION_CUT_FRAME - 4;
  const phonePullProgress =
    frame >= S0_WA_VIBRATE_FRAME
      ? interpolate(frame, [S0_WA_VIBRATE_FRAME, S0_WA_VIBRATE_FRAME + 28], [0.18, 0.94], {
          easing: Easing.out(Easing.cubic),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  // Seamless Part 5 seated posture on sidewalk bench: looking skyward relieved -> looking down at phone
  const skyPitch = interpolate(frame, [0, 48, S0_WA_VIBRATE_FRAME - 4], [-0.34, -0.32, -0.22], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const headPitch =
    frame >= S0_WA_VIBRATE_FRAME
      ? interpolate(frame, [S0_WA_VIBRATE_FRAME, S0_WA_TING_FRAME + 16], [-0.22, 0.14], {
          easing: Easing.out(Easing.cubic),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : skyPitch;

  const headYaw =
    frame >= S0_WA_VIBRATE_FRAME
      ? interpolate(frame, [S0_WA_VIBRATE_FRAME, S0_WA_TING_FRAME + 14], [0.12, 0.02], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0.12;

  const torsoPitch =
    frame >= S0_WA_VIBRATE_FRAME
      ? interpolate(frame, [S0_WA_VIBRATE_FRAME, REACTION_CUT_FRAME + 14], [-0.05, 0.06], {
          easing: Easing.out(Easing.cubic),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : -0.05;

  const tenseMix = moodDropped
    ? interpolate(frame, [S0_WA_TING_FRAME, REACTION_CUT_FRAME + 14], [0, 0.44], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  const inReactionCloseUp = frame >= REACTION_CUT_FRAME;

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={1.06}
      camera={{ position: [0.26, 1.36, 3.78], fov: 46 }}
    >
      {!inReactionCloseUp ? (
        <CinematicCameraRig
          fromPosition={[0.26, 1.36, 3.78]}
          toPosition={[0.64, 1.38, 3.08]}
          fromTarget={[1.28, 0.96, 1.22]}
          toTarget={[1.26, 1.06, 1.32]}
          startFrame={0}
          endFrame={Math.max(1, REACTION_CUT_FRAME - 1)}
          easing="easeInOut"
        />
      ) : (
        <CinematicCameraRig
          fromPosition={[0.92, 1.46, 3.68]}
          toPosition={[0.96, 1.44, 3.48]}
          fromTarget={[1.26, 1.38, 1.38]}
          toTarget={[1.26, 1.36, 1.38]}
          startFrame={REACTION_CUT_FRAME}
          endFrame={Math.max(REACTION_CUT_FRAME + 1, SCENE.durationInFrames)}
          fov={45}
          easing="easeOut"
        />
      )}

      <ThreePointLighting3D
        mood="outdoor_daylight"
        tenseMix={tenseMix}
        keyPosition={[4.2, 6.4, 3.8]}
        rimPosition={[-2.4, 4.2, -3.5]}
      />
      <directionalLight position={[3.0, 4.2, 2.5]} intensity={moodDropped ? 0.16 : 0.44} color="#fef3c7" />

      <OfficeExteriorStreetSet doorOpenProgress={0.18} enhancedLook />

      {/* Seamless Match from Part 5 Post-Credit: Ijal seated on sidewalk bench gazing up relieved -> deadpan phone check */}
      <IjalCharacter3D
        position={[1.27, 0.155, 1.4]}
        rotation={[0, -0.18, 0]}
        expression={moodDropped ? "neutral" : "proud"}
        pose={frame >= S0_WA_VIBRATE_FRAME ? "standing_pull_phone" : "idle"}
        sitProgress={1}
        phoneOpenProgress={phonePullProgress}
        phoneScreenLit={frame >= S0_WA_TING_FRAME}
        phoneGlowScale={0.55}
        torsoPitch={torsoPitch}
        headPitch={headPitch}
        headYaw={headYaw}
        mouthPreset={moodDropped ? "neutral" : "smile"}
        browLift={moodDropped ? 0 : 0.012}
        eyeGaze={frame < S0_WA_VIBRATE_FRAME ? [0, 0.3] : [0, -0.34]}
        carryBackpack
        season2Quality
      />
    </StudioCanvas3D>
  );
};

export const Scene00ColdOpen: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: frame >= REACTION_CUT_FRAME ? "#94a3b8" : "#cce7ff" }}>
      <Scene00World3D />

      {SCENE.audioFile ? (
        <Audio from={SCENE.voDelayFrames} src={staticFile(SCENE.audioFile)} volume={1.0} />
      ) : null}

      {/* Deep sigh of relief on bench looking up at morning sky */}
      <Sequence from={10} durationInFrames={36}>
        <Audio src={staticFile("episodes/s2-ep01-one-month-notice/sfx/sfx_sigh_relief.wav")} volume={0.45} />
      </Sequence>

      {/* Outdoor breeze drops DEAD immediately when HRD WA notification arrives */}
      <Sequence durationInFrames={S0_WA_TING_FRAME}>
        <Audio
          loop
          src={staticFile("episodes/s2-ep01-one-month-notice/sfx/sfx_outdoor_breeze_city.wav")}
          volume={(f) =>
            interpolate(f, [0, 8, S0_WA_TING_FRAME - 2, S0_WA_TING_FRAME], [0, 0.26, 0.26, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      </Sequence>

      {/* Phone vibrate & sharp WA TING! plot twist */}
      <Sequence from={S0_WA_VIBRATE_FRAME} durationInFrames={24}>
        <Audio src={staticFile("episodes/s2-ep01-one-month-notice/sfx/sfx_phone_vibrate.wav")} volume={0.48} />
      </Sequence>
      <Sequence from={S0_WA_TING_FRAME} durationInFrames={22}>
        <Audio src={staticFile("episodes/s2-ep01-one-month-notice/sfx/sfx_wa_incoming.wav")} volume={0.62} />
      </Sequence>

      <PhoneChatOverlay
        contactName="HRD"
        contactInitials="HR"
        statusText="Human Resources"
        avatarBg="#b91c1c"
        headerTag="PERJANJIAN KERJA"
        messages={HRD_MESSAGES}
        enterFrame={S0_WA_TING_FRAME}
        exitFrame={Math.max(S0_WA_TING_FRAME + 30, NAR2_START + 135)}
        positionMode="upper-mid"
      />

      <FloatingCaptions
        captions={SCENE.captions}
        from={SCENE.voDelayFrames}
        showSpeakerLabel
        speakerColors={S2_EP01_SPEAKER_COLORS}
        emphasisWords={S2_EP01_EMPHASIS_WORDS}
        emphasisPhrases={S2_EP01_EMPHASIS_PHRASES}
        style={{ bottom: 440, left: 80, right: 140 }}
      />
    </AbsoluteFill>
  );
};
