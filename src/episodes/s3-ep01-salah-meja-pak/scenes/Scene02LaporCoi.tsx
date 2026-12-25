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
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import { MasDimasCharacter3D } from "../../../shared/three/OfficeCharacters3D";
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import { OfficeDeskSet } from "../../../shared/three/sets/OfficeDeskSet3D";
import {
  getS3Ep01SceneTiming,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  S3_EP01_EMPHASIS_PHRASES,
  S3_EP01_EMPHASIS_WORDS,
  S3_EP01_SPEAKER_COLORS,
} from "../data";

const SCENE = getS3Ep01SceneTiming("s2_lapor_coi");
const T_DIMAS1 = SCENE.speakerTurns[1]?.startFrame ?? 160;
const T_IJAL2 = SCENE.speakerTurns[2]?.startFrame ?? 220;
const T_DIMAS2 = SCENE.speakerTurns[3]?.startFrame ?? 420;
const END_F = SCENE.durationInFrames;

const Scene02World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const ijalMouth = getSceneMouthOpen(SCENE, "Ijal", frame);
  const dimasMouth = getSceneMouthOpen(SCENE, "Mas Dimas", frame);
  const ijalTalking = isSpeakerTurnActive(SCENE, "Ijal", frame);
  const dimasTalking = isSpeakerTurnActive(SCENE, "Mas Dimas", frame);

  // Wide, relaxed corridor spacing (x=±0.50 -> 1.00m apart so hands NEVER touch; clean single CUs with zero neighbor peeking):
  const shot = (() => {
    if (frame < T_DIMAS1 - 4) {
      // Crisp 2-shot establishing sunlit open-space PT Nusantara (both full figures comfortably framed)
      return {
        fromPos: [0.0, 1.4, 4.18] as [number, number, number],
        toPos: [0.0, 1.38, 3.98] as [number, number, number],
        fromTgt: [0.0, 1.16, 0.38] as [number, number, number],
        toTgt: [0.0, 1.18, 0.38] as [number, number, number],
        fromFov: 48,
        toFov: 47,
        s: 0,
        e: Math.max(1, T_DIMAS1 - 5),
      };
    }
    if (frame < T_IJAL2 - 4) {
      // Clean CloseUp on warm understanding Mas Dimas (Ijal completely offscreen right!)
      return {
        fromPos: [0.12, 1.38, 2.58] as [number, number, number],
        toPos: [0.04, 1.36, 2.34] as [number, number, number],
        fromTgt: [-0.5, 1.2, 0.38] as [number, number, number],
        toTgt: [-0.5, 1.22, 0.38] as [number, number, number],
        fromFov: 40,
        toFov: 38,
        s: T_DIMAS1 - 4,
        e: Math.max(T_DIMAS1, T_IJAL2 - 5),
      };
    }
    if (frame < T_DIMAS2 - 4) {
      // Clean CloseUp on honest composed Ijal (Mas Dimas completely offscreen left!)
      return {
        fromPos: [-0.12, 1.38, 2.58] as [number, number, number],
        toPos: [-0.04, 1.36, 2.34] as [number, number, number],
        fromTgt: [0.5, 1.2, 0.38] as [number, number, number],
        toTgt: [0.5, 1.22, 0.38] as [number, number, number],
        fromFov: 40,
        toFov: 38,
        s: T_IJAL2 - 4,
        e: Math.max(T_IJAL2, T_DIMAS2 - 5),
      };
    }
    // Slight low-angle respectful CloseUp on Mas Dimas lowering voice ("kayak ada yang ganjil")
    return {
      fromPos: [0.08, 1.24, 2.48] as [number, number, number],
      toPos: [0.02, 1.26, 2.24] as [number, number, number],
      fromTgt: [-0.5, 1.2, 0.38] as [number, number, number],
      toTgt: [-0.5, 1.22, 0.38] as [number, number, number],
      fromFov: 40,
      toFov: 38,
      s: T_DIMAS2 - 4,
      e: END_F,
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
        mood="morning_bright"
        keyPosition={[-2.4, 4.2, 3.4]}
        rimPosition={[2.0, 3.2, -1.8]}
      />
      <ambientLight intensity={0.28} color="#fff7eb" />

      <OfficeDeskSet
        officeVariant="nusantara"
        mood="morning_bright"
        overtimeLevel={0}
        loleChairPosition={[-1.08, 0, -0.02]}
        ijalChairPosition={[0.98, 0, -0.02]}
      />

      <MasDimasCharacter3D
        position={[-0.5, 0, 0.38]}
        rotation={[0, 0.56, 0]}
        expression={frame >= T_DIMAS2 ? "stressed" : dimasTalking ? "warm" : "professional"}
        pose="idle"
        isTalking={dimasTalking}
        mouthOpen={dimasMouth}
        headYaw={frame >= T_DIMAS2 ? 0.08 : 0}
        season3Quality
      />
      <IjalCharacter3D
        position={[0.5, 0, 0.38]}
        rotation={[0, -0.56, 0]}
        expression={ijalTalking ? "neutral" : frame >= T_DIMAS2 ? "curious" : "proud"}
        pose="idle"
        isTalking={ijalTalking}
        mouthOpen={ijalMouth}
        showLanyard
        season3Quality
      />
    </StudioCanvas3D>
  );
};

export const Scene02LaporCoi: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#e2e8f0" }}>
      <Scene02World3D />

      <Sequence from={SCENE.voDelayFrames} durationInFrames={SCENE.voDurationFrames + 10}>
        <Audio src={staticFile(SCENE.audioFile)} volume={1} />
      </Sequence>

      <Sequence durationInFrames={42}>
        <Audio src={staticFile("episodes/s3-ep01-salah-meja-pak/sfx/sfx_footsteps_calm.wav")} volume={0.28} />
      </Sequence>

      <Sequence from={SCENE.voDelayFrames}>
        <FloatingCaptions
          captions={SCENE.captions}
          showSpeakerLabel
          speakerColors={S3_EP01_SPEAKER_COLORS}
          emphasisWords={S3_EP01_EMPHASIS_WORDS}
          emphasisPhrases={S3_EP01_EMPHASIS_PHRASES}
          style={{ bottom: 420, left: 80, right: 140 }}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
