import React from "react";
import { Audio } from "@remotion/media";
import { ThreeCanvas } from "@remotion/three";
import {
  Easing,
  Interactive,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { TopPillBadge } from "../../../shared/components/CreamExplainerCard";
import { FloatingCaptions } from "../../../shared/components/FloatingCaptions";
import {
  CameraRig,
  CozyLighting,
  CozyRoomBackdrop3D,
  PovArmHand3D,
  SteamPuffs3D,
} from "../../../shared/three/StudioBase3D";
import {
  BambooTube3D,
  FinishedPutuPlate3D,
} from "../props3D";
import { getEp01SceneTiming } from "../data";

const SCENE = getEp01SceneTiming("scene5");

const Scene5UnmoldAndServe3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const isBeatA = frame < 116;

  // Beat B camera pushes gently toward the halved putu with melting gula merah
  const camX = isBeatA
    ? -0.45
    : interpolate(frame, [116, 185, 285], [0.2, 0.32, 0.5], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
  const camY = isBeatA
    ? 2.28
    : interpolate(frame, [116, 185, 285], [2.15, 1.9, 1.65], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
  const camZ = isBeatA
    ? 4.95
    : interpolate(frame, [116, 185, 285], [4.2, 3.65, 3.15], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
  const target: [number, number, number] = isBeatA ? [0, 1.05, 0.1] : [0.12, 0.55, 0.12];

  // Beat A unmolding timings (f=62..106)
  const stickPushY = interpolate(frame, [62, 102], [2.62, 2.24], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const putuEjectY = interpolate(frame, [66, 104], [1.32, 0.56], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Beat B coconut sprinkle progress synced to f=123 "taburin kelapa parut"
  const coconutProgress = interpolate(frame, [120, 184], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <ThreeCanvas
      width={width}
      height={height}
      camera={{ position: [camX, camY, camZ], fov: 42 }}
      shadows
    >
      <CameraRig position={[camX, camY, camZ]} target={target} />
      <CozyLighting />
      <CozyRoomBackdrop3D />

      {isBeatA ? (
        <group>
          {/* Serving Plate & Banana Leaf Waiting Below */}
          <mesh position={[0, 0.17, 0.1]}>
            <cylinderGeometry args={[1.38, 1.15, 0.1, 40]} />
            <meshStandardMaterial color="#faf3e0" roughness={0.55} />
          </mesh>
          <mesh position={[0, 0.24, 0.1]} rotation={[0, 0.25, 0]}>
            <cylinderGeometry args={[1.18, 1.18, 0.03, 32]} />
            <meshStandardMaterial color="#3f8f29" roughness={0.75} />
          </mesh>

          {/* Bamboo Tube Held Above Plate */}
          <BambooTube3D position={[0, 1.62, 0.1]} fillProgress={0} scale={1.15} />

          {/* Kue Putu Sliding Out From Bamboo Bottom */}
          <group position={[0, putuEjectY, 0.1]}>
            <mesh>
              <cylinderGeometry args={[0.24, 0.25, 0.68, 28]} />
              <meshStandardMaterial color="#5ea84f" roughness={0.85} />
            </mesh>
            <mesh position={[0, 0.35, 0]}>
              <cylinderGeometry args={[0.09, 0.09, 0.03, 18]} />
              <meshStandardMaterial color="#7c2d12" roughness={0.45} />
            </mesh>
            <SteamPuffs3D origin={[0, 0.42, 0]} count={5} spread={0.22} speed={0.025} />
          </group>

          {/* POV Hand Pushing Wooden Stick Down Into Tube cleanly from right side */}
          <PovArmHand3D
            position={[0.12, stickPushY, 0.1]}
            rotation={[0, 0.08, 0]}
            holdingStick
          />
        </group>
      ) : (
        <FinishedPutuPlate3D
          position={[0, 0.14, 0.1]}
          coconutProgress={coconutProgress}
          showSteam
        />
      )}
    </ThreeCanvas>
  );
};

const Scene05MatangInner: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <>
      <div style={{ position: "absolute", inset: 0, backgroundColor: "#1a2f2e" }}>
        <Scene5UnmoldAndServe3D />
      </div>

      {frame < 62 && <TopPillBadge text="CUKUP 2 MENIT!" enterFrame={10} top={128} />}
      {frame >= 62 && frame < 118 && (
        <TopPillBadge text="DORONG DARI BAMBU!" enterFrame={62} top={128} bgColor="#a3e635" />
      )}
      {frame >= 118 && frame < 180 && (
        <TopPillBadge text="TABUR KELAPA PARUT" enterFrame={118} top={128} bgColor="#fef9c3" />
      )}
      {frame >= 180 && (
        <TopPillBadge text="GULA MERAHNYA LUMER!" enterFrame={180} top={128} bgColor="#fb923c" />
      )}

      <FloatingCaptions
        name="Scene 5 Captions"
        from={SCENE.voDelayFrames}
        captions={SCENE.captions}
        highlightColor="#fbbf24"
      />

      <Audio name="Pop Push" from={62} src={staticFile("shared/sfx/sfx-pop.wav")} volume={0.5} />
      <Audio name="Pop Unmold" from={98} src={staticFile("shared/sfx/sfx-pop.wav")} volume={0.58} />
      <Audio
        name="Coconut Sprinkle"
        from={122}
        src={staticFile("episodes/ep01-kue-putu/sfx/sfx-sprinkle.wav")}
        volume={0.62}
      />
      <Audio name="Pop Lumer" from={184} src={staticFile("shared/sfx/sfx-pop.wav")} volume={0.5} />
      <Audio
        name="Voiceover Scene 5"
        from={SCENE.voDelayFrames}
        src={staticFile(SCENE.audioFile)}
        volume={1}
      />
    </>
  );
};

export const Scene05Matang = Interactive.create({
  Component: Scene05MatangInner,
  layout: "absolute-fill",
});
