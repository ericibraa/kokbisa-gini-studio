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
import { CliffhangerEndCard } from "../../../shared/components/Season2Overlays";
import { bodyFont, monoFont } from "../../../shared/lib/fonts";
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import {
  MasDimasCharacter3D,
  PakHendraCharacter3D,
  RakaCharacter3D,
} from "../../../shared/three/OfficeCharacters3D";
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import {
  MeetingRoomSet,
  OfficeRollingChair3D,
} from "../../../shared/three/sets/MeetingRoomSet3D";
import {
  getS3Ep04SceneTiming,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  S3_EP04_EMPHASIS_PHRASES,
  S3_EP04_EMPHASIS_WORDS,
  S3_EP04_SPEAKER_COLORS,
} from "../data";

const SCENE = getS3Ep04SceneTiming("s3_raka_meledak_cliffhanger");
const T_HENDRA2 = SCENE.speakerTurns[1]?.startFrame ?? 265;
const T_HENDRA_PUSH = SCENE.speakerTurns[2]?.startFrame ?? 450;
const T_HENDRA_PUSH_END = SCENE.speakerTurns[2]?.endFrame ?? 554;
export const S3_EP04_FLASHBACK_START = T_HENDRA_PUSH_END + 2;
const T_RAKA1 = SCENE.speakerTurns[3]?.startFrame ?? 612;
export const S3_EP04_FLASHBACK_END = Math.max(S3_EP04_FLASHBACK_START + 52, T_RAKA1 - 2); // crisp ~1.87-2.0s memory flash!
const T_RAKA2 = SCENE.speakerTurns[4]?.startFrame ?? 912;
const T_RAKA2_END = SCENE.speakerTurns[4]?.endFrame ?? 1130;

export const S3_EP04_BGM_CUT_FRAME = T_RAKA2 - 2;
export const S3_EP04_SHOCK_CUT_FRAME = T_RAKA2_END + 2;
export const S3_EP04_GLANCE_FRAME = S3_EP04_SHOCK_CUT_FRAME + 50; // ~1.67s shock freeze
export const S3_EP04_ENDCARD_FRAME = S3_EP04_GLANCE_FRAME + 38; // ~1.27s glance -> 48f (1.60s) endcard!

const Scene03World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const hendraMouth = getSceneMouthOpen(SCENE, "Pak Hendra", frame);
  const rakaMouth = getSceneMouthOpen(SCENE, "Raka", frame);
  const hendraTalking = isSpeakerTurnActive(SCENE, "Pak Hendra", frame);
  const rakaTalking = isSpeakerTurnActive(SCENE, "Raka", frame);

  const isShockBeat = frame >= S3_EP04_SHOCK_CUT_FRAME && frame < S3_EP04_GLANCE_FRAME;
  const isGlanceBeat = frame >= S3_EP04_GLANCE_FRAME;
  const isRakaStand = frame >= T_RAKA1 - 6;

  // Turn Pak Hendra 3/4 toward Raka when snapping or ordering apology, toward Mas Dimas when forcing apology, front-3/4 when frozen!
  const hendraRotY =
    isShockBeat || isGlanceBeat
      ? -0.22
      : frame < T_HENDRA2 - 4 || (frame >= T_HENDRA_PUSH - 4 && frame < T_RAKA1 - 4)
        ? 0.34
        : -0.56;
  const hendraHeadYaw = isShockBeat ? 0.36 : 0;
  // Raka faces Pak Hendra on turn 1, then turns boldly toward Mas Dimas & Ijal on turn 2!
  const rakaRotY = frame >= T_RAKA2 - 4 ? -0.46 : -0.68;

  const shot = (() => {
    if (frame < T_HENDRA2 - 4) {
      // Panicked Pak Hendra snapping at Raka (3/4 angle, pointing arm readable!)
      return {
        fromPos: [1.34, 1.42, 1.88] as [number, number, number],
        toPos: [1.4, 1.4, 1.66] as [number, number, number],
        fromTgt: [1.96, 1.24, -0.56] as [number, number, number],
        toTgt: [1.96, 1.26, -0.56] as [number, number, number],
        fromFov: 44,
        toFov: 42,
        fromRoll: 2.0,
        toRoll: 2.8,
        s: 0,
        e: Math.max(1, T_HENDRA2 - 5),
        drift: 0.008,
        shake: 0,
      };
    }
    if (frame < T_HENDRA_PUSH - 4) {
      // Forced apology toward Mas Dimas
      return {
        fromPos: [0.64, 1.42, 1.98] as [number, number, number],
        toPos: [0.72, 1.42, 1.78] as [number, number, number],
        fromTgt: [1.78, 1.22, -0.62] as [number, number, number],
        toTgt: [1.78, 1.24, -0.62] as [number, number, number],
        fromFov: 44,
        toFov: 42,
        fromRoll: 1.8,
        toRoll: 1.2,
        s: T_HENDRA2 - 4,
        e: Math.max(T_HENDRA2, T_HENDRA_PUSH - 5),
        drift: 0.005,
        shake: 0,
      };
    }
    if (frame < T_HENDRA_PUSH_END) {
      // Humiliating push: balanced 2-shot of Pak Hendra pointing at Raka! (Dutch tilt 3.0°)
      return {
        fromPos: [1.56, 1.44, 2.52] as [number, number, number],
        toPos: [1.62, 1.42, 2.3] as [number, number, number],
        fromTgt: [2.14, 1.24, -0.44] as [number, number, number],
        toTgt: [2.14, 1.26, -0.44] as [number, number, number],
        fromFov: 46,
        toFov: 43,
        fromRoll: 2.0,
        toRoll: 3.0,
        s: T_HENDRA_PUSH - 4,
        e: Math.max(T_HENDRA_PUSH, T_HENDRA_PUSH_END - 1),
        drift: 0.008,
        shake: 0,
      };
    }
    if (frame < T_RAKA1 - 4) {
      // Beat on Raka during Ep 3 memory echo + heartbeat
      return {
        fromPos: [1.74, 1.38, 1.54] as [number, number, number],
        toPos: [1.8, 1.38, 1.38] as [number, number, number],
        fromTgt: [2.58, 1.24, -0.22] as [number, number, number],
        toTgt: [2.58, 1.26, -0.22] as [number, number, number],
        fromFov: 40,
        toFov: 38,
        fromRoll: -1.6,
        toRoll: 0,
        s: T_HENDRA_PUSH_END,
        e: Math.max(T_HENDRA_PUSH_END + 1, T_RAKA1 - 5),
        drift: 0,
        shake: 0,
      };
    }
    if (frame < S3_EP04_SHOCK_CUT_FRAME) {
      // Dignified, rock-steady LEVEL tripod MCU on Raka speaking the truth (ears & shoulders clear!)
      return {
        fromPos: [1.72, 1.36, 1.64] as [number, number, number],
        toPos: [1.76, 1.36, 1.44] as [number, number, number],
        fromTgt: [2.58, 1.24, -0.22] as [number, number, number],
        toTgt: [2.58, 1.26, -0.22] as [number, number, number],
        fromFov: 41,
        toFov: 39,
        fromRoll: 0,
        toRoll: 0,
        s: T_RAKA1 - 4,
        e: Math.max(T_RAKA1, S3_EP04_SHOCK_CUT_FRAME - 1),
        drift: 0,
        shake: 0,
      };
    }
    if (frame < S3_EP04_GLANCE_FRAME) {
      // Vertigo dolly-zoom + 3.6° Dutch angle on completely frozen sweating Pak Hendra!
      return {
        fromPos: [1.74, 1.42, 1.54] as [number, number, number],
        toPos: [1.76, 1.4, 1.86] as [number, number, number],
        fromTgt: [1.78, 1.26, -0.62] as [number, number, number],
        toTgt: [1.78, 1.28, -0.62] as [number, number, number],
        fromFov: 42,
        toFov: 32,
        fromRoll: 0,
        toRoll: 3.6,
        s: S3_EP04_SHOCK_CUT_FRAME,
        e: S3_EP04_GLANCE_FRAME - 1,
        drift: 0.008,
        shake: frame < S3_EP04_SHOCK_CUT_FRAME + 14 ? 0.012 : 0,
      };
    }
    // Crisp "Case Closed" level 2-shot glance on Mas Dimas & Ijal (shoulders clear, shoes cropped cleanly out)
    return {
      fromPos: [-0.04, 1.34, 2.02] as [number, number, number],
      toPos: [-0.08, 1.32, 1.88] as [number, number, number],
      fromTgt: [-0.42, 1.38, -1.34] as [number, number, number],
      toTgt: [-0.42, 1.4, -1.34] as [number, number, number],
      fromFov: 46,
      toFov: 44,
      fromRoll: 0,
      toRoll: 0,
      s: S3_EP04_GLANCE_FRAME,
      e: S3_EP04_ENDCARD_FRAME,
      drift: 0,
      shake: 0,
    };
  })();

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={1.08}
      camera={{ position: shot.fromPos, fov: shot.fromFov }}
    >
      <CinematicCameraRig
        fromPosition={shot.fromPos}
        toPosition={shot.toPos}
        fromTarget={shot.fromTgt}
        toTarget={shot.toTgt}
        fromFov={shot.fromFov}
        toFov={shot.toFov}
        fromRollDeg={shot.fromRoll}
        toRollDeg={shot.toRoll}
        startFrame={shot.s}
        endFrame={shot.e}
        handheldDrift={shot.drift}
        shakeAmount={shot.shake}
      />

      <ThreePointLighting3D
        mood="morning_bright"
        keyPosition={[-2.4, 4.4, 3.6]}
        rimPosition={[2.2, 3.4, -1.8]}
      />
      <ambientLight intensity={0.28} color="#fff7eb" />

      <MeetingRoomSet
        preset="modern_bright"
        season3Quality
        showResignationLetter={false}
        doorOpenAngle={0.12}
      />

      <OfficeRollingChair3D
        position={[-0.86, 0, -1.42]}
        rotation={[0, 0.24, 0]}
        seatColor="#334155"
        backColor="#5c7d78"
      />
      <OfficeRollingChair3D
        position={[0.02, 0, -1.42]}
        rotation={[0, 0.12, 0]}
        seatColor="#334155"
        backColor="#5c7d78"
      />

      <MasDimasCharacter3D
        position={[-0.86, 0.1, -1.34]}
        rotation={[0, isGlanceBeat ? 0.56 : 0.42, 0]}
        expression="professional"
        pose="sitting_idle"
        leftArmOverride={{ shoulder: [-0.62, -0.06, -0.14], elbowPitch: -0.92 }}
        rightArmOverride={{ shoulder: [-0.54, 0.06, 0.14], elbowPitch: -0.82 }}
        season3Quality
      />
      <IjalCharacter3D
        position={[0.02, 0.1, -1.34]}
        rotation={[0, isGlanceBeat ? -0.28 : 0.14, 0]}
        expression="neutral"
        pose="sitting_idle"
        headYaw={isGlanceBeat ? -0.26 : 0.18}
        showLanyard
        season3Quality
      />
      <PakHendraCharacter3D
        position={[1.78, 0, -0.62]}
        rotation={[0, hendraRotY, 0]}
        scale={1.04}
        expression={isShockBeat ? "shocked" : frame < T_HENDRA2 || frame >= T_HENDRA_PUSH - 4 ? "neutral" : "warm_smile"}
        pose={isShockBeat ? "idle" : frame < T_HENDRA2 || frame >= T_HENDRA_PUSH - 4 ? "pointing" : "persuasive"}
        sweating={isShockBeat || frame < T_HENDRA2 || frame >= T_HENDRA_PUSH - 4}
        sweatSide={hendraRotY > 0 ? -1 : 1}
        headYaw={hendraHeadYaw}
        isTalking={hendraTalking}
        mouthOpen={hendraMouth}
        mouthPreset={isShockBeat ? "shock_o" : undefined}
        season3Quality
      />
      <RakaCharacter3D
        position={[2.58, 0, -0.22]}
        rotation={[0, rakaRotY, 0]}
        scale={0.98}
        expression={isRakaStand ? "neutral" : "awkward"}
        pose={rakaTalking ? "talking" : "idle"}
        headPitch={isRakaStand ? -0.02 : 0.16}
        isTalking={rakaTalking}
        mouthOpen={rakaMouth}
        season3Quality
      />
    </StudioCanvas3D>
  );
};

export const Scene03RakaMeledakCliffhanger: React.FC = () => {
  const frame = useCurrentFrame();
  const flashActive = frame >= S3_EP04_FLASHBACK_START && frame <= S3_EP04_FLASHBACK_END;
  const flashAlpha = flashActive
    ? Math.min(
        interpolate(frame, [S3_EP04_FLASHBACK_START, S3_EP04_FLASHBACK_START + 3], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        interpolate(frame, [S3_EP04_FLASHBACK_END - 4, S3_EP04_FLASHBACK_END], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      )
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      {frame < S3_EP04_ENDCARD_FRAME && <Scene03World3D />}

      <Sequence from={SCENE.voDelayFrames} durationInFrames={SCENE.voDurationFrames + 10}>
        <Audio src={staticFile(SCENE.audioFile)} volume={1} />
      </Sequence>

      <Sequence from={Math.max(1, T_RAKA1 - 6)} durationInFrames={22}>
        <Audio
          src={staticFile("episodes/s3-ep04-hari-penentuan-tender/sfx/sfx_chair_scrape.wav")}
          volume={0.34}
        />
      </Sequence>
      <Sequence from={S3_EP04_FLASHBACK_START - 1} durationInFrames={28}>
        <Audio
          src={staticFile("episodes/s3-ep04-hari-penentuan-tender/sfx/sfx_heartbeat.wav")}
          volume={0.42}
        />
      </Sequence>
      <Sequence from={S3_EP04_FLASHBACK_START + 35} durationInFrames={28}>
        <Audio
          src={staticFile("episodes/s3-ep04-hari-penentuan-tender/sfx/sfx_heartbeat.wav")}
          volume={0.34}
        />
      </Sequence>
      <Sequence from={S3_EP04_FLASHBACK_START} durationInFrames={20}>
        <Audio
          src={staticFile("episodes/s3-ep04-hari-penentuan-tender/sfx/sfx_wa_incoming.wav")}
          volume={0.34}
        />
      </Sequence>
      <Sequence from={S3_EP04_SHOCK_CUT_FRAME} durationInFrames={46}>
        <Audio
          src={staticFile("episodes/s3-ep04-hari-penentuan-tender/sfx/sfx_bass_drop.wav")}
          volume={0.85}
        />
      </Sequence>

      {/* Readable ~2.57s Ep 3 WA memory echo right before Raka stops staying silent */}
      {flashActive && (
        <AbsoluteFill
          style={{
            backgroundColor: `rgba(2, 6, 23, ${0.58 * flashAlpha})`,
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-start",
            alignItems: "center",
            padding: "176px 64px 0 64px",
            opacity: flashAlpha,
            zIndex: 44,
          }}
        >
          <div
            style={{
              backgroundColor: "#2c1d27",
              border: "3px solid #f87171",
              borderLeft: "10px solid #ef4444",
              borderRadius: 20,
              padding: "22px 28px",
              maxWidth: 820,
              boxShadow: "0 18px 44px rgba(0, 0, 0, 0.72)",
            }}
          >
            <div
              style={{
                fontFamily: monoFont,
                fontSize: 22,
                fontWeight: 800,
                color: "#fda4af",
                letterSpacing: "0.08em",
                marginBottom: 10,
              }}
            >
              INGATAN MALAM TADI • EPS 3
            </div>
            <div
              style={{
                fontFamily: bodyFont,
                fontSize: 34,
                fontWeight: 800,
                color: "#f8fafc",
                lineHeight: 1.28,
              }}
            >
              &ldquo;Besok kalau ketahuan,{" "}
              <span style={{ color: "#fde047" }}>pasti gua lagi yang kena.</span>&rdquo;
            </div>
          </div>
        </AbsoluteFill>
      )}

      {frame < S3_EP04_ENDCARD_FRAME && (
        <Sequence from={SCENE.voDelayFrames}>
          <FloatingCaptions
            captions={SCENE.captions}
            showSpeakerLabel
            speakerColors={S3_EP04_SPEAKER_COLORS}
            emphasisWords={S3_EP04_EMPHASIS_WORDS}
            emphasisPhrases={S3_EP04_EMPHASIS_PHRASES}
            style={{
              bottom: 420,
              left: 60,
              right: 60,
              filter: "drop-shadow(0 6px 14px rgba(0, 0, 0, 0.88))",
            }}
          />
        </Sequence>
      )}

      {frame >= S3_EP04_ENDCARD_FRAME && (
        <Sequence
          from={S3_EP04_ENDCARD_FRAME}
          durationInFrames={Math.max(30, SCENE.durationInFrames - S3_EP04_ENDCARD_FRAME)}
        >
          <CliffhangerEndCard
            headline="BERSAMBUNG..."
            dayTag="LANJUT KE SEASON 3 • EPS 5 (FINALE)"
            accentColor="#ef4444"
            dayTagFontSize={29}
          />
        </Sequence>
      )}
    </AbsoluteFill>
  );
};
