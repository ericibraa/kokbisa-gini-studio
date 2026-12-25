import React, { useMemo } from "react";
import * as THREE from "three";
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
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import { OfficeExteriorStreetSet } from "../../../shared/three/sets/OfficeExteriorStreetSet3D";
import { KAR05_POST_CREDIT_FRAMES } from "../data";
import { PostCreditCreditOverlay } from "../Part5Overlays";

// Total = 210f (7.0s): 0-58 push door & step out, 58-82 breathe & turn, 82-136 stroll to bench, 136-162 sit comfortably onto bench, 162-210 look skyward relieved & smiling
const PAUSE_BREATHE_START = 58;
const RESUME_WALK_START = 82;
const WALK_TO_BENCH_END = 136;
const SIT_START = 138;
const SIT_END = 162;
const SIGH_CUE_FRAME = 164; // deep peaceful exhale smile right after sitting back and gazing upward at sky

const PostCreditWorld3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const softShadowTex = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const g = ctx.createRadialGradient(64, 64, 8, 64, 64, 62);
      g.addColorStop(0, "rgba(15, 23, 42, 0.34)");
      g.addColorStop(0.55, "rgba(15, 23, 42, 0.14)");
      g.addColorStop(1, "rgba(15, 23, 42, 0.0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 128, 128);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  // Lobby glass doors swing smoothly outward as Ijal pushes through, settling slightly open
  const doorOpenProgress =
    frame < 32
      ? interpolate(frame, [0, 24], [0.08, 0.94], {
          easing: Easing.out(Easing.cubic),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : interpolate(frame, [32, 82], [0.94, 0.25], {
          easing: Easing.out(Easing.cubic),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  // Segment 1 (0..58f): 3 grounded steps stepping out lobby door onto sidewalk
  const walkOutT = interpolate(frame, [0, PAUSE_BREATHE_START], [0, 1], {
    easing: Easing.inOut(Easing.sin),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Segment 2 (82..136f): 4 grounded steps strolling directly in front of the wooden street bench
  const walkToBenchT = interpolate(frame, [RESUME_WALK_START, WALK_TO_BENCH_END], [0, 1], {
    easing: Easing.inOut(Easing.sin),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Segment 3 (138..162f): Smooth turn & sit comfortably onto the front seat of bench ([1.27, 0.155, 1.40], heading -0.18 rad)
  const sitProgress = interpolate(frame, [SIT_START, SIT_END], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const ijalX =
    frame < RESUME_WALK_START
      ? interpolate(walkOutT, [0, 1], [-0.38, -0.14])
      : frame < SIT_START
        ? interpolate(walkToBenchT, [0, 1], [-0.14, 1.22])
        : interpolate(sitProgress, [0, 1], [1.22, 1.27]);
  const ijalY = interpolate(sitProgress, [0, 1], [0, 0.155]);
  const ijalZ =
    frame < RESUME_WALK_START
      ? interpolate(walkOutT, [0, 1], [-1.6, 0.1])
      : frame < SIT_START
        ? interpolate(walkToBenchT, [0, 1], [0.1, 1.66])
        : interpolate(sitProgress, [0, 1], [1.66, 1.4]);

  // Turn smoothly to align body heading BEFORE each walk segment, then rotate neatly to face forward when sitting (-0.18)
  const ijalRotY =
    frame < SIT_START - 4
      ? interpolate(frame, [62, 82], [0.14, 0.68], {
          easing: Easing.inOut(Easing.cubic),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : interpolate(frame, [SIT_START - 4, SIT_START + 16], [0.68, -0.18], {
          easing: Easing.inOut(Easing.cubic),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  // Stride phase locked directly to path progress (integer half-steps ensure both feet plant cleanly at starts/stops)
  const isSeg1 = frame > 0 && frame < PAUSE_BREATHE_START;
  const isSeg2 = frame > RESUME_WALK_START && frame < WALK_TO_BENCH_END;
  const stepAngle = isSeg1
    ? walkOutT * Math.PI * 3
    : isSeg2
      ? walkToBenchT * Math.PI * 4
      : 0;
  const walkPhase = isSeg1 || isSeg2 ? Math.sin(stepAngle) : 0;
  const walkVelocity = isSeg1 || isSeg2 ? Math.cos(stepAngle) : 0;

  // Brief skyward glance on pause, followed by a deep peaceful skyward gaze & serene relief once seated on bench
  const pauseBreathPitch =
    frame >= PAUSE_BREATHE_START && frame < RESUME_WALK_START
      ? -Math.sin(
          interpolate(frame, [PAUSE_BREATHE_START, RESUME_WALK_START], [0, Math.PI], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        ) * 0.18
      : 0;
  const seatedSkyGazePitch = interpolate(frame, [SIT_END - 4, SIT_END + 18], [0, -0.34], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const seatedTorsoRelax = interpolate(frame, [SIT_END - 4, SIT_END + 18], [0, -0.05], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const seatedHeadYaw = interpolate(frame, [SIT_END - 2, SIT_END + 20], [0, 0.14], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const ijalPose =
    frame < 24
      ? "push_door"
      : isSeg1 || isSeg2
        ? "walking"
        : "idle";

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      camera={{ position: [-1.25, 1.76, 1.85], fov: 46 }}
    >
      {/* Sweeping exterior tracking shot moving cleanly from lobby doorway to serene 3/4 bench hero frame */}
      <CinematicCameraRig
        fromPosition={[-1.25, 1.76, 1.85]}
        toPosition={[0.26, 1.36, 3.78]}
        fromTarget={[-0.22, 1.12, -0.58]}
        toTarget={[1.28, 0.96, 1.22]}
        startFrame={0}
        endFrame={SIT_END + 18}
        easing="easeInOut"
      />

      <ThreePointLighting3D
        mood="outdoor_daylight"
        keyPosition={[4.2, 6.4, 3.8]}
        rimPosition={[-2.4, 4.2, -3.5]}
      />
      <directionalLight position={[3.0, 4.2, 2.5]} intensity={0.42} color="#fef3c7" />

      <OfficeExteriorStreetSet doorOpenProgress={doorOpenProgress} />

      {/* Feathered soft ground contact AO shadow tracking Ijal's feet cleanly onto pavement */}
      <mesh
        position={[ijalX, 0.004, frame >= SIT_START ? ijalZ + 0.12 * sitProgress : ijalZ]}
        rotation={[-Math.PI / 2, 0, -ijalRotY]}
        scale={[1.05, 1.25 + Math.abs(walkPhase) * 0.35, 1]}
        receiveShadow={false}
      >
        <planeGeometry args={[0.64, 0.64]} />
        <meshBasicMaterial map={softShadowTex} transparent depthWrite={false} />
      </mesh>

      <IjalCharacter3D
        position={[ijalX, ijalY, ijalZ]}
        rotation={[0, ijalRotY, 0]}
        expression="proud"
        pose={ijalPose}
        sitProgress={sitProgress}
        walkPhaseOverride={walkPhase}
        walkVelocityOverride={walkVelocity}
        torsoPitch={seatedTorsoRelax}
        headPitch={pauseBreathPitch + seatedSkyGazePitch}
        headYaw={seatedHeadYaw}
        mouthPreset="smile"
        carryBackpack
      />
    </StudioCanvas3D>
  );
};

export const PostCreditExitScene: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#cce7ff" }}>
      <PostCreditWorld3D />

      {/* Diegetic outdoor foley ONLY — 0% music after hard cut from QuoteEndCard */}
      <Audio
        name="SFX Lobby Glass Door Push"
        from={0}
        src={staticFile("episodes/kar05-ijal-bersuara/sfx/sfx_glass_door_push.wav")}
        volume={0.72}
      />

      <Sequence durationInFrames={KAR05_POST_CREDIT_FRAMES}>
        <Audio
          name="SFX Outdoor Breeze & City Ambience"
          loop
          src={staticFile("episodes/kar05-ijal-bersuara/sfx/sfx_outdoor_breeze_city.wav")}
          volume={(f) =>
            interpolate(f, [0, 10, KAR05_POST_CREDIT_FRAMES - 14, KAR05_POST_CREDIT_FRAMES], [0, 0.24, 0.24, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      </Sequence>

      <Sequence from={4} durationInFrames={WALK_TO_BENCH_END}>
        <Audio
          name="SFX Paving Footsteps"
          src={staticFile("episodes/kar05-ijal-bersuara/sfx/sfx_footsteps_paving.wav")}
          volume={(f) =>
            interpolate(f, [0, 4, WALK_TO_BENCH_END - 14, WALK_TO_BENCH_END - 4], [0, 0.62, 0.62, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      </Sequence>

      <Audio
        name="SFX Relief Breath"
        from={SIGH_CUE_FRAME}
        src={staticFile("episodes/kar05-ijal-bersuara/sfx/sfx_sigh_relief.wav")}
        volume={0.5}
      />

      <PostCreditCreditOverlay teaserAppearFrame={164} />
    </AbsoluteFill>
  );
};
