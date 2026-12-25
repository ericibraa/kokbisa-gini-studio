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
import { HookBannerOverlay } from "../../../shared/components/Season2Overlays";
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import { RakaCharacter3D } from "../../../shared/three/OfficeCharacters3D";
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import { OfficeDeskSet } from "../../../shared/three/sets/OfficeDeskSet3D";
import {
  getS2Ep05SceneTiming,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  S2_EP05_EMPHASIS_PHRASES,
  S2_EP05_EMPHASIS_WORDS,
  S2_EP05_SPEAKER_COLORS,
} from "../data";

const SCENE = getS2Ep05SceneTiming("s1_momen_jujur_raka");
const R1_START = SCENE.speakerTurns[0]?.startFrame ?? 15;
const I1_START = SCENE.speakerTurns[1]?.startFrame ?? 32;
const R2_START = SCENE.speakerTurns[2]?.startFrame ?? 54;
const R2_END = SCENE.speakerTurns[2]?.endFrame ?? 161;
const I2_START = SCENE.speakerTurns[3]?.startFrame ?? 173;
const I2_CUTAWAY_START = I2_START + 68;
const R3_START = SCENE.speakerTurns[4]?.startFrame ?? 304;
const I3_START = SCENE.speakerTurns[5]?.startFrame ?? 366;
const I3_END = SCENE.speakerTurns[5]?.endFrame ?? 491;

const Scene01World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const rakaMouth = getSceneMouthOpen(SCENE, "Raka", frame);
  const ijalMouth = getSceneMouthOpen(SCENE, "Ijal", frame);
  const rakaTalking = isSpeakerTurnActive(SCENE, "Raka", frame);
  const ijalTalking = isSpeakerTurnActive(SCENE, "Ijal", frame);

  // Raka starts fully inside frame & steps naturally beside Ijal's cubicle without left-edge crop
  const walkEnd = Math.max(18, R1_START + 6);
  const walkT = interpolate(frame, [0, walkEnd], [0, 1], {
    easing: Easing.linear,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const isWalking = frame < walkEnd;
  const rakaWalkPhase = isWalking ? Math.sin(walkT * Math.PI * 2) : 0;
  const rakaWalkVelocity = isWalking ? Math.cos(walkT * Math.PI * 2) : 0;
  const rakaX = interpolate(walkT, [0, 1], [-0.64, -0.2]);
  const rakaZ = interpolate(walkT, [0, 1], [0.52, 0.26]);
  const rakaRotY = interpolate(walkT, [0, 1], [1.08, 1.24]);

  // Ijal closes laptop smoothly, then pivots chair & head directly toward Raka for natural eye contact
  const laptopCloseT = interpolate(frame, [0, 16], [0.15, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ijalTurnYaw = interpolate(frame, [8, 28], [-2.1, -1.04], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ijalHeadYaw = interpolate(frame, [12, 30], [0, -0.32], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const shot = (() => {
    if (frame < I1_START - 2) {
      // Shot 1 (Ep 4 Hook cadence): Shifted wider left so Raka's full head & shoulder show cleanly from frame 0
      return {
        fromPos: [-0.88, 1.62, 3.55] as [number, number, number],
        toPos: [-0.68, 1.58, 3.25] as [number, number, number],
        fromTgt: [-0.04, 1.36, 0.16] as [number, number, number],
        toTgt: [0.12, 1.34, 0.16] as [number, number, number],
        s: 0,
        e: Math.max(1, I1_START - 3),
        drift: 0.006,
      };
    }
    if (frame < R2_START - 2) {
      // Shot 2 (OTS behind Raka's left shoulder -> Ijal): "Kenapa, Rak?"
      return {
        fromPos: [-0.48, 1.44, 1.96] as [number, number, number],
        toPos: [-0.36, 1.42, 1.84] as [number, number, number],
        fromTgt: [0.62, 1.16, 0.14] as [number, number, number],
        toTgt: [0.62, 1.16, 0.14] as [number, number, number],
        s: I1_START - 2,
        e: Math.max(I1_START, R2_START - 3),
        drift: 0.004,
      };
    }
    if (frame < R2_END + 1) {
      // Shot 3: Medium-Close 3/4 Raka confession (clean lanyard/subtitle clearance & headroom below hook banner)
      return {
        fromPos: [0.62, 1.46, 2.18] as [number, number, number],
        toPos: [0.48, 1.44, 1.96] as [number, number, number],
        fromTgt: [-0.12, 1.14, 0.24] as [number, number, number],
        toTgt: [-0.12, 1.14, 0.24] as [number, number, number],
        s: R2_START - 2,
        e: Math.max(R2_START, R2_END),
        drift: 0.005,
      };
    }
    if (frame < I2_CUTAWAY_START) {
      // Shot 4: Seamless single Dolly-In capturing "aha" surprise melting into warm smile & "Sama-sama, Rak..." (NO jump-cut!)
      return {
        fromPos: [-0.22, 1.44, 2.22] as [number, number, number],
        toPos: [-0.02, 1.38, 1.88] as [number, number, number],
        fromTgt: [0.72, 1.14, 0.14] as [number, number, number],
        toTgt: [0.72, 1.14, 0.14] as [number, number, number],
        s: R2_END + 1,
        e: I2_CUTAWAY_START - 1,
        drift: 0.005,
      };
    }
    if (frame < R3_START - 2) {
      // Shot 5 (Cutaway ~2.0s): Opposite OTS past Ijal looking cleanly at Raka without right-edge eye slice
      return {
        fromPos: [1.38, 1.5, 1.56] as [number, number, number],
        toPos: [1.22, 1.48, 1.44] as [number, number, number],
        fromTgt: [-0.08, 1.16, 0.24] as [number, number, number],
        toTgt: [-0.08, 1.16, 0.24] as [number, number, number],
        s: I2_CUTAWAY_START,
        e: Math.max(I2_CUTAWAY_START + 2, R3_START - 3),
        drift: 0.005,
      };
    }
    if (frame < I3_START - 2) {
      // Shot 6: Front-angled Medium-Close Raka scratching head ("Masih banyak yang harus gua pelajari sih.")
      return {
        fromPos: [0.28, 1.44, 2.12] as [number, number, number],
        toPos: [0.2, 1.42, 1.94] as [number, number, number],
        fromTgt: [-0.14, 1.14, 0.26] as [number, number, number],
        toTgt: [-0.14, 1.14, 0.26] as [number, number, number],
        s: R3_START - 2,
        e: Math.max(R3_START, I3_START - 3),
        drift: 0.004,
      };
    }
    if (frame < I3_END + 4) {
      // Shot 7: Right-angled Hero Medium-Close Ijal + slow dolly-in ("Ya belajar...")
      return {
        fromPos: [0.46, 1.42, 2.08] as [number, number, number],
        toPos: [0.36, 1.4, 1.88] as [number, number, number],
        fromTgt: [0.74, 1.14, 0.14] as [number, number, number],
        toTgt: [0.74, 1.14, 0.14] as [number, number, number],
        s: I3_START - 2,
        e: I3_END + 3,
        drift: 0.005,
      };
    }
    // Shot 8: Closing Warm Medium 2-Shot (clean side margins on Raka's left & Ijal's right)
    return {
      fromPos: [0.22, 1.48, 3.08] as [number, number, number],
      toPos: [0.18, 1.5, 3.28] as [number, number, number],
      fromTgt: [0.24, 1.18, 0.2] as [number, number, number],
      toTgt: [0.24, 1.18, 0.2] as [number, number, number],
      s: I3_END + 4,
      e: Math.max(I3_END + 16, SCENE.durationInFrames),
      drift: 0.005,
    };
  })();

  const ijalPostR2Beat = frame >= R2_END + 2 && frame < I2_START;
  const rakaListenNod =
    frame >= I2_CUTAWAY_START && frame < R3_START
      ? Math.sin(((frame - I2_CUTAWAY_START) / 40) * Math.PI) * 0.08
      : frame >= I3_END + 6
        ? Math.sin((frame - I3_END) * 0.24) * 0.08
        : 0;

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={1.06}
      camera={{ position: [-0.92, 1.62, 3.24], fov: 46 }}
    >
      <CinematicCameraRig
        fromPosition={shot.fromPos}
        toPosition={shot.toPos}
        fromTarget={shot.fromTgt}
        toTarget={shot.toTgt}
        startFrame={shot.s}
        endFrame={shot.e}
        easing="easeOut"
        handheldDrift={shot.drift}
      />

      <ThreePointLighting3D
        mood="warm_bright"
        keyPosition={[2.6, 5.2, 3.8]}
        rimPosition={[-2.0, 3.6, -2.0]}
      />
      <directionalLight position={[1.4, 3.4, 3.0]} intensity={0.48} color="#fef3c7" />

      <OfficeDeskSet
        mood="warm_bright"
        overtimeLevel={0}
        showRakaLaptop
        rakaLaptopClose={laptopCloseT}
        loleChairPosition={[-1.48, 0, 0.12]}
        loleChairRotationY={Math.PI - 0.18}
        ijalChairPosition={[0.76, 0, 0.14]}
        ijalChairRotationY={ijalTurnYaw}
      />

      {/* Raka sincere & awkward, looking toward Ijal */}
      <RakaCharacter3D
        position={[rakaX, 0, rakaZ]}
        rotation={[0, rakaRotY, 0]}
        pose={
          isWalking
            ? "walking"
            : frame >= R3_START && frame < I3_START
              ? "scratching_head"
              : rakaTalking
                ? "talking"
                : "idle"
        }
        walkPhaseOverride={rakaWalkPhase}
        walkVelocityOverride={rakaWalkVelocity}
        expression={frame >= I3_END + 4 ? "friendly" : "awkward"}
        isTalking={rakaTalking}
        mouthPreset={rakaTalking ? "open_talk" : frame >= I3_END + 4 ? "smile" : "neutral"}
        mouthOpen={rakaMouth}
        headPitch={0.04 + rakaListenNod}
        headYaw={0.18}
      />

      {/* Ijal shutting down laptop then turning directly toward Raka */}
      <IjalCharacter3D
        position={[0.76, 0.08, 0.14]}
        rotation={[0, ijalTurnYaw, 0]}
        pose={frame < 16 ? "sitting_typing" : "sitting_idle"}
        expression={ijalPostR2Beat ? "aha" : frame >= I2_START ? "proud" : "neutral"}
        isTalking={ijalTalking}
        mouthPreset={
          ijalTalking
            ? "open_talk"
            : frame >= R2_END + 6 || frame >= I1_START
              ? "smile"
              : "neutral"
        }
        mouthOpen={ijalMouth}
        headYaw={ijalHeadYaw}
        eyeGaze={[-0.12, 0.02]}
        showLanyard
        season2Quality
      />
    </StudioCanvas3D>
  );
};

export const Scene01MomenRaka: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      <Scene01World3D />

      {/* Subtle opening bass/tension sting at frame 0 (matching Ep 4 rev2 cadence) */}
      <Audio
        src={staticFile("episodes/s2-ep05-hari-terakhir/sfx/sfx_hook_tension_sting.wav")}
        volume={(f) => (f <= 14 ? 0.22 : f <= 28 ? 0.22 * (1 - (f - 14) / 14) : 0)}
      />

      {SCENE.audioFile ? (
        <Audio from={SCENE.voDelayFrames} src={staticFile(SCENE.audioFile)} volume={1.0} />
      ) : null}

      <Sequence from={2} durationInFrames={32}>
        <Audio src={staticFile("episodes/s2-ep05-hari-terakhir/sfx/sfx_footsteps_calm.wav")} volume={0.32} />
      </Sequence>

      <HookBannerOverlay
        text="Hari ke-30 resign: si Senior Lead akhirnya ngomong jujur..."
        endFrame={105}
        top={235}
        fontSize={34}
        maxWidth={760}
      />

      <FloatingCaptions
        captions={SCENE.captions}
        from={SCENE.voDelayFrames}
        showSpeakerLabel
        speakerColors={S2_EP05_SPEAKER_COLORS}
        emphasisWords={S2_EP05_EMPHASIS_WORDS}
        emphasisPhrases={S2_EP05_EMPHASIS_PHRASES}
        style={{ bottom: 440, left: 80, right: 140 }}
      />
    </AbsoluteFill>
  );
};
