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
import { LoleCharacter3D } from "../../../shared/three/OfficeCharacters3D";
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import { OfficeDeskSet } from "../../../shared/three/sets/OfficeDeskSet3D";
import {
  getS2Ep04SceneTiming,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  S2_EP04_EMPHASIS_PHRASES,
  S2_EP04_EMPHASIS_WORDS,
  S2_EP04_SPEAKER_COLORS,
} from "../data";

const SCENE = getS2Ep04SceneTiming("s2_koridor_kantor");
const L1_START = SCENE.speakerTurns[0]?.startFrame ?? 18;
const I1_START = SCENE.speakerTurns[1]?.startFrame ?? 48;
const L2_START = SCENE.speakerTurns[2]?.startFrame ?? 96;
const I2_END = SCENE.speakerTurns[3]?.endFrame ?? 200;
const L3_START = SCENE.speakerTurns[4]?.startFrame ?? 350;
const I3_START = SCENE.speakerTurns[5]?.startFrame ?? 400;

const CHAT_ENTER = I2_END + 6;
const CHAT_REPLY = CHAT_ENTER + 34;
const CHAT_EXIT = L3_START - 4;

const MAS_DIMAS_MESSAGES: readonly PhoneChatMessage[] = [
  {
    id: "md1",
    text: "Jal, minggu depan kita ada meeting dengan PT Nusantara. Kamu sudah siap join?",
    timeStr: "10:14",
    accent: "incoming",
    enterFrame: CHAT_ENTER + 6,
  },
  {
    id: "md2",
    text: "Siap, Mas. Terima kasih.",
    timeStr: "10:15",
    accent: "outgoing",
    enterFrame: CHAT_REPLY,
  },
];

const Scene02World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const loleMouth = getSceneMouthOpen(SCENE, "Lole", frame);
  const ijalMouth = getSceneMouthOpen(SCENE, "Ijal", frame);
  const loleTalking = isSpeakerTurnActive(SCENE, "Lole", frame);
  const ijalTalking = isSpeakerTurnActive(SCENE, "Ijal", frame);

  // Ijal walks out of HRD corridor up to Lole waiting beside the cubicles
  const walkEnd = Math.max(18, L1_START + 10);
  const walkT = interpolate(frame, [0, walkEnd], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const isWalking = frame < walkEnd - 2;
  const walkPhase = isWalking ? Math.sin(walkT * Math.PI * 2.2) : 0;
  const walkVelocity = isWalking ? Math.cos(walkT * Math.PI * 2.2) : 0;

  const ijalX = interpolate(walkT, [0, 1], [1.15, 0.36]);
  const ijalZ = interpolate(walkT, [0, 1], [0.95, 0.56]);
  const ijalRotY = interpolate(walkT, [0, 1], [-1.05, -0.58]);

  const inPhoneBeat = frame >= CHAT_ENTER && frame < L3_START;

  const shot = (() => {
    if (inPhoneBeat) {
      return {
        fromPos: [0.18, 1.44, 2.28] as [number, number, number],
        toPos: [0.22, 1.42, 2.08] as [number, number, number],
        fromTgt: [0.32, 1.24, 0.56] as [number, number, number],
        toTgt: [0.32, 1.24, 0.56] as [number, number, number],
        s: CHAT_ENTER,
        e: Math.max(CHAT_ENTER + 1, L3_START - 1),
      };
    }
    if (frame >= I3_START - 2) {
      return {
        fromPos: [0.06, 1.4, 2.48] as [number, number, number],
        toPos: [0.04, 1.38, 2.3] as [number, number, number],
        fromTgt: [-0.02, 1.18, 0.52] as [number, number, number],
        toTgt: [-0.02, 1.18, 0.52] as [number, number, number],
        s: I3_START - 2,
        e: Math.max(I3_START, SCENE.durationInFrames),
      };
    }
    return {
      fromPos: [0.08, 1.46, 3.28] as [number, number, number],
      toPos: [0.02, 1.42, 2.96] as [number, number, number],
      fromTgt: [0.02, 1.18, 0.52] as [number, number, number],
      toTgt: [-0.04, 1.18, 0.52] as [number, number, number],
      s: 0,
      e: Math.max(1, CHAT_ENTER - 1),
    };
  })();

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={1.06}
      camera={{ position: [0.08, 1.46, 3.28], fov: 46 }}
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

      <ThreePointLighting3D
        mood="office_day"
        keyPosition={[2.6, 5.0, 3.6]}
        rimPosition={[-1.8, 3.6, -2.0]}
      />
      <directionalLight position={[1.4, 3.4, 3.0]} intensity={0.46} color="#fff7ed" />

      <OfficeDeskSet
        mood="office_day"
        overtimeLevel={0}
        loleChairPosition={[-1.48, 0, 0.12]}
        loleChairRotationY={Math.PI - 0.18}
        ijalChairPosition={[0.76, 0, 0.14]}
      />

      {/* Lole Waiting in Office Corridor */}
      <LoleCharacter3D
        position={[-0.44, 0, 0.48]}
        rotation={[0, 0.54, 0]}
        pose="holding_coffee"
        holdingCup
        expression={frame >= L2_START ? "relaxed" : "serious"}
        isTalking={loleTalking}
        mouthPreset={loleTalking ? "open_talk" : frame >= I3_START ? "smile" : "neutral"}
        mouthOpen={loleMouth}
        headYaw={0.08}
      />

      {/* Ijal Walking Out Relieved & Checking Mas Dimas WA */}
      <IjalCharacter3D
        position={[ijalX, 0, ijalZ]}
        rotation={[0, ijalRotY, 0]}
        pose={
          isWalking
            ? "walking"
            : inPhoneBeat
              ? "standing_pull_phone"
              : "idle"
        }
        phoneOpenProgress={inPhoneBeat ? 1 : 0}
        phoneScreenLit={inPhoneBeat}
        phoneGlowScale={0.5}
        walkPhaseOverride={walkPhase}
        walkVelocityOverride={walkVelocity}
        expression={
          frame >= CHAT_REPLY || frame >= I3_START
            ? "aha"
            : frame >= I1_START
              ? "proud"
              : "neutral"
        }
        isTalking={ijalTalking}
        mouthPreset={
          ijalTalking
            ? "open_talk"
            : frame >= CHAT_REPLY || frame >= I3_START
              ? "smile"
              : "neutral"
        }
        mouthOpen={ijalMouth}
        eyeGaze={inPhoneBeat ? [0, -0.32] : [-0.22, 0.04]}
        showLanyard
        season2Quality
      />
    </StudioCanvas3D>
  );
};

export const Scene02KoridorKantor: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#e2e8f0" }}>
      <Scene02World3D />

      {SCENE.audioFile ? (
        <Audio from={SCENE.voDelayFrames} src={staticFile(SCENE.audioFile)} volume={1.0} />
      ) : null}

      <Sequence durationInFrames={24}>
        <Audio src={staticFile("episodes/s2-ep04-drama-paklaring/sfx/sfx_footsteps_calm.wav")} volume={0.32} />
      </Sequence>
      <Sequence from={CHAT_ENTER} durationInFrames={22}>
        <Audio src={staticFile("episodes/s2-ep04-drama-paklaring/sfx/sfx_phone_vibrate.wav")} volume={0.42} />
      </Sequence>
      <Sequence from={CHAT_ENTER + 8} durationInFrames={20}>
        <Audio src={staticFile("episodes/s2-ep04-drama-paklaring/sfx/sfx_wa_incoming.wav")} volume={0.48} />
      </Sequence>
      <Sequence from={CHAT_REPLY} durationInFrames={16}>
        <Audio src={staticFile("episodes/s2-ep04-drama-paklaring/sfx/sfx_wa_outgoing.wav")} volume={0.44} />
      </Sequence>

      <PhoneChatOverlay
        contactName="Mas Dimas"
        contactInitials="MD"
        statusText="Online"
        avatarBg="#0f766e"
        headerTag="KANTOR BARU"
        messages={MAS_DIMAS_MESSAGES}
        enterFrame={CHAT_ENTER}
        exitFrame={CHAT_EXIT}
        positionMode="upper-mid"
      />

      <FloatingCaptions
        captions={SCENE.captions}
        from={SCENE.voDelayFrames}
        showSpeakerLabel
        speakerColors={S2_EP04_SPEAKER_COLORS}
        emphasisWords={S2_EP04_EMPHASIS_WORDS}
        emphasisPhrases={S2_EP04_EMPHASIS_PHRASES}
        style={{ bottom: 440, left: 80, right: 140 }}
      />
    </AbsoluteFill>
  );
};
