import React, { useMemo } from "react";
import * as THREE from "three";
import {
  type LightingMood,
  RoundedBoxMesh,
  useLaptopUiTexture,
  useWoodGrainTexture,
} from "../StudioBase3D";
import { useCoffeeSleeveTexture } from "../SponsorSleeveTexture";
import { ClayBotanicalPlant3D, ClayLaptop3D, OfficeRollingChair3D } from "./MeetingRoomSet3D";

function useNusantaraPosterTexture(): THREE.CanvasTexture {
  return useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 640;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#faf7f0";
    ctx.fillRect(0, 0, 512, 640);
    ctx.fillStyle = "#4d7c73";
    ctx.beginPath();
    ctx.arc(210, 290, 128, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#e0a458";
    ctx.beginPath();
    ctx.arc(325, 395, 86, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#1e293b";
    ctx.fillRect(96, 518, 190, 14);
    ctx.fillStyle = "#64748b";
    ctx.fillRect(96, 548, 130, 10);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }, []);
}

const lerpHex = (a: string, b: string, t: number): string => {
  const c1 = new THREE.Color(a);
  const c2 = new THREE.Color(b);
  c1.lerp(c2, Math.max(0, Math.min(1, t)));
  return `#${c1.getHexString()}`;
};

type DeskPalette = {
  readonly floor: string;
  readonly wall: string;
  readonly partition: string;
  readonly windowColor: string;
  readonly windowGlow: number;
  readonly monitorGlow: number;
  readonly lampGlow: number;
};

const DESK_PALETTES: Record<LightingMood, DeskPalette> = {
  warm_bright: {
    floor: "#5b687a",
    wall: "#e5dfd3",
    partition: "#64748b",
    windowColor: "#fde68a",
    windowGlow: 0.85,
    monitorGlow: 0.62,
    lampGlow: 0.2,
  },
  day_neutral: {
    floor: "#5b687a",
    wall: "#e2ddd3",
    partition: "#64748b",
    windowColor: "#fde68a",
    windowGlow: 0.78,
    monitorGlow: 0.65,
    lampGlow: 0.15,
  },
  office_day: {
    floor: "#5b687a",
    wall: "#e2ddd3",
    partition: "#64748b",
    windowColor: "#fde68a",
    windowGlow: 0.78,
    monitorGlow: 0.65,
    lampGlow: 0.15,
  },
  sunset_orange: {
    floor: "#4e5669",
    wall: "#e3c5aa",
    partition: "#5f657a",
    windowColor: "#fb923c",
    windowGlow: 1.05,
    monitorGlow: 0.85,
    lampGlow: 0.65,
  },
  night_overtime: {
    floor: "#1c2436",
    wall: "#202b40",
    partition: "#334155",
    windowColor: "#0f172a",
    windowGlow: 0.28,
    monitorGlow: 1.35,
    lampGlow: 1.85,
  },
  tense_dim: {
    floor: "#263248",
    wall: "#384661",
    partition: "#475569",
    windowColor: "#1e3a8a",
    windowGlow: 0.45,
    monitorGlow: 1.35,
    lampGlow: 0.4,
  },
  morning_bright: {
    floor: "#64748b",
    wall: "#f1efe9",
    partition: "#64748b",
    windowColor: "#fef9c3",
    windowGlow: 1.15,
    monitorGlow: 0.55,
    lampGlow: 0.0,
  },
  outdoor_daylight: {
    floor: "#64748b",
    wall: "#f8fafc",
    partition: "#64748b",
    windowColor: "#e0f2fe",
    windowGlow: 1.2,
    monitorGlow: 0.45,
    lampGlow: 0.0,
  },
};

const PaperCoffeeCup3D: React.FC<{
  readonly position: [number, number, number];
  readonly rotationY?: number;
  readonly sleeveMap?: THREE.Texture;
  /** Hides Lole's cream desk notebook behind his right shoulder (clean silhouette in tight night shots). */
  readonly hideLoleNotebook?: boolean;
}> = ({ position, rotationY = 0, sleeveMap }) => (
  <group position={position} rotation={[0, rotationY, 0]}>
    <mesh position={[0, 0.065, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[0.052, 0.04, 0.13, 18]} />
      <meshStandardMaterial color="#fafaf9" roughness={0.82} metalness={0.0} />
    </mesh>
    <mesh position={[0, 0.062, 0]} castShadow>
      <cylinderGeometry args={[0.05, 0.044, 0.066, 22]} />
      <meshStandardMaterial
        color={sleeveMap ? "#ffffff" : "#b47b4e"}
        map={sleeveMap}
        emissive={sleeveMap ? "#ffffff" : "#000000"}
        emissiveMap={sleeveMap}
        emissiveIntensity={sleeveMap ? 0.12 : 0}
        roughness={0.86}
        metalness={0.0}
      />
    </mesh>
    <mesh position={[0, 0.134, 0]} castShadow>
      <cylinderGeometry args={[0.056, 0.054, 0.018, 18]} />
      <meshStandardMaterial color="#ffffff" roughness={0.8} metalness={0.0} />
    </mesh>
  </group>
);

export const DesktopMonitor3D: React.FC<{
  readonly position?: [number, number, number];
  readonly rotation?: [number, number, number];
  readonly variant?: "dashboard" | "spreadsheet" | "chat" | "messy_neon";
  readonly glowIntensity?: number;
  /** Hides Lole's cream desk notebook behind his right shoulder (clean silhouette in tight night shots). */
  readonly hideLoleNotebook?: boolean;
}> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  variant = "spreadsheet",
  glowIntensity = 0.72,
}) => {
  const screenTex = useLaptopUiTexture(variant);

  return (
    <group position={position} rotation={rotation}>
      <RoundedBoxMesh args={[0.24, 0.022, 0.18]} radius={0.008} position={[0, 0.011, 0]} color="#334155" roughness={0.8} />
      <mesh position={[0, 0.14, -0.04]} castShadow receiveShadow>
        <boxGeometry args={[0.05, 0.24, 0.036]} />
        <meshStandardMaterial color="#475569" roughness={0.78} metalness={0.04} />
      </mesh>
      <group position={[0, 0.34, 0]}>
        <RoundedBoxMesh args={[0.68, 0.42, 0.032]} radius={0.014} color="#1e293b" roughness={0.8} />
        <mesh position={[0, 0.01, 0.018]}>
          <planeGeometry args={[0.62, 0.35]} />
          <meshStandardMaterial
            map={screenTex}
            emissiveMap={screenTex}
            emissive="#ffffff"
            emissiveIntensity={glowIntensity}
            roughness={0.68}
          />
        </mesh>
      </group>
    </group>
  );
};

export const OfficeDeskSet: React.FC<{
  /** Legacy shorthand 0..1 mix toward tense_dim (used cleanly by Part 1). */
  readonly tenseMix?: number;
  /** Primary mood preset for Part 2+ scenes (defaults to day_neutral). */
  readonly mood?: LightingMood;
  /** Optional target mood for seamless time-lapse lighting fades (e.g. sunset -> night). */
  readonly blendToMood?: LightingMood;
  readonly blendMix?: number;
  /** Dynamic Part 2 overtime props: undefined keeps exact Part 1 desk density. */
  readonly overtimeLevel?: 0 | 1 | 2;
  /** Lights up Ijal's smartphone screen sitting on desk (Scene 3 WA notif). */
  readonly phoneLit?: boolean;
  /** Places smartphone face-down on desk (DND silent mode beat). */
  readonly phoneFlipped?: boolean;
  /** Places Raka's open laptop beside Ijal's seat on desk (Scene 6). */
  readonly showRakaLaptop?: boolean;
  /** Animates Raka's laptop lid closing smoothly (0 = open, 1 = closed). */
  readonly rakaLaptopClose?: number;
  /** Optional override for left cubicle monitor (e.g. Raka's messy neon slides). */
  readonly leftMonitorVariant?: "dashboard" | "spreadsheet" | "chat" | "messy_neon";
  /** Keeps Lole's chair visible cleanly at left desk; false when Lole has already gone home at night. */
  readonly showLoleDeskOccupied?: boolean;
  readonly loleChairPosition?: [number, number, number];
  readonly loleChairRotationY?: number;
  readonly ijalChairPosition?: [number, number, number];
  readonly ijalChairRotationY?: number;
  /** Switches between cramped legacy cubicle ("legacy", S1/S2 default) and bright open-space PT Nusantara ("nusantara"). */
  readonly officeVariant?: "legacy" | "nusantara";
  /** Optional sponsor easter-egg label rendered on desk coffee sleeves (e.g. "BELUM DI-SPONSOR"). */
  readonly coffeeSleeveLabel?: string;
  /** Hides Lole's cream desk notebook behind his right shoulder (clean silhouette in tight night shots). */
  readonly hideLoleNotebook?: boolean;
}> = ({
  tenseMix = 0,
  mood = "day_neutral",
  blendToMood,
  blendMix = 0,
  overtimeLevel,
  phoneLit = false,
  phoneFlipped = false,
  showRakaLaptop = false,
  rakaLaptopClose = 0,
  leftMonitorVariant = "dashboard",
  loleChairPosition = [-0.95, 0, 0.08],
  loleChairRotationY = 0.2,
  ijalChairPosition = [0.75, 0, 0.08],
  ijalChairRotationY = -0.15,
  officeVariant = "legacy",
  coffeeSleeveLabel,
  hideLoleNotebook = false,
}) => {
  const isNusantara = officeVariant === "nusantara";
  const sleeveTex = useCoffeeSleeveTexture(coffeeSleeveLabel ?? "BELUM DI-SPONSOR", "slot kopi ?");
  const activeSleeve = coffeeSleeveLabel ? sleeveTex : undefined;
  const oakDeskTex = useWoodGrainTexture("#d4b186", "#b68e61", 2, 1);
  const posterTex = useNusantaraPosterTexture();
  const fromPal = DESK_PALETTES[mood];
  const targetMood = blendToMood ?? (tenseMix > 0 ? "tense_dim" : mood);
  const toPal = DESK_PALETTES[targetMood];
  const t = blendToMood ? Math.max(0, Math.min(1, blendMix)) : Math.max(0, Math.min(1, tenseMix));

  const floorColor = isNusantara
    ? mood === "sunset_orange"
      ? "#b9aea2"
      : "#cfcac1"
    : lerpHex(fromPal.floor, toPal.floor, t);
  const wallColor = isNusantara
    ? mood === "sunset_orange"
      ? "#f2e1cf"
      : "#f5f2ec"
    : lerpHex(fromPal.wall, toPal.wall, t);
  const partitionColor = lerpHex(fromPal.partition, toPal.partition, t);
  const windowEmissive = isNusantara
    ? mood === "sunset_orange"
      ? "#fed7aa"
      : "#e0f2fe"
    : lerpHex(fromPal.windowColor, toPal.windowColor, t);
  const windowEmissiveIntensity = isNusantara
    ? mood === "sunset_orange"
      ? 1.15
      : 1.05
    : fromPal.windowGlow * (1 - t) + toPal.windowGlow * t;
  const monitorGlow = fromPal.monitorGlow * (1 - t) + toPal.monitorGlow * t;
  const lampGlow = fromPal.lampGlow * (1 - t) + toPal.lampGlow * t;

  // Dynamic sticky notes count based on overtimeLevel (undefined -> exact Part 1 count)
  const stickyNotes =
    overtimeLevel === 2
      ? [
          { x: 0.42, y: 1.05, rot: -0.09, c: "#fde047" },
          { x: 0.56, y: 1.15, rot: 0.05, c: "#6ee7b7" },
          { x: 0.72, y: 1.08, rot: -0.05, c: "#fda4af" },
          { x: 0.88, y: 1.16, rot: 0.08, c: "#fde047" },
          { x: 1.04, y: 1.04, rot: -0.06, c: "#93c5fd" },
          { x: 1.18, y: 1.13, rot: 0.04, c: "#fde047" },
        ]
      : overtimeLevel === 0
        ? [
            { x: 0.72, y: 1.13, rot: 0.04, c: "#fde047" },
            { x: 0.9, y: 1.11, rot: -0.04, c: "#6ee7b7" },
          ]
        : [
            { x: 0.56, y: 1.12, rot: -0.06, c: "#fde047" },
            { x: 0.72, y: 1.15, rot: 0.08, c: "#6ee7b7" },
            { x: 0.9, y: 1.09, rot: -0.04, c: "#fda4af" },
            { x: 1.06, y: 1.13, rot: 0.05, c: "#fde047" },
          ];

  const folderStacks =
    overtimeLevel === 0
      ? [{ x: 0.52, z: -0.08, cols: ["#1d4ed8", "#faf3e0"] }]
      : overtimeLevel === 1
        ? [
            { x: 0.48, z: -0.05, cols: ["#1d4ed8", "#e2e8f0", "#f59e0b"] },
            { x: 0.72, z: 0.08, cols: ["#dc2626", "#faf3e0"] },
          ]
        : [
            { x: 0.48, z: -0.05, cols: ["#1d4ed8", "#e2e8f0", "#f59e0b", "#334155", "#6d4aff"] },
            { x: 0.72, z: 0.08, cols: ["#dc2626", "#faf3e0", "#0f766e", "#fbbf24"] },
          ];

  return (
    <group>
      {/* Acoustic Carpeted Office Floor */}
      <mesh position={[0, -0.05, 0]} receiveShadow>
        <boxGeometry args={[10, 0.1, 9]} />
        <meshStandardMaterial color={floorColor} roughness={0.9} metalness={0.0} />
      </mesh>

      {/* Main Back Wall & Side Wall */}
      <mesh position={[0, 2.2, -2.35]} receiveShadow>
        <boxGeometry args={[10, 4.6, 0.18]} />
        <meshStandardMaterial color={wallColor} roughness={0.88} metalness={0.0} />
      </mesh>
      <mesh position={[3.2, 2.2, 0]} receiveShadow>
        <boxGeometry args={[0.18, 4.6, 9]} />
        <meshStandardMaterial color={wallColor} roughness={0.88} metalness={0.0} />
      </mesh>

      {/* Office Window Along Back Wall (wide panoramic in PT Nusantara vs smaller rigid frame in legacy) */}
      {isNusantara ? (
        <>
          {/* Matching Oak Wood-Slat Accent Wall Behind Left Desk */}
          <group position={[-1.95, 1.85, -2.24]}>
            <mesh position={[0, 0, -0.015]} receiveShadow>
              <boxGeometry args={[2.3, 3.6, 0.03]} />
              <meshStandardMaterial color="#4a4845" roughness={0.94} />
            </mesh>
            {Array.from({ length: 12 }, (_, idx) => (
              <RoundedBoxMesh
                key={idx}
                args={[0.085, 3.6, 0.045]}
                radius={0.01}
                position={[-1.04 + idx * 0.19, 0, 0.012]}
                color="#cfa87c"
                roughness={0.78}
              />
            ))}
          </group>
          {/* Wide Panoramic Sunlit Window */}
          <group position={[1.15, 1.98, -2.23]}>
            <RoundedBoxMesh args={[3.5, 1.9, 0.08]} radius={0.022} color="#64748b" roughness={0.78} />
            <mesh position={[0, 0, 0.048]}>
              <planeGeometry args={[3.32, 1.72]} />
              <meshStandardMaterial
                color={windowEmissive}
                emissive={windowEmissive}
                emissiveIntensity={windowEmissiveIntensity}
                roughness={0.75}
              />
            </mesh>
            {[-0.85, 0.85].map((mx, mi) => (
              <mesh key={mi} position={[mx, 0, 0.06]} castShadow>
                <boxGeometry args={[0.045, 1.74, 0.024]} />
                <meshStandardMaterial color="#64748b" roughness={0.78} />
              </mesh>
            ))}
          </group>
          {/* Framed Minimalist Botanical Poster on Right Wall */}
          <group position={[3.08, 1.85, -0.85]} rotation={[0, -Math.PI / 2, 0]}>
            <RoundedBoxMesh args={[0.78, 0.96, 0.04]} radius={0.014} color="#c7a278" roughness={0.78} />
            <mesh position={[0, 0, 0.024]}>
              <planeGeometry args={[0.66, 0.84]} />
              <meshStandardMaterial map={posterTex} roughness={0.86} />
            </mesh>
          </group>
          {/* Corner Sculpted Indoor Plant */}
          <ClayBotanicalPlant3D position={[2.45, 0, -1.68]} scale={1.08} potColor="#e5e1d8" />
          {/* Overhead Warm Linear Pendant Bar */}
          <group position={[-0.1, 2.72, -0.58]}>
            <RoundedBoxMesh args={[2.5, 0.055, 0.09]} radius={0.016} color="#334155" roughness={0.55} metalness={0.25} />
            <mesh position={[0, -0.03, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <planeGeometry args={[2.38, 0.055]} />
              <meshStandardMaterial color="#fffbeb" emissive="#fde68a" emissiveIntensity={1.05} />
            </mesh>
          </group>
        </>
      ) : (
        <group position={[1.55, 2.08, -2.23]}>
          <RoundedBoxMesh args={[2.1, 1.48, 0.09]} radius={0.024} color="#475569" roughness={0.8} />
          <mesh position={[0, 0, 0.05]}>
            <planeGeometry args={[1.92, 1.3]} />
            <meshStandardMaterial
              color={windowEmissive}
              emissive={windowEmissive}
              emissiveIntensity={windowEmissiveIntensity}
              roughness={0.8}
            />
          </mesh>
          <mesh position={[0, 0, 0.062]} castShadow>
            <boxGeometry args={[0.05, 1.34, 0.025]} />
            <meshStandardMaterial color="#475569" roughness={0.8} />
          </mesh>
        </group>
      )}

      {/* Cubicle Acoustic Partition (legacy high wall vs PT Nusantara low open-space felt divider) */}
      {isNusantara ? (
        <group position={[-0.1, 0, -0.98]}>
          <RoundedBoxMesh
            args={[3.58, 0.34, 0.055]}
            radius={0.018}
            position={[0, 0.92, 0]}
            color="#6f8f89"
            roughness={0.92}
          />
          <RoundedBoxMesh
            args={[3.62, 0.035, 0.072]}
            radius={0.01}
            position={[0, 1.1, 0]}
            color="#cfa87c"
            roughness={0.78}
          />
        </group>
      ) : (
        <group position={[-0.1, 0, -0.98]}>
          <RoundedBoxMesh
            args={[3.7, 1.32, 0.085]}
            radius={0.026}
            position={[0, 0.68, 0]}
            color={partitionColor}
            roughness={0.9}
          />
          <RoundedBoxMesh
            args={[3.74, 0.055, 0.11]}
            radius={0.015}
            position={[0, 1.35, 0]}
            color="#8f5d38"
            roughness={0.82}
          />
          <RoundedBoxMesh
            args={[0.08, 1.28, 0.88]}
            radius={0.022}
            position={[1.82, 0.66, 0.42]}
            color={partitionColor}
            roughness={0.9}
          />

          {stickyNotes.map((n, i) => (
            <mesh key={i} position={[n.x, n.y, 0.052]} rotation={[0, 0, n.rot]} castShadow>
              <boxGeometry args={[0.12, 0.12, 0.008]} />
              <meshStandardMaterial color={n.c} roughness={0.86} metalness={0.0} />
            </mesh>
          ))}
        </group>
      )}

      {/* Shared Long Office Workstation Desk */}
      <group position={[-0.1, 0, -0.58]}>
        <RoundedBoxMesh
          args={[3.58, 0.065, 0.86]}
          radius={0.028}
          position={[0, 0.74, 0]}
          color={isNusantara ? "#ffffff" : "#b48356"}
          map={isNusantara ? oakDeskTex : undefined}
          roughness={isNusantara ? 0.76 : 0.82}
        />
        {[-1.65, 0, 1.65].map((lx, idx) =>
          [-0.34, 0.34].map((lz, jdx) => (
            <RoundedBoxMesh
              key={`${idx}-${jdx}`}
              args={[0.06, 0.72, 0.06]}
              radius={0.012}
              position={[lx, 0.36, lz]}
              color={isNusantara ? "#64748b" : "#334155"}
              roughness={0.78}
            />
          )),
        )}

        {/* --- IJAL'S WORKSTATION (Local x = +0.85 -> World x = +0.75) --- */}
        <group position={[0.85, 0.772, 0]}>
          <DesktopMonitor3D
            position={[-0.08, 0, -0.18]}
            rotation={[0, -0.08, 0]}
            variant="spreadsheet"
            glowIntensity={monitorGlow}
          />
          <ClayLaptop3D
            position={[-0.56, 0.014, 0.06]}
            rotation={[0, 0.35, 0]}
            variant="chat"
            glowIntensity={monitorGlow * 0.9}
          />
          {/* Focused Cool Screen Glow Spill Toward Ijal's Face */}
          {monitorGlow > 0.95 && (
            <pointLight
              position={[-0.05, 0.36, 0.24]}
              intensity={1.25}
              color="#38bdf8"
              decay={1}
              distance={2.8}
            />
          )}

          {/* Warm Overtime Desk Lamp on Far-Right Corner (illuminates Ijal warmly during night_overtime!) */}
          {lampGlow > 0.25 && (
            <group position={[0.66, 0, -0.22]} rotation={[0, -0.55, 0]}>
              <RoundedBoxMesh args={[0.16, 0.032, 0.16]} radius={0.012} position={[0, 0.016, 0]} color="#334155" roughness={0.82} />
              <mesh position={[0, 0.22, 0]} rotation={[0, 0, 0.16]} castShadow>
                <cylinderGeometry args={[0.016, 0.016, 0.42, 12]} />
                <meshStandardMaterial color="#d97706" roughness={0.78} metalness={0.05} />
              </mesh>
              <mesh position={[-0.08, 0.42, 0.02]} rotation={[0, 0, 0.65]} castShadow>
                <coneGeometry args={[0.12, 0.16, 18]} />
                <meshStandardMaterial color="#b45309" emissive="#fbbf24" emissiveIntensity={lampGlow * 0.28} roughness={0.8} />
              </mesh>
              <pointLight
                position={[-0.18, 0.32, 0.15]}
                intensity={lampGlow * 1.15}
                color="#fbbf24"
                decay={1}
                distance={3.6}
              />
            </group>
          )}

          {/* Keyboard & Mouse */}
          <RoundedBoxMesh
            args={[0.38, 0.018, 0.14]}
            radius={0.006}
            position={[-0.06, 0.01, 0.14]}
            color="#334155"
            roughness={0.84}
          />
          <RoundedBoxMesh
            args={[0.065, 0.022, 0.1]}
            radius={0.01}
            position={[0.24, 0.012, 0.14]}
            color="#475569"
            roughness={0.82}
          />

          {/* Raka's Open/Closing Laptop Placed Beside Ijal (Part 2 S6 & Part 3 S1) */}
          {showRakaLaptop && (
            <ClayLaptop3D
              position={[-0.36, 0.014, 0.22]}
              rotation={[0, 0.18, 0]}
              variant="chat"
              glowIntensity={1.25}
              lidCloseProgress={rakaLaptopClose}
            />
          )}

          {/* Smartphone Lying Beside Keyboard (glows on WA notif or flipped face-down for DND) */}
          {(overtimeLevel !== undefined || phoneLit || phoneFlipped) && (
            <group position={[0.32, 0.014, 0.26]} rotation={[0, -0.25, phoneFlipped ? Math.PI : 0]}>
              <RoundedBoxMesh args={[0.095, 0.014, 0.18]} radius={0.006} color="#18181b" roughness={0.78} />
              <mesh position={[0, 0.008, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <planeGeometry args={[0.082, 0.16]} />
                <meshStandardMaterial
                  color={phoneLit && !phoneFlipped ? "#22c55e" : "#1e293b"}
                  emissive={phoneLit && !phoneFlipped ? "#4ade80" : "#000000"}
                  emissiveIntensity={phoneLit && !phoneFlipped ? 1.35 : 0}
                  roughness={0.7}
                />
              </mesh>
              {/* Camera bump visible cleanly when flipped face-down */}
              <RoundedBoxMesh args={[0.032, 0.006, 0.042]} radius={0.003} position={[-0.022, -0.008, -0.055]} color="#334155" roughness={0.65} />
              {phoneLit && !phoneFlipped && (
                <pointLight position={[0, 0.12, 0]} intensity={0.45} color="#4ade80" decay={1} distance={1.2} />
              )}
            </group>
          )}

          {/* Overtime Paper Coffee Cups & Snack Wrapper */}
          {overtimeLevel === 0 && (
            <PaperCoffeeCup3D position={showRakaLaptop ? [0.40, 0, 0.24] : [-0.34, 0, 0.24]} sleeveMap={activeSleeve} />
          )}
          {overtimeLevel === 1 && (
            <PaperCoffeeCup3D position={[0.42, 0, 0.22]} rotationY={0.3} sleeveMap={activeSleeve} />
          )}
          {overtimeLevel === 2 && (
            <>
              <PaperCoffeeCup3D position={[0.38, 0, 0.22]} rotationY={0.2} sleeveMap={activeSleeve} />
              <PaperCoffeeCup3D position={[-0.34, 0, 0.25]} rotationY={-0.4} sleeveMap={activeSleeve} />
              <PaperCoffeeCup3D position={[0.56, 0, 0.18]} rotationY={0.8} sleeveMap={activeSleeve} />
              {/* Scattered Crumpled Bakery / Bread Wrapper */}
              <RoundedBoxMesh
                args={[0.18, 0.04, 0.13]}
                radius={0.016}
                position={[-0.18, 0.022, 0.29]}
                rotation={[0, 0.35, 0]}
                color="#fef3c7"
                roughness={0.88}
              />
            </>
          )}

          {/* Document Folder Stacks (hidden in clean open-space PT Nusantara desks) */}
          {!isNusantara &&
            folderStacks.map((stack, sIdx) => (
              <group key={sIdx} position={[stack.x, 0, stack.z]}>
                {stack.cols.map((col, fIdx) => (
                  <RoundedBoxMesh
                    key={fIdx}
                    args={[0.24, 0.038, 0.32]}
                    radius={0.008}
                    position={[0, 0.02 + fIdx * 0.04, 0]}
                    rotation={[0, (fIdx % 2 === 0 ? 1 : -1) * 0.08, 0]}
                    color={col}
                    roughness={0.85}
                  />
                ))}
              </group>
            ))}

          {/* Ceramic Coffee Mug & Clean Notebook in PT Nusantara */}
          {isNusantara && (
            <>
              <group position={[0.42, 0, 0.16]}>
                <mesh position={[0, 0.055, 0]} castShadow receiveShadow>
                  <cylinderGeometry args={[0.048, 0.044, 0.11, 20]} />
                  <meshStandardMaterial color="#f5f0e6" roughness={0.55} />
                </mesh>
                <mesh position={[0.046, 0.055, 0]} rotation={[0, 0, Math.PI / 2]}>
                  <torusGeometry args={[0.026, 0.008, 8, 16, Math.PI]} />
                  <meshStandardMaterial color="#f5f0e6" roughness={0.55} />
                </mesh>
              </group>
              <RoundedBoxMesh
                args={[0.24, 0.024, 0.3]}
                radius={0.008}
                position={[0.56, 0.012, -0.14]}
                rotation={[0, -0.12, 0]}
                color="#0f766e"
                roughness={0.78}
              />
            </>
          )}

          {/* Small Cute Succulent Pot */}
          {isNusantara ? (
            <ClayBotanicalPlant3D position={[-0.64, 0, -0.24]} scale={0.34} potColor="#e5e1d8" />
          ) : (
            <group position={[-0.64, 0, -0.24]}>
              <mesh position={[0, 0.06, 0]} castShadow receiveShadow>
                <cylinderGeometry args={[0.065, 0.05, 0.12, 16]} />
                <meshStandardMaterial color="#c2623c" roughness={0.86} metalness={0.0} />
              </mesh>
              {[0, 0.9, -0.8].map((rot, i) => (
                <mesh
                  key={i}
                  position={[i === 0 ? 0 : rot * 0.04, 0.14, 0]}
                  rotation={[0, 0, rot * 0.4]}
                  castShadow
                >
                  <capsuleGeometry args={[0.03, 0.06, 6, 10]} />
                  <meshStandardMaterial color="#16a34a" roughness={0.84} metalness={0.0} />
                </mesh>
              ))}
            </group>
          )}
        </group>

        {/* --- LOLE'S WORKSTATION (Local x = -0.85 -> World x = -0.95) --- */}
        <group position={[-0.85, 0.772, 0]}>
          <DesktopMonitor3D
            position={[-0.08, 0, -0.18]}
            rotation={[0, 0.12, 0]}
            variant={leftMonitorVariant}
            glowIntensity={overtimeLevel === 2 ? 0.08 : monitorGlow * 0.85}
          />
          <RoundedBoxMesh
            args={[0.36, 0.018, 0.14]}
            radius={0.006}
            position={[-0.06, 0.01, 0.14]}
            color="#334155"
            roughness={0.84}
          />
          {!hideLoleNotebook && (
            <RoundedBoxMesh
              args={[0.24, 0.022, 0.3]}
              radius={0.008}
              position={[-0.48, 0.012, 0.1]}
              rotation={[0, -0.16, 0]}
              color="#faf3e0"
              roughness={0.86}
            />
          )}
        </group>
      </group>

      {/* Rolling Office Chairs (sleek sage-teal ergonomic backs in PT Nusantara vs heavy slate in legacy) */}
      <OfficeRollingChair3D
        position={ijalChairPosition}
        rotation={[0, ijalChairRotationY, 0]}
        seatColor={isNusantara ? "#334155" : "#1e293b"}
        backColor={isNusantara ? "#5c7d78" : "#334155"}
      />
      <OfficeRollingChair3D
        position={loleChairPosition}
        rotation={[0, loleChairRotationY, 0]}
        seatColor={isNusantara ? "#334155" : "#1e293b"}
        backColor={isNusantara ? "#5c7d78" : "#475569"}
      />
    </group>
  );
};
