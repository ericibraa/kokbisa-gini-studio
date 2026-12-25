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
  CliffhangerEndCard,
  ExcelErrorOverlay,
  PhoneChatOverlay,
  type PhoneChatMessage,
} from "../../../shared/components/Season2Overlays";
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import { RakaCharacter3D } from "../../../shared/three/OfficeCharacters3D";
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import { BedroomSet3D, type BedroomLightingPreset } from "../../../shared/three/sets/BedroomSet3D";
import { OfficeDeskSet } from "../../../shared/three/sets/OfficeDeskSet3D";
import {
  getS2Ep02SceneTiming,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  S2_EP02_EMPHASIS_PHRASES,
  S2_EP02_EMPHASIS_WORDS,
  S2_EP02_SPEAKER_COLORS,
} from "../data";

const SCENE = getS2Ep02SceneTiming("s3_cuti_kasur");
const IJAL_LINE_START = SCENE.speakerTurns[1]?.startFrame ?? 493;
const NARATOR2_START = SCENE.speakerTurns[2]?.startFrame ?? 635;

// Montage WA Terror Beats in Bedroom (right after Narator opening 18..248)
const WA1_ENTER = 232;
const WA1_EXIT = 318;
const WA2_ENTER = 322;
const WA2_EXIT = 406;
const WA3_ENTER = 410;
const WA3_EXIT = 488;

// Insert Office Raka Panic (#REF!) synced with Narator 2 ("Sementara Ijal pusing di kasur...")
const RAKA_INSERT_START = NARATOR2_START;
const RAKA_ERROR_FRAME = RAKA_INSERT_START + 135;
const RAKA_INSERT_END = RAKA_INSERT_START + 245;

// Return to Bedroom Evening + Cliffhanger WA Accusation
const EVENING_START = RAKA_INSERT_END;
const WA4_ENTER = EVENING_START + 30;
export const S3_BASS_DROP_FRAME = WA4_ENTER + 145;
const BERSAMBUNG_START = S3_BASS_DROP_FRAME + 30;

const HENDRA_WA_BEAT1: readonly PhoneChatMessage[] = [
  {
    id: "h1",
    text: "Jal, maaf ganggu cutinya. File laporan Q3 kemarin kamu taruh di folder mana ya?",
    timeStr: "09:12",
    accent: "incoming",
    enterFrame: WA1_ENTER + 8,
  },
];

const HENDRA_WA_BEAT2: readonly PhoneChatMessage[] = [
  {
    id: "h2",
    text: "Jal, Raka bingung nih rumusnya kok nggak jalan. Tolong cek bentar dong, 5 menit aja.",
    timeStr: "11:40",
    accent: "incoming",
    enterFrame: WA2_ENTER + 8,
  },
];

const HENDRA_WA_BEAT3: readonly PhoneChatMessage[] = [
  {
    id: "h3",
    text: "Jal, angkat telpon bentar. Urgent buat meeting besok.",
    timeStr: "14:25",
    accent: "alert",
    enterFrame: WA3_ENTER + 8,
  },
];

const HENDRA_WA_CLIFFHANGER: readonly PhoneChatMessage[] = [
  {
    id: "h4",
    text: "Jal, file master buat meeting besok kok error #REF! semua? Kamu sengaja sabotase sebelum cabut ya?",
    timeStr: "19:48",
    accent: "alert",
    enterFrame: WA4_ENTER + 10,
  },
];

const Scene03World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const ijalMouth = getSceneMouthOpen(SCENE, "Ijal", frame);
  const ijalTalking = isSpeakerTurnActive(SCENE, "Ijal", frame);

  const inRakaInsert = frame >= RAKA_INSERT_START && frame < RAKA_INSERT_END;
  const inEvening = frame >= EVENING_START;
  const isCliffhangerDrop = frame >= S3_BASS_DROP_FRAME;

  // Smooth lighting progression across Bedroom beats: cozy_morning -> cozy_afternoon -> cozy_evening_dim
  let bedPreset: BedroomLightingPreset = "cozy_morning";
  let blendTo: BedroomLightingPreset | undefined;
  let blendMix = 0;

  if (inEvening) {
    bedPreset = "cozy_evening_dim";
  } else if (frame >= WA2_ENTER - 20) {
    bedPreset = "cozy_morning";
    blendTo = "cozy_afternoon";
    blendMix = interpolate(frame, [WA2_ENTER - 20, WA2_ENTER + 20], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  }

  const shot = (() => {
    if (inRakaInsert) {
      return {
        fromPos: [0.42, 1.44, 2.42] as [number, number, number],
        toPos: [0.46, 1.42, 2.18] as [number, number, number],
        fromTgt: [0.76, 1.26, 0.14] as [number, number, number],
        toTgt: [0.76, 1.26, 0.14] as [number, number, number],
        s: RAKA_INSERT_START,
        e: RAKA_INSERT_END - 1,
      };
    }
    if (isCliffhangerDrop) {
      return {
        fromPos: [0.02, 1.2, 0.72] as [number, number, number],
        toPos: [0.02, 1.18, 0.56] as [number, number, number],
        fromTgt: [0, 1.06, -0.66] as [number, number, number],
        toTgt: [0, 1.06, -0.66] as [number, number, number],
        s: S3_BASS_DROP_FRAME,
        e: Math.max(S3_BASS_DROP_FRAME + 24, SCENE.durationInFrames),
      };
    }
    if (inEvening) {
      return {
        fromPos: [-0.14, 1.44, 1.88] as [number, number, number],
        toPos: [0.02, 1.38, 1.62] as [number, number, number],
        fromTgt: [0, 1.24, -0.66] as [number, number, number],
        toTgt: [0, 1.22, -0.66] as [number, number, number],
        s: EVENING_START,
        e: S3_BASS_DROP_FRAME - 1,
      };
    }
    if (frame >= IJAL_LINE_START - 10) {
      return {
        fromPos: [0.08, 1.32, 1.45] as [number, number, number],
        toPos: [0.02, 1.28, 1.18] as [number, number, number],
        fromTgt: [0, 1.08, -0.66] as [number, number, number],
        toTgt: [0, 1.08, -0.66] as [number, number, number],
        s: IJAL_LINE_START - 10,
        e: RAKA_INSERT_START - 1,
      };
    }
    // Morning -> Afternoon Bedroom framing showing window + bed + Ijal below PhoneChatOverlay
    return {
      fromPos: [-0.36, 1.5, 2.25] as [number, number, number],
      toPos: [-0.14, 1.44, 1.88] as [number, number, number],
      fromTgt: [-0.12, 1.26, -0.7] as [number, number, number],
      toTgt: [0, 1.24, -0.66] as [number, number, number],
      s: 0,
      e: Math.max(1, IJAL_LINE_START - 11),
    };
  })();

  const ijalExpression = isCliffhangerDrop
    ? "shocked"
    : frame >= IJAL_LINE_START
      ? "sleepy"
      : frame >= WA2_ENTER
        ? "neutral"
        : "aha";

  const rakaPanicked = frame >= RAKA_ERROR_FRAME;

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={inEvening ? 0.96 : 1.05}
      camera={{ position: [-0.36, 1.44, 1.95], fov: 46 }}
    >
      <CinematicCameraRig
        fromPosition={shot.fromPos}
        toPosition={shot.toPos}
        fromTarget={shot.fromTgt}
        toTarget={shot.toTgt}
        startFrame={shot.s}
        endFrame={shot.e}
        easing="easeOut"
      />

      {inRakaInsert ? (
        <>
          <ThreePointLighting3D
            mood="office_day"
            tenseMix={rakaPanicked ? 0.45 : 0.15}
            keyPosition={[2.6, 5.0, 3.6]}
            rimPosition={[-1.8, 3.6, -2.0]}
          />
          <OfficeDeskSet
            mood="office_day"
            tenseMix={rakaPanicked ? 0.35 : 0.1}
            overtimeLevel={0}
            loleChairPosition={[-1.48, 0, 0.12]}
            ijalChairPosition={[0.76, 0, 0.14]}
            ijalChairRotationY={-0.32}
          />
          <RakaCharacter3D
            position={[0.76, 0, 0.22]}
            rotation={[0, -0.32, 0]}
            pose={rakaPanicked ? "scratching_head" : "leaning_desk"}
            expression="neutral"
            mouthPreset={rakaPanicked ? "shock_o" : "neutral"}
            headPitch={rakaPanicked ? -0.04 : 0.14}
          />
        </>
      ) : (
        <>
          <BedroomSet3D preset={bedPreset} blendToPreset={blendTo} blendMix={blendMix} />

          <IjalCharacter3D
            position={[0, 0.14, -0.66]}
            rotation={[0, 0.04, 0]}
            onBed
            pose={
              inEvening && frame < WA4_ENTER
                ? "sitting_idle"
                : "sitting_holding_phone"
            }
            phoneScreenLit={frame >= WA1_ENTER && !(inEvening && frame < WA4_ENTER)}
            phoneGlowScale={inEvening ? 0.82 : 0.42}
            expression={ijalExpression}
            shockFreeze={isCliffhangerDrop}
            isTalking={ijalTalking}
            mouthPreset={
              isCliffhangerDrop
                ? "neutral"
                : ijalTalking
                  ? "open_talk"
                  : frame < WA2_ENTER
                    ? "smile"
                    : "neutral"
            }
            mouthOpen={ijalMouth}
            eyeGaze={isCliffhangerDrop ? [0, -0.22] : [0, -0.32]}
            season2Quality
          />
        </>
      )}
    </StudioCanvas3D>
  );
};

export const Scene03CutiKasur: React.FC = () => {
  const frame = useCurrentFrame();
  const showCliffhangerCard = frame >= BERSAMBUNG_START;
  const blurT = showCliffhangerCard
    ? interpolate(frame, [BERSAMBUNG_START, BERSAMBUNG_START + 10], [0, 1], {
        easing: Easing.out(Easing.cubic),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;
  const blurPx = blurT * 28;
  const bgBrightness = 1 - blurT * 0.56;
  const bgSaturate = 1 - blurT * 0.18;
  const bgScale = 1 + blurT * 0.1;

  return (
    <AbsoluteFill style={{ backgroundColor: "#040814", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          filter: showCliffhangerCard
            ? `blur(${blurPx}px) brightness(${bgBrightness}) saturate(${bgSaturate})`
            : undefined,
          transform: showCliffhangerCard ? `scale(${bgScale})` : undefined,
          pointerEvents: "none",
        }}
      >
        <Scene03World3D />
      </div>

      {SCENE.audioFile ? (
        <Audio from={SCENE.voDelayFrames} src={staticFile(SCENE.audioFile)} volume={1.0} />
      ) : null}

      {/* Morning sigh of relief on bed */}
      <Sequence from={14} durationInFrames={36}>
        <Audio src={staticFile("episodes/s2-ep02-cuti-rasa-kerja/sfx/sfx_sigh_relief.wav")} volume={0.44} />
      </Sequence>

      {/* Beat 1 WA 09:12 */}
      <Sequence from={WA1_ENTER} durationInFrames={24}>
        <Audio src={staticFile("episodes/s2-ep02-cuti-rasa-kerja/sfx/sfx_phone_vibrate.wav")} volume={0.42} />
      </Sequence>
      <Sequence from={WA1_ENTER + 10} durationInFrames={20}>
        <Audio src={staticFile("episodes/s2-ep02-cuti-rasa-kerja/sfx/sfx_wa_incoming.wav")} volume={0.46} />
      </Sequence>

      {/* Beat 2 WA 11:40 */}
      <Sequence from={WA2_ENTER} durationInFrames={24}>
        <Audio src={staticFile("episodes/s2-ep02-cuti-rasa-kerja/sfx/sfx_phone_vibrate.wav")} volume={0.44} />
      </Sequence>
      <Sequence from={WA2_ENTER + 10} durationInFrames={20}>
        <Audio src={staticFile("episodes/s2-ep02-cuti-rasa-kerja/sfx/sfx_wa_incoming.wav")} volume={0.48} />
      </Sequence>

      {/* Beat 3 WA 14:25 (double ping) */}
      <Sequence from={WA3_ENTER} durationInFrames={24}>
        <Audio src={staticFile("episodes/s2-ep02-cuti-rasa-kerja/sfx/sfx_phone_vibrate.wav")} volume={0.48} />
      </Sequence>
      <Sequence from={WA3_ENTER + 8} durationInFrames={20}>
        <Audio src={staticFile("episodes/s2-ep02-cuti-rasa-kerja/sfx/sfx_wa_incoming.wav")} volume={0.5} />
      </Sequence>
      <Sequence from={WA3_ENTER + 22} durationInFrames={20}>
        <Audio src={staticFile("episodes/s2-ep02-cuti-rasa-kerja/sfx/sfx_wa_incoming.wav")} volume={0.5} />
      </Sequence>

      {/* Raka Panic Typing + #REF! Error Beep */}
      <Sequence from={RAKA_INSERT_START + 6} durationInFrames={92}>
        <Audio src={staticFile("episodes/s2-ep02-cuti-rasa-kerja/sfx/sfx_keyboard_panic.wav")} volume={0.52} />
      </Sequence>
      <Sequence from={RAKA_ERROR_FRAME} durationInFrames={24}>
        <Audio src={staticFile("episodes/s2-ep02-cuti-rasa-kerja/sfx/sfx_error_beep.wav")} volume={0.62} />
      </Sequence>

      {/* Evening Cliffhanger WA Accusation + Bass Drop */}
      <Sequence from={WA4_ENTER} durationInFrames={24}>
        <Audio src={staticFile("episodes/s2-ep02-cuti-rasa-kerja/sfx/sfx_phone_vibrate.wav")} volume={0.52} />
      </Sequence>
      <Sequence from={WA4_ENTER + 10} durationInFrames={20}>
        <Audio src={staticFile("episodes/s2-ep02-cuti-rasa-kerja/sfx/sfx_wa_incoming.wav")} volume={0.54} />
      </Sequence>
      <Sequence from={S3_BASS_DROP_FRAME} durationInFrames={64}>
        <Audio src={staticFile("episodes/s2-ep02-cuti-rasa-kerja/sfx/sfx_bass_drop.wav")} volume={0.86} />
      </Sequence>

      {!showCliffhangerCard && (
        <>
          <PhoneChatOverlay
            contactName="Pak Hendra"
            contactInitials="PH"
            statusText="Online"
            avatarBg="#7c3aed"
            headerTag="ATASAN"
            messages={HENDRA_WA_BEAT1}
            enterFrame={WA1_ENTER}
            exitFrame={WA1_EXIT}
            positionMode="upper-mid"
          />
          <PhoneChatOverlay
            contactName="Pak Hendra"
            contactInitials="PH"
            statusText="Online"
            avatarBg="#7c3aed"
            headerTag="ATASAN"
            messages={HENDRA_WA_BEAT2}
            enterFrame={WA2_ENTER}
            exitFrame={WA2_EXIT}
            positionMode="upper-mid"
          />
          <PhoneChatOverlay
            contactName="Pak Hendra"
            contactInitials="PH"
            statusText="Online"
            avatarBg="#7c3aed"
            headerTag="ATASAN"
            messages={HENDRA_WA_BEAT3}
            enterFrame={WA3_ENTER}
            exitFrame={WA3_EXIT}
            positionMode="upper-mid"
          />

          <ExcelErrorOverlay
            mode="ref_error"
            enterFrame={RAKA_ERROR_FRAME - 4}
            exitFrame={RAKA_INSERT_END - 4}
          />

          <PhoneChatOverlay
            contactName="Pak Hendra"
            contactInitials="PH"
            statusText="Online"
            avatarBg="#dc2626"
            headerTag="ATASAN"
            messages={HENDRA_WA_CLIFFHANGER}
            enterFrame={WA4_ENTER}
            exitFrame={S3_BASS_DROP_FRAME + 26}
            positionMode="upper-mid"
          />

          <FloatingCaptions
            captions={SCENE.captions}
            from={SCENE.voDelayFrames}
            showSpeakerLabel
            speakerColors={S2_EP02_SPEAKER_COLORS}
            emphasisWords={S2_EP02_EMPHASIS_WORDS}
            emphasisPhrases={S2_EP02_EMPHASIS_PHRASES}
            style={{ bottom: 440, left: 80, right: 140 }}
          />
        </>
      )}

      {showCliffhangerCard && (
        <CliffhangerEndCard
          headline="BERSAMBUNG..."
          transparentBackdrop
        />
      )}
    </AbsoluteFill>
  );
};
