import React from "react";
import { useCurrentFrame } from "remotion";
import * as THREE from "three";
import {
  RoundedBoxMesh,
  useParkingSignTexture,
  useStonePavingBumpTexture,
  useSunsetSkyGradientTexture,
} from "../StudioBase3D";
import { ClayMotorScooter3D } from "./OfficeExteriorStreetSet3D";

export type ParkingLotSetProps = {
  /** Keeps Ijal & Lole's helmets resting on scooter seats before they put them on. */
  readonly ijalHelmetOnMotor?: boolean;
  readonly loleHelmetOnMotor?: boolean;
  /** Switches Ijal's scooter headlight on when preparing to leave. */
  readonly ijalMotorHeadlightOn?: boolean;
  /** Switches Lole's scooter headlight on too (optional). */
  readonly loleMotorHeadlightOn?: boolean;
  /** Controls resting helmet placement ("handlebar" default preserves existing Ep 3/5 shots; "seat" sets helmets upright on seat). */
  readonly restingHelmetPlacement?: "handlebar" | "seat";
  readonly ijalMotorPosition?: [number, number, number];
  readonly ijalMotorRotation?: [number, number, number];
};

const BACKGROUND_BIKES: readonly {
  readonly pos: [number, number, number];
  readonly rotY: number;
  readonly body: string;
  readonly accent: string;
  readonly seat: string;
  readonly helmetOnSeat?: boolean;
}[] = [
  // Neighboring bikes in foreground row flanking Lole (-0.65) and Ijal (+0.65)
  { pos: [-3.02, 0, -0.16], rotY: -0.06, body: "#e2e8f0", accent: "#2563eb", seat: "#1e293b", helmetOnSeat: false },
  { pos: [-1.86, 0, -0.14], rotY: 0.08, body: "#0f766e", accent: "#94a3b8", seat: "#1c1917", helmetOnSeat: true },
  { pos: [1.86, 0, -0.15], rotY: -0.08, body: "#881337", accent: "#cbd5e1", seat: "#1c1917", helmetOnSeat: true },
  { pos: [3.02, 0, -0.18], rotY: 0.06, body: "#3f6212", accent: "#facc15", seat: "#292524", helmetOnSeat: false },
  // Back row parked cleanly under the parking shelter canopy (z = -2.45)
  { pos: [-3.05, 0, -2.42], rotY: 0.04, body: "#334155", accent: "#38bdf8", seat: "#0f172a" },
  { pos: [-1.88, 0, -2.46], rotY: -0.05, body: "#f8fafc", accent: "#ef4444", seat: "#451a03" },
  { pos: [-0.65, 0, -2.44], rotY: 0.03, body: "#1e3a8a", accent: "#fbbf24", seat: "#1c1917" },
  { pos: [0.65, 0, -2.45], rotY: -0.04, body: "#52525b", accent: "#22c55e", seat: "#1c1917" },
  { pos: [1.88, 0, -2.42], rotY: 0.06, body: "#fef3c7", accent: "#d97706", seat: "#451a03" },
  { pos: [3.05, 0, -2.46], rotY: -0.05, body: "#1e293b", accent: "#94a3b8", seat: "#0f172a" },
];

/**
 * Dedicated Office Motorcycle Parking Lot Set ("Area Parkir Motor") at golden sunset hour.
 * Features dark asphalt stalls, wheel-stoppers, covered steel parking shelter, P PARKIR MOTOR signage,
 * perimeter fence & trees, plus 10+ surrounding parked scooters so Ep 3 & Ep 5 feel authentically grounded.
 */
export const ParkingLotSet: React.FC<ParkingLotSetProps> = ({
  ijalHelmetOnMotor = false,
  loleHelmetOnMotor = false,
  ijalMotorHeadlightOn = false,
  loleMotorHeadlightOn = false,
  restingHelmetPlacement = "handlebar",
  ijalMotorPosition = [0.65, 0, -0.05],
  ijalMotorRotation = [0, -0.24, 0],
}) => {
  const frame = useCurrentFrame();
  const sunsetSkyTex = useSunsetSkyGradientTexture();
  const signTex = useParkingSignTexture();
  const asphaltBump = useStonePavingBumpTexture(10, 8);
  const cloudDrift = frame * 0.002;

  return (
    <group>
      {/* Golden-Hour Sunset Sky Backdrop */}
      <mesh position={[0, 5.2, -11]} receiveShadow={false}>
        <planeGeometry args={[52, 22]} />
        <meshBasicMaterial color="#ffffff" map={sunsetSkyTex} />
      </mesh>

      {/* Drifting Dusk Clouds + Golden Sunbeams */}
      {[
        { base: [-3.4, 5.6, -8.2] as [number, number, number], s: 1.1, speed: 1.0 },
        { base: [1.6, 6.1, -8.8] as [number, number, number], s: 1.3, speed: 0.72 },
        { base: [5.0, 5.0, -7.8] as [number, number, number], s: 0.92, speed: 1.1 },
      ].map((c, idx) => (
        <group key={idx} position={[c.base[0] + cloudDrift * c.speed, c.base[1], c.base[2]]} scale={c.s}>
          <mesh>
            <sphereGeometry args={[0.52, 16, 12]} />
            <meshStandardMaterial color="#fed7aa" roughness={0.95} />
          </mesh>
          <mesh position={[-0.42, -0.1, 0.04]}>
            <sphereGeometry args={[0.38, 14, 10]} />
            <meshStandardMaterial color="#fdba74" roughness={0.95} />
          </mesh>
          <mesh position={[0.45, -0.08, -0.02]}>
            <sphereGeometry args={[0.4, 14, 10]} />
            <meshStandardMaterial color="#fdba74" roughness={0.95} />
          </mesh>
        </group>
      ))}

      {/* Soft Dusk Bokeh Dust Motes */}
      {[
        [-1.1, 2.3, 1.5],
        [0.45, 2.6, 1.2],
        [1.55, 2.1, 1.4],
        [-0.25, 2.9, 0.6],
      ].map(([mx, my, mz], i) => (
        <mesh key={i} position={[mx, my + Math.sin(frame * 0.03 + i * 1.3) * 0.04, mz]}>
          <sphereGeometry args={[0.02, 8, 8]} />
          <meshBasicMaterial
            color="#fde68a"
            transparent
            opacity={0.42}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}

      {/* Wide Matte Dark Asphalt Parking Surface */}
      <mesh position={[0, -0.05, 0.4]} receiveShadow>
        <boxGeometry args={[20.0, 0.1, 14.0]} />
        <meshStandardMaterial
          color="#273142"
          bumpMap={asphaltBump}
          bumpScale={0.01}
          roughness={0.92}
          metalness={0.0}
        />
      </mesh>

      {/* Painted White Motorcycle Stall Dividers (Foreground Row z: -0.95..+0.88) */}
      {[-3.65, -2.45, -1.25, 0.0, 1.25, 2.45, 3.65].map((lx, idx) => (
        <mesh key={idx} position={[lx, 0.004, -0.05]} receiveShadow>
          <boxGeometry args={[0.055, 0.006, 1.82]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.86} />
        </mesh>
      ))}
      {/* Back Row Stall Lines (z: -3.3..-1.55) */}
      {[-3.65, -2.45, -1.25, 0.0, 1.25, 2.45, 3.65].map((lx, idx) => (
        <mesh key={`back-${idx}`} position={[lx, 0.004, -2.42]} receiveShadow>
          <boxGeometry args={[0.055, 0.006, 1.72]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.86} />
        </mesh>
      ))}

      {/* Yellow/Black Concrete Divider Curb Between Foreground & Back Rows (z = -1.15) */}
      <RoundedBoxMesh
        args={[9.5, 0.11, 0.24]}
        radius={0.025}
        position={[0, 0.055, -1.15]}
        color="#334155"
        roughness={0.88}
      />
      {[-3.2, -2.0, -0.8, 0.4, 1.6, 2.8].map((sx, idx) => (
        <mesh key={idx} position={[sx, 0.112, -1.15]} receiveShadow>
          <boxGeometry args={[0.45, 0.012, 0.242]} />
          <meshStandardMaterial color="#eab308" roughness={0.82} />
        </mesh>
      ))}

      {/* Front Parking Lane Dashed Markings (z = +1.85) */}
      {[-3.6, -1.8, 0.0, 1.8, 3.6].map((rx, idx) => (
        <mesh key={idx} position={[rx, 0.004, 1.85]} receiveShadow>
          <boxGeometry args={[0.95, 0.006, 0.1]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.86} />
        </mesh>
      ))}

      {/* Covered Motorcycle Parking Shelter Canopy Over Back Row (z = -3.45 .. -1.4) */}
      <group>
        {/* Steel Support Pillars */}
        {[-3.65, -1.25, 1.25, 3.65].map((px, idx) => (
          <group key={idx} position={[px, 0, -2.95]}>
            <mesh position={[0, 1.32, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.045, 0.052, 2.64, 12]} />
              <meshStandardMaterial color="#1e293b" roughness={0.75} metalness={0.25} />
            </mesh>
            {/* Concrete Pillar Footing */}
            <RoundedBoxMesh args={[0.2, 0.18, 0.2]} radius={0.02} position={[0, 0.09, 0]} color="#475569" roughness={0.88} />
            {/* Slanted Roof Truss Arm */}
            <RoundedBoxMesh
              args={[0.08, 0.08, 2.25]}
              radius={0.015}
              position={[0, 2.64, 0.65]}
              rotation={[0.09, 0, 0]}
              color="#1e293b"
              roughness={0.75}
            />
          </group>
        ))}

        {/* Translucent Slate Polycarbonate Roof Canopy */}
        <RoundedBoxMesh
          args={[8.6, 0.06, 2.4]}
          radius={0.02}
          position={[0, 2.68, -2.3]}
          rotation={[0.09, 0, 0]}
          color="#334155"
          roughness={0.55}
          metalness={0.12}
        />

        {/* Warm Overhead Canopy Tube Lights illuminating back row bikes */}
        {[-2.2, 0.0, 2.2].map((lx, idx) => (
          <group key={idx} position={[lx, 2.58, -2.25]}>
            <RoundedBoxMesh args={[0.95, 0.04, 0.08]} radius={0.01} color="#fef3c7" roughness={0.4} />
            <mesh position={[0, -0.01, 0]}>
              <boxGeometry args={[0.9, 0.03, 0.06]} />
              <meshStandardMaterial color="#fef9c3" emissive="#fde68a" emissiveIntensity={1.6} />
            </mesh>
          </group>
        ))}
        <pointLight position={[0, 2.35, -2.1]} intensity={1.8} distance={7.5} color="#fde68a" />
      </group>

      {/* Parking Perimeter Low Wall, Metal Fence & Dusk Trees (z = -4.05) */}
      <group position={[0, 0, -4.05]}>
        <RoundedBoxMesh args={[16.0, 0.72, 0.24]} radius={0.03} position={[0, 0.36, 0]} color="#94a3b8" roughness={0.88} />
        <RoundedBoxMesh args={[16.0, 0.06, 0.28]} radius={0.015} position={[0, 0.74, 0]} color="#475569" roughness={0.85} />
        {/* Fence Top Rail & Vertical Posts */}
        <mesh position={[0, 1.42, 0]}>
          <boxGeometry args={[16.0, 0.045, 0.05]} />
          <meshStandardMaterial color="#1e293b" roughness={0.8} metalness={0.2} />
        </mesh>
        {Array.from({ length: 24 }).map((_, i) => (
          <mesh key={i} position={[-5.75 + i * 0.5, 1.08, 0]}>
            <boxGeometry args={[0.035, 0.7, 0.035]} />
            <meshStandardMaterial color="#1e293b" roughness={0.8} metalness={0.2} />
          </mesh>
        ))}

        {/* Background Perimeter Trees */}
        {[-3.8, -1.6, 1.8, 4.1].map((tx, idx) => (
          <group key={idx} position={[tx, 0, -0.85]}>
            <mesh position={[0, 1.35, 0]} castShadow>
              <cylinderGeometry args={[0.09, 0.13, 2.7, 12]} />
              <meshStandardMaterial color="#573b26" roughness={0.9} />
            </mesh>
            {[
              { p: [0, 2.85, 0] as [number, number, number], r: 0.72, c: "#166534" },
              { p: [-0.42, 2.55, 0.18] as [number, number, number], r: 0.48, c: "#15803d" },
              { p: [0.42, 2.6, -0.15] as [number, number, number], r: 0.52, c: "#14532d" },
            ].map((crown, ci) => (
              <mesh key={ci} position={crown.p}>
                <sphereGeometry args={[crown.r, 14, 12]} />
                <meshStandardMaterial color={crown.c} roughness={0.88} />
              </mesh>
            ))}
          </group>
        ))}
      </group>

      {/* Crisp Blue "P PARKIR MOTOR" Signpost on Divider Curb */}
      <group position={[2.22, 0, -1.14]}>
        <mesh position={[0, 0.93, 0]} castShadow>
          <cylinderGeometry args={[0.03, 0.034, 1.86, 12]} />
          <meshStandardMaterial color="#475569" roughness={0.72} metalness={0.25} />
        </mesh>
        <RoundedBoxMesh args={[0.48, 0.58, 0.045]} radius={0.02} position={[0, 2.15, 0]} color="#1e3a8a" roughness={0.7} />
        <mesh position={[0, 2.15, 0.025]}>
          <planeGeometry args={[0.44, 0.54]} />
          <meshStandardMaterial map={signTex} roughness={0.62} />
        </mesh>
      </group>

      {/* Warm Parking Area Pole Lamp (Left Edge) */}
      <group position={[-2.42, 0, -1.12]}>
        <mesh position={[0, 1.75, 0]} castShadow>
          <cylinderGeometry args={[0.042, 0.056, 3.5, 12]} />
          <meshStandardMaterial color="#1e293b" roughness={0.82} />
        </mesh>
        <RoundedBoxMesh args={[0.44, 0.06, 0.07]} radius={0.015} position={[0.2, 3.48, 0]} color="#1e293b" roughness={0.82} />
        <RoundedBoxMesh args={[0.24, 0.08, 0.15]} radius={0.02} position={[0.38, 3.42, 0]} color="#fef3c7" roughness={0.72} />
        <pointLight position={[0.38, 3.25, 0]} intensity={1.4} distance={5.5} color="#fde68a" />
      </group>

      {/* Surrounding Parked Scooters Filling the Parking Lot */}
      {BACKGROUND_BIKES.map((b, idx) => (
        <ClayMotorScooter3D
          key={idx}
          position={b.pos}
          rotation={[0, b.rotY, restingHelmetPlacement === "seat" ? 0.02 : 0.05]}
          bodyColor={b.body}
          accentColor={b.accent}
          seatColor={b.seat}
          helmetOnSeat={b.helmetOnSeat}
          helmetPlacement={restingHelmetPlacement}
        />
      ))}

      {/* Lole's Parked Charcoal & Crimson Scooter (Left-Center Bay) */}
      <ClayMotorScooter3D
        position={[-0.65, 0, -0.05]}
        rotation={[0, 0.24, 0]}
        bodyColor="#475569"
        accentColor="#ef4444"
        seatColor="#1c1917"
        headlightOn={loleMotorHeadlightOn}
        helmetOnSeat={loleHelmetOnMotor}
        helmetPlacement={restingHelmetPlacement}
        helmetShellColor="#334155"
        helmetStripeColor="#ef4444"
      />

      {/* Ijal's Parked Cream & Amber Scooter (Right-Center Bay) */}
      <ClayMotorScooter3D
        position={ijalMotorPosition}
        rotation={ijalMotorRotation}
        bodyColor="#f5ebe0"
        accentColor="#f59e0b"
        seatColor="#451a03"
        headlightOn={ijalMotorHeadlightOn}
        helmetOnSeat={ijalHelmetOnMotor}
        helmetPlacement={restingHelmetPlacement}
        helmetShellColor="#1e293b"
        helmetStripeColor="#fbbf24"
      />
    </group>
  );
};
