import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { SteamPuffs3D, WhistleRings3D } from "../../shared/three/StudioBase3D";

export const SteamerPot3D: React.FC<{
  readonly position?: [number, number, number];
  readonly showWhistle?: boolean;
  readonly steamOriginY?: number;
}> = ({ position = [0, 0.1, -0.25], showWhistle = false, steamOriginY = 2.22 }) => {
  return (
    <group position={position}>
      {/* Warm Stove Burner Base */}
      <mesh position={[0, 0.08, 0]}>
        <cylinderGeometry args={[1.05, 1.12, 0.16, 32]} />
        <meshStandardMaterial color="#334155" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.18, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.68, 0.05, 10, 32]} />
        <meshStandardMaterial color="#f97316" emissive="#ea580c" emissiveIntensity={1.6} />
      </mesh>

      {/* Main Brushed Aluminum Pot Body */}
      <mesh position={[0, 0.72, 0]}>
        <cylinderGeometry args={[0.92, 0.86, 1.08, 36]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.42} metalness={0.35} />
      </mesh>
      {/* Brass Rim Accent */}
      <mesh position={[0, 1.24, 0]}>
        <cylinderGeometry args={[0.96, 0.96, 0.09, 36]} />
        <meshStandardMaterial color="#d97706" roughness={0.45} metalness={0.3} />
      </mesh>
      {/* Steamer Top Plate */}
      <mesh position={[0, 1.3, 0]}>
        <cylinderGeometry args={[0.9, 0.9, 0.05, 36]} />
        <meshStandardMaterial color="#94a3b8" roughness={0.48} metalness={0.3} />
      </mesh>
      {/* Narrow Steam Nozzle Ring on Top */}
      <mesh position={[0, 1.35, 0]}>
        <cylinderGeometry args={[0.24, 0.28, 0.08, 28]} />
        <meshStandardMaterial color="#475569" roughness={0.5} />
      </mesh>
      <mesh position={[0, 1.38, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.05, 20]} />
        <meshStandardMaterial color="#0f172a" roughness={0.9} />
      </mesh>

      {/* Wooden Side Handles */}
      <mesh position={[-1.02, 0.92, 0]} rotation={[0, 0, 0.2]}>
        <capsuleGeometry args={[0.08, 0.26, 8, 12]} />
        <meshStandardMaterial color="#78350f" roughness={0.8} />
      </mesh>
      <mesh position={[1.02, 0.92, 0]} rotation={[0, 0, -0.2]}>
        <capsuleGeometry args={[0.08, 0.26, 8, 12]} />
        <meshStandardMaterial color="#78350f" roughness={0.8} />
      </mesh>

      <SteamPuffs3D origin={[0, steamOriginY, 0]} count={8} spread={0.26} />
      <WhistleRings3D origin={[0, steamOriginY + 0.05, 0]} active={showWhistle} />
    </group>
  );
};

export const BambooTube3D: React.FC<{
  readonly position?: [number, number, number];
  readonly rotation?: [number, number, number];
  readonly fillProgress?: number;
  readonly scale?: number;
}> = ({ position = [0, 0.7, 0], rotation = [0, 0, 0], fillProgress = 1, scale = 1 }) => {
  const flourHeight = Math.max(0.05, fillProgress * 0.78);
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh>
        <cylinderGeometry args={[0.24, 0.24, 0.92, 28]} />
        <meshStandardMaterial color="#c89b4f" roughness={0.76} />
      </mesh>
      <mesh position={[0, -0.22, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.245, 0.025, 10, 28]} />
        <meshStandardMaterial color="#926829" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.22, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.245, 0.025, 10, 28]} />
        <meshStandardMaterial color="#926829" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.44, 0]}>
        <cylinderGeometry args={[0.19, 0.19, 0.06, 24]} />
        <meshStandardMaterial color="#292524" roughness={0.9} />
      </mesh>
      {fillProgress > 0.05 && (
        <mesh position={[0, -0.4 + flourHeight / 2 + 0.08, 0]}>
          <cylinderGeometry args={[0.185, 0.185, flourHeight, 24]} />
          <meshStandardMaterial color="#5ea84f" roughness={0.88} />
        </mesh>
      )}
    </group>
  );
};

export const FinishedPutuPlate3D: React.FC<{
  readonly position?: [number, number, number];
  readonly coconutProgress?: number;
  readonly showSteam?: boolean;
}> = ({ position = [0, 0.14, 0.1], coconutProgress = 1, showSteam = true }) => {
  const frame = useCurrentFrame();

  return (
    <group position={position}>
      {/* Cream Ceramic Plate */}
      <mesh position={[0, 0.05, 0]}>
        <cylinderGeometry args={[1.38, 1.15, 0.1, 40]} />
        <meshStandardMaterial color="#faf3e0" roughness={0.55} />
      </mesh>
      {/* Green Banana Leaf Base */}
      <mesh position={[0, 0.12, 0]} rotation={[0, 0.25, 0]}>
        <cylinderGeometry args={[1.18, 1.18, 0.03, 32]} />
        <meshStandardMaterial color="#3f8f29" roughness={0.75} />
      </mesh>

      {/* 3 Upright Pandan Kue Putu */}
      {[
        { x: -0.45, z: -0.22, h: 0.68 },
        { x: 0.32, z: -0.28, h: 0.72 },
        { x: -0.12, z: 0.34, h: 0.66 },
      ].map((p, idx) => (
        <group key={idx} position={[p.x, 0.14 + p.h / 2, p.z]}>
          <mesh>
            <cylinderGeometry args={[0.24, 0.25, p.h, 28]} />
            <meshStandardMaterial color="#5ea84f" roughness={0.85} />
          </mesh>
          <mesh position={[0, p.h / 2 + 0.01, 0]}>
            <cylinderGeometry args={[0.09, 0.09, 0.03, 18]} />
            <meshStandardMaterial color="#7c2d12" roughness={0.45} />
          </mesh>
          {coconutProgress > 0.3 && (
            <group position={[0, p.h / 2 + 0.03, 0]} scale={Math.min(1, (coconutProgress - 0.3) / 0.5)}>
              {[
                { x: 0.0, y: 0.04, z: 0.0, rx: 0.3, ry: 0.2, rz: 0.4 },
                { x: 0.08, y: 0.02, z: 0.05, rx: -0.4, ry: 0.8, rz: -0.2 },
                { x: -0.08, y: 0.02, z: 0.04, rx: 0.5, ry: -0.6, rz: 0.3 },
                { x: 0.04, y: 0.03, z: -0.07, rx: -0.2, ry: 1.1, rz: 0.5 },
                { x: -0.05, y: 0.01, z: -0.06, rx: 0.6, ry: 0.4, rz: -0.4 },
                { x: 0.11, y: 0.01, z: -0.02, rx: -0.5, ry: -0.3, rz: 0.6 },
                { x: -0.11, y: 0.01, z: -0.01, rx: 0.2, ry: 0.9, rz: -0.5 },
                { x: 0.02, y: 0.055, z: 0.03, rx: -0.3, ry: -0.7, rz: 0.2 },
                { x: -0.03, y: 0.05, z: -0.02, rx: 0.4, ry: 0.5, rz: 0.3 },
                { x: 0.01, y: 0.01, z: 0.09, rx: 0.1, ry: -0.2, rz: 0.7 },
              ].map((flake, fi) => (
                <mesh
                  key={fi}
                  position={[flake.x, flake.y, flake.z]}
                  rotation={[flake.rx, flake.ry, flake.rz]}
                >
                  <boxGeometry args={[0.11, 0.032, 0.045]} />
                  <meshStandardMaterial color={fi % 2 === 0 ? "#ffffff" : "#fefce8"} roughness={0.92} />
                </mesh>
              ))}
            </group>
          )}
        </group>
      ))}

      {/* Halved Kue Putu on Right Showing Melting Gula Merah Core */}
      <group position={[0.56, 0.36, 0.34]} rotation={[0.4, -0.5, 1.35]}>
        <mesh>
          <cylinderGeometry args={[0.22, 0.22, 0.54, 24]} />
          <meshStandardMaterial color="#5ea84f" roughness={0.85} />
        </mesh>
        <mesh position={[0, 0.1, 0.12]}>
          <sphereGeometry args={[0.16, 16, 16]} />
          <meshStandardMaterial color="#7c2d12" roughness={0.32} />
        </mesh>
      </group>

      {/* Falling Grated Coconut Flakes Animation */}
      {coconutProgress > 0 && coconutProgress < 0.98 && (
        <group>
          {Array.from({ length: 14 }).map((_, i) => {
            const fall = ((coconutProgress * 1.4 + i * 0.07) % 1 + 1) % 1;
            const fx = Math.sin(i * 2.1) * 0.72;
            const fz = Math.cos(i * 1.7) * 0.58;
            const fy = interpolate(fall, [0, 1], [1.9, 0.55]);
            return (
              <mesh key={i} position={[fx, fy, fz]} rotation={[frame * 0.1 + i, i, 0]}>
                <boxGeometry args={[0.07, 0.03, 0.04]} />
                <meshStandardMaterial color="#ffffff" roughness={0.9} />
              </mesh>
            );
          })}
        </group>
      )}

      {showSteam && <SteamPuffs3D origin={[0, 0.95, 0]} count={6} spread={0.32} speed={0.025} />}
    </group>
  );
};
