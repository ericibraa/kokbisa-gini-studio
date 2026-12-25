import React from "react";
import * as THREE from "three";
import { RoundedBoxMesh } from "../StudioBase3D";

export type BedroomLightingPreset =
  | "cozy_morning"
  | "cozy_afternoon"
  | "cozy_evening_dim";

type BedroomPalette = {
  readonly wall: string;
  readonly wallAccent: string;
  readonly floor: string;
  readonly rug: string;
  readonly wood: string;
  readonly blanket: string;
  readonly blanketCuff: string;
  readonly windowSky: string;
  readonly windowGlow: number;
  readonly lampGlow: number;
  readonly ambientColor: string;
  readonly ambientIntensity: number;
  readonly sunColor: string;
  readonly sunIntensity: number;
};

const BEDROOM_PALETTES: Record<BedroomLightingPreset, BedroomPalette> = {
  cozy_morning: {
    wall: "#f5efe6",
    wallAccent: "#e7dfd3",
    floor: "#b08968",
    rug: "#d6ccc2",
    wood: "#8d5b3e",
    blanket: "#3b5998",
    blanketCuff: "#faf3e0",
    windowSky: "#fef9c3",
    windowGlow: 1.25,
    lampGlow: 0.05,
    ambientColor: "#fffbeb",
    ambientIntensity: 0.72,
    sunColor: "#fef3c7",
    sunIntensity: 1.45,
  },
  cozy_afternoon: {
    wall: "#efe1ce",
    wallAccent: "#e0cbb2",
    floor: "#9c7151",
    rug: "#cbb9a4",
    wood: "#7f5035",
    blanket: "#36508a",
    blanketCuff: "#f5ebd6",
    windowSky: "#fdba74",
    windowGlow: 1.15,
    lampGlow: 0.25,
    ambientColor: "#ffedd5",
    ambientIntensity: 0.58,
    sunColor: "#fb923c",
    sunIntensity: 1.25,
  },
  cozy_evening_dim: {
    wall: "#364156",
    wallAccent: "#293245",
    floor: "#4a382c",
    rug: "#475569",
    wood: "#543828",
    blanket: "#23355c",
    blanketCuff: "#cbd5e1",
    windowSky: "#0f172a",
    windowGlow: 0.35,
    lampGlow: 1.75,
    ambientColor: "#64748b",
    ambientIntensity: 0.36,
    sunColor: "#60a5fa",
    sunIntensity: 0.38,
  },
};

const lerpHex = (a: string, b: string, t: number): string => {
  const c1 = new THREE.Color(a);
  const c2 = new THREE.Color(b);
  c1.lerp(c2, Math.max(0, Math.min(1, t)));
  return `#${c1.getHexString()}`;
};

const lerpNum = (a: number, b: number, t: number): number =>
  a + (b - a) * Math.max(0, Math.min(1, t));

export const BedroomSet3D: React.FC<{
  readonly preset?: BedroomLightingPreset;
  readonly blendToPreset?: BedroomLightingPreset;
  readonly blendMix?: number;
}> = ({
  preset = "cozy_morning",
  blendToPreset,
  blendMix = 0,
}) => {
  const pA = BEDROOM_PALETTES[preset];
  const pB = blendToPreset ? BEDROOM_PALETTES[blendToPreset] : pA;
  const t = blendToPreset ? Math.max(0, Math.min(1, blendMix)) : 0;

  const wallColor = lerpHex(pA.wall, pB.wall, t);
  const wallAccent = lerpHex(pA.wallAccent, pB.wallAccent, t);
  const floorColor = lerpHex(pA.floor, pB.floor, t);
  const rugColor = lerpHex(pA.rug, pB.rug, t);
  const woodColor = lerpHex(pA.wood, pB.wood, t);
  const blanketColor = lerpHex(pA.blanket, pB.blanket, t);
  const blanketCuffColor = lerpHex(pA.blanketCuff, pB.blanketCuff, t);
  const windowSkyColor = lerpHex(pA.windowSky, pB.windowSky, t);
  const windowGlow = lerpNum(pA.windowGlow, pB.windowGlow, t);
  const lampGlow = lerpNum(pA.lampGlow, pB.lampGlow, t);
  const ambientColor = lerpHex(pA.ambientColor, pB.ambientColor, t);
  const ambientIntensity = lerpNum(pA.ambientIntensity, pB.ambientIntensity, t);
  const sunColor = lerpHex(pA.sunColor, pB.sunColor, t);
  const sunIntensity = lerpNum(pA.sunIntensity, pB.sunIntensity, t);

  return (
    <group>
      {/* Room Lighting Rig */}
      <ambientLight color={ambientColor} intensity={ambientIntensity} />
      <directionalLight
        position={[-2.8, 3.6, 1.4]}
        intensity={sunIntensity}
        color={sunColor}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <directionalLight position={[2.2, 2.6, 2.8]} intensity={0.45} color="#fff7ed" />

      {/* Warm Floor */}
      <mesh position={[0, -0.02, 0]} receiveShadow>
        <boxGeometry args={[6.4, 0.04, 5.4]} />
        <meshStandardMaterial color={floorColor} roughness={0.88} metalness={0.0} />
      </mesh>

      {/* Soft Woven Rug */}
      <RoundedBoxMesh
        position={[0, 0.008, 0.15]}
        args={[2.6, 0.02, 2.2]}
        radius={0.01}
        color={rugColor}
        roughness={0.94}
      />

      {/* Back Wall & Side Wall */}
      <mesh position={[0, 1.7, -1.65]} receiveShadow>
        <boxGeometry args={[6.4, 3.6, 0.12]} />
        <meshStandardMaterial color={wallColor} roughness={0.9} metalness={0.0} />
      </mesh>
      <mesh position={[-2.4, 1.7, 0.4]} receiveShadow>
        <boxGeometry args={[0.12, 3.6, 4.4]} />
        <meshStandardMaterial color={wallAccent} roughness={0.9} metalness={0.0} />
      </mesh>

      {/* Baseboard Trim */}
      <mesh position={[0, 0.06, -1.58]} receiveShadow>
        <boxGeometry args={[6.2, 0.12, 0.04]} />
        <meshStandardMaterial color="#fafaf9" roughness={0.84} />
      </mesh>

      {/* Window on Back-Left Wall (visible behind/beside bed for time-of-day cues) */}
      <group position={[-1.32, 1.72, -1.57]}>
        {/* Outer Frame */}
        <RoundedBoxMesh
          args={[1.06, 1.18, 0.07]}
          radius={0.025}
          color="#f8fafc"
          roughness={0.8}
        />
        {/* Glowing Sky Pane */}
        <mesh position={[0, 0, 0.022]}>
          <planeGeometry args={[0.88, 1.0]} />
          <meshStandardMaterial
            color={windowSkyColor}
            emissive={windowSkyColor}
            emissiveIntensity={windowGlow}
            roughness={0.3}
          />
        </mesh>
        {/* Cross Mullions */}
        <mesh position={[0, 0, 0.036]}>
          <boxGeometry args={[0.045, 1.02, 0.025]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.8} />
        </mesh>
        <mesh position={[0, 0.04, 0.036]}>
          <boxGeometry args={[0.9, 0.045, 0.025]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.8} />
        </mesh>
        {/* Soft Window Fill Light */}
        <pointLight
          position={[0.1, -0.1, 0.45]}
          intensity={windowGlow * 0.9}
          distance={4.5}
          color={windowSkyColor}
        />
      </group>

      {/* Minimalist Framed Poster Above Bed */}
      <group position={[0.15, 1.78, -1.57]}>
        <RoundedBoxMesh args={[0.62, 0.76, 0.035]} radius={0.014} color={woodColor} roughness={0.82} />
        <mesh position={[0, 0, 0.02]}>
          <planeGeometry args={[0.5, 0.64]} />
          <meshStandardMaterial color="#faf3e0" roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.06, 0.023]}>
          <circleGeometry args={[0.12, 24]} />
          <meshStandardMaterial color="#fbbf24" roughness={0.8} />
        </mesh>
        <mesh position={[0, -0.14, 0.023]}>
          <planeGeometry args={[0.3, 0.08]} />
          <meshStandardMaterial color="#64748b" roughness={0.85} />
        </mesh>
      </group>

      {/* Bed Frame + Headboard */}
      <group position={[0, 0, -0.45]}>
        {/* Wooden Base Frame */}
        <RoundedBoxMesh
          position={[0, 0.16, 0]}
          args={[1.64, 0.24, 2.12]}
          radius={0.04}
          color={woodColor}
          roughness={0.84}
        />
        {/* Four Short Legs */}
        {[
          [-0.72, 0.03, -0.94],
          [0.72, 0.03, -0.94],
          [-0.72, 0.03, 0.94],
          [0.72, 0.03, 0.94],
        ].map(([lx, ly, lz], i) => (
          <mesh key={i} position={[lx, ly, lz]} castShadow>
            <cylinderGeometry args={[0.045, 0.035, 0.08, 12]} />
            <meshStandardMaterial color={woodColor} roughness={0.85} />
          </mesh>
        ))}

        {/* Headboard */}
        <RoundedBoxMesh
          position={[0, 0.68, -1.0]}
          args={[1.7, 0.98, 0.1]}
          radius={0.04}
          color={woodColor}
          roughness={0.82}
        />

        {/* Plush Mattress (top at y = 0.46) */}
        <RoundedBoxMesh
          position={[0, 0.36, 0.02]}
          args={[1.52, 0.2, 1.98]}
          radius={0.06}
          color="#f8fafc"
          roughness={0.9}
        />

        {/* Back Pillows */}
        <RoundedBoxMesh
          position={[-0.36, 0.56, -0.78]}
          rotation={[0.42, 0.06, 0]}
          args={[0.64, 0.22, 0.44]}
          radius={0.08}
          color="#faf3e0"
          roughness={0.92}
        />
        <RoundedBoxMesh
          position={[0.36, 0.56, -0.78]}
          rotation={[0.42, -0.06, 0]}
          args={[0.64, 0.22, 0.44]}
          radius={0.08}
          color="#e2e8f0"
          roughness={0.92}
        />
        {/* Center Support Pillow behind Ijal's back */}
        <RoundedBoxMesh
          position={[0, 0.62, -0.72]}
          rotation={[0.52, 0, 0]}
          args={[0.72, 0.22, 0.42]}
          radius={0.08}
          color="#fffbeb"
          roughness={0.92}
        />

        {/* Cozy Blanket Covering Lower Body (z: -0.18 to 1.02) */}
        <RoundedBoxMesh
          position={[0, 0.49, 0.42]}
          args={[1.56, 0.24, 1.24]}
          radius={0.08}
          color={blanketColor}
          roughness={0.92}
        />
        {/* Folded Blanket Top Cuff */}
        <RoundedBoxMesh
          position={[0, 0.54, -0.18]}
          args={[1.54, 0.14, 0.22]}
          radius={0.06}
          color={blanketCuffColor}
          roughness={0.9}
        />
      </group>

      {/* Small Nightstand ("Nakas Kecil") on Right Side of Bed */}
      <group position={[1.18, 0, -1.16]}>
        <RoundedBoxMesh
          position={[0, 0.26, 0]}
          args={[0.48, 0.52, 0.44]}
          radius={0.03}
          color={woodColor}
          roughness={0.84}
        />
        {/* Drawer Front */}
        <RoundedBoxMesh
          position={[0, 0.36, 0.215]}
          args={[0.38, 0.16, 0.025]}
          radius={0.01}
          color="#b07d5c"
          roughness={0.84}
        />
        <mesh position={[0, 0.36, 0.24]}>
          <sphereGeometry args={[0.022, 12, 10]} />
          <meshStandardMaterial color="#fbbf24" roughness={0.6} />
        </mesh>

        {/* Warm Bedside Lamp */}
        <group position={[0.04, 0.52, -0.02]}>
          <mesh position={[0, 0.04, 0]} castShadow>
            <cylinderGeometry args={[0.06, 0.075, 0.08, 16]} />
            <meshStandardMaterial color="#334155" roughness={0.8} />
          </mesh>
          <mesh position={[0, 0.12, 0]} castShadow>
            <cylinderGeometry args={[0.018, 0.018, 0.12, 10]} />
            <meshStandardMaterial color="#64748b" roughness={0.7} />
          </mesh>
          <mesh position={[0, 0.22, 0]} castShadow>
            <cylinderGeometry args={[0.085, 0.125, 0.14, 18]} />
            <meshStandardMaterial
              color="#fef3c7"
              emissive="#fbbf24"
              emissiveIntensity={lampGlow}
              roughness={0.75}
            />
          </mesh>
          {lampGlow > 0.15 && (
            <pointLight
              position={[0, 0.22, 0.12]}
              intensity={lampGlow * 1.4}
              distance={3.2}
              color="#fde68a"
            />
          )}
        </group>

        {/* Small Ceramic Mug on Nightstand */}
        <mesh position={[-0.13, 0.56, 0.1]} castShadow>
          <cylinderGeometry args={[0.042, 0.038, 0.08, 14]} />
          <meshStandardMaterial color="#38bdf8" roughness={0.7} />
        </mesh>
      </group>
    </group>
  );
};
