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
  getS3Ep02SceneTiming,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  S3_EP02_EMPHASIS_PHRASES,
  S3_EP02_EMPHASIS_WORDS,
  S3_EP02_SPEAKER_COLORS,
} from "../data";

const SCENE = getS3Ep02SceneTiming("s3_wa_malam_cliffhanger");
const T_IJAL_START = SCENE.speakerTurns[0]?.startFrame ?? 125;
const T_IJAL_END = SCENE.speakerTurns[0]?.endFrame ?? 210;

export const S3_EP02_WA1_ENTER = 10;
export const S3_EP02_WA1_EXIT = T_IJAL_END + 10;
export const S3_EP02_WA2_ENTER = S3_EP02_WA1_EXIT + 8;
export const S3_EP02_WA2_SENT = S3_EP02_WA2_ENTER + 18;
export const S3_EP02_WA2_EXIT = S3_EP02_WA2_SENT + 114; // ~3.8s hold for reading rejection
export const S3_EP02_SHUTTER_FRAME = S3_EP02_WA2_EXIT + 4;
export const S3_EP02_DIMAS_ENTER = S3_EP02_SHUTTER_FRAME + 10;
export const S3_EP02_DIMAS_REPLY = S3_EP02_DIMAS_ENTER + 38;
export const S3_EP02_DIMAS_EXIT = S3_EP02_DIMAS_REPLY + 168; // ~5.6s generous hold on punchline WA
export const S3_EP02_BASS_DROP_FRAME = S3_EP02_DIMAS_EXIT + 2;
export const S3_EP02_ENDCARD_FRAME = S3_EP02_BASS_DROP_FRAME + 26;

const HENDRA_WA_MESSAGES: readonly PhoneChatMessage[] = [
  {
    id: "h-wa-1",
    text: "Malam Jal, maaf ganggu. Tadi cuma salah kirim file lama kok. Ngomong-ngomong, buat revisi besok, kriteria penilaian apa aja ya yang paling dilihat tim Mas Dimas? Biar silaturahmi kita tetap jalan baik.",
    timeStr: "20:22",
    accent: "alert",
    enterFrame: S3_EP02_WA1_ENTER + 4,
  },
];

const IJAL_FULL_REPLY =
  "Malam Pak. Soal kriteria penilaian sudah tertulis lengkap di dokumen undangan tender ya, Pak. Untuk menjaga keadilan semua peserta, saya nggak bisa kasih info tambahan di luar forum.";

const DIMAS_FORWARD_MESSAGES: readonly PhoneChatMessage[] = [
  {
    id: "d-wa-1",
    text: "Mas, izin forward. Malam ini vendor PT Lama WA pribadi tanya kriteria tender. Sudah saya tolak sesuai aturan.",
    timeStr: "20:24",
    accent: "outgoing",
    enterFrame: S3_EP02_DIMAS_ENTER + 6,
  },
  {
    id: "d-wa-2",
    text: "Oke, Jal. Simpan screenshot-nya. Besok kita catat resmi di berita acara tender.",
    timeStr: "20:25",
    accent: "incoming",
    enterFrame: S3_EP02_DIMAS_REPLY,
  },
];

const Scene03World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const ijalMouth = getSceneMouthOpen(SCENE, "Ijal", frame);
  const ijalTalking = isSpeakerTurnActive(SCENE, "Ijal", frame);
  const isCloseNod = frame >= S3_EP02_BASS_DROP_FRAME;

  const shot = isCloseNod
    ? {
        fromPos: [0.04, 1.24, 1.48] as [number, number, number],
        toPos: [0.02, 1.22, 1.26] as [number, number, number],
        fromTgt: [0.0, 1.16, -0.66] as [number, number, number],
        toTgt: [0.0, 1.16, -0.66] as [number, number, number],
        fromFov: 40,
        toFov: 38,
        s: S3_EP02_BASS_DROP_FRAME,
        e: S3_EP02_ENDCARD_FRAME,
      }
    : {
        // Frame Ijal cleanly below PhoneChatOverlay ("upper-mid") with full headroom above `?` tuft
        fromPos: [-0.14, 1.54, 2.38] as [number, number, number],
        toPos: [-0.04, 1.48, 2.16] as [number, number, number],
        fromTgt: [0.0, 1.56, -0.66] as [number, number, number],
        toTgt: [0.0, 1.54, -0.66] as [number, number, number],
        fromFov: 46,
        toFov: 44,
        s: 0,
        e: Math.max(1, S3_EP02_BASS_DROP_FRAME - 1),
      };

  const nodPitch = isCloseNod
    ? Math.sin(interpolate(frame, [S3_EP02_BASS_DROP_FRAME, S3_EP02_BASS_DROP_FRAME + 18], [0, Math.PI], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })) * 0.08
    : 0;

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
        phoneGlowScale={0.14}
        expression={isCloseNod ? "proud" : frame >= T_IJAL_START ? "neutral" : "curious"}
        isTalking={ijalTalking}
        mouthPreset={isCloseNod ? "neutral" : ijalTalking ? "open_talk" : "neutral"}
        mouthOpen={ijalMouth}
        headPitch={nodPitch}
        eyeGaze={isCloseNod ? [0, 0.06] : [0, -0.22]}
        season3Quality
      />
    </StudioCanvas3D>
  );
};

export const Scene03WaMalamCliffhanger: React.FC = () => {
  const frame = useCurrentFrame();
  const shutterFlash =
    frame >= S3_EP02_SHUTTER_FRAME && frame < S3_EP02_SHUTTER_FRAME + 7
      ? interpolate(frame, [S3_EP02_SHUTTER_FRAME, S3_EP02_SHUTTER_FRAME + 2, S3_EP02_SHUTTER_FRAME + 7], [0, 0.85, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      {frame < S3_EP02_ENDCARD_FRAME && <Scene03World3D />}

      <Sequence from={SCENE.voDelayFrames} durationInFrames={SCENE.voDurationFrames + 10}>
        <Audio src={staticFile(SCENE.audioFile)} volume={1} />
      </Sequence>

      <Sequence from={S3_EP02_WA1_ENTER} durationInFrames={22}>
        <Audio src={staticFile("episodes/s3-ep02-culture-shock-wa-malam/sfx/sfx_phone_vibrate.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={S3_EP02_WA1_ENTER + 4} durationInFrames={20}>
        <Audio src={staticFile("episodes/s3-ep02-culture-shock-wa-malam/sfx/sfx_wa_incoming.wav")} volume={0.55} />
      </Sequence>
      <Sequence from={S3_EP02_WA2_SENT} durationInFrames={18}>
        <Audio src={staticFile("episodes/s3-ep02-culture-shock-wa-malam/sfx/sfx_wa_outgoing.wav")} volume={0.5} />
      </Sequence>
      <Sequence from={S3_EP02_SHUTTER_FRAME} durationInFrames={12}>
        <Audio src={staticFile("episodes/s3-ep02-culture-shock-wa-malam/sfx/sfx_camera_shutter.wav")} volume={0.55} />
      </Sequence>
      <Sequence from={S3_EP02_DIMAS_ENTER + 6} durationInFrames={18}>
        <Audio src={staticFile("episodes/s3-ep02-culture-shock-wa-malam/sfx/sfx_wa_outgoing.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={S3_EP02_DIMAS_REPLY} durationInFrames={20}>
        <Audio src={staticFile("episodes/s3-ep02-culture-shock-wa-malam/sfx/sfx_wa_incoming.wav")} volume={0.55} />
      </Sequence>
      <Sequence from={S3_EP02_BASS_DROP_FRAME} durationInFrames={44}>
        <Audio src={staticFile("episodes/s3-ep02-culture-shock-wa-malam/sfx/sfx_bass_drop.wav")} volume={0.85} />
      </Sequence>

      {frame < S3_EP02_ENDCARD_FRAME && (
        <>
          {frame < S3_EP02_BASS_DROP_FRAME && (
            <ClockHUD timeText="20:22" subLabel="MALAM • KAMAR" accentColor="#f59e0b" />
          )}

          <PhoneChatOverlay
            contactName="Pak Hendra (Vendor)"
            contactInitials="PH"
            statusText="Online"
            avatarBg="#7f1d1d"
            messages={HENDRA_WA_MESSAGES}
            enterFrame={S3_EP02_WA1_ENTER}
            exitFrame={S3_EP02_WA1_EXIT}
            positionMode="upper-mid"
            bubbleFontSize={34}
            horizontalPadding={36}
          />

          <PhoneChatOverlay
            contactName="Pak Hendra (Vendor)"
            contactInitials="PH"
            statusText="Online"
            avatarBg="#7f1d1d"
            messages={[]}
            enterFrame={S3_EP02_WA2_ENTER}
            exitFrame={S3_EP02_WA2_EXIT}
            typingText={IJAL_FULL_REPLY}
            typingStartFrame={S3_EP02_WA2_ENTER + 2}
            sentFrame={S3_EP02_WA2_SENT}
            typingTimeStr="20:23"
            positionMode="upper-mid"
            bubbleFontSize={34}
            horizontalPadding={36}
          />

          <PhoneChatOverlay
            contactName="Mas Dimas"
            contactInitials="MD"
            statusText="Online"
            avatarBg="#0f766e"
            messages={DIMAS_FORWARD_MESSAGES}
            enterFrame={S3_EP02_DIMAS_ENTER}
            exitFrame={S3_EP02_DIMAS_EXIT}
            positionMode="upper-mid"
            bubbleFontSize={34}
            horizontalPadding={36}
            highlightPhrase="catat resmi di berita acara tender"
          />

          {shutterFlash > 0.01 && (
            <AbsoluteFill
              style={{
                backgroundColor: `rgba(255, 255, 255, ${shutterFlash})`,
                zIndex: 60,
                pointerEvents: "none",
              }}
            />
          )}

          <Sequence from={SCENE.voDelayFrames}>
            <FloatingCaptions
              captions={SCENE.captions}
              showSpeakerLabel
              speakerColors={S3_EP02_SPEAKER_COLORS}
              emphasisWords={S3_EP02_EMPHASIS_WORDS}
              emphasisPhrases={S3_EP02_EMPHASIS_PHRASES}
              style={{
                bottom: 420,
                left: 60,
                right: 60,
                filter: "drop-shadow(0 6px 14px rgba(0, 0, 0, 0.96)) drop-shadow(0 2px 4px rgba(0, 0, 0, 1))",
              }}
            />
          </Sequence>
        </>
      )}

      {frame >= S3_EP02_ENDCARD_FRAME && (
        <Sequence
          from={S3_EP02_ENDCARD_FRAME}
          durationInFrames={Math.max(30, SCENE.durationInFrames - S3_EP02_ENDCARD_FRAME)}
        >
          <CliffhangerEndCard
            headline="BERSAMBUNG..."
            dayTag="LANJUT KE SEASON 3 • EPS 3"
            accentColor="#2dd4bf"
          />
        </Sequence>
      )}
    </AbsoluteFill>
  );
};
