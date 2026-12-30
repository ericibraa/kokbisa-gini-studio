import { RoundedBoxMesh as Box } from "../../shared/three/StudioBase3D";
import { Phone } from "../s4-ep02-catatan-tambahan/Items";
import type { Point } from "../../shared/three/universe/ShotCamera";
export function Document({ paper, pen }: { paper: number; pen: number }) {
  return (
    <>
      <group position={[0.235, 0.782, paper]}>
        <Box args={[0.298, 0.008, 0.39]} radius={0.003} color="#fff4db" />
        <Box
          args={[0.19, 0.002, 0.019]}
          position={[0, 0.005, 0.141]}
          radius={0.001}
          color="#152742"
        />
        {Array.from({ length: 7 }, (_, i) => (
          <Box
            key={i}
            args={[i === 6 ? 0.105 : 0.238, 0.002, 0.004]}
            position={[i === 6 ? 0.066 : 0, 0.005, 0.096 - i * 0.017]}
            radius={0.001}
            color="#53677d"
          />
        ))}
        <Box
          args={[0.097, 0.002, 0.003]}
          position={[0.064, 0.005, -0.141]}
          radius={0.001}
          color="#29384d"
        />
      </group>
      <group
        position={[0.251, pen < paper - 0.195 ? 0.791 : 0.8, pen]}
        rotation={[0, 0, Math.PI / 2]}
      >
        <mesh>
          <cylinderGeometry args={[0.012, 0.012, 0.209, 22]} />
          <meshStandardMaterial color="#183767" />
        </mesh>
        {[-0.088, 0.053, 0.098].map((y) => (
          <mesh key={y} position={[0, y, 0]}>
            <cylinderGeometry args={[0.013, 0.013, 0.014, 20]} />
            <meshStandardMaterial color="#ffc164" />
          </mesh>
        ))}
        <mesh position={[0, 0.12, 0]}>
          <coneGeometry args={[0.012, 0.031, 18]} />
          <meshStandardMaterial color="#dfb772" />
        </mesh>
        <Box
          args={[0.006, 0.052, 0.006]}
          position={[0.014, -0.065, 0]}
          radius={0.002}
          color="#ffcb62"
        />
      </group>
    </>
  );
}

export function ChatPhone({ at, angle }: { at: Point; angle: number }) {
  return (
    <group position={at} rotation={[angle, 0, 0]}>
      <Phone at={[0, 0, 0]} rotation={[0, 0, 0]} />
      <group rotation={[0, Math.PI, 0]}>
        <Box
          args={[0.119, 0.038, 0.002]}
          position={[0, 0.095, 0.012]}
          color="#166c64"
          radius={0.001}
        />
        <Box
          args={[0.1, 0.071, 0.002]}
          position={[-0.006, 0.027, 0.012]}
          color="#fffde9"
          radius={0.001}
        />
        {[0, 1, 2].map((i) => (
          <Box
            key={i}
            args={[i === 2 ? 0.043 : 0.079, 0.005, 0.002]}
            position={[i === 2 ? -0.024 : -0.006, 0.047 - i * 0.016, 0.014]}
            color="#2f4053"
            radius={0.001}
          />
        ))}
      </group>
    </group>
  );
}
