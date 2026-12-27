import { Euler, Quaternion } from "three";
import type { ArmJointConfig } from "./ClayCharacterPrimitives";
import { RoundedBoxMesh } from "./StudioBase3D";

export type Outfit = "work" | "casual";
export type BodyActing = {
  torsoYaw?: number;
  torsoRoll?: number;
  headRoll?: number;
  eyeOpen?: number;
};

export function IjalKnit({ outfit, fittedHoodie = false }: { outfit: Outfit; fittedHoodie?: boolean }) {
  return (
    <>
      {outfit === "casual" && (
        <>
          <mesh position={[0, 0.462, -0.085]} scale={[1, 0.67, 0.82]} castShadow>
            <sphereGeometry args={[0.178, 32, 16]} />
            <meshStandardMaterial color="#5533b8" />
          </mesh>
          <mesh
            rotation={[Math.PI / 2, 0, 0]}
            position={[0, fittedHoodie ? 0.483 : 0.45, 0]}
            scale={[1, 0.88, 1]}
          >
            <torusGeometry args={fittedHoodie ? [0.133, 0.022, 16, 64] : [0.131, 0.031, 12, 36]} />
            <meshStandardMaterial color="#9576ff" />
          </mesh>
          {[-1, 1].map((side) => (
            <group key={side} position={[side * 0.045, 0.44, 0.15]} rotation={[-0.24, 0, side * 0.12]}>
              <mesh position={[0, -0.064, 0]} castShadow>
                <capsuleGeometry args={[0.007, 0.126, 5, 10]} />
                <meshStandardMaterial color="#ffefd8" />
              </mesh>
              <mesh position={[0, -0.128, 0]}>
                <capsuleGeometry args={[0.009, 0.018, 5, 10]} />
                <meshStandardMaterial color="#ef982a" />
              </mesh>
            </group>
          ))}
          {fittedHoodie ? (
            <mesh position={[0, 0.207, 0.164]} scale={[0.124, 0.057, 0.044]}>
              <sphereGeometry args={[1, 40, 24]} />
              <meshStandardMaterial color="#6040cb" roughness={0.9} />
            </mesh>
          ) : (
            <RoundedBoxMesh
              args={[0.25, 0.105, 0.069]}
              radius={0.03}
              position={[0, 0.185, 0.149]}
              color="#5937cb"
            />
          )}
        </>
      )}
      {outfit === "work" && (
        <group position={[0, 0.329, 0]}>
          {[-1, 1].map((side) => (
            <group key={side} position={[side * 0.086, 0, 0.151]} rotation={[0, side * 0.31, 0]}>
              {[-1, 0, 1].map((i) => (
                <mesh key={i} position={[i * 0.042, 0, -i * i * 0.004]} scale={[1, 1.32, 0.38]}>
                  <octahedronGeometry args={[0.026]} />
                  <meshStandardMaterial color={i === 0 ? "#ffbb45" : "#bba7ff"} roughness={0.85} />
                </mesh>
              ))}
            </group>
          ))}
        </group>
      )}
      {[0.119, 0.14].map((y, i) => (
        <mesh key={y} rotation={[Math.PI / 2, 0, 0]} position={[0, y, 0]} scale={[1.04, 0.79, 1]}>
          <torusGeometry args={[0.216, 0.006, 8, 48]} />
          <meshStandardMaterial color={i ? "#b9a3ff" : "#5030b0"} />
        </mesh>
      ))}
    </>
  );
}

export function FlannelDetails({ outfit }: { outfit: Outfit }) {
  return (
    <>
      <group position={[0.136, 0.308, 0.151]} rotation={[0, 0.29, 0]}>
        <RoundedBoxMesh args={[0.103, 0.098, 0.02]} radius={0.008} color="#931e31" />
        <RoundedBoxMesh
          args={[0.11, 0.031, 0.026]}
          radius={0.008}
          position={[0, 0.042, 0.006]}
          color="#521c28"
        />
        <mesh position={[0, 0.037, 0.02]}>
          <sphereGeometry args={[0.009, 10, 8]} />
          <meshStandardMaterial color="#ffe7bb" />
        </mesh>
      </group>
      {[-0.075, 0.075].map((x) => (
        <group key={x} position={[x, 0.107, 0.15]}>
          {[0, 1, 2, 3].map((i) => (
            <mesh key={i} position={[0, 0.083 * i, 0]}>
              <sphereGeometry args={[0.008, 10, 8]} />
              <meshStandardMaterial color="#ffdfa0" />
            </mesh>
          ))}
        </group>
      ))}
      {outfit === "casual" && (
        <mesh position={[0, 0.341, 0.167]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.037, 0.037, 0.01, 24]} />
          <meshStandardMaterial color="#ef9932" />
        </mesh>
      )}
    </>
  );
}

// Invert the arm chain in torso space so the cup stays vertical while the elbow bends.
export function cupRotation(torso: [number, number, number], arm: ArmJointConfig) {
  const shoulder = new Quaternion().setFromEuler(new Euler(...arm.shoulder));
  const elbow = new Quaternion().setFromEuler(
    new Euler(arm.elbowPitch, arm.elbowYaw ?? 0, arm.elbowRoll ?? 0),
  );
  return new Euler().setFromQuaternion(
    new Quaternion()
      .setFromEuler(new Euler(...torso))
      .multiply(shoulder)
      .multiply(elbow)
      .invert(),
  );
}

export function CupGrip({ skin }: { skin: string }) {
  return (
    <>
      <mesh position={[-0.015, 0, -0.062]} scale={[1.1, 1, 0.84]} castShadow>
        <sphereGeometry args={[0.041, 20, 14]} />
        <meshStandardMaterial color={skin} />
      </mesh>
      <mesh position={[0.039, 0.018, -0.039]} rotation={[-0.2, -0.6, 1.29]} castShadow>
        <capsuleGeometry args={[0.016, 0.049, 6, 12]} />
        <meshStandardMaterial color={skin} />
      </mesh>
      {[0, 1, 2, 3].map((i) => (
        <mesh
          key={i}
          position={[0, 0.024 - i * 0.017, 0]}
          rotation={[Math.PI / 2, 0, 1.16 + i * 0.1]}
          castShadow
        >
          <torusGeometry args={[0.057 - i * 0.001, 0.0105, 8, 20, 3.04 - i * 0.1]} />
          <meshStandardMaterial color={skin} />
        </mesh>
      ))}
    </>
  );
}
