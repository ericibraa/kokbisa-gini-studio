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
import { TimeSkipCard } from "../../../shared/components/Season2Overlays";
import {
  EmailOverlay,
  Season4TeaserCard,
} from "../../../shared/components/Season3Overlays";
import { PakHendraCharacter3D } from "../../../shared/three/OfficeCharacters3D";
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import { MeetingRoomSet } from "../../../shared/three/sets/MeetingRoomSet3D";
import {
  getS3Ep05SceneTiming,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  S3_EP05_EMPHASIS_PHRASES,
  S3_EP05_EMPHASIS_WORDS,
  S3_EP05_SPEAKER_COLORS,
} from "../data";

const SCENE = getS3Ep05SceneTiming("s5_post_credit");
const T_TIMESKIP_END = 48;
export const S3_EP05_EMAIL_ENTER = 94;
export const S3_EP05_EMAIL_EXIT = 274; // generous 6.00s read window!
const T_HENDRA_VO = SCENE.speakerTurns[0]?.startFrame ?? 280;
const T_HENDRA_VO_END = SCENE.speakerTurns[0]?.endFrame ?? 420;
const END_F = SCENE.durationInFrames;

// Instant hard cut right after Pak Hendra's stunned whisper to Season 4 teaser (75f / 2.5s)!
export const S3_EP05_TEASER_FRAME = Math.min(END_F - 66, T_HENDRA_VO_END + 10);

const Scene05World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const hendraMouth = getSceneMouthOpen(SCENE, "Pak Hendra", frame);
  const hendraTalking = isSpeakerTurnActive(SCENE, "Pak Hendra", frame);
  const isFinalShock = frame >= T_HENDRA_VO;

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={1.06}
      camera={{ position: [0.06, 1.44, 1.5], fov: 42 }}
    >
      <CinematicCameraRig
        fromPosition={[0.06, 1.44, 1.5]}
        toPosition={[0.14, 1.38, 1.06]}
        fromTarget={[0.16, 1.24, -1.28]}
        toTarget={[0.16, 1.24, -1.28]}
        fromFov={42}
        toFov={34}
        fromRollDeg={-1.8}
        toRollDeg={-3.8}
        startFrame={T_TIMESKIP_END}
        endFrame={S3_EP05_TEASER_FRAME}
        handheldDrift={isFinalShock ? 0.014 : 0.006}
        shakeAmount={isFinalShock ? 0.006 : 0}
      />

      <ThreePointLighting3D
        mood="night_overtime"
        keyPosition={[-1.8, 3.4, 2.2]}
        rimPosition={[2.0, 2.8, -1.6]}
      />
      <ambientLight intensity={0.34} color="#cbd5e1" />
      <pointLight position={[1.95, 1.85, 0.85]} intensity={2.2} distance={5.2} color="#93c5fd" />

      {/* Cold walnut boss_office — ZERO sponsor sleeve */}
      <MeetingRoomSet
        preset="boss_office"
        season3Quality
        nightMode
        showResignationLetter={false}
      />

      <PakHendraCharacter3D
        position={[0.16, 0, -1.28]}
        rotation={[0, 0.06, 0]}
        scale={1.04}
        expression={isFinalShock ? "shocked" : "neutral"}
        pose="idle"
        sweating
        headPitch={isFinalShock ? 0.02 : 0.1}
        isTalking={hendraTalking}
        mouthOpen={hendraMouth}
        mouthPreset={isFinalShock && !hendraTalking ? "shock_o" : undefined}
        season3Quality
      />
    </StudioCanvas3D>
  );
};

export const Scene05PostCredit: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      {frame >= T_TIMESKIP_END - 2 && frame < S3_EP05_TEASER_FRAME && <Scene05World3D />}

      <Sequence from={SCENE.voDelayFrames} durationInFrames={SCENE.voDurationFrames + 10}>
        <Audio src={staticFile(SCENE.audioFile)} volume={1} />
      </Sequence>

      <Sequence durationInFrames={20}>
        <Audio
          src={staticFile("episodes/s3-ep05-posisi-berbalik/sfx/sfx_ui_pop.wav")}
          volume={0.38}
        />
      </Sequence>
      {/* Cold room tension bed cuts DEAD on Season 4 instant hard cut! */}
      <Sequence from={T_TIMESKIP_END} durationInFrames={Math.max(10, S3_EP05_TEASER_FRAME - T_TIMESKIP_END)}>
        <Audio
          loop
          src={staticFile("episodes/s3-ep05-posisi-berbalik/sfx/sfx_room_tension.wav")}
          volume={0.18}
        />
      </Sequence>
      <Sequence from={S3_EP05_EMAIL_ENTER - 6} durationInFrames={20}>
        <Audio
          src={staticFile("episodes/s3-ep05-posisi-berbalik/sfx/sfx_phone_vibrate.wav")}
          volume={0.36}
        />
      </Sequence>
      <Sequence from={S3_EP05_EMAIL_ENTER} durationInFrames={22}>
        <Audio
          src={staticFile("episodes/s3-ep05-posisi-berbalik/sfx/sfx_wa_incoming.wav")}
          volume={0.5}
        />
      </Sequence>
      <Sequence from={T_HENDRA_VO - 4} durationInFrames={36}>
        <Audio
          src={staticFile("episodes/s3-ep05-posisi-berbalik/sfx/sfx_heartbeat.wav")}
          volume={0.44}
        />
      </Sequence>
      <Sequence from={S3_EP05_TEASER_FRAME} durationInFrames={50}>
        <Audio
          src={staticFile("episodes/s3-ep05-posisi-berbalik/sfx/sfx_bass_drop.wav")}
          volume={0.9}
        />
      </Sequence>

      {frame < T_TIMESKIP_END && (
        <Sequence durationInFrames={T_TIMESKIP_END}>
          <TimeSkipCard
            title="MALAM HARINYA"
            subtitle="RUANG PAK HENDRA"
            accentColor="#ef4444"
            subtitleFontSize={24}
          />
        </Sequence>
      )}

      <EmailOverlay enterFrame={S3_EP05_EMAIL_ENTER} exitFrame={S3_EP05_EMAIL_EXIT} />

      {frame >= T_TIMESKIP_END && frame < S3_EP05_TEASER_FRAME && (
        <Sequence from={SCENE.voDelayFrames}>
          <FloatingCaptions
            captions={SCENE.captions}
            showSpeakerLabel
            speakerColors={S3_EP05_SPEAKER_COLORS}
            emphasisWords={S3_EP05_EMPHASIS_WORDS}
            emphasisPhrases={S3_EP05_EMPHASIS_PHRASES}
            style={{
              bottom: 420,
              left: 60,
              right: 60,
              filter: "drop-shadow(0 6px 14px rgba(0, 0, 0, 0.9))",
            }}
          />
        </Sequence>
      )}

      {frame >= S3_EP05_TEASER_FRAME && (
        <Sequence
          from={S3_EP05_TEASER_FRAME}
          durationInFrames={Math.max(30, END_F - S3_EP05_TEASER_FRAME)}
        >
          <Season4TeaserCard />
        </Sequence>
      )}
    </AbsoluteFill>
  );
};
