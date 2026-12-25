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
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import { MasDimasCharacter3D } from "../../../shared/three/OfficeCharacters3D";
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import { OfficeDeskSet } from "../../../shared/three/sets/OfficeDeskSet3D";
import {
  getS3Ep05SceneTiming,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  S3_EP05_EMPHASIS_PHRASES,
  S3_EP05_EMPHASIS_WORDS,
  S3_EP05_SPEAKER_COLORS,
} from "../data";

const SCENE = getS3Ep05SceneTiming("s2_nusantara_pagi");
const T_DIMAS1 = SCENE.speakerTurns[0]?.startFrame ?? 36;
const T_IJAL = SCENE.speakerTurns[1]?.startFrame ?? 150;
const T_DIMAS2 = SCENE.speakerTurns[2]?.startFrame ?? 240;
const END_F = SCENE.durationInFrames;

const TIMESKIP_END = Math.max(30, T_DIMAS1 - 2);

const Scene02World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const dimasMouth = getSceneMouthOpen(SCENE, "Mas Dimas", frame);
  const ijalMouth = getSceneMouthOpen(SCENE, "Ijal", frame);
  const dimasTalking = isSpeakerTurnActive(SCENE, "Mas Dimas", frame);
  const ijalTalking = isSpeakerTurnActive(SCENE, "Ijal", frame);

  // Sunny, rock-steady level framing across healthy PT Nusantara open-space office
  const shot = (() => {
    if (frame < T_IJAL - 4) {
      return {
        fromPos: [0.02, 1.36, 2.74] as [number, number, number],
        toPos: [-0.04, 1.34, 2.52] as [number, number, number],
        fromTgt: [-0.48, 1.2, 0.56] as [number, number, number],
        toTgt: [-0.48, 1.22, 0.56] as [number, number, number],
        fromFov: 42,
        toFov: 40,
        s: 0,
        e: Math.max(1, T_IJAL - 5),
      };
    }
    if (frame < T_DIMAS2 - 4) {
      return {
        fromPos: [0.32, 1.36, 2.02] as [number, number, number],
        toPos: [0.4, 1.34, 1.8] as [number, number, number],
        fromTgt: [0.75, 1.18, 0.14] as [number, number, number],
        toTgt: [0.75, 1.2, 0.14] as [number, number, number],
        fromFov: 39,
        toFov: 37,
        s: T_IJAL - 4,
        e: Math.max(T_IJAL, T_DIMAS2 - 5),
      };
    }
    // Warm sunlit 2-shot ("Jam lima nanti jangan lupa pulang.")
    return {
      fromPos: [0.14, 1.46, 4.38] as [number, number, number],
      toPos: [0.14, 1.44, 4.16] as [number, number, number],
      fromTgt: [0.14, 1.18, 0.35] as [number, number, number],
      toTgt: [0.14, 1.18, 0.35] as [number, number, number],
      fromFov: 50,
      toFov: 48,
      s: T_DIMAS2 - 4,
      e: END_F,
    };
  })();

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={1.1}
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
        mood="morning_bright"
        keyPosition={[-2.4, 4.4, 3.6]}
        rimPosition={[2.2, 3.4, -1.8]}
      />
      <ambientLight intensity={0.32} color="#fffbeb" />

      <OfficeDeskSet
        officeVariant="nusantara"
        mood="morning_bright"
        overtimeLevel={0}
        loleChairPosition={[-1.12, 0, -0.02]}
        ijalChairPosition={[0.75, 0, 0.08]}
        ijalChairRotationY={-0.16}
      />

      <MasDimasCharacter3D
        position={[-0.48, 0, 0.56]}
        rotation={[0, 0.52, 0]}
        expression="warm"
        pose="idle"
        isTalking={dimasTalking}
        mouthOpen={dimasMouth}
        season3Quality
      />
      <IjalCharacter3D
        position={[0.75, 0.08, 0.14]}
        rotation={[0, -0.32, 0]}
        pose="sitting_idle"
        expression="proud"
        isTalking={ijalTalking}
        mouthOpen={ijalMouth}
        showLanyard
        season3Quality
      />
    </StudioCanvas3D>
  );
};

export const Scene02NusantaraPagi: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: "#e2e8f0" }}>
      {frame >= TIMESKIP_END - 2 && <Scene02World3D />}

      <Sequence from={SCENE.voDelayFrames} durationInFrames={SCENE.voDurationFrames + 10}>
        <Audio src={staticFile(SCENE.audioFile)} volume={1} />
      </Sequence>

      <Sequence durationInFrames={20}>
        <Audio
          src={staticFile("episodes/s3-ep05-posisi-berbalik/sfx/sfx_ui_pop.wav")}
          volume={0.36}
        />
      </Sequence>
      <Sequence from={TIMESKIP_END} durationInFrames={Math.max(30, END_F - TIMESKIP_END)}>
        <Audio
          loop
          src={staticFile("episodes/s3-ep05-posisi-berbalik/sfx/bgm_morning_optimistic.wav")}
          volume={0.14}
        />
      </Sequence>

      {frame < TIMESKIP_END && (
        <Sequence durationInFrames={TIMESKIP_END}>
          <TimeSkipCard
            title="1 MINGGU KEMUDIAN"
            subtitle="PT NUSANTARA • PAGI HARI"
            accentColor="#2dd4bf"
            subtitleFontSize={24}
          />
        </Sequence>
      )}

      {frame >= TIMESKIP_END && (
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
              filter: "drop-shadow(0 6px 14px rgba(0, 0, 0, 0.84))",
            }}
          />
        </Sequence>
      )}
    </AbsoluteFill>
  );
};
