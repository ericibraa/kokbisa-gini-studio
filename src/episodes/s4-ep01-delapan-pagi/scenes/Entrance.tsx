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
                  framing: "ots",
                  target: [1.75, 1.42, -2.48],
                  from: [-0.15, 0.06, 1.82],
                },
              ]
            : [
                {
                  start: 0,
                  framing: "closeUp",
                  target: [1.56, 0.82, -2.53],
                  from: [0.43, 0.27, -0.31],
                  to: [0.37, 0.22, -0.27],
                  drift: 0.001,
                },
                {
                  start: duration - 51,
                  framing: "closeUp",
                  target: [1.53, 0.85, -2.54],
                  from: [0.12, 0.32, -0.31],
                  to: [0.1, 0.29, -0.28],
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
        rotation={[0, Math.PI, 0]}
        position={[1.38, 0, -2.16]}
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
