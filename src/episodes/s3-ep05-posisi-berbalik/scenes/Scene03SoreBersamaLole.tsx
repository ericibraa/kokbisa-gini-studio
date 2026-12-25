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
import { QuoteCard } from "../../../shared/components/Season2Overlays";
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import { LoleCharacter3D } from "../../../shared/three/OfficeCharacters3D";
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import { OfficeExteriorStreetSet } from "../../../shared/three/sets/OfficeExteriorStreetSet3D";
import {
  getS3Ep05SceneTiming,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  S3_EP05_EMPHASIS_PHRASES,
  S3_EP05_EMPHASIS_WORDS,
  S3_EP05_SPEAKER_COLORS,
} from "../data";

const SCENE = getS3Ep05SceneTiming("s3_sore_bersama_lole");
const T_IJAL1 = SCENE.speakerTurns[1]?.startFrame ?? 140;
const T_LOLE2 = SCENE.speakerTurns[2]?.startFrame ?? 270;
const T_IJAL2 = SCENE.speakerTurns[3]?.startFrame ?? 450;
const T_NARATOR = SCENE.speakerTurns[4]?.startFrame ?? 540;
const T_NARATOR_END = SCENE.speakerTurns[4]?.endFrame ?? 740;
const END_F = SCENE.durationInFrames;

// QuoteCard holds cleanly ~3.6s after Narrator finishes!
export const S3_EP05_QUOTECARD_FRAME = Math.min(END_F - 90, T_NARATOR_END + 14);

// World coords computed on wideBench [1.45, 0, 1.25], rotationY=-0.18 (seat top y=0.478)
const LOLE_POS: [number, number, number] = [1.05, 0.08, 1.22];
const IJAL_POS: [number, number, number] = [1.84, 0.08, 1.36];

const Scene03World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const loleMouth = getSceneMouthOpen(SCENE, "Lole", frame);
  const ijalMouth = getSceneMouthOpen(SCENE, "Ijal", frame);
  const loleTalking = isSpeakerTurnActive(SCENE, "Lole", frame);
  const ijalTalking = isSpeakerTurnActive(SCENE, "Ijal", frame);

  const shot = (() => {
    if (frame < T_IJAL1 - 4) {
      // Cozy golden-hour MCU on Lole holding "BELUM DI-SPONSOR" coffee cup (ears & cup clear)
      return {
        fromPos: [0.84, 1.28, 3.24] as [number, number, number],
        toPos: [0.9, 1.26, 2.98] as [number, number, number],
        fromTgt: [1.05, 1.12, 1.22] as [number, number, number],
        toTgt: [1.05, 1.14, 1.22] as [number, number, number],
        fromFov: 42,
        toFov: 40,
        s: 0,
        e: Math.max(1, T_IJAL1 - 5),
      };
    }
    if (frame < T_LOLE2 - 4) {
      // Warm level MCU on Ijal sitting beside Lole (full "?" tuft & ears clear)
      return {
        fromPos: [1.96, 1.3, 3.36] as [number, number, number],
        toPos: [1.92, 1.28, 3.12] as [number, number, number],
        fromTgt: [1.84, 1.22, 1.36] as [number, number, number],
        toTgt: [1.84, 1.24, 1.36] as [number, number, number],
        fromFov: 43,
        toFov: 40,
        s: T_IJAL1 - 4,
        e: Math.max(T_IJAL1, T_LOLE2 - 5),
      };
    }
    if (frame < T_IJAL2 - 4) {
      // Relieved smiling MCU on Lole ("mulai kirim lamaran ke tiga tempat...")
      return {
        fromPos: [0.86, 1.26, 3.08] as [number, number, number],
        toPos: [0.92, 1.26, 2.86] as [number, number, number],
        fromTgt: [1.05, 1.12, 1.22] as [number, number, number],
        toTgt: [1.05, 1.14, 1.22] as [number, number, number],
        fromFov: 42,
        toFov: 39,
        s: T_LOLE2 - 4,
        e: Math.max(T_LOLE2, T_IJAL2 - 5),
      };
    }
    if (frame < T_NARATOR - 4) {
      // Warm proud 2-shot of best friends on bench at sunset
      return {
        fromPos: [1.34, 1.42, 4.18] as [number, number, number],
        toPos: [1.38, 1.4, 3.96] as [number, number, number],
        fromTgt: [1.44, 1.1, 1.28] as [number, number, number],
        toTgt: [1.44, 1.12, 1.28] as [number, number, number],
        fromFov: 44,
        toFov: 42,
        s: T_IJAL2 - 4,
        e: Math.max(T_IJAL2, T_NARATOR - 5),
      };
    }
    // Wide golden-hour pull-back under warm narrator VO closing Season 3
    return {
      fromPos: [1.36, 1.48, 4.46] as [number, number, number],
      toPos: [1.22, 1.66, 5.45] as [number, number, number],
      fromTgt: [1.44, 1.12, 1.28] as [number, number, number],
      toTgt: [1.44, 1.22, 1.28] as [number, number, number],
      fromFov: 44,
      toFov: 48,
      s: T_NARATOR - 4,
      e: S3_EP05_QUOTECARD_FRAME,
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
        fromRollDeg={0}
        toRollDeg={0}
        startFrame={shot.s}
        endFrame={shot.e}
      />

      <ThreePointLighting3D
        mood="sunset_orange"
        keyPosition={[-3.2, 4.6, 4.2]}
        rimPosition={[3.0, 3.6, -1.8]}
      />
      <ambientLight intensity={0.4} color="#ffedd5" />

      <OfficeExteriorStreetSet
        enhancedLook
        wideBench
        lightingPreset="sunset_orange"
        doorOpenProgress={0.18}
      />

      <LoleCharacter3D
        position={LOLE_POS}
        rotation={[0, 0.14, 0]}
        expression={frame >= T_LOLE2 ? "relaxed" : "relaxed"}
        pose="sitting_coffee"
        coffeeSleeveLabel="BELUM DI-SPONSOR"
        isTalking={loleTalking}
        mouthOpen={loleMouth}
        headYaw={frame < T_NARATOR ? 0.16 : 0.08}
        season3Quality
      />
      <IjalCharacter3D
        position={IJAL_POS}
        rotation={[0, -0.34, 0]}
        expression="proud"
        pose="sitting_idle"
        isTalking={ijalTalking}
        mouthOpen={ijalMouth}
        headYaw={frame < T_NARATOR ? -0.18 : -0.06}
        season3Quality
      />
    </StudioCanvas3D>
  );
};

export const Scene03SoreBersamaLole: React.FC = () => {
  const frame = useCurrentFrame();
  const quoteDur = Math.max(45, END_F - S3_EP05_QUOTECARD_FRAME);

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      {frame < S3_EP05_QUOTECARD_FRAME + 2 && <Scene03World3D />}

      <Sequence from={SCENE.voDelayFrames} durationInFrames={SCENE.voDurationFrames + 10}>
        <Audio src={staticFile(SCENE.audioFile)} volume={1} />
      </Sequence>

      <Sequence durationInFrames={S3_EP05_QUOTECARD_FRAME}>
        <Audio
          loop
          src={staticFile("episodes/s3-ep05-posisi-berbalik/sfx/sfx_outdoor_breeze_city.wav")}
          volume={0.12}
        />
      </Sequence>
      <Sequence durationInFrames={END_F}>
        <Audio
          loop
          src={staticFile("episodes/s3-ep05-posisi-berbalik/sfx/bgm_outro_warm.wav")}
          volume={0.16}
        />
      </Sequence>

      {frame < S3_EP05_QUOTECARD_FRAME && (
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
              filter: "drop-shadow(0 6px 14px rgba(0, 0, 0, 0.86))",
            }}
          />
        </Sequence>
      )}

      {frame >= S3_EP05_QUOTECARD_FRAME && (
        <Sequence from={S3_EP05_QUOTECARD_FRAME} durationInFrames={quoteDur}>
          <QuoteCard
            quote="Nggak usah buang tenaga buat ngebales. Pindah aja ke tempat yang kerjamu dianggap."
            subtext="CERITA IJAL — SEASON 3 • THE END."
            teaserText="Tunggu sebentar... jangan di-skip dulu"
            durationFrames={quoteDur}
          />
        </Sequence>
      )}
    </AbsoluteFill>
  );
};
