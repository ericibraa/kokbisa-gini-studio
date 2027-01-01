import { TaperedClayCurve3D as Curve } from "./ClaySculptHelpers";
import type { contactHand } from "./castBlocking";
type Actor = ReturnType<typeof contactHand>;

export function Stool({
  actor: a,
}: {
  actor: Pick<Actor, "position" | "yaw" | "scale">;
}) {
  return (
    <group position={a.position} rotation={[0, a.yaw, 0]} scale={a.scale}>
      <group position={[0, 0.15, -0.29]}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.19, 0.184, 0.04, 32]} />
          <meshStandardMaterial color="#975635" />
        </mesh>
        {[-1, 1].flatMap((x) =>
          [-1, 1].map((z) => (
            <mesh
              key={x + ":" + z}
              position={[x * 0.107, -0.084, z * 0.107]}
              castShadow
            >
              <cylinderGeometry args={[0.022, 0.018, 0.134, 12]} />
              <meshStandardMaterial color="#613322" />
            </mesh>
          )),
        )}
      </group>
    </group>
  );
}

export function Palm({ actor: a, skin }: { actor: Actor; skin: string }) {
  const curl = a.grip;
  return (
    <group
      position={a.wrist}
      scale={[a.side, 1, 1]}
      rotation={[0, 0, -a.side * 1.19 * (1 - a.contact)]}
      name={a.side === 1 ? "Receiver" : "Giver"}
    >
      <mesh position={[0.024, 0, 0]} scale={[0.051, 0.049, 0.044]} castShadow>
        <sphereGeometry args={[1, 24, 16]} />
        <meshStandardMaterial color={skin} roughness={0.86} />
      </mesh>
      {[-1, 0, 1].map((i) => (
        <Curve
          key={i}
          color={skin}
          radii={[0.017, 0.016, 0.015, 0.012]}
          points={[
            [0.035, 0.023 * i, 0.022],
            [0.058, 0.024 * i, 0.039],
            [0.076, 0.024 * i, 0.052],
            [0.103 - 0.019 * (1 - curl), 0.022 * i, 0.061 + 0.015 * (1 - curl)],
          ]}
        />
      ))}
      <Curve
        color={skin}
        radii={[0.021, 0.019, 0.015]}
        points={[
          [0.026, 0.016, -0.022],
          [0.053, 0.022, -0.041],
          [0.086, 0.017, -0.054 - 0.022 * (1 - curl)],
        ]}
      />
    </group>
  );
}

export function Tumbler({ cup }: { cup: [number, number, number] }) {
  return (
    <group name="SharedTumbler" position={cup}>
      <mesh castShadow>
        <cylinderGeometry args={[0.055, 0.049, 0.168, 32]} />
        <meshStandardMaterial color="#364354" roughness={0.78} />
      </mesh>
      <mesh castShadow position={[0, 0.088, 0]}>
        <cylinderGeometry args={[0.055, 0.059, 0.016, 32]} />
        <meshStandardMaterial color="#eedcbb" />
      </mesh>
      <mesh position={[0, 0.099, 0]}>
        <cylinderGeometry args={[0.048, 0.052, 0.01, 32]} />
        <meshStandardMaterial color="#252938" />
      </mesh>
      {[-0.071, 0.066].map((y) => (
        <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[y > 0 ? 0.054 : 0.05, 0.003, 8, 28]} />
          <meshStandardMaterial color="#daa060" />
        </mesh>
      ))}
    </group>
  );
}
