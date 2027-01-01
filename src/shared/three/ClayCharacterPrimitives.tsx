import { levelShoe } from "./ijalBlocking";
import React, { useMemo } from "react";
import { useCurrentFrame } from "remotion";
import type * as THREE from "three";
import {
  ClayRibbedBand3D,
  ClaySculptedHand3D,
  evalHeadSurface,
  type HeadEllipsoid,
  projectCurveOntoHead,
  TaperedClayCurve3D,
} from "./ClaySculptHelpers";

export type MouthPreset = "neutral" | "smile" | "open_talk" | "shock_o";

export type ArmJointConfig = {
  readonly shoulder: [number, number, number];
  readonly elbowPitch: number;
  readonly elbowYaw?: number;
  readonly elbowRoll?: number;
  readonly handOpen?: number;
};

export function useClayIdleMotion(
  seed: number,
  isSpeaking: boolean | number,
  isSleepy = false,
  smoothMotion = false,
) {
  const frame = useCurrentFrame();
  const phase = frame + seed * 37;

  const breathY = smoothMotion
    ? Math.sin(phase * 0.072) * 0.009 + Math.sin(phase * 0.036 + 0.8) * 0.003
    : Math.sin(phase * 0.08) * 0.01;
  const torsoIdlePitch = smoothMotion
    ? Math.sin(phase * 0.052 - 0.35) * 0.015
    : Math.sin(phase * 0.055) * 0.016;
  const headTiltIdleZ = smoothMotion
    ? Math.sin(phase * 0.038 - 0.65) * 0.017 + Math.sin(phase * 0.019 + 1.1) * 0.008
    : Math.sin(phase * 0.04) * 0.016;
  const weight = Number(isSpeaking);
  const headTalkNod = isSpeaking
    ? smoothMotion
      ? Math.sin(phase * 0.3 - 0.3) * 0.028 + Math.sin(phase * 0.14) * 0.014
      : Math.sin(phase * 0.34) * 0.032
    : 0;
  const headTalkTilt = isSpeaking
    ? smoothMotion
      ? Math.cos(phase * 0.19 - 0.4) * 0.026
      : Math.cos(phase * 0.22) * 0.028
    : 0;

  let blink: number;
  if (isSleepy) {
    blink = 0.26;
  } else if (smoothMotion) {
    // Organic 7-frame ease blink (2 close, 1 hold, 4 open)
    const blinkCycle = ((phase % 112) + 112) % 112;
    if (blinkCycle >= 104 && blinkCycle <= 110) {
      const t = (blinkCycle - 104) / 6;
      const curve = t < 0.35 ? t / 0.35 : t < 0.5 ? 1 : 1 - (t - 0.5) / 0.5;
      const eased = curve * curve * (3 - 2 * curve);
      blink = 1 - eased * 0.92;
    } else {
      blink = 1;
    }
  } else {
    const blinkCycle = ((phase % 104) + 104) % 104;
    blink = blinkCycle >= 99 ? 0.12 : 1;
  }

  return {
    frame,
    breathY,
    torsoIdlePitch,
    headTiltIdleZ: headTiltIdleZ + weight * headTalkTilt,
    headTalkNod: weight * headTalkNod,
    blink,
  };
}

export const ClayMouth3D: React.FC<{
  readonly preset: MouthPreset;
  readonly mouthOpen?: number;
  readonly skinTone?: string;
  readonly lipColor?: string;
  readonly position?: [number, number, number];
  /** Optional head ellipsoid dimensions to project & tilt mouth flush against curved cheek/chin (eliminates side-view gap). */
  readonly hugHead?: HeadEllipsoid;
}> = ({
  preset,
  mouthOpen = 0,
  skinTone = "#c48152",
  lipColor,
  position = [0, -0.106, 0.292],
  hugHead,
}) => {
  const openAmount = Math.max(0, Math.min(1, mouthOpen));
  const mouthY = position[1];

  const { smilePts, smileRadii, neutralPts, neutralRadii } = useMemo(() => {
    if (!hugHead) {
      return {
        smilePts: [] as [number, number, number][],
        smileRadii: [] as number[],
        neutralPts: [] as [number, number, number][],
        neutralRadii: [] as number[],
      };
    }
    const baseOff = (hugHead.inset ?? 0) + 0.002;
    return {
      smilePts: projectCurveOntoHead(
        [
          [-0.048, mouthY + 0.015],
          [-0.022, mouthY - 0.001],
          [0, mouthY - 0.006],
          [0.022, mouthY - 0.001],
          [0.048, mouthY + 0.015],
        ],
        hugHead,
        baseOff,
      ),
      smileRadii: [0.0046, 0.0072, 0.0078, 0.0072, 0.0046],
      neutralPts: projectCurveOntoHead(
        [
          [-0.038, mouthY + 0.003],
          [-0.016, mouthY],
          [0, mouthY - 0.001],
          [0.016, mouthY],
          [0.038, mouthY + 0.003],
        ],
        hugHead,
        baseOff,
      ),
      neutralRadii: [0.0048, 0.0068, 0.0072, 0.0068, 0.0048],
    };
  }, [hugHead, mouthY]);

  if (hugHead) {
    const surface = evalHeadSurface(0, mouthY, hugHead, hugHead.inset ?? 0);
    const rimColor = lipColor ?? skinTone;

    if (preset === "shock_o") {
      const scaleO = 0.88 + openAmount * 0.28;
      return (
        <group
          position={[surface.position[0], surface.position[1], surface.position[2] - 0.001]}
          rotation={surface.rotation}
          scale={[scaleO, scaleO * 1.12, 0.72]}
        >
          <mesh>
            <torusGeometry args={[0.028, 0.011, 12, 24]} />
            <meshPhysicalMaterial color={rimColor} roughness={0.8} sheen={0.14} sheenColor="#fecaca" />
          </mesh>
          <mesh position={[0, 0, -0.004]} scale={[0.92, 1.05, 0.34]}>
            <sphereGeometry args={[0.026, 16, 14]} />
            <meshStandardMaterial color="#5c1919" roughness={0.86} metalness={0.0} />
          </mesh>
        </group>
      );
    }

    if (preset === "open_talk" || (openAmount > 0.12 && preset !== "smile")) {
      const openH = 0.36 + Math.max(openAmount, 0.22) * 0.82;
      const rx = 1.32;
      const rz = 0.22;
      return (
        <group
          position={[surface.position[0], surface.position[1], surface.position[2] - 0.0015]}
          rotation={surface.rotation}
        >
          {/* Soft skin-matched pillowed outer lip rim sealing cavity into curved clay chin */}
          <mesh scale={[rx + 0.03, openH + 0.03, 0.48]}>
            <torusGeometry args={[0.036, 0.0052, 12, 28]} />
            <meshPhysicalMaterial color={rimColor} roughness={0.8} sheen={0.14} sheenColor="#fecaca" />
          </mesh>
          {/* Shallow recessed dark oral cavity (no bulky side-view protrusion) */}
          <mesh position={[0, 0, -0.002]} scale={[rx, openH, rz]}>
            <sphereGeometry args={[0.036, 20, 16]} />
            <meshStandardMaterial color="#541717" roughness={0.88} metalness={0.0} />
          </mesh>
          {/* Upper teeth ridge tucked neatly inside the upper lip rim */}
          <mesh
            position={[0, 0.0155 * openH + 0.002, 0.002]}
            rotation={[0, 0, Math.PI / 2]}
            scale={[0.85, 1, 0.72]}
          >
            <capsuleGeometry args={[0.0072, 0.042, 6, 10]} />
            <meshStandardMaterial color="#faf8f5" roughness={0.76} metalness={0.0} />
          </mesh>
          {/* Soft lower tongue nestled inside cavity */}
          <mesh position={[0, -0.012 * openH, 0.0015]} scale={[0.84, 0.42, 0.3]}>
            <sphereGeometry args={[0.022, 12, 10]} />
            <meshStandardMaterial color="#c95b5b" roughness={0.84} metalness={0.0} />
          </mesh>
        </group>
      );
    }

    if (preset === "smile") {
      if (openAmount > 0.14) {
        const smileOpen = 0.5 + openAmount * 0.62;
        return (
          <group
            position={[surface.position[0], surface.position[1], surface.position[2] - 0.0015]}
            rotation={surface.rotation}
          >
            <mesh scale={[1.43, smileOpen + 0.03, 0.46]}>
              <torusGeometry args={[0.0375, 0.0052, 12, 28]} />
              <meshPhysicalMaterial color={rimColor} roughness={0.8} sheen={0.14} sheenColor="#fecaca" />
            </mesh>
            <mesh position={[0, 0, -0.002]} scale={[1.42, smileOpen, 0.22]}>
              <sphereGeometry args={[0.038, 20, 16]} />
              <meshStandardMaterial color="#611919" roughness={0.86} metalness={0.0} />
            </mesh>
            <mesh position={[0, 0.012 * smileOpen + 0.002, 0.0025]} rotation={[0, 0, Math.PI / 2]}>
              <capsuleGeometry args={[0.0085, 0.052, 8, 12]} />
              <meshStandardMaterial color="#faf8f5" roughness={0.76} metalness={0.0} />
            </mesh>
          </group>
        );
      }

      return (
        <TaperedClayCurve3D
          points={smilePts}
          radii={smileRadii}
          color="#6b2b1d"
          roughness={0.8}
          tubularSegments={24}
          radialSegments={10}
          castShadow={false}
        />
      );
    }

    return (
      <TaperedClayCurve3D
        points={neutralPts}
        radii={neutralRadii}
        color="#6b2b1d"
        roughness={0.82}
        tubularSegments={20}
        radialSegments={10}
        castShadow={false}
      />
    );
  }

  if (preset === "shock_o") {
    const scaleO = 0.88 + openAmount * 0.28;
    return (
      <group position={position} scale={[scaleO, scaleO * 1.12, 1]}>
        <mesh>
          <torusGeometry args={[0.03, 0.012, 12, 24]} />
          <meshStandardMaterial color={skinTone} roughness={0.82} metalness={0.0} />
        </mesh>
        <mesh position={[0, 0, -0.008]} scale={[0.92, 1.05, 0.5]}>
          <sphereGeometry args={[0.028, 16, 14]} />
          <meshStandardMaterial color="#5c1919" roughness={0.85} metalness={0.0} />
        </mesh>
      </group>
    );
  }

  if (preset === "open_talk" || (openAmount > 0.12 && preset !== "smile")) {
    const openH = 0.35 + Math.max(openAmount, 0.22) * 0.95;
    return (
      <group position={position}>
        {/* Deep Oral Cavity */}
        <mesh scale={[1.38, openH, 0.65]}>
          <sphereGeometry args={[0.036, 16, 14]} />
          <meshStandardMaterial color="#5c1919" roughness={0.86} metalness={0.0} />
        </mesh>
        {/* Upper Teeth Ridge */}
        <mesh position={[0, 0.014, 0.012]} rotation={[0, 0, Math.PI / 2]}>
          <capsuleGeometry args={[0.009, 0.05, 6, 10]} />
          <meshStandardMaterial color="#faf8f5" roughness={0.78} metalness={0.0} />
        </mesh>
        {/* Subtle Tongue Tint */}
        <mesh position={[0, -0.014, 0.01]} scale={[0.85, 0.45, 0.5]}>
          <sphereGeometry args={[0.024, 12, 10]} />
          <meshStandardMaterial color="#c95b5b" roughness={0.84} metalness={0.0} />
        </mesh>
      </group>
    );
  }

  if (preset === "smile") {
    if (openAmount > 0.14) {
      const smileOpen = 0.55 + openAmount * 0.72;
      return (
        <group position={position}>
          <mesh scale={[1.5, smileOpen, 0.65]}>
            <sphereGeometry args={[0.038, 18, 16]} />
            <meshStandardMaterial color="#6b1d1d" roughness={0.84} metalness={0.0} />
          </mesh>
          <mesh position={[0, 0.015, 0.016]} rotation={[0, 0, Math.PI / 2]}>
            <capsuleGeometry args={[0.01, 0.06, 8, 12]} />
            <meshStandardMaterial color="#faf8f5" roughness={0.78} metalness={0.0} />
          </mesh>
        </group>
      );
    }

    // Closed upturned clay grin centered cleanly around y = -0.106
    return (
      <mesh position={[position[0], position[1] + 0.026, position[2]]} rotation={[0, 0, Math.PI * 1.07]}>
        <torusGeometry args={[0.044, 0.011, 10, 20, Math.PI * 0.86]} />
        <meshStandardMaterial color="#6b2b1d" roughness={0.82} metalness={0.0} />
      </mesh>
    );
  }

  // Neutral / flat matte mouth crease
  return (
    <mesh position={position} rotation={[0, 0, Math.PI / 2]}>
      <capsuleGeometry args={[0.01, 0.052, 8, 12]} />
      <meshStandardMaterial color="#6b2b1d" roughness={0.84} metalness={0.0} />
    </mesh>
  );
};

const SHOE_LACE_ARC_FRONT: [number, number, number][] = [
  [-0.044, 0.068, 0.056],
  [0, 0.088, 0.062],
  [0.044, 0.068, 0.056],
];
const SHOE_LACE_ARC_BACK: [number, number, number][] = [
  [-0.046, 0.078, 0.03],
  [0, 0.098, 0.036],
  [0.046, 0.078, 0.03],
];
const SHOE_LACE_RADII = [0.0072, 0.0088, 0.0072];

export const ClaySneakerMesh3D: React.FC<{
  readonly shoeMainColor: string;
  readonly shoeToeColor: string;
  readonly soleColor: string;
  readonly sculpted?: boolean;
  readonly shoeStyle?: "sneaker" | "loafer";
}> = ({ shoeMainColor, shoeToeColor, soleColor, sculpted = false, shoeStyle = "sneaker" }) => {
  if (sculpted) {
    const isLoafer = shoeStyle === "loafer";
    return (
      <>
        {/* Unified horizontal shoe upper (replaces tall bulb + stacked egg toe!) */}
        <mesh
          position={[0, isLoafer ? 0.028 : 0.032, 0.012]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[isLoafer ? 0.96 : 1.0, isLoafer ? 1.06 : 1.04, isLoafer ? 0.64 : 0.72]}
          castShadow
          receiveShadow
        >
          <capsuleGeometry args={[0.072, 0.1, 14, 22]} />
          <meshStandardMaterial
            color={shoeMainColor}
            roughness={isLoafer ? 0.52 : 0.8}
            metalness={isLoafer ? 0.08 : 0.02}
          />
        </mesh>
        {/* Seamless ankle collar rising cleanly INSIDE trouser cuff (zero gap & zero z-fighting!) */}
        <mesh position={[0, 0.068, -0.026]} castShadow receiveShadow>
          <cylinderGeometry args={[0.06, 0.068, 0.056, 22]} />
          <meshStandardMaterial
            color={shoeMainColor}
            roughness={isLoafer ? 0.55 : 0.8}
            metalness={isLoafer ? 0.06 : 0.02}
          />
        </mesh>
        {!isLoafer && (
          <>
            <mesh position={[0, 0.086, -0.026]} rotation={[Math.PI / 2, 0, 0]} scale={[1.0, 1.06, 0.85]} castShadow>
              <torusGeometry args={[0.056, 0.013, 12, 24]} />
              <meshStandardMaterial color={shoeToeColor} roughness={0.84} />
            </mesh>
            {/* Sleek wrap-around rubber toe cap flush with front upper & outsole */}
            <mesh position={[0, 0.016, 0.092]} scale={[0.98, 0.56, 0.64]} castShadow receiveShadow>
              <sphereGeometry args={[0.072, 20, 14]} />
              <meshStandardMaterial color={shoeToeColor} roughness={0.82} metalness={0.0} />
            </mesh>
            {/* Crisp arched twin shoelace straps sitting cleanly OUTSIDE the instep */}
            <TaperedClayCurve3D
              points={SHOE_LACE_ARC_FRONT}
              radii={SHOE_LACE_RADII}
              color="#faf3e0"
              roughness={0.82}
              tubularSegments={16}
              radialSegments={8}
            />
            <TaperedClayCurve3D
              points={SHOE_LACE_ARC_BACK}
              radii={SHOE_LACE_RADII}
              color="#faf3e0"
              roughness={0.82}
              tubularSegments={16}
              radialSegments={8}
            />
          </>
        )}
        {isLoafer && (
          /* Subtle polished dress-shoe welt strap across instep */
          <mesh position={[0, 0.066, 0.03]} rotation={[0.22, 0, Math.PI / 2]} castShadow>
            <capsuleGeometry args={[0.008, 0.078, 6, 10]} />
            <meshStandardMaterial color={soleColor} roughness={0.48} metalness={0.1} />
          </mesh>
        )}
        {/* Clean flat outsole anchoring firmly at ground y = 0 */}
        <mesh
          position={[0, -0.026, 0.014]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[isLoafer ? 1.02 : 1.08, isLoafer ? 1.1 : 1.08, isLoafer ? 0.34 : 0.42]}
          castShadow
          receiveShadow
        >
          <capsuleGeometry args={[0.078, 0.11, 12, 20]} />
          <meshStandardMaterial color={soleColor} roughness={isLoafer ? 0.62 : 0.84} metalness={0.04} />
        </mesh>
      </>
    );
  }

  return (
    <>
      {/* Sneaker upper kept cleanly above outsole bottom so heel never bulges beneath the sole */}
      <mesh position={[0, 0.048, -0.01]} scale={[1, 0.68, 1.05]} castShadow receiveShadow>
        <capsuleGeometry args={[0.076, 0.06, 10, 16]} />
        <meshStandardMaterial color={shoeMainColor} roughness={0.82} metalness={0.02} />
      </mesh>
      <mesh position={[0, 0.016, 0.056]} scale={[0.98, 0.78, 1.02]} castShadow receiveShadow>
        <sphereGeometry args={[0.072, 16, 14]} />
        <meshStandardMaterial color={shoeToeColor} roughness={0.82} metalness={0.0} />
      </mesh>
      <mesh
        position={[0, -0.032, 0.014]}
        rotation={[Math.PI / 2, 0, 0]}
        scale={[1.08, 1.06, 0.42]}
        castShadow
        receiveShadow
      >
        <capsuleGeometry args={[0.078, 0.11, 10, 18]} />
        <meshStandardMaterial color={soleColor} roughness={0.84} metalness={0.0} />
      </mesh>
    </>
  );
};

export const ClayLegsAndShoes3D: React.FC<{
  readonly isSitting: boolean;
  readonly plantFeet?: boolean;
  readonly sitProgress?: number;
  readonly walkPhase?: number;
  readonly walkVelocity?: number;
  readonly levelStride?: boolean;
  readonly pantsColor: string;
  readonly cuffColor?: string;
  readonly shoeMainColor: string;
  readonly shoeToeColor?: string;
  readonly soleColor?: string;
  readonly sculpted?: boolean;
  readonly shoeStyle?: "sneaker" | "loafer";
  /** Optional seated leg side (-1 = viewer left / char right, 1 = viewer right / char left) perched casually up on the chair ("nangkring"). */
  readonly raisedKneeSide?: -1 | 1;
}> = ({
  isSitting,
  plantFeet,
  sitProgress,
  walkPhase = 0,
  walkVelocity = 0,
  levelStride,
  pantsColor,
  cuffColor = "#1e293b",
  shoeMainColor,
  shoeToeColor = "#faf3e0",
  soleColor = "#faf3e0",
  sculpted = false,
  shoeStyle = "sneaker",
  raisedKneeSide,
}) => {
  const hasSitBlend = sitProgress !== undefined;
  const sitT = hasSitBlend ? Math.max(0, Math.min(1, sitProgress)) : isSitting ? 1 : 0;

  const effectiveCuff = sculpted && cuffColor === "#1e293b" ? "#293548" : cuffColor;
  const cuffTubeR = sculpted ? 0.014 : 0.02;
  const cuffMajorR = sculpted ? 0.074 : 0.08;

  return (
    <>
      {[-1, 1].map((side) => {
        const swing = side === -1 ? walkPhase * 0.36 : -walkPhase * 0.36;
        // Lift only the leg currently swinging forward (+Z); stance leg remains firmly anchored at ground y=0
        const swingLift = sitT < 0.05 ? Math.max(0, side * walkVelocity) * 0.032 : 0;

        if (!hasSitBlend && isSitting) {
          if (raisedKneeSide === side) {
            // Cheeky "nangkring" pose: thigh pitched upward onto seat cushion, knee bent sharply, sneaker resting on cushion!
            return (
              <group key={side} position={[side * 0.12, 0.4, 0]} rotation={[0, side * 0.22, 0]}>
                <group rotation={[-Math.PI / 2 - 0.84, 0, 0]}>
                  <mesh position={[0, -0.14, 0]} castShadow receiveShadow>
                    <capsuleGeometry args={[0.078, 0.22, 10, 18]} />
                    <meshStandardMaterial color={pantsColor} roughness={0.86} metalness={0.0} />
                  </mesh>
                </group>
                {/* Knee bend + tucked short shin + sneaker planted solidly on cushion */}
                <group position={[0, 0.194, 0.152]} rotation={[0.16, 0, 0]}>
                  <mesh position={[0, -0.088, 0]} castShadow receiveShadow>
                    <capsuleGeometry args={[0.072, 0.145, 10, 18]} />
                    <meshStandardMaterial color={pantsColor} roughness={0.86} metalness={0.0} />
                  </mesh>
                  <mesh position={[0, -0.152, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
                    <torusGeometry args={[sculpted ? 0.07 : 0.075, sculpted ? 0.0135 : 0.018, 12, 22]} />
                    <meshStandardMaterial color={effectiveCuff} roughness={0.86} metalness={0.0} />
                  </mesh>
                  <group position={[0, -0.196, 0.04]} rotation={[-0.08, 0, 0]}>
                    <ClaySneakerMesh3D
                      shoeMainColor={shoeMainColor}
                      shoeToeColor={shoeToeColor}
                      soleColor={soleColor}
                      sculpted={sculpted}
                      shoeStyle={shoeStyle}
                    />
                  </group>
                </group>
              </group>
            );
          }
          return (
            <group key={side} position={[side * 0.12, 0.4, 0]}>
              <group rotation={[-Math.PI / 2, 0, 0]}>
                <mesh position={[0, -0.14, 0]} castShadow receiveShadow>
                  <capsuleGeometry args={[0.078, 0.22, 10, 18]} />
                  <meshStandardMaterial color={pantsColor} roughness={0.86} metalness={0.0} />
                </mesh>
              </group>
              <group position={[0, -0.02, 0.26]}>
                <mesh position={[0, -0.17, 0]} castShadow receiveShadow>
                  <capsuleGeometry args={[0.072, 0.22, 10, 18]} />
                  <meshStandardMaterial color={pantsColor} roughness={0.86} metalness={0.0} />
                </mesh>
                <mesh position={[0, -0.31, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
                  <torusGeometry args={[sculpted ? 0.07 : 0.075, sculpted ? 0.0135 : 0.018, 12, 22]} />
                  <meshStandardMaterial color={effectiveCuff} roughness={0.86} metalness={0.0} />
                </mesh>
                <group position={[0, -0.39, 0.04]}>
                  <ClaySneakerMesh3D
                    shoeMainColor={shoeMainColor}
                    shoeToeColor={shoeToeColor}
                    soleColor={soleColor}
                    sculpted={sculpted}
                    shoeStyle={shoeStyle}
                  />
                </group>
              </group>
            </group>
          );
        }

        if (hasSitBlend && (plantFeet || sitT > 0.001)) {
          const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
          const hipY = plantFeet ? .49 : lerp(0.5, 0.4, sitT);
          const thighPitch = swing * (1 - sitT) - (Math.PI / 2) * sitT;
          const shinLen = plantFeet ? .14 : lerp(0.14, 0.41, sitT);
          const shoeDrop = plantFeet ? .19 : lerp(0.19, 0.485, sitT);
          const cuffDrop = shoeDrop - 0.085;
          return (
            <group key={side} position={[side * (plantFeet ? .108 : .12), hipY, 0]} rotation={[thighPitch, 0, 0]}>
              <mesh position={[0, -0.14, 0]} castShadow receiveShadow>
                <capsuleGeometry args={[0.078, 0.22, 10, 18]} />
                <meshStandardMaterial color={pantsColor} roughness={0.86} metalness={0.0} />
              </mesh>
              <group position={[0, -0.25, 0]} rotation={[-thighPitch * (plantFeet ? 1 : sitT), 0, 0]}>
                <mesh position={[0, -shinLen * 0.45, 0]} castShadow receiveShadow>
                  <capsuleGeometry args={[0.074, shinLen, 10, 18]} />
                  <meshStandardMaterial color={pantsColor} roughness={0.86} metalness={0.0} />
                </mesh>
                <mesh position={[0, -cuffDrop, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
                  <torusGeometry args={[sculpted ? 0.072 : 0.078, sculpted ? 0.014 : 0.019, 12, 22]} />
                  <meshStandardMaterial color={effectiveCuff} roughness={0.86} metalness={0.0} />
                </mesh>
                <group position={[0, -shoeDrop, 0.04]}>
                  <ClaySneakerMesh3D
                    shoeMainColor={shoeMainColor}
                    shoeToeColor={shoeToeColor}
                    soleColor={soleColor}
                    sculpted={sculpted}
                    shoeStyle={shoeStyle}
                  />
                </group>
              </group>
            </group>
          );
        }

        return (
          <group key={side} position={[side * (sculpted ? 0.108 : 0.12), (sculpted ? 0.49 : 0.5) + swingLift, 0]} rotation={[swing, 0, 0]}>
            {sculpted ? (
              <>
                {/* Hidden upper hip cap aligned identically with horizontal hip capsule at world y=0.49 */}
                <mesh position={[0, 0, 0]} castShadow receiveShadow={false}>
                  <sphereGeometry args={[0.08, 22, 16]} />
                  <meshStandardMaterial color={pantsColor} roughness={0.86} metalness={0.0} />
                </mesh>
                {/* Straight tapered trouser leg rising seamlessly to hip center (zero notch or bulge!) */}
                <mesh position={[0, -0.175, 0]} castShadow receiveShadow={false}>
                  <cylinderGeometry args={[0.08, 0.074, 0.35, 24]} />
                  <meshStandardMaterial color={pantsColor} roughness={0.86} metalness={0.0} />
                </mesh>
              </>
            ) : (
              <mesh position={[0, -0.19, 0]} castShadow receiveShadow>
                <capsuleGeometry args={[0.078, 0.26, 12, 22]} />
                <meshStandardMaterial color={pantsColor} roughness={0.86} metalness={0.0} />
              </mesh>
            )}
            <mesh position={[0, sculpted ? -0.345 : -0.35, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
              <torusGeometry args={[cuffMajorR, cuffTubeR, 12, 24]} />
              <meshStandardMaterial color={effectiveCuff} roughness={0.86} metalness={0.0} />
            </mesh>
            <group {...(levelStride ? levelShoe(swing, 0.44) : { position: [0, -0.44, 0.04] as [number, number, number] })}>
              <ClaySneakerMesh3D
                shoeMainColor={shoeMainColor}
                shoeToeColor={shoeToeColor}
                soleColor={soleColor}
                sculpted={sculpted}
                shoeStyle={shoeStyle}
              />
            </group>
          </group>
        );
      })}
    </>
  );
};

export const ClayArm3D: React.FC<{
  readonly side: -1 | 1;
  readonly config: ArmJointConfig;
  readonly upperColor: string;
  readonly upperMap?: THREE.Texture;
  readonly upperBumpMap?: THREE.Texture;
  readonly fabricSheen?: boolean;
  readonly forearmColor?: string;
  readonly elbowJointColor?: string;
  readonly rolledElbowSleeve?: boolean;
  readonly cuffColor?: string;
  readonly skinColor: string;
  readonly radiusScale?: number;
  readonly shoulderX?: number;
  readonly sculpted?: boolean;
  /** Uses knit vertical ribbing on wrist cuff (for sweaters); shirts/blazers stay sleek flat tailored cuffs. */
  readonly ribbedCuff?: boolean;
  /** Hides the default palm/fingers when a prop renders its own custom grip hand (e.g. holding a smartphone). */
  readonly hideDefaultHand?: boolean;
  /** Keep the FK anchors, cuff and hand when a skin supplies the sleeve. */
  readonly attachmentsOnly?: boolean;
  readonly prop?: React.ReactNode;
}> = ({
  side,
  config,
  upperColor,
  upperMap,
  upperBumpMap,
  fabricSheen = false,
  forearmColor = upperColor,
  elbowJointColor = upperColor,
  rolledElbowSleeve = false,
  cuffColor,
  skinColor,
  radiusScale = 1,
  shoulderX = 0.248,
  sculpted = false,
  ribbedCuff = false,
  hideDefaultHand = false,
  attachmentsOnly = false,
  prop,
}) => {
  const armMatProps = (color: string, applyMap: boolean) => ({
    color,
    map: applyMap ? upperMap : undefined,
    bumpMap: applyMap ? upperBumpMap : undefined,
    bumpScale: applyMap && upperBumpMap ? 0.004 : undefined,
    roughness: 0.86,
    metalness: 0.0,
  });

  return (
    <group position={[side * shoulderX, 0.422, 0]} rotation={config.shoulder}>
      {!attachmentsOnly && (
        <>
          {/* Shoulder Sphere Joint — exact tangent match into tapered cylinder sleeve for C1-smooth zero-crease silhouette */}
          <mesh scale={sculpted ? [1.0, 1.0, 1.0] : [1.02, 0.94, 0.94]} castShadow receiveShadow={!sculpted}>
            <sphereGeometry args={[(sculpted ? 0.062 : 0.062) * radiusScale, sculpted ? 28 : 18, sculpted ? 22 : 16]} />
            {fabricSheen ? (
              <meshPhysicalMaterial {...armMatProps(upperColor, true)} sheen={0.55} sheenColor="#c4b5fd" />
            ) : (
              <meshStandardMaterial {...armMatProps(upperColor, true)} />
            )}
          </mesh>

          {/* Upper Sleeve (tapered cylinder in sculpted mode = zero horizontal capsule seam rings!) */}
          <mesh position={[0, -0.09, 0]} castShadow receiveShadow={!sculpted}>
            {sculpted ? (
              <cylinderGeometry args={[0.062 * radiusScale, 0.057 * radiusScale, 0.18, 28, 1, true]} />
            ) : (
              <capsuleGeometry args={[0.06 * radiusScale, 0.12, 10, 16]} />
            )}
            {fabricSheen ? (
              <meshPhysicalMaterial {...armMatProps(upperColor, true)} sheen={0.55} sheenColor="#c4b5fd" />
            ) : (
              <meshStandardMaterial {...armMatProps(upperColor, true)} />
            )}
          </mesh>
        </>
      )}

      {/* Elbow Pivot with Tangent-Matched Sphere Joint */}
      <group
        position={[0, -0.18, 0]}
        rotation={[config.elbowPitch, config.elbowYaw ?? 0, config.elbowRoll ?? 0]}
      >
        {!attachmentsOnly && (
          <>
            <mesh castShadow receiveShadow={!sculpted}>
              <sphereGeometry args={[(sculpted ? 0.057 : 0.06) * radiusScale, sculpted ? 26 : 16, sculpted ? 20 : 14]} />
              {fabricSheen && (rolledElbowSleeve || forearmColor === upperColor) ? (
                <meshPhysicalMaterial
                  {...armMatProps(elbowJointColor, rolledElbowSleeve || forearmColor === upperColor)}
                  sheen={0.55}
                  sheenColor="#c4b5fd"
                />
              ) : (
                <meshStandardMaterial
                  {...armMatProps(elbowJointColor, rolledElbowSleeve || forearmColor === upperColor)}
                />
              )}
            </mesh>

            {/* Rolled Sleeve Cuff Ring (e.g. Lole's rolled flannel) */}
            {rolledElbowSleeve && (
              <mesh position={[0, -0.015, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
                <torusGeometry args={[0.059 * radiusScale, 0.016 * radiusScale, 10, 20]} />
                <meshStandardMaterial color={elbowJointColor} map={upperMap} roughness={0.85} metalness={0.0} />
              </mesh>
            )}

            {/* Forearm (tapered cylinder in sculpted mode; tapers watertight to wrist when bare-skin with no cuff!) */}
            <mesh position={[0, sculpted ? (!cuffColor ? -0.088 : -0.084) : -0.09, 0]} castShadow receiveShadow={!sculpted}>
              {sculpted ? (
                <cylinderGeometry
                  args={[
                    0.057 * radiusScale,
                    (!cuffColor ? 0.034 : 0.051) * radiusScale,
                    !cuffColor ? 0.176 : 0.168,
                    28,
                    1,
                    Boolean(cuffColor),
                  ]}
                />
              ) : (
                <capsuleGeometry args={[0.056 * radiusScale, 0.12, 10, 16]} />
              )}
              {fabricSheen && forearmColor === upperColor ? (
                <meshPhysicalMaterial
                  {...armMatProps(forearmColor, true)}
                  sheen={0.55}
                  sheenColor="#c4b5fd"
                />
              ) : (
                <meshStandardMaterial {...armMatProps(forearmColor, forearmColor === upperColor)} />
              )}
            </mesh>
            {sculpted && !cuffColor && (
              <mesh position={[0, -0.174, 0]} castShadow receiveShadow={false}>
                <sphereGeometry args={[0.034 * radiusScale, 20, 16]} />
                <meshStandardMaterial {...armMatProps(forearmColor, forearmColor === upperColor)} />
              </mesh>
            )}
          </>
        )}

        {/* Optional Wrist Cuff (ribbed knit for sweaters, sleek tailored cylinder for shirts/blazers — slightly wider radius eliminates z-fighting!) */}
        {cuffColor &&
          (sculpted && ribbedCuff ? (
            <ClayRibbedBand3D
              count={16}
              radiusX={0.049 * radiusScale}
              radiusZ={0.049 * radiusScale}
              ribRadius={0.0086 * radiusScale}
              ribHeight={0.034}
              color={cuffColor}
              bumpMap={upperBumpMap}
              position={[0, -0.168, 0]}
            />
          ) : (
            <mesh position={[0, sculpted ? -0.172 : -0.168, 0]} castShadow receiveShadow={!sculpted}>
              <cylinderGeometry
                args={
                  sculpted
                    ? [0.055 * radiusScale, 0.052 * radiusScale, 0.04, 24]
                    : [0.055 * radiusScale, 0.059 * radiusScale, 0.052, 18]
                }
              />
              <meshStandardMaterial color={cuffColor} roughness={0.85} metalness={0.0} />
            </mesh>
          ))}

        {/* Rounded Clay Hand + Thumb (sculpted 4-finger clay-toy hand when sculpted) */}
        {!hideDefaultHand &&
          (sculpted ? (
            <ClaySculptedHand3D open={config.handOpen} side={side} skinColor={skinColor} radiusScale={radiusScale} />
          ) : (
            <group position={[0, -0.228, 0]}>
              <mesh castShadow receiveShadow>
                <sphereGeometry args={[0.055 * radiusScale, 16, 16]} />
                <meshStandardMaterial color={skinColor} roughness={0.8} metalness={0.0} />
              </mesh>
              <mesh position={[-side * 0.036, 0.015, 0.025]} rotation={[0.3, 0, side * 0.5]} castShadow>
                <capsuleGeometry args={[0.018 * radiusScale, 0.025, 6, 10]} />
                <meshStandardMaterial color={skinColor} roughness={0.8} metalness={0.0} />
              </mesh>
            </group>
          ))}

        {prop}
      </group>
    </group>
  );
};

export const ClayLanyardBadge3D: React.FC<{
  readonly strapColor: string;
  readonly badgeZ?: number;
}> = ({ strapColor, badgeZ = 0.18 }) => {
  return (
    <group>
      {/* Lanyard Strap Forming Connected V From Neck Collar Down Into Clip */}
      <mesh position={[0, 0.495, 0.01]} rotation={[Math.PI / 2.2, 0, 0]} castShadow>
        <torusGeometry args={[0.105, 0.011, 8, 24]} />
        <meshStandardMaterial color={strapColor} roughness={0.84} metalness={0.02} />
      </mesh>
      {[-1, 1].map((side) => (
        <mesh
          key={side}
          position={[side * 0.045, 0.405, badgeZ - 0.015]}
          rotation={[-0.22, 0, -side * 0.38]}
          castShadow
        >
          <boxGeometry args={[0.019, 0.22, 0.009]} />
          <meshStandardMaterial color={strapColor} roughness={0.84} metalness={0.02} />
        </mesh>
      ))}
      {/* Hanging ID Card */}
      <group position={[0, 0.255, badgeZ]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.088, 0.118, 0.012]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.82} metalness={0.0} />
        </mesh>
        {/* Top clip */}
        <mesh position={[0, 0.064, 0]} castShadow>
          <boxGeometry args={[0.024, 0.016, 0.016]} />
          <meshStandardMaterial color="#94a3b8" roughness={0.68} metalness={0.04} />
        </mesh>
        {/* Mini ID photo & stripes */}
        <mesh position={[0, 0.012, 0.007]}>
          <planeGeometry args={[0.044, 0.046]} />
          <meshStandardMaterial color="#38bdf8" roughness={0.85} />
        </mesh>
        <mesh position={[0, -0.03, 0.007]}>
          <planeGeometry args={[0.06, 0.014]} />
          <meshStandardMaterial color="#334155" roughness={0.85} />
        </mesh>
      </group>
    </group>
  );
};

/**
 * Stylized Clay/Matte Half-Face Commuter Helmet ("HelmProp").
 * Sized cleanly around squircle heads (Ijal/Lole) with optional open/closed visor.
 */
export const ClayHelmet3D: React.FC<{
  readonly shellColor?: string;
  readonly stripeColor?: string;
  readonly visorOpen?: boolean;
  readonly showStrap?: boolean;
  readonly position?: [number, number, number];
  readonly rotation?: [number, number, number];
  readonly scale?: number;
}> = ({
  shellColor = "#1e293b",
  stripeColor = "#fbbf24",
  visorOpen = true,
  showStrap = true,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
}) => {
  const visorRotX = visorOpen ? -0.64 : -0.06;

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Tilted Half-Face Helmet Dome (pitched slightly backward so brow & glasses stay 100% clear) */}
      <group position={[0, 0.085, -0.03]} rotation={[-0.16, 0, 0]}>
        {/* Outer Satin Shell */}
        <mesh scale={[1.18, 0.96, 1.09]} castShadow receiveShadow>
          <sphereGeometry args={[0.358, 36, 26, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
          <meshPhysicalMaterial
            color={shellColor}
            roughness={0.36}
            metalness={0.08}
            clearcoat={0.45}
            clearcoatRoughness={0.22}
          />
        </mesh>

        {/* Center Racing Stripe Over Crown */}
        <mesh position={[0, 0.015, 0]} rotation={[0, Math.PI / 2, 0]} scale={[1.09, 0.96, 1]} castShadow>
          <torusGeometry args={[0.362, 0.022, 8, 28, Math.PI * 0.88]} />
          <meshStandardMaterial color={stripeColor} roughness={0.55} metalness={0.05} />
        </mesh>

        {/* Matte Rubber Brow / Rim Trim */}
        <mesh position={[0, 0.008, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1.18, 1.09, 1]} castShadow>
          <torusGeometry args={[0.356, 0.018, 10, 36]} />
          <meshStandardMaterial color="#0f172a" roughness={0.86} metalness={0.04} />
        </mesh>

        {/* Side Cheek/Temple Ear Guards (leave glasses & eyes completely clear) */}
        {[-1, 1].map((side) => (
          <group key={side}>
            <mesh
              position={[side * 0.348, -0.068, -0.055]}
              rotation={[0.08, 0, -side * 0.06]}
              scale={[0.42, 0.95, 1.05]}
              castShadow
              receiveShadow
            >
              <sphereGeometry args={[0.145, 16, 14]} />
              <meshPhysicalMaterial
                color={shellColor}
                roughness={0.4}
                metalness={0.06}
                clearcoat={0.38}
              />
            </mesh>
            {/* Side Visor Hinge Cap */}
            <mesh position={[side * 0.388, -0.006, 0.06]} rotation={[0, 0, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.036, 0.036, 0.024, 16]} />
              <meshStandardMaterial color="#475569" roughness={0.45} metalness={0.28} />
            </mesh>
          </group>
        ))}

        {/* Pivoting Clear Polycarbonate Visor */}
        <group position={[0, -0.006, 0.06]} rotation={[visorRotX, 0, 0]}>
          <mesh position={[0, -0.03, -0.06]} scale={[1.19, 0.88, 1.14]}>
            <sphereGeometry
              args={[0.378, 28, 18, Math.PI * 0.14, Math.PI * 0.72, Math.PI * 0.34, Math.PI * 0.28]}
            />
            <meshPhysicalMaterial
              color="#bae6fd"
              transparent
              opacity={0.34}
              roughness={0.12}
              metalness={0.04}
              clearcoat={0.85}
              depthWrite={false}
            />
          </mesh>
        </group>
      </group>

      {/* Buckled Chin Strap Under Jaw */}
      {showStrap && (
        <group position={[0, -0.14, -0.02]} rotation={[0.38, 0, 0]}>
          <mesh rotation={[0, 0, Math.PI]} scale={[1.08, 0.88, 1]} castShadow>
            <torusGeometry args={[0.295, 0.014, 8, 24, Math.PI]} />
            <meshStandardMaterial color="#1e293b" roughness={0.88} metalness={0.02} />
          </mesh>
          {/* Metallic Chin Strap Buckle Clip */}
          <mesh position={[-0.14, -0.21, 0.02]} rotation={[0, 0, 0.55]} castShadow>
            <boxGeometry args={[0.044, 0.028, 0.022]} />
            <meshStandardMaterial color="#94a3b8" roughness={0.4} metalness={0.45} />
          </mesh>
        </group>
      )}
    </group>
  );
};

function smoothStep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

function lerpNum(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpVec3(
  a: readonly [number, number, number],
  b: readonly [number, number, number],
  t: number,
): [number, number, number] {
  return [lerpNum(a[0], b[0], t), lerpNum(a[1], b[1], t), lerpNum(a[2], b[2], t)];
}

/**
 * Deterministic arm joint keyframes (0..1) for lifting a helmet off the left handlebar,
 * lowering it onto the head, buckling the chin strap, and returning hands to handlebars.
 */
export function computeHelmetPutOnArms(progress: number): {
  readonly rightArm: ArmJointConfig;
  readonly leftArm: ArmJointConfig;
} {
  const p = Math.max(0, Math.min(1, progress));
  type Key = {
    t: number;
    rSh: [number, number, number];
    rEl: number;
    rRoll: number;
    lSh: [number, number, number];
    lEl: number;
    lRoll: number;
  };
  const keys: Key[] = [
    { t: 0.0, rSh: [-0.82, 0.02, 0.08], rEl: -0.26, rRoll: 0, lSh: [-0.82, -0.02, -0.08], lEl: -0.26, lRoll: 0 },
    { t: 0.22, rSh: [-1.02, 0.0, -0.44], rEl: -0.35, rRoll: -0.2, lSh: [-1.05, 0.0, -0.45], lEl: -0.28, lRoll: 0 },
    { t: 0.48, rSh: [-2.72, 0.0, 0.3], rEl: -0.22, rRoll: 0, lSh: [-2.72, 0.0, -0.3], lEl: -0.22, lRoll: 0 },
    { t: 0.74, rSh: [-1.96, 0.0, 0.38], rEl: -0.74, rRoll: 0, lSh: [-1.96, 0.0, -0.38], lEl: -0.74, lRoll: 0 },
    { t: 0.88, rSh: [-1.44, 0.0, -0.44], rEl: -1.16, rRoll: -0.34, lSh: [-1.44, 0.0, 0.44], lEl: -1.16, lRoll: 0.34 },
    { t: 1.0, rSh: [-0.82, 0.02, 0.08], rEl: -0.26, rRoll: 0, lSh: [-0.82, -0.02, -0.08], lEl: -0.26, lRoll: 0 },
  ];

  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i];
    const b = keys[i + 1];
    if (p <= b.t) {
      const k = smoothStep((p - a.t) / Math.max(0.0001, b.t - a.t));
      return {
        rightArm: {
          shoulder: lerpVec3(a.rSh, b.rSh, k),
          elbowPitch: lerpNum(a.rEl, b.rEl, k),
          elbowRoll: lerpNum(a.rRoll, b.rRoll, k),
        },
        leftArm: {
          shoulder: lerpVec3(a.lSh, b.lSh, k),
          elbowPitch: lerpNum(a.lEl, b.lEl, k),
          elbowRoll: lerpNum(a.lRoll, b.lRoll, k),
        },
      };
    }
  }
  const last = keys[keys.length - 1];
  return {
    rightArm: { shoulder: last.rSh, elbowPitch: last.rEl, elbowRoll: last.rRoll },
    leftArm: { shoulder: last.lSh, elbowPitch: last.lEl, elbowRoll: last.lRoll },
  };
}

/**
 * Scooter-local helmet trajectory (0..0.74) matching `computeHelmetPutOnArms`:
 * starts hanging on left handlebar grip (-0.35, 0.84, 0.37) -> rises held between both hands -> lands on head (0, 1.54, -0.22).
 */
export function computeHelmetPutOnTransform(
  progress: number,
  settledYaw = 0,
): {
  readonly position: [number, number, number];
  readonly rotation: [number, number, number];
  readonly scale: number;
} {
  const p = Math.max(0, Math.min(0.74, progress));
  const keys: {
    t: number;
    pos: [number, number, number];
    rot: [number, number, number];
    scale: number;
  }[] = [
    { t: 0.0, pos: [-0.35, 0.84, 0.37], rot: [0.42, 0.25, 0.62], scale: 0.6 },
    { t: 0.22, pos: [-0.21, 1.06, 0.14], rot: [0.24, 0.14, 0.2], scale: 0.78 },
    { t: 0.48, pos: [0.0, 1.72, 0.08], rot: [0.16, settledYaw * 0.5, 0.02], scale: 0.96 },
    { t: 0.74, pos: [0.0, 1.54, -0.22], rot: [0.0, settledYaw, 0.0], scale: 1.0 },
  ];

  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i];
    const b = keys[i + 1];
    if (p <= b.t) {
      const k = smoothStep((p - a.t) / Math.max(0.0001, b.t - a.t));
      return {
        position: lerpVec3(a.pos, b.pos, k),
        rotation: lerpVec3(a.rot, b.rot, k),
        scale: lerpNum(a.scale, b.scale, k),
      };
    }
  }
  const last = keys[keys.length - 1];
  return { position: last.pos, rotation: last.rot, scale: last.scale };
}
