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
import { monoFont } from "../../../shared/lib/fonts";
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

const SCENE = getS3Ep04SceneTiming("s2_tiga_pertanyaan");
const T_IJAL1 = SCENE.speakerTurns[0]?.startFrame ?? 10;
const T_HENDRA1 = SCENE.speakerTurns[1]?.startFrame ?? 178;
const T_IJAL2 = SCENE.speakerTurns[2]?.startFrame ?? 274;
const T_HENDRA_GAS = SCENE.speakerTurns[3]?.startFrame ?? 527;
const T_DIMAS_DEF = SCENE.speakerTurns[4]?.startFrame ?? 720;
const T_HENDRA2 = SCENE.speakerTurns[5]?.startFrame ?? 920;
const T_DIMAS = SCENE.speakerTurns[6]?.startFrame ?? 1020;
const T_RAKA_PEEK = Math.max(T_DIMAS + 40, (SCENE.speakerTurns[6]?.endFrame ?? 1280) - 52);
const END_F = SCENE.durationInFrames;

const Scene02World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const ijalMouth = getSceneMouthOpen(SCENE, "Ijal", frame);
  const hendraMouth = getSceneMouthOpen(SCENE, "Pak Hendra", frame);
  const dimasMouth = getSceneMouthOpen(SCENE, "Mas Dimas", frame);

  const ijalTalking = isSpeakerTurnActive(SCENE, "Ijal", frame);
  const hendraTalking = isSpeakerTurnActive(SCENE, "Pak Hendra", frame);
  const dimasTalking = isSpeakerTurnActive(SCENE, "Mas Dimas", frame);

  // Rapid 2–3s pattern interrupts: calm level shots for Nusantara vs escalating Dutch tilt on Pak Hendra
  const shot = (() => {
    if (frame < T_HENDRA1 - 4) {
      // Q1: level composed MCU on Ijal
      return {
        fromPos: [0.68, 1.26, 0.96] as [number, number, number],
        toPos: [0.58, 1.26, 0.72] as [number, number, number],
        fromTgt: [0.02, 1.2, -1.34] as [number, number, number],
        toTgt: [0.02, 1.22, -1.34] as [number, number, number],
        fromFov: 40,
        toFov: 38,
        fromRoll: 0,
        toRoll: 0,
        s: 0,
        e: Math.max(1, T_HENDRA1 - 5),
        drift: 0,
      };
    }
    if (frame < T_IJAL2 - 4) {
      // Evading Q1: Pak Hendra tight Dutch tilt 1.6°
      return {
        fromPos: [1.08, 1.4, 1.42] as [number, number, number],
        toPos: [1.14, 1.4, 1.24] as [number, number, number],
        fromTgt: [1.78, 1.24, -0.62] as [number, number, number],
        toTgt: [1.78, 1.26, -0.62] as [number, number, number],
        fromFov: 40,
        toFov: 38,
        fromRoll: 1.2,
        toRoll: 1.8,
        s: T_HENDRA1 - 4,
        e: Math.max(T_HENDRA1, T_IJAL2 - 5),
        drift: 0.006,
      };
    }
    if (frame < T_HENDRA_GAS - 4) {
      // Q2: level steady MCU on Ijal asking about 24h support team
      return {
        fromPos: [0.62, 1.26, 0.92] as [number, number, number],
        toPos: [0.52, 1.26, 0.66] as [number, number, number],
        fromTgt: [0.02, 1.2, -1.34] as [number, number, number],
        toTgt: [0.02, 1.22, -1.34] as [number, number, number],
        fromFov: 40,
        toFov: 37,
        fromRoll: 0,
        toRoll: 0,
        s: T_IJAL2 - 4,
        e: Math.max(T_IJAL2, T_HENDRA_GAS - 5),
        drift: 0,
      };
    }
    if (frame < T_DIMAS_DEF - 4) {
      // Gaslight jab: Pak Hendra pulling rank, Dutch tilt 2.5°!
      return {
        fromPos: [1.06, 1.4, 1.38] as [number, number, number],
        toPos: [1.14, 1.38, 1.16] as [number, number, number],
        fromTgt: [1.78, 1.24, -0.62] as [number, number, number],
        toTgt: [1.78, 1.26, -0.62] as [number, number, number],
        fromFov: 40,
        toFov: 37,
        fromRoll: 1.8,
        toRoll: 2.5,
        s: T_HENDRA_GAS - 4,
        e: Math.max(T_HENDRA_GAS, T_DIMAS_DEF - 5),
        drift: 0.008,
      };
    }
    if (frame < T_HENDRA2 - 4) {
      // Green-flag lead! Level rock-steady MCU on Mas Dimas defending Ijal with SOP
      return {
        fromPos: [-0.14, 1.22, 1.14] as [number, number, number],
        toPos: [-0.22, 1.22, 0.84] as [number, number, number],
        fromTgt: [-0.86, 1.2, -1.34] as [number, number, number],
        toTgt: [-0.86, 1.22, -1.34] as [number, number, number],
        fromFov: 40,
        toFov: 37,
        fromRoll: 0,
        toRoll: 0,
        s: T_DIMAS_DEF - 4,
        e: Math.max(T_DIMAS_DEF, T_HENDRA2 - 5),
        drift: 0,
      };
    }
    if (frame < T_DIMAS - 4) {
      // Defensive Q2: Pak Hendra Dutch tilt 2.6° + sweating start!
      return {
        fromPos: [1.12, 1.4, 1.32] as [number, number, number],
        toPos: [1.18, 1.38, 1.12] as [number, number, number],
        fromTgt: [1.78, 1.25, -0.62] as [number, number, number],
        toTgt: [1.78, 1.26, -0.62] as [number, number, number],
        fromFov: 39,
        toFov: 37,
        fromRoll: 2.0,
        toRoll: 2.6,
        s: T_HENDRA2 - 4,
        e: Math.max(T_HENDRA2, T_DIMAS - 5),
        drift: 0.008,
      };
    }
    if (frame < T_RAKA_PEEK) {
      // Q3 checkmate: low-angle sharp level MCU on Mas Dimas
      return {
        fromPos: [-0.14, 1.2, 1.08] as [number, number, number],
        toPos: [-0.24, 1.22, 0.78] as [number, number, number],
        fromTgt: [-0.86, 1.2, -1.34] as [number, number, number],
        toTgt: [-0.86, 1.22, -1.34] as [number, number, number],
        fromFov: 40,
        toFov: 37,
        fromRoll: 0,
        toRoll: 0,
        s: T_DIMAS - 4,
        e: Math.max(T_DIMAS, T_RAKA_PEEK - 1),
        drift: 0,
      };
    }
    // Tense cut to Raka when Mas Dimas asks "Boleh dibuka lampirannya, Mas Raka?"
    return {
      fromPos: [1.72, 1.38, 1.46] as [number, number, number],
      toPos: [1.78, 1.36, 1.24] as [number, number, number],
      fromTgt: [2.58, 1.22, -0.22] as [number, number, number],
      toTgt: [2.58, 1.24, -0.22] as [number, number, number],
      fromFov: 40,
      toFov: 37,
      fromRoll: -1.4,
      toRoll: -1.8,
      s: T_RAKA_PEEK,
      e: END_F,
      drift: 0.006,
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
        rotation={[0, 0.42, 0]}
        expression={dimasTalking ? "stressed" : "professional"}
        pose={dimasTalking ? "talking" : "sitting_idle"}
        leftArmOverride={{ shoulder: [-0.62, -0.06, -0.14], elbowPitch: -0.92 }}
        rightArmOverride={dimasTalking ? undefined : { shoulder: [-0.54, 0.06, 0.14], elbowPitch: -0.82 }}
        isTalking={dimasTalking}
        mouthOpen={dimasMouth}
        season3Quality
      />
      <IjalCharacter3D
        position={[0.02, 0.1, -1.34]}
        rotation={[0, 0.14, 0]}
        expression={ijalTalking ? "neutral" : "curious"}
        pose="sitting_idle"
        isTalking={ijalTalking}
        mouthOpen={ijalMouth}
        headYaw={0.18}
        showLanyard
        season3Quality
      />
      <PakHendraCharacter3D
        position={[1.78, 0, -0.62]}
        rotation={[0, -0.56, 0]}
        scale={1.04}
        expression={frame >= T_HENDRA2 ? "neutral" : "warm_smile"}
        pose={hendraTalking ? "persuasive" : "idle"}
        sweating={frame >= T_HENDRA_GAS - 4}
        isTalking={hendraTalking}
        mouthOpen={hendraMouth}
        season3Quality
      />
      <RakaCharacter3D
        position={[2.58, 0, -0.22]}
        rotation={[0, -0.62, 0]}
        scale={0.98}
        expression={frame >= T_RAKA_PEEK ? "shocked" : "awkward"}
        pose="idle"
        headPitch={frame >= T_RAKA_PEEK ? 0.06 : 0.14}
        season3Quality
      />
    </StudioCanvas3D>
  );
};

export const Scene02TigaPertanyaan: React.FC = () => {
  const frame = useCurrentFrame();
  const qNum = frame >= T_DIMAS - 4 ? 3 : frame >= T_IJAL2 - 4 ? 2 : 1;
  const qLabel =
    qNum === 1 ? "PERIODE DATA" : qNum === 2 ? "TIM SUPPORT 24 JAM" : "BUKTI LOG AKTUAL";
  const qColor = qNum === 3 ? "#dc2626" : "#f59e0b";
  const qPop = interpolate(
    frame - (qNum === 3 ? T_DIMAS - 4 : qNum === 2 ? T_IJAL2 - 4 : 0),
    [0, 8],
    [0.88, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#e2e8f0" }}>
      <Scene02World3D />

      <Sequence from={SCENE.voDelayFrames} durationInFrames={SCENE.voDurationFrames + 10}>
        <Audio src={staticFile(SCENE.audioFile)} volume={1} />
      </Sequence>

      <Sequence from={Math.max(1, T_IJAL1)} durationInFrames={18}>
        <Audio
          src={staticFile("episodes/s3-ep04-hari-penentuan-tender/sfx/sfx_paper_slide.wav")}
          volume={0.34}
        />
      </Sequence>
      <Sequence from={Math.max(1, T_IJAL2 - 4)} durationInFrames={18}>
        <Audio
          src={staticFile("episodes/s3-ep04-hari-penentuan-tender/sfx/sfx_ui_pop.wav")}
          volume={0.32}
        />
      </Sequence>
      <Sequence from={Math.max(1, T_DIMAS - 4)} durationInFrames={22}>
        <Audio
          src={staticFile("episodes/s3-ep04-hari-penentuan-tender/sfx/sfx_ui_pop.wav")}
          volume={0.44}
        />
      </Sequence>

      {/* Retention Step Counter Pill (enlarged, high contrast, top-left clear of TV text behind Mas Dimas) */}
      <div
        style={{
          position: "absolute",
          top: 152,
          left: 54,
          display: "inline-flex",
          alignItems: "center",
          gap: 14,
          backgroundColor: "rgba(15, 23, 42, 0.96)",
          border: `3.5px solid ${qColor}`,
          borderRadius: 999,
          padding: "11px 26px",
          transform: `scale(${qPop})`,
          boxShadow: "0 12px 32px rgba(0, 0, 0, 0.58)",
          zIndex: 42,
        }}
      >
        <span
          style={{
            backgroundColor: qColor,
            color: "#ffffff",
            fontFamily: monoFont,
            fontSize: 24,
            fontWeight: 900,
            padding: "5px 14px",
            borderRadius: 999,
          }}
        >
          {qNum} / 3
        </span>
        <span
          style={{
            fontFamily: monoFont,
            fontSize: 23,
            fontWeight: 800,
            color: "#f8fafc",
            letterSpacing: "0.06em",
          }}
        >
          {qLabel}
        </span>
      </div>

      <Sequence from={SCENE.voDelayFrames}>
        <FloatingCaptions
          captions={SCENE.captions}
          showSpeakerLabel
          hiddenSpeakers={frame >= T_RAKA_PEEK ? ["Narator", "Mas Dimas"] : ["Narator"]}
          speakerColors={S3_EP04_SPEAKER_COLORS}
          emphasisWords={S3_EP04_EMPHASIS_WORDS}
          emphasisPhrases={S3_EP04_EMPHASIS_PHRASES}
          style={{
            bottom: 420,
            left: 60,
            right: 60,
            filter: "drop-shadow(0 6px 14px rgba(0, 0, 0, 0.86))",
          }}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
