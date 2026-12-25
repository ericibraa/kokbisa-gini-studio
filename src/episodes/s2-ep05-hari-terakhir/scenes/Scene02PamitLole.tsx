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
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import { LoleCharacter3D } from "../../../shared/three/OfficeCharacters3D";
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

const SCENE = getS2Ep05SceneTiming("s2_pamit_lole");
const I1_START = SCENE.speakerTurns[1]?.startFrame ?? 87;
const L2_START = SCENE.speakerTurns[2]?.startFrame ?? 111;
const I2_START = SCENE.speakerTurns[3]?.startFrame ?? 202;
const I2_CUTAWAY = I2_START + 66;
const L3_START = SCENE.speakerTurns[4]?.startFrame ?? 310;

const Scene02World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const loleMouth = getSceneMouthOpen(SCENE, "Lole", frame);
  const ijalMouth = getSceneMouthOpen(SCENE, "Ijal", frame);
  const loleTalking = isSpeakerTurnActive(SCENE, "Lole", frame);
  const ijalTalking = isSpeakerTurnActive(SCENE, "Ijal", frame);

  // Ijal (with backpack) walks smoothly with distance-locked step phase along the office aisle
  const walkEnd = 36;
  const walkT = interpolate(frame, [0, walkEnd], [0, 1], {
    easing: Easing.linear,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const isWalking = frame < walkEnd;
  const walkPhase = isWalking ? Math.sin(walkT * Math.PI * 2) : 0;
  const walkVelocity = isWalking ? Math.cos(walkT * Math.PI * 2) : 0;
  const ijalBaseX = interpolate(walkT, [0, 1], [1.06, 0.32]);
  const ijalBaseZ = interpolate(walkT, [0, 1], [0.82, 0.56]);

  const chuckleNod = frame >= L3_START + 8 ? Math.sin((frame - L3_START) * 0.32) * 0.06 : 0;

  const shot = (() => {
    if (frame < I1_START - 2) {
      // Shot 1 (Ep 4 Corridor 2-Shot style): Slightly wider aisle framing so walking Ijal keeps full right-side clearance
      return {
        fromPos: [0.14, 1.52, 3.48] as [number, number, number],
        toPos: [-0.06, 1.48, 3.12] as [number, number, number],
        fromTgt: [-0.06, 1.16, 0.5] as [number, number, number],
        toTgt: [-0.14, 1.16, 0.46] as [number, number, number],
        s: 0,
        e: Math.max(1, I1_START - 3),
        drift: 0.008,
      };
    }
    if (frame < L2_START - 2) {
      // Shot 2 (OTS over Lole's shoulder -> Ijal + sunny window depth): "Iya, Le."
      return {
        fromPos: [-1.18, 1.48, 1.94] as [number, number, number],
        toPos: [-1.06, 1.46, 1.82] as [number, number, number],
        fromTgt: [0.18, 1.16, 0.52] as [number, number, number],
        toTgt: [0.18, 1.16, 0.52] as [number, number, number],
        s: I1_START - 2,
        e: Math.max(I1_START, L2_START - 3),
        drift: 0.004,
      };
    }
    if (frame < I2_START - 2) {
      // Shot 3: Medium-Close 3/4 Lole with coffee cup & desk monitors ("Jangan lupa sama orang-orang kecil di sini ya.")
      return {
        fromPos: [0.32, 1.44, 2.24] as [number, number, number],
        toPos: [0.18, 1.42, 2.04] as [number, number, number],
        fromTgt: [-0.56, 1.14, 0.42] as [number, number, number],
        toTgt: [-0.56, 1.14, 0.42] as [number, number, number],
        s: L2_START - 2,
        e: Math.max(L2_START, I2_START - 3),
        drift: 0.005,
      };
    }
    if (frame < L3_START - 2) {
      if (frame < I2_CUTAWAY) {
        // Shot 4: Hero Medium-Close Push-In Ijal ("Lu mah nggak kecil. Cuma belum berani...")
        return {
          fromPos: [-0.46, 1.42, 2.24] as [number, number, number],
          toPos: [-0.34, 1.4, 1.96] as [number, number, number],
          fromTgt: [0.3, 1.14, 0.56] as [number, number, number],
          toTgt: [0.3, 1.14, 0.56] as [number, number, number],
          s: I2_START - 2,
          e: I2_CUTAWAY - 1,
          drift: 0.005,
        };
      }
      // Shot 5: Front-left reaction angle on Lole — keeps Ijal's glasses off Lole and avoids left wall edge
      return {
        fromPos: [-0.18, 1.44, 2.24] as [number, number, number],
        toPos: [-0.26, 1.42, 2.08] as [number, number, number],
        fromTgt: [-0.64, 1.16, 0.42] as [number, number, number],
        toTgt: [-0.64, 1.16, 0.42] as [number, number, number],
        s: I2_CUTAWAY,
        e: Math.max(I2_CUTAWAY + 2, L3_START - 3),
        drift: 0.005,
      };
    }
    // Shot 6: Warm Closing Medium 2-Shot with Lole toasting his coffee cup cleanly (zero vanishing cup!)
    return {
      fromPos: [-0.18, 1.48, 2.74] as [number, number, number],
      toPos: [-0.22, 1.5, 2.98] as [number, number, number],
      fromTgt: [-0.18, 1.16, 0.48] as [number, number, number],
      toTgt: [-0.18, 1.16, 0.48] as [number, number, number],
      s: L3_START - 2,
      e: Math.max(L3_START + 20, SCENE.durationInFrames),
      drift: 0.006,
    };
  })();

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={1.06}
      camera={{ position: [0.16, 1.5, 3.22], fov: 46 }}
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
        keyPosition={[2.4, 5.2, 3.8]}
        rimPosition={[-2.2, 3.8, -2.0]}
      />
      <directionalLight position={[1.2, 3.2, 3.0]} intensity={0.46} color="#fef3c7" />

      <OfficeDeskSet
        mood="warm_bright"
        overtimeLevel={0}
        loleChairPosition={[-1.12, 0, -0.04]}
        loleChairRotationY={0.45}
        ijalChairPosition={[0.92, 0, 0.08]}
        ijalChairRotationY={-0.35}
      />

      {/* Lole in office aisle holding his paper coffee cup (toasting playfully in parting beat) */}
      <LoleCharacter3D
        position={[-0.68, 0, 0.42]}
        rotation={[0, 0.85, 0]}
        pose="holding_coffee"
        holdingCup
        gesture={frame >= L3_START ? "toast_coffee" : "default"}
        expression={frame >= I2_CUTAWAY ? "relaxed" : "flat"}
        isTalking={loleTalking}
        mouthPreset={loleTalking ? "open_talk" : frame >= I2_CUTAWAY ? "smile" : "neutral"}
        mouthOpen={loleMouth}
        headPitch={chuckleNod}
        headYaw={0.16}
      />

      {/* Ijal carrying backpack, walking smoothly & grounded across office aisle */}
      <IjalCharacter3D
        position={[ijalBaseX, 0, ijalBaseZ]}
        rotation={[0, -0.92, 0]}
        pose={isWalking ? "walking" : ijalTalking ? "talking" : "idle"}
        walkPhaseOverride={walkPhase}
        walkVelocityOverride={walkVelocity}
        expression="proud"
        isTalking={ijalTalking}
        mouthPreset={ijalTalking ? "open_talk" : "smile"}
        mouthOpen={ijalMouth}
        headPitch={chuckleNod * 0.85}
        headYaw={-0.16}
        carryBackpack
        showLanyard
        season2Quality
      />
    </StudioCanvas3D>
  );
};

export const Scene02PamitLole: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      <Scene02World3D />

      {SCENE.audioFile ? (
        <Audio from={SCENE.voDelayFrames} src={staticFile(SCENE.audioFile)} volume={1.0} />
      ) : null}

      <Sequence from={2} durationInFrames={32}>
        <Audio src={staticFile("episodes/s2-ep05-hari-terakhir/sfx/sfx_footsteps_calm.wav")} volume={0.32} />
      </Sequence>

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
