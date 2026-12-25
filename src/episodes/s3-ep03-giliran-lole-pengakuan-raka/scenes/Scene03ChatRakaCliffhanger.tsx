import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FloatingCaptions } from "../../../shared/components/FloatingCaptions";
import {
  CliffhangerEndCard,
  ClockHUD,
  PhoneChatOverlay,
  type PhoneChatMessage,
} from "../../../shared/components/Season2Overlays";
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import {
  CinematicCameraRig,
  StudioCanvas3D,
} from "../../../shared/three/StudioBase3D";
import { BedroomSet3D } from "../../../shared/three/sets/BedroomSet3D";
import {
  getS3Ep03SceneTiming,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  S3_EP03_EMPHASIS_PHRASES,
  S3_EP03_EMPHASIS_WORDS,
  S3_EP03_SPEAKER_COLORS,
} from "../data";

const SCENE = getS3Ep03SceneTiming("s3_chat_raka_cliffhanger");
const T_IJAL_START = SCENE.speakerTurns[0]?.startFrame ?? 300;
const T_IJAL_END = SCENE.speakerTurns[0]?.endFrame ?? 378;

export const S3_EP03_WA1_ENTER = 12;
export const S3_EP03_WA2_ENTER = 86;
export const S3_EP03_WA3_ENTER = T_IJAL_END + 8;
export const S3_EP03_WA3_EXIT = S3_EP03_WA3_ENTER + 126; // ~4.2s punchline hold
export const S3_EP03_BASS_DROP_FRAME = S3_EP03_WA3_EXIT + 2;
export const S3_EP03_ENDCARD_FRAME = S3_EP03_BASS_DROP_FRAME + 28;

const RAKA_THREAD_MSGS: readonly PhoneChatMessage[] = [
  {
    id: "rk-1",
    text: "Jal, tenang, gua nggak minta dibantuin.",
    timeStr: "22:24",
    accent: "incoming",
    enterFrame: S3_EP03_WA1_ENTER + 4,
    exitFrame: S3_EP03_WA3_ENTER,
  },
  {
    id: "rk-2",
    text: "Angka efisiensi di slide besok aslinya belum tercapai. Pak Hendra tetap maksa dipasang.",
    timeStr: "22:25",
    accent: "alert",
    enterFrame: S3_EP03_WA2_ENTER,
    exitFrame: S3_EP03_WA3_ENTER,
    highlightPhrase: "belum tercapai",
  },
  {
    id: "rk-3",
    text: "Besok kalau ketahuan, pasti gua lagi yang kena.",
    timeStr: "22:25",
    accent: "alert",
    enterFrame: S3_EP03_WA3_ENTER,
    highlightPhrase: "pasti gua lagi yang kena",
  },
];

const Scene03World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const ijalMouth = getSceneMouthOpen(SCENE, "Ijal", frame);
  const ijalTalking = isSpeakerTurnActive(SCENE, "Ijal", frame);
  const isCloseShock = frame >= S3_EP03_BASS_DROP_FRAME;

  const shot = isCloseShock
    ? {
        fromPos: [0.04, 1.24, 1.48] as [number, number, number],
        toPos: [0.02, 1.22, 1.26] as [number, number, number],
        fromTgt: [0.0, 1.16, -0.66] as [number, number, number],
        toTgt: [0.0, 1.16, -0.66] as [number, number, number],
        fromFov: 40,
        toFov: 38,
        s: S3_EP03_BASS_DROP_FRAME,
        e: S3_EP03_ENDCARD_FRAME,
      }
    : {
        fromPos: [-0.14, 1.54, 2.38] as [number, number, number],
        toPos: [-0.04, 1.48, 2.16] as [number, number, number],
        fromTgt: [0.0, 1.56, -0.66] as [number, number, number],
        toTgt: [0.0, 1.54, -0.66] as [number, number, number],
        fromFov: 46,
        toFov: 44,
        s: 0,
        e: Math.max(1, S3_EP03_BASS_DROP_FRAME - 1),
      };

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={1.0}
      camera={{ position: shot.fromPos, fov: shot.fromFov }}
    >
      <CinematicCameraRig
        fromPosition={shot.fromPos}
        toPosition={shot.toPos}
        fromTarget={shot.fromTgt}
        toTarget={shot.toTgt}
        fromFov={shot.fromFov}
        toFov={shot.toFov}
        fromRollDeg={0}
        toRollDeg={0}
        startFrame={shot.s}
        endFrame={shot.e}
      />

      <BedroomSet3D preset="cozy_evening_dim" />

      <IjalCharacter3D
        position={[0, 0.14, -0.66]}
        rotation={[0, 0.04, 0]}
        onBed
        pose="sitting_holding_phone"
        phoneScreenLit
        phoneGlowScale={0.2}
        expression={isCloseShock || frame >= T_IJAL_START ? "shocked" : "curious"}
        shockFreeze={isCloseShock}
        isTalking={ijalTalking}
        mouthPreset={isCloseShock ? "shock_o" : ijalTalking ? "open_talk" : "neutral"}
        mouthOpen={isCloseShock ? undefined : ijalMouth}
        eyeGaze={isCloseShock ? [0, 0.04] : [0, -0.22]}
        season3Quality
      />
    </StudioCanvas3D>
  );
};

export const Scene03ChatRakaCliffhanger: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      {frame < S3_EP03_ENDCARD_FRAME && <Scene03World3D />}

      <Sequence from={SCENE.voDelayFrames} durationInFrames={SCENE.voDurationFrames + 10}>
        <Audio src={staticFile(SCENE.audioFile)} volume={1} />
      </Sequence>

      <Sequence from={S3_EP03_WA1_ENTER} durationInFrames={22}>
        <Audio src={staticFile("episodes/s3-ep03-giliran-lole-pengakuan-raka/sfx/sfx_phone_vibrate.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={S3_EP03_WA1_ENTER + 4} durationInFrames={20}>
        <Audio src={staticFile("episodes/s3-ep03-giliran-lole-pengakuan-raka/sfx/sfx_wa_incoming.wav")} volume={0.55} />
      </Sequence>
      <Sequence from={S3_EP03_WA2_ENTER} durationInFrames={20}>
        <Audio src={staticFile("episodes/s3-ep03-giliran-lole-pengakuan-raka/sfx/sfx_wa_incoming.wav")} volume={0.58} />
      </Sequence>
      <Sequence from={S3_EP03_WA3_ENTER} durationInFrames={20}>
        <Audio src={staticFile("episodes/s3-ep03-giliran-lole-pengakuan-raka/sfx/sfx_wa_incoming.wav")} volume={0.62} />
      </Sequence>
      <Sequence from={S3_EP03_BASS_DROP_FRAME} durationInFrames={44}>
        <Audio src={staticFile("episodes/s3-ep03-giliran-lole-pengakuan-raka/sfx/sfx_bass_drop.wav")} volume={0.85} />
      </Sequence>

      {frame < S3_EP03_ENDCARD_FRAME && (
        <>
          {frame < S3_EP03_BASS_DROP_FRAME && (
            <ClockHUD timeText="22:25" subLabel="MALAM • KAMAR" accentColor="#38bdf8" />
          )}

          <PhoneChatOverlay
            contactName="Raka (Kantor Lama)"
            contactInitials="RK"
            statusText="Online"
            avatarBg="#0369a1"
            messages={RAKA_THREAD_MSGS}
            enterFrame={S3_EP03_WA1_ENTER}
            exitFrame={S3_EP03_WA3_EXIT}
            positionMode="upper-mid"
            bubbleFontSize={35}
            horizontalPadding={36}
            topOffset={22}
          />

          <Sequence from={SCENE.voDelayFrames}>
            <FloatingCaptions
              captions={SCENE.captions}
              showSpeakerLabel
              speakerColors={S3_EP03_SPEAKER_COLORS}
              emphasisWords={S3_EP03_EMPHASIS_WORDS}
              emphasisPhrases={S3_EP03_EMPHASIS_PHRASES}
              style={{
                bottom: 330,
                left: 60,
                right: 60,
                filter: "drop-shadow(0 6px 14px rgba(0, 0, 0, 0.96)) drop-shadow(0 2px 4px rgba(0, 0, 0, 1))",
              }}
            />
          </Sequence>
        </>
      )}

      {frame >= S3_EP03_ENDCARD_FRAME && (
        <Sequence
          from={S3_EP03_ENDCARD_FRAME}
          durationInFrames={Math.max(30, SCENE.durationInFrames - S3_EP03_ENDCARD_FRAME)}
        >
          <CliffhangerEndCard
            headline="BERSAMBUNG..."
            dayTag="LANJUT KE SEASON 3 • EPS 4"
            accentColor="#38bdf8"
            dayTagFontSize={26}
          />
        </Sequence>
      )}
    </AbsoluteFill>
  );
};
