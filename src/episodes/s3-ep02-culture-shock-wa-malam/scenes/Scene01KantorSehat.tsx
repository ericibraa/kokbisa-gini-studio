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
import { ClockHUD } from "../../../shared/components/Season2Overlays";
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import { MasDimasCharacter3D } from "../../../shared/three/OfficeCharacters3D";
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import { OfficeDeskSet } from "../../../shared/three/sets/OfficeDeskSet3D";
import {
  getS3Ep02SceneTiming,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  S3_EP02_EMPHASIS_PHRASES,
  S3_EP02_EMPHASIS_WORDS,
  S3_EP02_SPEAKER_COLORS,
} from "../data";

const SCENE = getS3Ep02SceneTiming("s1_kantor_sehat_jam_5");
const T_DIMAS1 = SCENE.speakerTurns[1]?.startFrame ?? 170;
const T_IJAL1 = SCENE.speakerTurns[2]?.startFrame ?? 260;
const T_DIMAS2 = SCENE.speakerTurns[3]?.startFrame ?? 470;
const T_IJAL2 = SCENE.speakerTurns[4]?.startFrame ?? 610;
const T_DIMAS3 = SCENE.speakerTurns[5]?.startFrame ?? 680;
const T_IJAL3 = SCENE.speakerTurns[6]?.startFrame ?? 840;
const END_F = SCENE.durationInFrames;

const Scene01World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const dimasMouth = getSceneMouthOpen(SCENE, "Mas Dimas", frame);
  const ijalMouth = getSceneMouthOpen(SCENE, "Ijal", frame);
  const dimasTalking = isSpeakerTurnActive(SCENE, "Mas Dimas", frame);
  const ijalTalking = isSpeakerTurnActive(SCENE, "Ijal", frame);

  const dimasPresent = frame >= T_DIMAS1 - 8 && frame < T_IJAL3 - 8;
  // Walk Mas Dimas smoothly out to the left after saying "Makasih ya"
  const dimasExitT = interpolate(frame, [T_DIMAS3 + 115, T_IJAL3 - 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dimasX = interpolate(dimasExitT, [0, 1], [-0.48, -1.68]);

  // Smooth, warm, level PT Nusantara framing (roll=0°), tight CUs with zero neighbor peeking
  const shot = (() => {
    if (frame < T_DIMAS1 - 4) {
      // Frame 0 Hook: tight MCU on hesitant Ijal with clear headroom below ClockHUD & hook headline
      return {
        fromPos: [0.28, 1.4, 2.52] as [number, number, number],
        toPos: [0.36, 1.38, 2.28] as [number, number, number],
        fromTgt: [0.75, 1.34, 0.14] as [number, number, number],
        toTgt: [0.75, 1.34, 0.14] as [number, number, number],
        fromFov: 42,
        toFov: 40,
        s: 0,
        e: Math.max(1, T_DIMAS1 - 5),
      };
    }
    if (frame < T_IJAL1 - 4) {
      // Clean MCU on relaxed Mas Dimas heading home right on time (Ijal offscreen right!)
      return {
        fromPos: [0.04, 1.38, 2.52] as [number, number, number],
        toPos: [-0.02, 1.36, 2.28] as [number, number, number],
        fromTgt: [-0.48, 1.2, 0.56] as [number, number, number],
        toTgt: [-0.48, 1.22, 0.56] as [number, number, number],
        fromFov: 40,
        toFov: 38,
        s: T_DIMAS1 - 4,
        e: Math.max(T_DIMAS1, T_IJAL1 - 5),
      };
    }
    if (frame < T_DIMAS2 - 4) {
      // Tight MCU on startled eager-to-please Ijal ("siap standby kok")
      return {
        fromPos: [0.32, 1.36, 2.08] as [number, number, number],
        toPos: [0.38, 1.34, 1.86] as [number, number, number],
        fromTgt: [0.75, 1.18, 0.14] as [number, number, number],
        toTgt: [0.75, 1.2, 0.14] as [number, number, number],
        fromFov: 40,
        toFov: 38,
        s: T_IJAL1 - 4,
        e: Math.max(T_IJAL1, T_DIMAS2 - 5),
      };
    }
    if (frame < T_IJAL2 - 4) {
      // Clean MCU on amused healthy manager Mas Dimas
      return {
        fromPos: [-0.06, 1.36, 2.48] as [number, number, number],
        toPos: [-0.12, 1.36, 2.24] as [number, number, number],
        fromTgt: [-0.48, 1.2, 0.56] as [number, number, number],
        toTgt: [-0.48, 1.22, 0.56] as [number, number, number],
        fromFov: 40,
        toFov: 38,
        s: T_DIMAS2 - 4,
        e: Math.max(T_DIMAS2, T_IJAL2 - 5),
      };
    }
    if (frame < T_DIMAS3 - 4) {
      // Tight CU on blinking disbelieving Ijal ("beneran aman nih, Mas?")
      return {
        fromPos: [0.36, 1.34, 1.92] as [number, number, number],
        toPos: [0.44, 1.34, 1.72] as [number, number, number],
        fromTgt: [0.75, 1.2, 0.14] as [number, number, number],
        toTgt: [0.75, 1.22, 0.14] as [number, number, number],
        fromFov: 38,
        toFov: 36,
        s: T_IJAL2 - 4,
        e: Math.max(T_IJAL2, T_DIMAS3 - 5),
      };
    }
    if (frame < T_IJAL3 - 4) {
      // Warm sunlit 2-shot showing healthy distance & sincere praise (both outer ears safe inside frame!)
      return {
        fromPos: [0.14, 1.46, 4.38] as [number, number, number],
        toPos: [0.14, 1.44, 4.18] as [number, number, number],
        fromTgt: [0.14, 1.18, 0.35] as [number, number, number],
        toTgt: [0.14, 1.18, 0.35] as [number, number, number],
        fromFov: 50,
        toFov: 49,
        s: T_DIMAS3 - 4,
        e: Math.max(T_DIMAS3, T_IJAL3 - 5),
      };
    }
    // Solo warm sunset CU on relieved smiling Ijal ("Dipuji nggak pakai kata tapi...")
    return {
      fromPos: [0.38, 1.34, 1.9] as [number, number, number],
      toPos: [0.48, 1.32, 1.66] as [number, number, number],
      fromTgt: [0.75, 1.18, 0.14] as [number, number, number],
      toTgt: [0.75, 1.2, 0.14] as [number, number, number],
      fromFov: 38,
      toFov: 36,
      s: T_IJAL3 - 4,
      e: END_F,
    };
  })();

  const ijalYaw = dimasPresent ? -0.34 : -0.14;
  const ijalExpression =
    frame >= T_IJAL3
      ? "proud"
      : frame >= T_IJAL2 && frame < T_DIMAS3
        ? "shocked"
        : frame >= T_IJAL1 && frame < T_DIMAS2
          ? "curious"
          : "neutral";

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
        keyPosition={[-2.4, 4.2, 3.4]}
        rimPosition={[2.2, 3.4, -1.8]}
      />
      <ambientLight intensity={0.28} color="#fff1e6" />

      <OfficeDeskSet
        officeVariant="nusantara"
        mood="sunset_orange"
        overtimeLevel={0}
        loleChairPosition={[-1.12, 0, -0.02]}
        ijalChairPosition={[0.75, 0, 0.08]}
        ijalChairRotationY={-0.16}
      />

      {dimasPresent && (
        <MasDimasCharacter3D
          position={[dimasX, 0, 0.56]}
          rotation={[0, dimasExitT > 0.05 ? -0.95 : 0.52, 0]}
          expression={frame >= T_DIMAS3 ? "warm" : "warm"}
          pose="idle"
          isTalking={dimasTalking}
          mouthOpen={dimasMouth}
          season3Quality
        />
      )}

      <IjalCharacter3D
        position={[0.75, 0.08, 0.14]}
        rotation={[0, ijalYaw, 0]}
        pose={frame < T_DIMAS1 - 8 ? "sitting_typing" : "sitting_idle"}
        expression={ijalExpression}
        isTalking={frame >= T_IJAL3 ? false : ijalTalking}
        mouthPreset={frame >= T_IJAL3 ? "smile" : undefined}
        mouthOpen={frame >= T_IJAL3 ? 0 : ijalMouth}
        showLanyard
        season3Quality
      />
    </StudioCanvas3D>
  );
};

export const Scene01KantorSehat: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#e2e8f0" }}>
      <Scene01World3D />

      <Sequence from={SCENE.voDelayFrames} durationInFrames={SCENE.voDurationFrames + 10}>
        <Audio src={staticFile(SCENE.audioFile)} volume={1} />
      </Sequence>

      <Sequence durationInFrames={72}>
        <Audio src={staticFile("episodes/s3-ep02-culture-shock-wa-malam/sfx/sfx_clock_tick.wav")} volume={0.24} />
      </Sequence>
      <Sequence from={Math.max(1, T_DIMAS1 - 12)} durationInFrames={36}>
        <Audio src={staticFile("episodes/s3-ep02-culture-shock-wa-malam/sfx/sfx_footsteps_calm.wav")} volume={0.3} />
      </Sequence>
      <Sequence from={Math.max(1, T_IJAL3 + 30)} durationInFrames={54}>
        <Audio src={staticFile("episodes/s3-ep02-culture-shock-wa-malam/sfx/sfx_sigh_relief.wav")} volume={0.3} />
      </Sequence>

      {/* Frame 0 Hook (no S3HookHeadline since Scene 0 owns the opening hook!) */}
      <ClockHUD timeText="17:00" subLabel="JAM PULANG" accentColor="#2dd4bf" />

      <Sequence from={SCENE.voDelayFrames}>
        <FloatingCaptions
          captions={SCENE.captions}
          showSpeakerLabel
          speakerColors={S3_EP02_SPEAKER_COLORS}
          emphasisWords={S3_EP02_EMPHASIS_WORDS}
          emphasisPhrases={S3_EP02_EMPHASIS_PHRASES}
          style={{ bottom: 420, left: 80, right: 140 }}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
