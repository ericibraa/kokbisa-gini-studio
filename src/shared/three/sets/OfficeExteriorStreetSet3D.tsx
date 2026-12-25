import React from "react";
import { useCurrentFrame } from "remotion";
import * as THREE from "three";
import {
  RoundedBoxMesh,
  useSkyGradientTexture,
  useStonePavingBumpTexture,
  useSunsetSkyGradientTexture,
  useWoodGrainTexture,
} from "../StudioBase3D";
import { ClayHelmet3D } from "../ClayCharacterPrimitives";
import { SculptedBackpack3D } from "../IjalCharacter3D";

/**
 * Stylized Clay/Matte Indonesian Matic Scooter ("MotorProp") for Season 2 Ep 3 & Ep 5.
 * Oriented along +Z forward (handlebar front at +0.52, seat & tail at -0.25).
 */
export const ClayMotorScooter3D: React.FC<{
  readonly position?: [number, number, number];
  readonly rotation?: [number, number, number];
  readonly bodyColor?: string;
  readonly accentColor?: string;
  readonly seatColor?: string;
  readonly headlightOn?: boolean;
  readonly helmetOnSeat?: boolean;
  readonly helmetPlacement?: "handlebar" | "seat";
  readonly helmetShellColor?: string;
  readonly helmetStripeColor?: string;
}> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  bodyColor = "#f5ebe0",
  accentColor = "#f59e0b",
  seatColor = "#451a03",
  headlightOn = false,
  helmetOnSeat = false,
  helmetPlacement = "handlebar",
  helmetShellColor = "#1e293b",
  helmetStripeColor = "#fbbf24",
}) => {
  return (
    <group position={position} rotation={rotation}>
      {/* Front & Rear Matte Tires + Alloy Hubs */}
      {[0.54, -0.52].map((wz, idx) => (
        <group key={idx} position={[0, 0.21, wz]} rotation={[0, Math.PI / 2, 0]}>
          <mesh castShadow receiveShadow>
            <torusGeometry args={[0.155, 0.056, 14, 28]} />
            <meshStandardMaterial color="#1e293b" roughness={0.88} metalness={0.05} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.108, 0.108, 0.068, 18]} />
            <meshStandardMaterial color="#94a3b8" roughness={0.45} metalness={0.35} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.042, 0.042, 0.082, 12]} />
            <meshStandardMaterial color="#334155" roughness={0.55} metalness={0.3} />
          </mesh>
        </group>
      ))}

      {/* Front Mudguard & Fork */}
      <mesh position={[0, 0.34, 0.54]} rotation={[-0.22, 0, 0]} scale={[0.9, 0.65, 1.25]} castShadow>
        <sphereGeometry args={[0.145, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.52]} />
        <meshStandardMaterial color={bodyColor} roughness={0.52} metalness={0.04} />
      </mesh>
      <mesh position={[0, 0.48, 0.49]} rotation={[-0.22, 0, 0]} castShadow>
        <cylinderGeometry args={[0.032, 0.038, 0.42, 12]} />
        <meshStandardMaterial color="#475569" roughness={0.55} metalness={0.3} />
      </mesh>

      {/* Step-Through Floorboard */}
      <RoundedBoxMesh
        args={[0.3, 0.09, 0.52]}
        radius={0.03}
        position={[0, 0.27, 0.06]}
        color="#1e293b"
        roughness={0.86}
      />

      {/* Sculpted Front Apron Shield */}
      <group position={[0, 0.62, 0.42]} rotation={[-0.22, 0, 0]}>
        <RoundedBoxMesh
          args={[0.36, 0.52, 0.22]}
          radius={0.08}
          color={bodyColor}
          roughness={0.5}
          metalness={0.05}
        />
        {/* Accent Front Tie */}
        <RoundedBoxMesh
          args={[0.1, 0.3, 0.03]}
          radius={0.015}
          position={[0, -0.02, 0.105]}
          color={accentColor}
          roughness={0.55}
        />
        {/* Round Retro Headlight */}
        <mesh position={[0, 0.16, 0.115]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.088, 0.094, 0.055, 22]} />
          <meshStandardMaterial color="#334155" roughness={0.42} metalness={0.3} />
        </mesh>
        <mesh position={[0, 0.16, 0.144]}>
          <sphereGeometry args={[0.074, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
          <meshStandardMaterial
            color="#fef9c3"
            emissive="#fde047"
            emissiveIntensity={headlightOn ? 1.8 : 0.25}
            roughness={0.22}
          />
        </mesh>
        {headlightOn && (
          <pointLight position={[0, 0.16, 0.35]} intensity={1.4} distance={2.8} color="#fef08a" />
        )}
        {/* Amber Turn Signals */}
        {[-0.125, 0.125].map((tx, idx) => (
          <mesh key={idx} position={[tx, 0.04, 0.105]} scale={[0.7, 1.1, 0.6]}>
            <sphereGeometry args={[0.028, 12, 10]} />
            <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={0.2} roughness={0.3} />
          </mesh>
        ))}
      </group>

      {/* Rear Body Fairing & Tail Light */}
      <group position={[0, 0.5, -0.26]}>
        <RoundedBoxMesh
          args={[0.4, 0.32, 0.68]}
          radius={0.11}
          color={bodyColor}
          roughness={0.5}
          metalness={0.05}
        />
        {/* Side Accent Stripe */}
        {[-0.202, 0.202].map((sx, i) => (
          <RoundedBoxMesh
            key={i}
            args={[0.014, 0.055, 0.42]}
            radius={0.006}
            position={[sx, 0.02, -0.02]}
            color={accentColor}
            roughness={0.55}
          />
        ))}
        {/* Tail Light */}
        <RoundedBoxMesh
          args={[0.14, 0.065, 0.035]}
          radius={0.015}
          position={[0, 0.06, -0.338]}
          color="#dc2626"
          roughness={0.35}
        />
      </group>

      {/* Contoured Leather Seat */}
      <RoundedBoxMesh
        args={[0.31, 0.11, 0.62]}
        radius={0.05}
        position={[0, 0.69, -0.22]}
        rotation={[0.04, 0, 0]}
        color={seatColor}
        roughness={0.84}
      />

      {/* Silver Rear Grab Rail */}
      <mesh position={[0, 0.72, -0.54]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[0.12, 0.016, 8, 18, Math.PI]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.4} metalness={0.45} />
      </mesh>

      {/* Handlebars, Speedo Cowling & Side Mirrors */}
      <group position={[0, 0.94, 0.35]} rotation={[-0.14, 0, 0]}>
        <RoundedBoxMesh args={[0.24, 0.09, 0.14]} radius={0.035} color={bodyColor} roughness={0.52} />
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.02, 0.02, 0.56, 12]} />
          <meshStandardMaterial color="#334155" roughness={0.5} metalness={0.25} />
        </mesh>
        {/* Rubber Grips */}
        {[-0.25, 0.25].map((gx, i) => (
          <mesh key={i} position={[gx, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.027, 0.027, 0.12, 14]} />
            <meshStandardMaterial color="#0f172a" roughness={0.88} />
          </mesh>
        ))}
        {/* Stalks & Round Mirrors */}
        {[-1, 1].map((side) => (
          <group key={side} position={[side * 0.19, 0.04, 0.02]}>
            <mesh position={[side * 0.03, 0.09, 0]} rotation={[0, 0, -side * 0.28]} castShadow>
              <cylinderGeometry args={[0.008, 0.008, 0.19, 8]} />
              <meshStandardMaterial color="#334155" roughness={0.45} metalness={0.35} />
            </mesh>
            <mesh position={[side * 0.06, 0.185, -0.01]} rotation={[0.1, side * 0.25, 0]} castShadow>
              <cylinderGeometry args={[0.056, 0.056, 0.018, 18]} />
              <meshStandardMaterial color="#1e293b" roughness={0.55} metalness={0.15} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Side Muffler + Kickstand */}
      <mesh position={[0.21, 0.24, -0.34]} rotation={[Math.PI / 2 - 0.12, 0, 0]} castShadow>
        <capsuleGeometry args={[0.046, 0.36, 8, 14]} />
        <meshStandardMaterial color="#334155" roughness={0.55} metalness={0.3} />
      </mesh>
      <mesh position={[-0.14, 0.12, -0.05]} rotation={[0, 0, -0.42]} castShadow>
        <cylinderGeometry args={[0.012, 0.012, 0.26, 8]} />
        <meshStandardMaterial color="#1e293b" roughness={0.65} metalness={0.3} />
      </mesh>

      {/* Optional Resting Helmet on Handlebar Grip or Flat on Leather Seat */}
      {helmetOnSeat && (
        <ClayHelmet3D
          position={helmetPlacement === "seat" ? [0, 0.785, -0.2] : [-0.35, 0.84, 0.37]}
          rotation={helmetPlacement === "seat" ? [0.04, 0.14, 0] : [0.42, 0.25, 0.62]}
          scale={helmetPlacement === "seat" ? 0.58 : 0.6}
          shellColor={helmetShellColor}
          stripeColor={helmetStripeColor}
          visorOpen
          showStrap={false}
        />
      )}
    </group>
  );
};

export type OfficeExteriorStreetSetProps = {
  /** Double glass lobby door opening amount 0 (closed) -> 1 (swung open outward). */
  readonly doorOpenProgress?: number;
  /** Enables Season 2 procedural PBR wood/stone textures, gradient sky + drifting clay clouds + sunlit bokeh shafts. */
  readonly enhancedLook?: boolean;
  /** Places Ijal's standalone matte backpack on the street bench or beside it on the sidewalk. */
  readonly showBenchBackpack?: boolean;
  readonly benchBackpackPlacement?: "seat" | "sidewalk";
  /** Widens timber bench from 1.28m (solo) to 1.66m (comfortable two-character seating). */
  readonly wideBench?: boolean;
  /** Switches sky & street mood between bright daylight and warm dusk sunset_orange. */
  readonly lightingPreset?: "daylight" | "sunset_orange";
  /** Renders motorcycle parking bay lines, sign post, and Ijal & Lole's parked scooters. */
  readonly showParkingLot?: boolean;
  readonly ijalHelmetOnMotor?: boolean;
  readonly loleHelmetOnMotor?: boolean;
  readonly ijalMotorHeadlightOn?: boolean;
  readonly ijalMotorPosition?: [number, number, number];
  readonly ijalMotorRotation?: [number, number, number];
};

/**
 * Modular Clay/Matte Exterior Office Lobby & Street Sidewalk Set.
 * Built for Part 5 Finale Post-Credit exit and upgraded for Season 2 / Reels Outdoor Q&A.
 */
export const OfficeExteriorStreetSet: React.FC<OfficeExteriorStreetSetProps> = ({
  doorOpenProgress = 0.72,
  enhancedLook = false,
  showBenchBackpack = false,
  benchBackpackPlacement = "seat",
  wideBench = false,
  lightingPreset = "daylight",
  showParkingLot = false,
  ijalHelmetOnMotor = false,
  loleHelmetOnMotor = false,
  ijalMotorHeadlightOn = false,
  ijalMotorPosition = [1.24, 0, 0.68],
  ijalMotorRotation = [0, -0.35, 0.05],
}) => {
  const frame = useCurrentFrame();
  const clampOpen = Math.max(0, Math.min(1, doorOpenProgress));
  const doorAngle = clampOpen * 1.38;
  const isSunset = lightingPreset === "sunset_orange";

  const daySkyTex = useSkyGradientTexture();
  const sunsetSkyTex = useSunsetSkyGradientTexture();
  const skyTex = isSunset ? sunsetSkyTex : daySkyTex;
  const woodSeatTex = useWoodGrainTexture("#a87043", "#784722", 2, 1);
  const woodBackTex = useWoodGrainTexture("#9a6539", "#6c3f1d", 2, 1);
  const stoneBumpTex = useStonePavingBumpTexture(7, 5);
  const cloudDrift = frame * 0.0022;

  return (
    <group>
      {/* Clear Bright Afternoon / Warm Sunset Sky Backdrop */}
      <mesh position={[0, 4.5, -10]} receiveShadow={false}>
        <planeGeometry args={[28, 16]} />
        <meshBasicMaterial
          color={enhancedLook ? "#ffffff" : isSunset ? "#fdba74" : "#cce7ff"}
          map={enhancedLook ? skyTex : undefined}
        />
      </mesh>

      {/* Season 2 Drifting Matte Clay Clouds & Soft Afternoon Volumetric Sunbeams */}
      {enhancedLook && (
        <group>
          {[
            { base: [-3.2, 5.4, -7.8] as [number, number, number], s: 1.05, speed: 1.0 },
            { base: [1.4, 5.9, -8.4] as [number, number, number], s: 1.25, speed: 0.75 },
            { base: [4.8, 4.8, -7.5] as [number, number, number], s: 0.9, speed: 1.15 },
          ].map((c, idx) => (
            <group
              key={idx}
              position={[c.base[0] + cloudDrift * c.speed, c.base[1], c.base[2]]}
              scale={c.s}
            >
              <mesh position={[0, 0, 0]}>
                <sphereGeometry args={[0.52, 16, 12]} />
                <meshStandardMaterial color={isSunset ? "#fed7aa" : "#ffffff"} roughness={0.95} />
              </mesh>
              <mesh position={[-0.42, -0.1, 0.04]}>
                <sphereGeometry args={[0.38, 14, 10]} />
                <meshStandardMaterial color={isSunset ? "#fdba74" : "#f8fafc"} roughness={0.95} />
              </mesh>
              <mesh position={[0.45, -0.08, -0.02]}>
                <sphereGeometry args={[0.4, 14, 10]} />
                <meshStandardMaterial color={isSunset ? "#fdba74" : "#f8fafc"} roughness={0.95} />
              </mesh>
            </group>
          ))}

          {/* Soft Golden Afternoon Light Shafts + Drifting Bokeh Dust Motes */}
          {[
            { p: [-1.1, 3.2, 0.8] as [number, number, number], r: 0.65, op: isSunset ? 0.065 : 0.045 },
            { p: [1.2, 3.0, 1.3] as [number, number, number], r: 0.82, op: isSunset ? 0.075 : 0.055 },
          ].map((beam, i) => (
            <mesh
              key={i}
              position={beam.p}
              rotation={[0.08, 0, 0.34]}
              renderOrder={2}
            >
              <cylinderGeometry args={[beam.r * 0.45, beam.r, 5.8, 16, 1, true]} />
              <meshBasicMaterial
                color={isSunset ? "#fb923c" : "#fef3c7"}
                transparent
                opacity={beam.op}
                depthWrite={false}
                blending={THREE.AdditiveBlending}
                side={THREE.DoubleSide}
              />
            </mesh>
          ))}

          {[
            [-0.4, 2.1, 1.8],
            [0.85, 2.55, 1.9],
            [1.65, 2.05, 1.65],
            [0.2, 2.85, 2.1],
            [2.05, 1.75, 2.0],
          ].map(([mx, my, mz], i) => {
            const floatY = Math.sin(frame * 0.03 + i * 1.4) * 0.045;
            return (
              <mesh key={i} position={[mx, my + floatY, mz]}>
                <sphereGeometry args={[0.018, 8, 8]} />
                <meshBasicMaterial
                  color="#fef08a"
                  transparent
                  opacity={0.45}
                  depthWrite={false}
                  blending={THREE.AdditiveBlending}
                />
              </mesh>
            );
          })}
        </group>
      )}

      {/* Clean Light Warm Paved Sidewalk Floor (z: -2.2 .. +2.25) */}
      <mesh position={[0, -0.04, 0]} receiveShadow>
        <boxGeometry args={[14.0, 0.08, 4.6]} />
        <meshStandardMaterial
          color="#e2e0da"
          bumpMap={enhancedLook ? stoneBumpTex : undefined}
          bumpScale={0.008}
          roughness={0.88}
          metalness={0.0}
        />
      </mesh>

      {/* Raised Granite Sidewalk Curb (z = 2.25) */}
      <RoundedBoxMesh
        args={[14.0, 0.12, 0.22]}
        radius={0.02}
        position={[0, 0.04, 2.25]}
        color="#cbd5e1"
        roughness={0.86}
      />

      {/* Matte Asphalt Street Road (z: 2.36 .. 8.5) */}
      <mesh position={[0, -0.08, 5.4]} receiveShadow>
        <boxGeometry args={[16.0, 0.08, 6.2]} />
        <meshStandardMaterial color="#334155" roughness={0.92} metalness={0.0} />
      </mesh>
      {/* Clean White Dashed Road Markings */}
      {[-4.2, -2.0, 0.2, 2.4, 4.6].map((rx, i) => (
        <mesh key={i} position={[rx, -0.036, 4.4]} receiveShadow>
          <boxGeometry args={[1.1, 0.01, 0.14]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.88} />
        </mesh>
      ))}

      {/* Subtle Sidewalk Paving Joint Lines */}
      {[-4, -2.6, -1.2, 0.2, 1.6, 3.0, 4.4].map((jx, i) => (
        <mesh key={i} position={[jx, 0.002, 0.45]} receiveShadow>
          <boxGeometry args={[0.02, 0.004, 3.3]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.9} />
        </mesh>
      ))}

      {/* Office Lobby Building Facade (z = -1.75) */}
      <group position={[0, 0, -1.75]}>
        {/* Warm Interior Lobby Glow Recessed Behind Glass */}
        <mesh position={[0, 1.4, -0.35]}>
          <boxGeometry args={[4.2, 2.8, 0.2]} />
          <meshStandardMaterial color="#fef3c7" emissive="#fde68a" emissiveIntensity={0.35} roughness={0.85} />
        </mesh>

        {/* Left & Right Limestone Architectural Facade Pillars/Walls */}
        <RoundedBoxMesh
          args={[3.6, 4.6, 0.55]}
          radius={0.04}
          position={[-2.78, 2.3, 0]}
          color="#d6d3cb"
          bumpMap={enhancedLook ? stoneBumpTex : undefined}
          bumpScale={0.006}
          roughness={0.88}
        />
        <RoundedBoxMesh
          args={[3.6, 4.6, 0.55]}
          radius={0.04}
          position={[2.78, 2.3, 0]}
          color="#d6d3cb"
          bumpMap={enhancedLook ? stoneBumpTex : undefined}
          bumpScale={0.006}
          roughness={0.88}
        />
        {/* Upper Facade Header Lintel */}
        <RoundedBoxMesh
          args={[2.4, 2.0, 0.55]}
          radius={0.04}
          position={[0, 3.6, 0]}
          color="#cfc9be"
          bumpMap={enhancedLook ? stoneBumpTex : undefined}
          bumpScale={0.006}
          roughness={0.88}
        />

        {/* Minimalist Charcoal Architectural Awning Canopy over Lobby Entrance */}
        <RoundedBoxMesh
          args={[3.15, 0.14, 1.15]}
          radius={0.03}
          position={[0, 2.52, 0.62]}
          color="#1e293b"
          roughness={0.82}
        />

        {/* Double Lobby Door Outer Frame */}
        <RoundedBoxMesh
          args={[0.1, 2.45, 0.22]}
          radius={0.02}
          position={[-0.98, 1.225, 0.16]}
          color="#334155"
          roughness={0.8}
        />
        <RoundedBoxMesh
          args={[0.1, 2.45, 0.22]}
          radius={0.02}
          position={[0.98, 1.225, 0.16]}
          color="#334155"
          roughness={0.8}
        />
        <RoundedBoxMesh
          args={[2.06, 0.1, 0.22]}
          radius={0.02}
          position={[0, 2.48, 0.16]}
          color="#334155"
          roughness={0.8}
        />

        {/* Left Swinging Tempered Glass Door Leaf (pivots from outer left hinge x=-0.92) */}
        <group position={[-0.92, 0, 0.18]} rotation={[0, -doorAngle, 0]}>
          <group position={[0.45, 1.21, 0]}>
            <RoundedBoxMesh args={[0.88, 2.36, 0.045]} radius={0.01} color="#bae6fd" roughness={0.45} />
            <mesh position={[0, 0, 0]}>
              <boxGeometry args={[0.78, 2.16, 0.052]} />
              <meshStandardMaterial color="#e0f2fe" roughness={0.35} transparent opacity={0.48} />
            </mesh>
            {/* Stainless Push Bar Handle */}
            <RoundedBoxMesh
              args={[0.05, 0.56, 0.06]}
              radius={0.015}
              position={[0.31, -0.08, 0.055]}
              color="#94a3b8"
              roughness={0.55}
              metalness={0.25}
            />
          </group>
        </group>

        {/* Right Swinging Tempered Glass Door Leaf (pivots from outer right hinge x=+0.92) */}
        <group position={[0.92, 0, 0.18]} rotation={[0, doorAngle * 0.45, 0]}>
          <group position={[-0.45, 1.21, 0]}>
            <RoundedBoxMesh args={[0.88, 2.36, 0.045]} radius={0.01} color="#bae6fd" roughness={0.45} />
            <mesh position={[0, 0, 0]}>
              <boxGeometry args={[0.78, 2.16, 0.052]} />
              <meshStandardMaterial color="#e0f2fe" roughness={0.35} transparent opacity={0.48} />
            </mesh>
            <RoundedBoxMesh
              args={[0.05, 0.56, 0.06]}
              radius={0.015}
              position={[-0.31, -0.08, 0.055]}
              color="#94a3b8"
              roughness={0.55}
              metalness={0.25}
            />
          </group>
        </group>
      </group>

      {/* Street Side Bench (hidden cleanly when motorcycle parking bay is active) */}
      {!showParkingLot && (
        <group position={[1.45, 0, 1.25]} rotation={[0, -0.18, 0]}>
          {/* Seat Slats */}
          <RoundedBoxMesh
            args={[wideBench ? 1.66 : 1.28, 0.075, 0.44]}
            radius={0.02}
            position={[0, 0.44, 0]}
            color={enhancedLook ? "#ffffff" : "#a87043"}
            map={enhancedLook ? woodSeatTex : undefined}
            roughness={0.84}
          />
          {/* Backrest Slats */}
          <RoundedBoxMesh
            args={[wideBench ? 1.66 : 1.28, 0.32, 0.07]}
            radius={0.02}
            position={[0, 0.72, -0.2]}
            rotation={[-0.14, 0, 0]}
            color={enhancedLook ? "#ffffff" : "#9a6539"}
            map={enhancedLook ? woodBackTex : undefined}
            roughness={0.84}
          />
          {/* Standalone Resting Backpack Prop on Bench Seat or Ground Sidewalk */}
          {showBenchBackpack && (
            <SculptedBackpack3D
              standalone
              showStraps={false}
              position={
                benchBackpackPlacement === "sidewalk"
                  ? [wideBench ? 1.0 : 0.82, 0.0, 0.06]
                  : [0.38, 0.478, -0.02]
              }
              rotation={[0, benchBackpackPlacement === "sidewalk" ? -0.34 : -0.22, 0]}
            />
          )}
          {/* Frame Legs */}
          {[wideBench ? -0.68 : -0.5, wideBench ? 0.68 : 0.5].map((bx, i) => (
            <group key={i} position={[bx, 0, 0]}>
              <RoundedBoxMesh args={[0.07, 0.44, 0.42]} radius={0.015} position={[0, 0.22, 0]} color="#1e293b" roughness={0.82} />
              <RoundedBoxMesh args={[0.06, 0.42, 0.07]} radius={0.015} position={[0, 0.62, -0.245]} color="#1e293b" roughness={0.82} />
            </group>
          ))}
        </group>
      )}

      {/* Motorcycle Parking Bay + Parked Clay Scooters (Season 2 Ep 3 & Ep 5) */}
      {showParkingLot && (
        <group>
          {/* Painted White Parking Bay Lines on Right Apron */}
          {[0.76, 1.7, 2.66].map((lx, idx) => (
            <mesh key={idx} position={[lx, 0.004, 0.78]} rotation={[0, -0.35, 0]} receiveShadow>
              <boxGeometry args={[0.045, 0.006, 1.55]} />
              <meshStandardMaterial color="#f8fafc" roughness={0.85} />
            </mesh>
          ))}
          <mesh position={[1.7, 0.004, 0.08]} rotation={[0, -0.35, 0]} receiveShadow>
            <boxGeometry args={[1.98, 0.006, 0.045]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.85} />
          </mesh>

          {/* Minimalist Blue/White Parking Pole Sign */}
          <group position={[2.82, 0, -0.22]}>
            <mesh position={[0, 0.9, 0]} castShadow>
              <cylinderGeometry args={[0.028, 0.032, 1.8, 12]} />
              <meshStandardMaterial color="#475569" roughness={0.75} metalness={0.2} />
            </mesh>
            <RoundedBoxMesh args={[0.36, 0.42, 0.04]} radius={0.02} position={[0, 1.85, 0]} color="#1d4ed8" roughness={0.7} />
            <RoundedBoxMesh args={[0.3, 0.36, 0.044]} radius={0.015} position={[0, 1.85, 0]} color="#eff6ff" roughness={0.75} />
            <RoundedBoxMesh args={[0.24, 0.3, 0.048]} radius={0.01} position={[0, 1.85, 0]} color="#1d4ed8" roughness={0.7} />
          </group>

          {/* Ijal's Parked Cream & Amber Matic Scooter */}
          <ClayMotorScooter3D
            position={ijalMotorPosition}
            rotation={ijalMotorRotation}
            bodyColor="#f5ebe0"
            accentColor="#f59e0b"
            seatColor="#451a03"
            headlightOn={ijalMotorHeadlightOn}
            helmetOnSeat={ijalHelmetOnMotor}
            helmetShellColor="#1e293b"
            helmetStripeColor="#fbbf24"
          />

          {/* Lole's Parked Charcoal & Crimson Matic Scooter */}
          <ClayMotorScooter3D
            position={[2.18, 0, 1.02]}
            rotation={[0, -0.35, 0.05]}
            bodyColor="#475569"
            accentColor="#ef4444"
            seatColor="#1c1917"
            helmetOnSeat={loleHelmetOnMotor}
            helmetShellColor="#334155"
            helmetStripeColor="#ef4444"
          />
        </group>
      )}

      {/* Urban Potted Planter Tree (Flanking left facade so sidewalk tracking stays unobstructed) */}
      <group position={[-2.55, 0, -0.35]}>
        <RoundedBoxMesh
          args={[0.72, 0.48, 0.72]}
          radius={0.04}
          position={[0, 0.24, 0]}
          color="#c2623c"
          roughness={0.86}
        />
        <mesh position={[0, 0.46, 0]} receiveShadow>
          <boxGeometry args={[0.62, 0.04, 0.62]} />
          <meshStandardMaterial color="#451a03" roughness={0.92} />
        </mesh>
        <mesh position={[0, 1.05, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.065, 0.09, 1.25, 14]} />
          <meshStandardMaterial color="#6b4423" roughness={0.88} />
        </mesh>
        {[
          { p: [0, 1.85, 0] as [number, number, number], r: 0.44, c: "#15803d" },
          { p: [-0.26, 1.66, 0.14] as [number, number, number], r: 0.3, c: "#16a34a" },
          { p: [0.24, 1.72, -0.12] as [number, number, number], r: 0.32, c: "#22c55e" },
          { p: [0.06, 2.08, 0.1] as [number, number, number], r: 0.28, c: "#16a34a" },
        ].map((crown, i) => (
          <mesh key={i} position={crown.p} castShadow receiveShadow>
            <sphereGeometry args={[crown.r, 18, 16]} />
            <meshStandardMaterial color={crown.c} roughness={0.85} />
          </mesh>
        ))}
      </group>

      {/* Slim Dark Charcoal Street Lamp Post */}
      <group position={[2.42, 0, 1.78]}>
        <mesh position={[0, 1.65, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.045, 0.065, 3.3, 14]} />
          <meshStandardMaterial color="#1e293b" roughness={0.82} />
        </mesh>
        <RoundedBoxMesh
          args={[0.45, 0.06, 0.07]}
          radius={0.015}
          position={[-0.2, 3.28, 0]}
          color="#1e293b"
          roughness={0.82}
        />
        <RoundedBoxMesh
          args={[0.24, 0.08, 0.16]}
          radius={0.02}
          position={[-0.38, 3.22, 0]}
          color="#fef3c7"
          roughness={0.75}
        />
        {isSunset && (
          <pointLight position={[-0.38, 3.05, 0]} intensity={1.35} distance={4.5} color="#fde68a" />
        )}
      </group>
    </group>
  );
};
