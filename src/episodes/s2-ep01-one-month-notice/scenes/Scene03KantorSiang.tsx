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
  PhoneChatOverlay,
  type PhoneChatMessage,
} from "../../../shared/components/Season2Overlays";
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import {
  PakHendraCharacter3D,
  RakaCharacter3D,
} from "../../../shared/three/OfficeCharacters3D";
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import { ClayLaptop3D } from "../../../shared/three/sets/MeetingRoomSet3D";
import { OfficeDeskSet } from "../../../shared/three/sets/OfficeDeskSet3D";
import {
  getS2Ep01SceneTiming,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  S2_EP01_EMPHASIS_PHRASES,
  S2_EP01_EMPHASIS_WORDS,
  S2_EP01_SPEAKER_COLORS,
} from "../data";

const SCENE = getS2Ep01SceneTiming("s3_kantor_siang");
const VO_START = SCENE.voDelayFrames; // ~230f: intro phone chat exchange with Mas Dimas
const R1_END = SCENE.speakerTurns[0]?.endFrame ?? VO_START + 115;
const I1_START = SCENE.speakerTurns[1]?.startFrame ?? R1_END + 10;
const R2_START = SCENE.speakerTurns[2]?.startFrame ?? I1_START + 70;
const I2_START = SCENE.speakerTurns[3]?.startFrame ?? R2_START + 120;
const R3_START = SCENE.speakerTurns[4]?.startFrame ?? I2_START + 135;
const I3_START = SCENE.speakerTurns[5]?.startFrame ?? R3_START + 55;
const I3_END = SCENE.speakerTurns[5]?.endFrame ?? I3_START + 190;
const HENDRA_START = SCENE.speakerTurns[6]?.startFrame ?? I3_END + 44;
const HENDRA_END = SCENE.speakerTurns[6]?.endFrame ?? HENDRA_START + 339;
const HENDRA_MID = Math.round((HENDRA_START + HENDRA_END) / 2) + 14;

const RAKA_WALK_END = Math.max(40, VO_START - 4);
const RAKA_WALK_START = Math.max(120, RAKA_WALK_END - 42);
const HENDRA_WALK_START = Math.min(HENDRA_START - 12, I3_END + 10);
const HENDRA_WALK_END = HENDRA_START - 2;
export const S3_BASS_DROP_FRAME = HENDRA_END + 2;
const BERSAMBUNG_START = Math.min(SCENE.durationInFrames - 44, S3_BASS_DROP_FRAME + 38);

const MAS_DIMAS_MESSAGES: readonly PhoneChatMessage[] = [
  {
    id: "m1",
    text: "Jal, gimana proses resign-nya? Aman?",
    timeStr: "11:42",
    accent: "incoming",
    enterFrame: 26,
  },
  {
    id: "m2",
    text: "Masih ada notice 30 hari, Mas.",
    timeStr: "11:42",
    accent: "outgoing",
    enterFrame: 78,
  },
  {
    id: "m3",
    text: "Oke, santai aja. Selesaikan baik-baik. Kami tunggu.",
    timeStr: "11:43",
    accent: "incoming",
    enterFrame: 130,
  },
];

const Scene03World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const rakaMouth = getSceneMouthOpen(SCENE, "Raka", frame);
  const ijalMouth = getSceneMouthOpen(SCENE, "Ijal", frame);
  const hendraMouth = getSceneMouthOpen(SCENE, "Pak Hendra", frame);
  const rakaTalking = isSpeakerTurnActive(SCENE, "Raka", frame);
  const ijalTalking = isSpeakerTurnActive(SCENE, "Ijal", frame);
  const hendraTalking = isSpeakerTurnActive(SCENE, "Pak Hendra", frame);

  // Phase A: Ijal reads Mas Dimas's message on handheld phone (before Raka enters)
  const inPhoneBeat = frame < RAKA_WALK_START + 6;
  const phoneRelieved = frame >= 134 && frame < RAKA_WALK_START + 14;
  const isCliffhangerDrop = frame >= S3_BASS_DROP_FRAME;

  // Phase B: Raka approaches cubicle carrying his laptop, then shifts left to wrestle with it
  const rakaWalkT = interpolate(frame, [RAKA_WALK_START, RAKA_WALK_END], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rakaSlideLeft = interpolate(frame, [I3_END, HENDRA_WALK_START + 12], [0, -0.18], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rakaVisible = frame >= RAKA_WALK_START - 4;
  const rakaWalking = frame >= RAKA_WALK_START && frame < RAKA_WALK_END - 2;
  const rakaX = interpolate(rakaWalkT, [0, 1], [-1.35, -0.2]) + rakaSlideLeft;
  const rakaZ = interpolate(rakaWalkT, [0, 1], [0.55, 0.28]) + rakaSlideLeft * 0.35;
  const rakaEndTurn =
    frame >= I3_END
      ? interpolate(frame, [I3_END, I3_END + 22], [0, -0.44], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;
  const rakaRotY = interpolate(rakaWalkT, [0, 1], [0.9, 0.56]) + rakaEndTurn;

  // Phase C: Raka places laptop on cubicle desk upon arrival, then opens it awkwardly at I3_END
  const laptopPlacedOnDesk = frame >= RAKA_WALK_END - 2;
  const deskLaptopCloseProgress = interpolate(
    frame,
    [I3_END - 2, I3_END + 24],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const rakaDissatisfiedSlump =
    frame >= I3_END
      ? interpolate(frame, [I3_END, I3_END + 20], [0, 0.09], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  // Phase D: Pak Hendra walks past the right cubicle aisle & delivers the paklaring cliffhanger
  const hendraVisible = frame >= HENDRA_WALK_START - 2;
  const hendraWalking = frame >= HENDRA_WALK_START && frame < HENDRA_WALK_END;
  const hendraWalkT = interpolate(frame, [HENDRA_WALK_START, HENDRA_WALK_END], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const hendraX = interpolate(hendraWalkT, [0, 1], [2.05, 1.46]);
  const hendraZ = interpolate(hendraWalkT, [0, 1], [0.88, 0.48]);
  const hendraRotY = interpolate(hendraWalkT, [0, 1], [-1.18, -0.66]);

  const ijalRotY =
    inPhoneBeat
      ? -0.28
      : frame < HENDRA_WALK_START + 8
        ? -0.52
        : frame < S3_BASS_DROP_FRAME
          ? interpolate(frame, [HENDRA_WALK_START + 8, HENDRA_START + 6], [-0.52, 0.44], {
              easing: Easing.out(Easing.cubic),
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          : interpolate(frame, [S3_BASS_DROP_FRAME, S3_BASS_DROP_FRAME + 10], [0.44, 0.08], {
              easing: Easing.out(Easing.cubic),
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });

  // Dynamic editorial shot switching across the confrontation
  const shot = (() => {
    if (frame < RAKA_WALK_START + 4) {
      return {
        fromPos: [0.42, 1.44, 2.08] as [number, number, number],
        toPos: [0.48, 1.4, 1.94] as [number, number, number],
        fromTgt: [0.76, 1.38, 0.14] as [number, number, number],
        toTgt: [0.76, 1.38, 0.14] as [number, number, number],
        s: 0,
        e: Math.max(1, RAKA_WALK_START + 3),
        easing: "easeInOut" as const,
      };
    }
    if (frame < I1_START - 2) {
      return {
        fromPos: [0.24, 1.44, 3.68] as [number, number, number],
        toPos: [0.24, 1.42, 3.44] as [number, number, number],
        fromTgt: [0.26, 1.18, 0.2] as [number, number, number],
        toTgt: [0.26, 1.18, 0.2] as [number, number, number],
        s: RAKA_WALK_START + 4,
        e: Math.max(RAKA_WALK_START + 6, I1_START - 3),
        easing: "easeOut" as const,
      };
    }
    if (frame < R2_START - 2) {
      return {
        fromPos: [0.48, 1.38, 1.96] as [number, number, number],
        toPos: [0.52, 1.36, 1.84] as [number, number, number],
        fromTgt: [0.74, 1.18, 0.14] as [number, number, number],
        toTgt: [0.74, 1.18, 0.14] as [number, number, number],
        s: I1_START - 2,
        e: Math.max(I1_START, R2_START - 3),
        easing: "easeOut" as const,
      };
    }
    if (frame < I2_START - 2) {
      return {
        fromPos: [-0.04, 1.38, 2.02] as [number, number, number],
        toPos: [-0.06, 1.36, 1.88] as [number, number, number],
        fromTgt: [-0.18, 1.18, 0.28] as [number, number, number],
        toTgt: [-0.18, 1.18, 0.28] as [number, number, number],
        s: R2_START - 2,
        e: Math.max(R2_START, I2_START - 3),
        easing: "easeOut" as const,
      };
    }
    if (frame < R3_START - 2) {
      return {
        fromPos: [0.48, 1.38, 1.94] as [number, number, number],
        toPos: [0.52, 1.36, 1.8] as [number, number, number],
        fromTgt: [0.74, 1.18, 0.14] as [number, number, number],
        toTgt: [0.74, 1.18, 0.14] as [number, number, number],
        s: I2_START - 2,
        e: Math.max(I2_START, R3_START - 3),
        easing: "easeOut" as const,
      };
    }
    if (frame < I3_START - 2) {
      return {
        fromPos: [-0.04, 1.38, 1.98] as [number, number, number],
        toPos: [-0.08, 1.36, 1.84] as [number, number, number],
        fromTgt: [-0.18, 1.18, 0.28] as [number, number, number],
        toTgt: [-0.18, 1.18, 0.28] as [number, number, number],
        s: R3_START - 2,
        e: Math.max(R3_START, I3_START - 3),
        easing: "easeOut" as const,
      };
    }
    if (frame < HENDRA_WALK_START + 2) {
      return {
        fromPos: [0.24, 1.42, 3.44] as [number, number, number],
        toPos: [0.28, 1.42, 3.52] as [number, number, number],
        fromTgt: [0.25, 1.18, 0.2] as [number, number, number],
        toTgt: [0.24, 1.18, 0.22] as [number, number, number],
        s: I3_START - 2,
        e: Math.max(I3_START, HENDRA_WALK_START + 1),
        fov: 46,
        easing: "easeOut" as const,
      };
    }
    if (frame < HENDRA_MID) {
      // Pak Hendra enters right beside Ijal: clean 2-shot favoring his manipulative smile + Ijal turning
      return {
        fromPos: [0.54, 1.44, 3.16] as [number, number, number],
        toPos: [0.58, 1.42, 2.96] as [number, number, number],
        fromTgt: [1.1, 1.2, 0.28] as [number, number, number],
        toTgt: [1.12, 1.2, 0.3] as [number, number, number],
        s: HENDRA_WALK_START + 2,
        e: Math.max(HENDRA_WALK_START + 4, HENDRA_MID - 1),
        fov: 46,
        easing: "easeOut" as const,
      };
    }
    if (frame < S3_BASS_DROP_FRAME) {
      // Wider 3-character framing: Pak Hendra warns "kalau Raka udah 100%..." while Raka fumbles left
      return {
        fromPos: [0.5, 1.48, 4.46] as [number, number, number],
        toPos: [0.52, 1.46, 4.24] as [number, number, number],
        fromTgt: [0.52, 1.18, 0.24] as [number, number, number],
        toTgt: [0.54, 1.18, 0.24] as [number, number, number],
        s: HENDRA_MID,
        e: Math.max(HENDRA_MID + 2, S3_BASS_DROP_FRAME - 1),
        fov: 48,
        easing: "easeOut" as const,
      };
    }
    // Bass-drop hard cut: tight tense close-up on Ijal freezing in place (zero foreground overlap)
    return {
      fromPos: [0.36, 1.38, 1.98] as [number, number, number],
      toPos: [0.4, 1.36, 1.82] as [number, number, number],
      fromTgt: [0.72, 1.18, 0.14] as [number, number, number],
      toTgt: [0.72, 1.18, 0.14] as [number, number, number],
      s: S3_BASS_DROP_FRAME,
      e: Math.max(S3_BASS_DROP_FRAME + 2, SCENE.durationInFrames),
      fov: 42,
      easing: "easeOut" as const,
    };
  })();

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={1.06}
      camera={{ position: [0.42, 1.44, 2.08], fov: 46 }}
    >
      <CinematicCameraRig
        fromPosition={shot.fromPos}
        toPosition={shot.toPos}
        fromTarget={shot.fromTgt}
        toTarget={shot.toTgt}
        startFrame={shot.s}
        endFrame={shot.e}
        fov={"fov" in shot ? shot.fov : 46}
        easing={shot.easing}
      />

      <ThreePointLighting3D
        mood="office_day"
        tenseMix={isCliffhangerDrop ? 0.58 : 0}
        keyPosition={[2.4, 4.8, 3.4]}
        rimPosition={[-1.6, 3.2, -1.8]}
      />

      <OfficeDeskSet
        mood="office_day"
        tenseMix={isCliffhangerDrop ? 0.55 : 0}
        overtimeLevel={0}
        showRakaLaptop={laptopPlacedOnDesk}
        rakaLaptopClose={deskLaptopCloseProgress}
        leftMonitorVariant="spreadsheet"
        loleChairPosition={[-1.48, 0, 0.12]}
        loleChairRotationY={Math.PI - 0.18}
        ijalChairPosition={[0.76, 0, 0.14]}
        ijalChairRotationY={ijalRotY}
      />

      {/* Raka Approaches Carrying His Closed Laptop, Sets It on Desk, Then Opens It Awkwardly */}
      {rakaVisible && (
        <group position={[rakaX, 0, rakaZ]} rotation={[0, rakaRotY, 0]}>
          <RakaCharacter3D
            pose={rakaWalking ? "walking" : rakaTalking ? "talking" : "leaning_desk"}
            expression={frame >= R3_START ? "neutral" : "polite"}
            isTalking={rakaTalking}
            mouthPreset={rakaTalking ? "open_talk" : "neutral"}
            mouthOpen={rakaMouth}
            torsoPitch={rakaDissatisfiedSlump}
            headPitch={frame >= I3_END ? 0.18 : 0}
            headYaw={frame >= I3_END ? -0.14 : 0.08}
          />
          {!laptopPlacedOnDesk && (
            <group position={[0.04, 0.66, 0.3]} rotation={[0.1, 0.14, 0]} scale={0.5}>
              <ClayLaptop3D variant="spreadsheet" glowIntensity={0.2} lidCloseProgress={1} />
            </group>
          )}
        </group>
      )}

      {/* Pak Hendra Stops Beside Ijal's Desk with a Thin Manipulative Smile */}
      {hendraVisible && (
        <PakHendraCharacter3D
          position={[hendraX, 0, hendraZ]}
          rotation={[0, hendraRotY, 0]}
          pose={hendraWalking ? "walking" : hendraTalking ? "persuasive" : "hands_hips"}
          expression="persuasive"
          isTalking={hendraTalking}
          mouthPreset={hendraTalking ? "open_talk" : "smile"}
          mouthOpen={hendraMouth}
          headPitch={0.04}
          headYaw={0.04}
        />
      )}

      {/* Ijal Seated Calmly — Smiling at Mas Dimas, Firm with Raka, Then Freezes at Paklaring Threat */}
      <IjalCharacter3D
        position={[0.76, 0.08, 0.14]}
        rotation={[0, ijalRotY, 0]}
        expression={
          isCliffhangerDrop
            ? "shocked"
            : phoneRelieved
              ? "aha"
              : inPhoneBeat
                ? "proud"
                : "neutral"
        }
        pose={inPhoneBeat ? "sitting_holding_phone" : "sitting_idle"}
        phoneScreenLit={inPhoneBeat}
        phoneGlowScale={0.5}
        isTalking={ijalTalking}
        mouthPreset={
          isCliffhangerDrop
            ? "neutral"
            : ijalTalking
              ? "open_talk"
              : phoneRelieved
                ? "smile"
                : "neutral"
        }
        mouthOpen={ijalMouth}
        browLift={isCliffhangerDrop ? 0 : frame >= I2_START && frame < I3_END ? 0.012 : 0.005}
        eyeGaze={
          isCliffhangerDrop
            ? [-0.08, 0.04]
            : frame >= HENDRA_WALK_START + 8
              ? [0.18, 0.14]
              : inPhoneBeat
                ? [0, -0.35]
                : [-0.28, 0.04]
        }
        showLanyard
        season2Quality
      />
    </StudioCanvas3D>
  );
};

export const Scene03KantorSiang: React.FC = () => {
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

      {/* Phone buzz & WhatsApp incoming/outgoing chimes synced with Mas Dimas chat exchange */}
      <Sequence from={12} durationInFrames={26}>
        <Audio src={staticFile("episodes/s2-ep01-one-month-notice/sfx/sfx_phone_vibrate.wav")} volume={0.4} />
      </Sequence>
      <Sequence from={26} durationInFrames={20}>
        <Audio src={staticFile("episodes/s2-ep01-one-month-notice/sfx/sfx_wa_incoming.wav")} volume={0.46} />
      </Sequence>
      <Sequence from={78} durationInFrames={16}>
        <Audio src={staticFile("episodes/s2-ep01-one-month-notice/sfx/sfx_wa_outgoing.wav")} volume={0.42} />
      </Sequence>
      <Sequence from={130} durationInFrames={20}>
        <Audio src={staticFile("episodes/s2-ep01-one-month-notice/sfx/sfx_wa_incoming.wav")} volume={0.48} />
      </Sequence>
      <Sequence from={RAKA_WALK_START} durationInFrames={44}>
        <Audio src={staticFile("episodes/s2-ep01-one-month-notice/sfx/sfx_footsteps_calm.wav")} volume={0.34} />
      </Sequence>
      <Sequence from={HENDRA_WALK_START} durationInFrames={36}>
        <Audio src={staticFile("episodes/s2-ep01-one-month-notice/sfx/sfx_footsteps_calm.wav")} volume={0.32} />
      </Sequence>
      <Sequence from={S3_BASS_DROP_FRAME} durationInFrames={64}>
        <Audio src={staticFile("episodes/s2-ep01-one-month-notice/sfx/sfx_bass_drop.wav")} volume={0.86} />
      </Sequence>

      {!showCliffhangerCard && (
        <>
          <PhoneChatOverlay
            contactName="Mas Dimas"
            contactInitials="MD"
            statusText="Online"
            avatarBg="#0f766e"
            headerTag="KANTOR BARU"
            messages={MAS_DIMAS_MESSAGES}
            enterFrame={18}
            exitFrame={210}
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
        </>
      )}

      {showCliffhangerCard && (
        <Sequence from={BERSAMBUNG_START} durationInFrames={SCENE.durationInFrames - BERSAMBUNG_START}>
          <CliffhangerEndCard headline="BERSAMBUNG..." transparentBackdrop />
        </Sequence>
      )}
    </AbsoluteFill>
  );
};
