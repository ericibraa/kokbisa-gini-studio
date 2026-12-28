import { useCurrentFrame } from "remotion";
import { PakHendraCharacter3D } from "../../../shared/three/OfficeCharacters3D";
import { ShotCamera } from "../../../shared/three/universe/ShotCamera";
import { RoundedBoxMesh } from "../../../shared/three/StudioBase3D";

// The formal preset has a solid rear wall. Dress it with the closed meeting door.
export function Entrance({
  cover,
  duration,
}: {
  cover: boolean;
  duration: number;
}) {
  const frame = useCurrentFrame();
  const grip =
    Math.sin(Math.min(1, frame / 32) * Math.PI) ** 2 +
    0.92 * Math.sin((Math.max(0, frame - duration + 48) / 48) * Math.PI) ** 2;
  return (
    <>
      <ShotCamera
        duration={duration}
        shots={
          cover
            ? [
                {
                  start: 0,
                  framing: "medium",
                  target: [1.38, 1.5, -2.16],
                  from: [0.06, 0.04, 2.88],
                  fov: 39,
                },
              ]
            : [
                {
                  start: 0,
                  framing: "medium",
                  target: [1.38, 1.32, -2.16],
                  from: [0.22, 0.06, 2.22],
                  to: [0.18, 0.04, 2.12],
                },
                {
                  start: 65,
                  framing: "closeUp",
                  target: [1.38, 0.86, -1.79],
                  from: [0.28, 0.22, 0.74],
                },
                {
                  start: 83,
                  framing: "closeUp",
                  target: [1.38, 1.43, -2.16],
                  from: [0.12, 0.03, 1.92],
                  to: [0.08, 0.02, 1.78],
                },
              ]
        }
      />
      <group position={[1.85, 0, -3.03]}>
        <RoundedBoxMesh
          args={[1.22, 2.36, 0.08]}
          position={[0, 1.18, 0]}
          color="#273346"
          radius={0.02}
        />
        <RoundedBoxMesh
          args={[1.12, 2.29, 0.05]}
          position={[0, 1.145, 0.065]}
          color="#946445"
          radius={0.01}
        />
        <RoundedBoxMesh
          args={[0.68, 0.76, 0.02]}
          position={[0, 1.68, 0.099]}
          color="#b6d5dd"
          radius={0.015}
        />
        <RoundedBoxMesh
          args={[0.21, 0.04, 0.09]}
          position={[0.35, 1.06, 0.14]}
          color="#e4bc76"
          radius={0.015}
        />
      </group>
      <PakHendraCharacter3D
        season3Quality
        rotation={[0, cover ? 0.02 : 0.06, 0]}
        position={[1.38, 0, -2.16]}
        expression={cover ? "shocked" : "neutral"}
        mouthPreset={cover ? "shock_o" : undefined}
        sweating
        headPitch={cover ? 0.02 : 0.05}
        headYaw={cover ? 0.02 : frame > 100 ? -0.19 : 0.08}
        flatBlink
        carryingPapers
        leftArmOverride={{
          shoulder: [-0.58, 0.24, -0.08],
          elbowPitch: -0.96,
          elbowRoll: 0.12 + 0.065 * grip,
          handOpen: 0.58 - 0.58 * grip,
        }}
        rightArmOverride={{
          shoulder: [-0.58, -0.24, 0.08],
          elbowPitch: -0.96,
          elbowRoll: -0.12 - 0.065 * grip,
          handOpen: 0.58 - 0.58 * grip,
        }}
      />
    </>
  );
}
