import { DimasBody, DimasTrim, DimasCup, DimasHair, DimasFace, type DimasFeeling } from "./DimasPremium";
import { RakaBody, RakaTrim, RakaFace, RakaHair, type RakaFeeling } from "./RakaPremium";
import { LoleBody, LoleTrim, LoleHair, LoleCheeks, LoleFace, type LoleFeeling } from "./LolePremium";
import { wristReach } from "./castBlocking";
import { diningStance, type Stance, stance } from "./ijalBlocking";
import { CupGrip, cupRotation, FlannelDetails, type BodyActing, type Outfit } from "./CharacterDetails";
import React, { useMemo } from "react";
import * as THREE from "three";
import {
  type ArmJointConfig,
  ClayArm3D,
  ClayHelmet3D,
  ClayLanyardBadge3D,
  ClayLegsAndShoes3D,
  ClayMouth3D,
  type MouthPreset,
  computeHelmetPutOnArms,
  useClayIdleMotion,
} from "./ClayCharacterPrimitives";
import {
  buildBarrelTorsoGeometry,
  ClayEyelidCap3D,
  ClaySurfaceBrow3D,
  evalHeadSurface,
  type HeadEllipsoid,
  projectCurveOntoHead,
  TaperedClayCurve3D,
} from "./ClaySculptHelpers";

const BARREL_SHIRT_STD = buildBarrelTorsoGeometry(0.025, 0.515, 0.208, 0.218, 0.088);
const BARREL_BLAZER_OUTER = buildBarrelTorsoGeometry(0.015, 0.515, 0.214, 0.222, 0.09);
const BARREL_BLAZER_SINTA = buildBarrelTorsoGeometry(0.015, 0.51, 0.194, 0.202, 0.082);
import { useCoffeeSleeveTexture } from "./SponsorSleeveTexture";
import { RoundedBoxMesh, useFlannelPlaidTexture } from "./StudioBase3D";

export type LoleExpression = "flat" | "relaxed" | "serious" | "whisper" | "shocked";
export type LolePose = "idle" | "holding_coffee" | "sitting_coffee" | "sitting_scooter" | "whisper_lean" | "walking";

export type PakHendraExpression = "warm_smile" | "persuasive" | "neutral" | "shocked";
export type PakHendraPose =
  | "hands_hips"
  | "persuasive"
  | "pat_shoulder"
  | "pointing"
  | "walking"
  | "clapping_intro"
  | "idle";

export type RakaExpression = "friendly" | "polite" | "neutral" | "awkward" | "shocked";
export type RakaPose =
  | "idle"
  | "talking"
  | "walking"
  | "wave"
  | "leaning_desk"
  | "sitting_phone"
  | "scratching_head";

/* -------------------------------------------------------------------------- */
/*  LOLE — Rekan Kerja Ijal (Flanel Merah-Hitam + Kaos Abu + Paper Coffee Cup)*/
/* -------------------------------------------------------------------------- */

const LOLE_SKIN = "#cc9060";
const LOLE_NOSE = "#bc7c4c";
const LOLE_HAIR = "#241b18";
const LOLE_TEE = "#71717a";
const LOLE_JEANS = "#1e293b";
const LOLE_SHOE = "#52525b";
const LOLE_HEAD: HeadEllipsoid = { rx: 0.302 * 1.13, ry: 0.302 * 0.95, rz: 0.302 * 1.02 };

const LOLE_S3_BANG_LEFT = projectCurveOntoHead(
  [
    [-0.295, 0.125],
    [-0.18, 0.165],
    [-0.04, 0.155],
  ],
  LOLE_HEAD,
  -0.002,
);
const LOLE_S3_BANG_CENTER = projectCurveOntoHead(
  [
    [-0.11, 0.18],
    [0.015, 0.16],
    [0.14, 0.175],
  ],
  LOLE_HEAD,
  0.002,
);
const LOLE_S3_BANG_RIGHT = projectCurveOntoHead(
  [
    [0.06, 0.175],
    [0.185, 0.162],
    [0.295, 0.12],
  ],
  LOLE_HEAD,
  -0.002,
);
const LOLE_S3_TUFT_1: [number, number, number][] = [
  [-0.04, 0.29, 0.02],
  [-0.075, 0.365, 0.005],
  [-0.105, 0.415, -0.02],
];
const LOLE_S3_TUFT_2: [number, number, number][] = [
  [0.01, 0.298, 0.01],
  [0.04, 0.39, -0.005],
  [0.068, 0.442, -0.03],
];
const LOLE_S3_TUFT_3: [number, number, number][] = [
  [-0.015, 0.285, -0.045],
  [-0.03, 0.368, -0.095],
  [-0.045, 0.405, -0.155],
];
const LOLE_S3_TUFT_RADII = [0.052, 0.038, 0.012];
const LOLE_S3_BANG_RADII = [0.014, 0.046, 0.018];

function buildRoundedRectExtrude(
  width: number,
  height: number,
  cornerRadius: number,
  depth: number,
  bevel = 0.0022,
): THREE.ExtrudeGeometry {
  const hw = width / 2;
  const hh = height / 2;
  const r = Math.min(cornerRadius, hw * 0.9, hh * 0.9);
  const shape = new THREE.Shape();
  shape.moveTo(-hw + r, -hh);
  shape.lineTo(hw - r, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
  shape.lineTo(hw, hh - r);
  shape.quadraticCurveTo(hw, hh, hw - r, hh);
  shape.lineTo(-hw + r, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
  shape.lineTo(-hw, -hh + r);
  shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 4,
    curveSegments: 16,
  });
  geom.center();
  geom.computeVertexNormals();
  return geom;
}

const ClayCleanPhoneGrip3D: React.FC<{
  readonly skinColor: string;
  readonly screenLit: boolean;
  readonly spill?: number;
}> = ({ skinColor, screenLit, spill = 0.52 }) => {
  const bodyGeom = useMemo(() => buildRoundedRectExtrude(0.102, 0.194, 0.022, 0.01, 0.0024), []);
  const backGeom = useMemo(() => buildRoundedRectExtrude(0.092, 0.184, 0.019, 0.0108, 0.0018), []);
  const camGeom = useMemo(() => buildRoundedRectExtrude(0.032, 0.06, 0.012, 0.0038, 0.0014), []);

  return (
    <group>
      {/* Smartphone shifted left of wrist [0,0,0] so hand naturally grips the RIGHT side rail seamlessly! */}
      <group position={[-0.056, 0.052, -0.004]} rotation={[0, 0, 0.07]}>
        {/* Outer brushed slate chassis with true rounded corners */}
        <mesh geometry={bodyGeom} castShadow receiveShadow>
          <meshStandardMaterial
            color="#475569"
            emissive="#334155"
            emissiveIntensity={0.22}
            roughness={0.44}
            metalness={0.35}
          />
        </mesh>
        {/* Inset matte dark-slate glass backplate (100% clean & uncovered!) */}
        <mesh geometry={backGeom} position={[0, 0, 0.0005]}>
          <meshStandardMaterial
            color="#293548"
            emissive="#1e293b"
            emissiveIntensity={0.24}
            roughness={0.42}
            metalness={0.2}
          />
        </mesh>

        {/* Clean vertical dual-camera island (upper right facing viewer) */}
        <group position={[0.022, 0.052, 0.008]}>
          <mesh geometry={camGeom} castShadow>
            <meshStandardMaterial color="#182230" roughness={0.36} metalness={0.32} />
          </mesh>
          {[0.014, -0.014].map((ly, li) => (
            <group key={li} position={[0, ly, 0.0035]} rotation={[Math.PI / 2, 0, 0]}>
              <mesh>
                <cylinderGeometry args={[0.0094, 0.0094, 0.0028, 20]} />
                <meshStandardMaterial color="#64748b" roughness={0.3} metalness={0.7} />
              </mesh>
              <mesh position={[0, 0.0012, 0]}>
                <cylinderGeometry args={[0.0068, 0.0068, 0.0016, 18]} />
                <meshStandardMaterial color="#020617" roughness={0.12} metalness={0.85} />
              </mesh>
              <mesh position={[0.0022, 0.0023, -0.0022]}>
                <sphereGeometry args={[0.0016, 8, 8]} />
                <meshStandardMaterial color="#e0f2fe" emissive="#e0f2fe" emissiveIntensity={0.55} />
              </mesh>
            </group>
          ))}
        </group>
        {/* Subtle small flash dot beside dual camera pill */}
        <mesh position={[-0.004, 0.062, 0.0082]}>
          <sphereGeometry args={[0.0032, 10, 10]} />
          <meshStandardMaterial color="#fef3c7" emissive="#fde68a" emissiveIntensity={0.35} />
        </mesh>

        {/* Minimal side buttons seated flush on left rail */}
        <RoundedBoxMesh args={[0.004, 0.018, 0.006]} radius={0.0018} position={[-0.052, 0.038, 0]} color="#64748b" roughness={0.38} metalness={0.45} />

        {/* Front glowing video-call display facing Lole */}
        <mesh position={[0, 0, -0.0082]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[0.088, 0.18]} />
          <meshStandardMaterial
            color={screenLit ? "#f8fafc" : "#1e293b"}
            emissive={screenLit ? "#bae6fd" : "#000000"}
            emissiveIntensity={screenLit ? 1.05 : 0}
          />
        </mesh>
        {screenLit && (
          <pointLight
            position={[0, 0.03, -0.14]}
            intensity={spill}
            color="#bae6fd"
            decay={1.4}
            distance={1.5}
          />
        )}

        {/* Natural side-edge grip hugging ONLY the right side rail (+X = +0.052), connected as ONE seamless piece! */}
        {/* Single continuous smooth clay wrist+palm capsule (zero double-ball snowman crease!) */}
        <mesh position={[0.062, -0.028, 0.001]} rotation={[0.05, 0, -0.04]} castShadow receiveShadow={false}>
          <capsuleGeometry args={[0.028, 0.054, 14, 22]} />
          <meshPhysicalMaterial color={skinColor} roughness={0.78} sheen={0.14} sheenColor="#fda4af" />
        </mesh>
        {/* Soft thumb pad resting neatly along upper-right bezel corner */}
        <mesh position={[0.051, 0.026, 0.008]} rotation={[0.14, 0, -0.08]} castShadow receiveShadow={false}>
          <capsuleGeometry args={[0.011, 0.024, 8, 12]} />
          <meshPhysicalMaterial color={skinColor} roughness={0.78} sheen={0.14} sheenColor="#fda4af" />
        </mesh>
        {/* 4 small cute rounded clay fingertips peeking cleanly around the right back-edge bezel */}
        {[0.008, -0.008, -0.024, -0.04].map((fy, fi) => (
          <mesh
            key={fi}
            position={[0.041, fy, 0.012]}
            rotation={[0, 0, Math.PI / 2]}
            castShadow
            receiveShadow={false}
          >
            <capsuleGeometry args={[0.0082, 0.018, 8, 12]} />
            <meshPhysicalMaterial color={skinColor} roughness={0.78} sheen={0.14} sheenColor="#fda4af" />
          </mesh>
        ))}
      </group>
    </group>
  );
};

function resolveLoleMouth(expression: LoleExpression, override?: MouthPreset): MouthPreset {
  if (override) return override;
  if (expression === "shocked") return "shock_o";
  if (expression === "whisper") return "open_talk";
  if (expression === "relaxed") return "smile";
  return "neutral";
}

export type LoleGesture = "default" | "wave" | "point_camera" | "adjust_tripod" | "toast_coffee";

export const LoleCharacter3D: React.FC<{
  readonly bodyVariant?: "legacy" | "premium";
  /** headStudy preserves the original B+ preset. Explicit choices take precedence. */
  readonly headStudy?: "fringe";
  readonly hairStyle?: "classic" | "fringe";
  readonly eyeStyle?: "classic" | "alert";
  readonly feeling?: LoleFeeling;
  readonly dining?: {step?: Stance["step"]};
  readonly motionFeet?: Stance;
  readonly plantFeet?: boolean;
  readonly position?: [number, number, number];
  readonly rotation?: [number, number, number];
  readonly scale?: number;
  readonly expression?: LoleExpression;
  readonly pose?: LolePose;
  readonly sitProgress?: number;
  readonly walkPhaseOverride?: number;
  readonly walkVelocityOverride?: number;
  readonly holdingCup?: boolean;
  readonly gesture?: LoleGesture;
  readonly isTalking?: boolean;
  readonly mouthPreset?: MouthPreset;
  readonly mouthOpen?: number;
  readonly idleSeed?: number;
  readonly headPitch?: number;
  readonly headYaw?: number;
  readonly torsoPitch?: number;
  readonly outfit?: Outfit;
  readonly acting?: BodyActing & {
    eyeGaze?: readonly [number, number];
    browLift?: readonly [number, number];
    gripCup?: boolean;
  };
  readonly wearingHelmet?: boolean;
  readonly helmetVisorOpen?: boolean;
  readonly helmetPutOnProgress?: number;
  readonly helmetShowStrap?: boolean;
  readonly leftArmOverride?: ArmJointConfig;
  readonly rightArmOverride?: ArmJointConfig;
  /** Enables Season 3 sculpted polish (surface-hugging mouth/brows, curved tousled hair, seamless limbs & 4-finger hands, smooth blink/eyelids). */
  readonly season3Quality?: boolean;
  /** Optional sponsor easter-egg label on Lole's kraft coffee cup sleeve (e.g. "BELUM DI-SPONSOR"). */
  readonly coffeeSleeveLabel?: string;
  /** Optional smartphone held up in Lole's right hand (e.g. late-night video call in S3 Ep 3). */
  readonly holdingPhoneRight?: boolean;
  /** Lights the screen facing Lole when holdingPhoneRight is enabled (defaults to true). */
  readonly phoneScreenLit?: boolean;
  readonly phoneLightIntensity?: number;
  /** Enables sleepy half-lidded "sayu" eyes for late-night overtime scenes (e.g. S3 Ep 3). Defaults to false (fresh eyes in S3). */
  readonly tiredEyes?: boolean;
}> = ({
  position = [0, 0, 0],
  bodyVariant, headStudy, hairStyle, eyeStyle, feeling, plantFeet, motionFeet, dining,
  rotation = [0, 0, 0],
  scale = 1,
  expression = "flat",
  pose = "holding_coffee",
  sitProgress,
  walkPhaseOverride,
  walkVelocityOverride = 0,
  holdingCup,
  gesture = "default",
  isTalking = false,
  mouthPreset,
  mouthOpen,
  idleSeed = 11,
  headPitch = 0,
  headYaw = 0,
  torsoPitch = 0,
  outfit,
  acting,
  wearingHelmet = false,
  helmetVisorOpen = true,
  helmetPutOnProgress,
  helmetShowStrap = true,
  leftArmOverride,
  rightArmOverride,
  season3Quality = false,
  coffeeSleeveLabel,
  holdingPhoneRight = false,
  phoneScreenLit = true, phoneLightIntensity,
  tiredEyes = false,
}) => {
  const flannelTex = useFlannelPlaidTexture();
  const sleeveTex = useCoffeeSleeveTexture(coffeeSleeveLabel ?? "BELUM DI-SPONSOR", "slot kopi ?");
  const useS3 = season3Quality;
  const premium = useS3 && bodyVariant === "premium";
  const isSpeaking = isTalking || (mouthOpen !== undefined && mouthOpen > 0.12);
  const { frame, breathY, torsoIdlePitch, headTiltIdleZ, headTalkNod, blink } = useClayIdleMotion(
    idleSeed,
    isSpeaking,
    false,
    useS3,
  );
  const animatedMouthOpen =
    mouthOpen !== undefined
      ? mouthOpen
      : isTalking
        ? 0.25 + Math.abs(Math.sin(frame * 0.44)) * 0.65
        : 0;

  const isSitting = pose === "sitting_coffee" || pose === "sitting_scooter" || pose === "whisper_lean";
  const sitBlend =
    sitProgress !== undefined ? Math.max(0, Math.min(1, sitProgress)) : isSitting ? 1 : 0;
  const walkPhase =
    walkPhaseOverride !== undefined
      ? walkPhaseOverride
      : pose === "walking"
        ? Math.sin(frame * 0.22)
        : 0;

  let rightArm: ArmJointConfig = { shoulder: [-walkPhase * 0.25, 0, 0.12], elbowPitch: -0.2 };
  let leftArm: ArmJointConfig = { shoulder: [walkPhase * 0.25, 0, -0.12], elbowPitch: -0.2 };
  const hasCup =
    holdingCup ?? (pose === "holding_coffee" || pose === "sitting_coffee" || pose === "whisper_lean");

  if (pose === "holding_coffee" || pose === "sitting_coffee" || (pose === "walking" && hasCup)) {
    leftArm = { shoulder: [-0.48, 0.06, -0.06], elbowPitch: -0.88 };
    if (pose === "walking") {
      rightArm = { shoulder: [-walkPhase * 0.25, 0, 0.12], elbowPitch: -0.2 };
    } else if (sitBlend > 0.01) {
      rightArm = {
        shoulder: [-0.38 * sitBlend - walkPhase * 0.25 * (1 - sitBlend), -0.05 * sitBlend, 0.08 + 0.04 * (1 - sitBlend)],
        elbowPitch: -0.56 * sitBlend - 0.2 * (1 - sitBlend),
      };
    } else {
      rightArm = { shoulder: [-0.08, 0, 0.14], elbowPitch: -0.24 };
    }
  } else if (pose === "sitting_scooter") {
    const speakSway = isSpeaking ? Math.sin(frame * 0.22) * 0.08 : 0;
    leftArm = { shoulder: [-0.8, -0.02, -0.08], elbowPitch: -0.28 };
    rightArm = { shoulder: [-0.76 - speakSway, 0.04, 0.1], elbowPitch: -0.34 - speakSway * 0.4 };
  } else if (pose === "whisper_lean") {
    // Right hand raised cleanly beside mouth without intersecting cheek/flannel
    rightArm = { shoulder: [-0.94, 0.18, 0.16], elbowPitch: -1.12, elbowRoll: -0.28 };
    leftArm = { shoulder: [-0.44, 0.06, -0.06], elbowPitch: -0.8 };
  }

  if (helmetPutOnProgress !== undefined && helmetPutOnProgress > 0 && helmetPutOnProgress < 1) {
    const putOnArms = computeHelmetPutOnArms(helmetPutOnProgress);
    rightArm = putOnArms.rightArm;
    leftArm = putOnArms.leftArm;
  }

  if (gesture === "wave") {
    rightArm = {
      shoulder: [-1.42, 0.08, 0.36 + Math.sin(frame * 0.32) * 0.24],
      elbowPitch: -0.58,
    };
  } else if (gesture === "adjust_tripod" || gesture === "point_camera") {
    rightArm = { shoulder: [-1.14, -0.1, 0.08], elbowPitch: -0.22 };
  } else if (gesture === "toast_coffee" && hasCup) {
    leftArm = { shoulder: [-0.74, 0.14, -0.08], elbowPitch: -0.94 };
  }
  if (holdingPhoneRight && !rightArmOverride) {
    rightArm = { shoulder: [-0.74, -0.14, 0.14], elbowPitch: -0.98 };
  }
  if (rightArmOverride) {
    rightArm = rightArmOverride;
  }
  if (leftArmOverride) {
    leftArm = leftArmOverride;
  }

  const feet = premium && motionFeet ? motionFeet : dining && premium ? diningStance(sitBlend, dining.step) : plantFeet && sitProgress !== undefined ? stance(sitBlend, 0) : undefined;
  const torsoBaseY = feet ? breathY : -0.12 * sitBlend + breathY;
  const eyelidDrop =
    expression === "shocked"
      ? 1.24
      : useS3 && !tiredEyes
        ? 1.0
        : expression === "serious" || expression === "whisper"
          ? useS3
            ? 0.78
            : 0.82
          : useS3
            ? 0.66
            : 0.72;
  const useSleepyOffsets = useS3 && tiredEyes && expression !== "shocked";
  const torso: [number, number, number] = [torsoPitch + torsoIdlePitch, acting?.torsoYaw ?? 0, acting?.torsoRoll ?? 0];
  const [gazeX, gazeY] = acting?.eyeGaze ?? [0, 0];
  const grip = useS3 && hasCup && acting?.gripCup;
  const resolvedMouth = resolveLoleMouth(expression, mouthPreset);

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <group position={feet?.root}>
      {premium ? (
        <LoleBody
          plaid={flannelTex} skin={LOLE_SKIN} pants={LOLE_JEANS} shoe={LOLE_SHOE}
          torsoY={torsoBaseY + 0.52} torsoRotation={torso}
          left={leftArm} right={rightArm} sit={sitBlend} planted={feet}
          blended={sitProgress !== undefined} phase={walkPhase} velocity={walkVelocityOverride}
        />
      ) : <ClayLegsAndShoes3D
        plantFeet={!!feet}
        isSitting={isSitting}
        sitProgress={sitProgress}
        walkPhase={walkPhase}
        walkVelocity={walkVelocityOverride}
        pantsColor={LOLE_JEANS}
        cuffColor="#334155"
        shoeMainColor={LOLE_SHOE}
        shoeToeColor="#64748b"
        soleColor="#e2e8f0"
        sculpted={useS3}
      />}

      <group position={[0, torsoBaseY + 0.52, 0]} rotation={torso}>
        {!premium && useS3 && (
          <mesh
            position={[0, isSitting ? 0 : -0.032, 0]}
            rotation={[0, 0, Math.PI / 2]}
            castShadow
            receiveShadow={false}
          >
            <capsuleGeometry args={[0.079, 0.216, 14, 24]} />
            <meshStandardMaterial color={LOLE_JEANS} roughness={0.86} metalness={0.0} />
          </mesh>
        )}
        {/* Inner Heather-Gray T-Shirt Core */}
        {useS3 ? (
          <mesh geometry={BARREL_SHIRT_STD} scale={[0.98, 1, 0.77]} castShadow receiveShadow={false}>
            <meshStandardMaterial color={LOLE_TEE} roughness={0.86} metalness={0.0} />
          </mesh>
        ) : (
          <mesh position={[0, 0.25, 0]} scale={[1.04, 1, 0.79]} castShadow receiveShadow>
            <capsuleGeometry args={[0.205, 0.24, 14, 24]} />
            <meshStandardMaterial color={LOLE_TEE} roughness={0.86} metalness={0.0} />
          </mesh>
        )}

        {premium ? <LoleTrim /> : <>
        {/* Open Red-Black Plaid Flannel Overshirt Back + Curved Sculpted Front Panels */}
        {useS3 ? (
          <mesh geometry={BARREL_BLAZER_OUTER} position={[0, 0, -0.024]} scale={[1.03, 1.0, 0.78]} castShadow receiveShadow={false}>
            <meshStandardMaterial map={flannelTex} color="#ffffff" roughness={0.86} metalness={0.0} />
          </mesh>
        ) : (
          <mesh position={[0, 0.245, -0.028]} scale={[1.1, 1.01, 0.8]} castShadow receiveShadow>
            <capsuleGeometry args={[0.21, 0.24, 14, 24]} />
            <meshStandardMaterial map={flannelTex} color="#ffffff" roughness={0.86} metalness={0.0} />
          </mesh>
        )}
        {[-1, 1].map((side) => (
          <mesh
            key={side}
            position={[side * 0.132, 0.235, 0.068]}
            rotation={[0, side * 0.34, 0]}
            scale={[0.68, 1.0, 0.62]}
            castShadow
            receiveShadow
          >
            <capsuleGeometry args={[0.135, 0.23, 12, 20]} />
            <meshStandardMaterial map={flannelTex} color="#ffffff" roughness={0.86} metalness={0.0} />
          </mesh>
        ))}

        {/* Flannel Shirt Collar Wings */}
        {[-1, 1].map((side) => (
          <mesh
            key={side}
            position={[side * 0.085, 0.47, 0.082]}
            rotation={[0.42, -side * 0.24, side * 0.42]}
            scale={[1.0, 1.0, 0.45]}
            castShadow
          >
            <capsuleGeometry args={[0.038, 0.055, 8, 12]} />
            <meshStandardMaterial map={flannelTex} color="#ffffff" roughness={0.86} metalness={0.0} />
          </mesh>
        ))}

        </>}
        {outfit && <FlannelDetails outfit={outfit} />}
        {outfit !== "casual" && <ClayLanyardBadge3D strapColor="#334155" badgeZ={0.182} />}

        {/* Neck */}
        <mesh position={[0, 0.51, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.075, 0.085, 0.1, 18]} />
          <meshStandardMaterial color={LOLE_SKIN} roughness={0.82} metalness={0.0} />
        </mesh>

        {/* Rolled Flannel Sleeves + Tan Forearms */}
        <ClayArm3D
          attachmentsOnly={premium}
          side={-1}
          shoulderX={useS3 ? 0.224 : 0.258}
          config={leftArm}
          upperColor="#ffffff"
          upperMap={flannelTex}
          elbowJointColor="#9e1c1c"
          rolledElbowSleeve
          forearmColor={LOLE_SKIN}
          skinColor={LOLE_SKIN}
          sculpted={useS3}
          hideDefaultHand={grip}
          prop={
            hasCup ? (
              <group
                position={grip ? [0, -0.174, 0] : [0, useS3 ? -0.242 : -0.25, useS3 ? 0.024 : 0.036]}
                rotation={grip ? cupRotation(torso, leftArm) : [-(leftArm.shoulder[0] + leftArm.elbowPitch), 0, -leftArm.shoulder[2]]}
              >
                <group position={[0, 0, grip ? 0.078 : 0]}>
                  {grip && <CupGrip skin={LOLE_SKIN} />}
                  <mesh castShadow receiveShadow>
                    <cylinderGeometry args={[0.056, 0.044, 0.13, 20]} />
                    <meshStandardMaterial color="#f8fafc" roughness={0.82} metalness={0.0} />
                  </mesh>
                  {/* Brown Kraft Cardboard Sleeve (optional sponsor easter egg in S3 Ep 3 & Ep 5) */}
                  <mesh position={[0, -0.004, 0]} rotation={[0, -Math.PI * 0.5, 0]} castShadow>
                    <cylinderGeometry args={[0.054, 0.048, 0.068, 24]} />
                    <meshStandardMaterial
                      color={coffeeSleeveLabel ? "#ffffff" : "#b47b4e"}
                      map={coffeeSleeveLabel ? sleeveTex : undefined}
                      emissive={coffeeSleeveLabel ? "#ffffff" : "#000000"}
                      emissiveMap={coffeeSleeveLabel ? sleeveTex : undefined}
                      emissiveIntensity={coffeeSleeveLabel ? 0.14 : 0}
                      roughness={0.86}
                      metalness={0.0}
                    />
                  </mesh>
                  {/* White Snap Lid */}
                  <mesh position={[0, 0.068, 0]} castShadow>
                    <cylinderGeometry args={[0.06, 0.058, 0.02, 20]} />
                    <meshStandardMaterial color="#ffffff" roughness={0.8} metalness={0.0} />
                  </mesh>
                </group>
              </group>
            ) : undefined
          }
        />
        <ClayArm3D
          attachmentsOnly={premium}
          side={1}
          shoulderX={useS3 ? 0.224 : 0.258}
          config={rightArm}
          upperColor="#ffffff"
          upperMap={flannelTex}
          elbowJointColor="#9e1c1c"
          rolledElbowSleeve
          forearmColor={LOLE_SKIN}
          skinColor={LOLE_SKIN}
          sculpted={useS3}
          hideDefaultHand={holdingPhoneRight}
          prop={
            holdingPhoneRight ? (
              <group
                position={[0, -0.174, 0]}
                rotation={[-(rightArm.shoulder[0] + rightArm.elbowPitch), -0.34, -rightArm.shoulder[2]]}
              >
                <ClayCleanPhoneGrip3D skinColor={LOLE_SKIN} screenLit={phoneScreenLit} spill={phoneLightIntensity} />
              </group>
            ) : undefined
          }
        />

        {/* Lole Head + Messy Spiky Hair */}
        <group position={[0, 0.8, 0]} rotation={[headPitch + headTalkNod, headYaw, headTiltIdleZ + (acting?.headRoll ?? 0)]}>
          {premium ? <LoleCheeks /> : <mesh scale={[1.13, 0.95, 1.02]} castShadow receiveShadow>
            <sphereGeometry args={[0.302, useS3 ? 52 : 44, useS3 ? 40 : 34]} />
            {useS3 ? (
              <meshPhysicalMaterial color={LOLE_SKIN} roughness={0.78} sheen={0.16} sheenColor="#fda4af" />
            ) : (
              <meshStandardMaterial color={LOLE_SKIN} roughness={0.82} metalness={0.0} />
            )}
          </mesh>}

          {[-0.325, 0.325].map((earX, i) => (
            <mesh key={i} position={[earX, -0.01, -0.01]} scale={[0.7, 1, 0.7]} castShadow receiveShadow>
              <sphereGeometry args={[0.065, 16, 14]} />
              {useS3 ? (
                <meshPhysicalMaterial color={LOLE_SKIN} roughness={0.78} sheen={0.14} sheenColor="#fda4af" />
              ) : (
                <meshStandardMaterial color={LOLE_SKIN} roughness={0.82} metalness={0.0} />
              )}
            </mesh>
          ))}

          {premium && !wearingHelmet && (helmetPutOnProgress ?? 0) < 0.62 ? <LoleHair fringe={(hairStyle ?? headStudy) === "fringe"} /> : <>
          {/* Base Hair Dome + Back Hair */}
          <mesh position={[0, 0.085, -0.03]} scale={[1.15, 0.94, 1.04]} castShadow receiveShadow>
            <sphereGeometry args={[0.298, useS3 ? 72 : 34, useS3 ? 36 : 26, 0, Math.PI * 2, 0, Math.PI * 0.56]} />
            <meshStandardMaterial color={LOLE_HAIR} roughness={0.88} metalness={0.0} />
          </mesh>
          {/* Layered Tousled Hair Tufts & Bangs (smooth curved clay locks in S3!) */}
          {!(wearingHelmet || (helmetPutOnProgress !== undefined && helmetPutOnProgress >= 0.62)) &&
            (useS3 ? (
              <>
                <TaperedClayCurve3D points={LOLE_S3_TUFT_1} radii={LOLE_S3_TUFT_RADII} color={LOLE_HAIR} roughness={0.85} />
                <TaperedClayCurve3D points={LOLE_S3_TUFT_2} radii={LOLE_S3_TUFT_RADII} color={LOLE_HAIR} roughness={0.85} />
                <TaperedClayCurve3D points={LOLE_S3_TUFT_3} radii={LOLE_S3_TUFT_RADII} color={LOLE_HAIR} roughness={0.85} />
                <TaperedClayCurve3D points={LOLE_S3_BANG_LEFT} radii={LOLE_S3_BANG_RADII} color={LOLE_HAIR} roughness={0.85} flattenZ={0.62} />
                <TaperedClayCurve3D points={LOLE_S3_BANG_CENTER} radii={LOLE_S3_BANG_RADII} color={LOLE_HAIR} roughness={0.85} flattenZ={0.62} />
                <TaperedClayCurve3D points={LOLE_S3_BANG_RIGHT} radii={LOLE_S3_BANG_RADII} color={LOLE_HAIR} roughness={0.85} flattenZ={0.62} />
              </>
            ) : (
              [
                // Crown messy swept locks (broad tapered cones buried half inside hair cap)
                { pos: [-0.08, 0.26, 0.03] as [number, number, number], rot: [0.45, 0.2, 0.48] as [number, number, number], r: 0.11, h: 0.2, sx: 1.15 },
                { pos: [0.07, 0.275, 0.02] as [number, number, number], rot: [0.35, -0.15, -0.45] as [number, number, number], r: 0.115, h: 0.22, sx: 1.1 },
                { pos: [-0.01, 0.31, -0.04] as [number, number, number], rot: [-0.15, 0.1, 0.18] as [number, number, number], r: 0.12, h: 0.21, sx: 1.2 },
                // Soft swept front-bang locks over forehead edge
                { pos: [-0.14, 0.155, 0.19] as [number, number, number], rot: [2.25, 0.25, 0.35] as [number, number, number], r: 0.068, h: 0.14, sx: 1.25 },
                { pos: [-0.02, 0.165, 0.215] as [number, number, number], rot: [2.35, -0.05, 0.12] as [number, number, number], r: 0.075, h: 0.15, sx: 1.3 },
                { pos: [0.11, 0.16, 0.195] as [number, number, number], rot: [2.25, -0.22, -0.28] as [number, number, number], r: 0.068, h: 0.14, sx: 1.2 },
              ].map((t, i) => (
                <mesh key={i} position={t.pos} rotation={t.rot} scale={[t.sx, 1, 0.72]} castShadow>
                  <coneGeometry args={[t.r, t.h, 14]} />
                  <meshStandardMaterial color={LOLE_HAIR} roughness={0.86} metalness={0.0} />
                </mesh>
              ))
            ))}

          </>}
          {wearingHelmet && (
            <ClayHelmet3D
              shellColor="#334155"
              stripeColor="#ef4444"
              visorOpen={helmetVisorOpen}
              showStrap={helmetShowStrap}
            />
          )}

          {/* Nose */}
          <mesh position={[0, -0.02, 0.298]} scale={[1.18, 0.9, 0.9]} castShadow>
            <sphereGeometry args={[0.036, 16, 14]} />
            {useS3 ? (
              <meshPhysicalMaterial color={LOLE_NOSE} roughness={0.78} sheen={0.14} sheenColor="#fda4af" />
            ) : (
              <meshStandardMaterial color={LOLE_NOSE} roughness={0.82} metalness={0.0} />
            )}
          </mesh>

          {premium ? (
            <LoleFace
              alertEyes={eyeStyle ? eyeStyle === "alert" : headStudy === "fringe"}
              expression={expression} preset={resolvedMouth} speech={animatedMouthOpen}
              feeling={feeling} gaze={[gazeX, gazeY]} brow={acting?.browLift}
              tired={tiredEyes} blink={acting?.eyeOpen ?? blink}
            />
          ) : <>
          {/* Relaxed / Half-Lidded Deadpan Eyes */}
          {[-0.108, 0.108].map((ex, idx) => (
            <group
              key={idx}
              position={[ex, 0.022, 0.272]}
              scale={useS3 ? (expression === "shocked" ? [1.14, 1.14, 1] : [1, 1, 1]) : expression === "shocked" ? [1.2, eyelidDrop, 1] : [1, blink * eyelidDrop, 1]}
            >
              <mesh>
                <sphereGeometry args={[0.041, 18, 16]} />
                <meshStandardMaterial color="#ffffff" roughness={useS3 ? 0.55 : 0.78} metalness={0.0} />
              </mesh>
              <mesh
                position={[
                  gazeX * 0.013,
                  (useSleepyOffsets ? -0.004 : 0) + gazeY * 0.011,
                  useSleepyOffsets ? 0.017 : expression === "shocked" ? 0.024 : useS3 ? 0.018 : 0.019,
                ]}
              >
                <sphereGeometry args={[expression === "shocked" ? 0.022 : 0.029, 16, 14]} />
                <meshStandardMaterial color="#1c1917" roughness={useS3 ? 0.28 : 0.65} metalness={0.0} />
              </mesh>
              <mesh
                position={[
                  0.011 + gazeX * 0.013,
                  (useSleepyOffsets ? 0.001 : useS3 && expression !== "shocked" ? 0.011 : 0.008) + gazeY * 0.011,
                  useSleepyOffsets ? 0.036 : expression === "shocked" ? 0.044 : useS3 ? 0.038 : 0.041,
                ]}
                scale={useS3 && expression !== "shocked" ? [1, 1, 0.6] : [1, 1, 1]}
              >
                <sphereGeometry args={[0.009, 10, 10]} />
                <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.52} />
              </mesh>
              {useS3 && expression !== "shocked" && (
                <ClayEyelidCap3D eyeRadius={0.041} openScale={(acting?.eyeOpen ?? blink) * eyelidDrop} skinColor={LOLE_SKIN} />
              )}
            </group>
          ))}

          {/* Heavy Deadpan Eyebrows */}
          {[-0.108, 0.108].map((bx, i) => {
            const tilt =
              expression === "shocked"
                ? i === 0
                  ? 0.18
                  : -0.18
                : expression === "serious" || expression === "whisper"
                  ? i === 0
                    ? -0.14
                    : 0.14
                  : 0;
            const angle = Math.PI / 2 - tilt;
            const by = (expression === "shocked" ? 0.132 : 0.102) + (acting?.browLift?.[i] ?? 0);
            if (useS3) {
              return (
                <ClaySurfaceBrow3D
                  key={i}
                  x={bx}
                  y={by}
                  tilt={tilt}
                  halfWidth={0.045}
                  radius={0.018}
                  color="#1c1411"
                  head={LOLE_HEAD}
                />
              );
            }
            return (
              <mesh key={i} position={[bx, by, 0.278]} rotation={[0, 0, angle]} castShadow>
                <capsuleGeometry args={[0.019, 0.068, 8, 12]} />
                <meshStandardMaterial color="#1c1411" roughness={0.86} metalness={0.0} />
              </mesh>
            );
          })}

          <ClayMouth3D
            preset={resolvedMouth}
            mouthOpen={animatedMouthOpen}
            skinTone={LOLE_NOSE}
            lipColor={useS3 ? LOLE_SKIN : undefined}
            hugHead={useS3 ? LOLE_HEAD : undefined}
          />
          </>}
        </group>
      </group>
    </group>
    </group>
  );
};

/* -------------------------------------------------------------------------- */
/*  PAK HENDRA — Bos Corporate Smooth (Blazer Navy + Kemeja Putih + Klimis)   */
/* -------------------------------------------------------------------------- */

const HENDRA_SKIN = "#cf9262";
const HENDRA_NOSE = "#bf7f52";
const HENDRA_HAIR = "#27201e";
const HENDRA_BLAZER = "#1e293b";
const HENDRA_SHIRT = "#f8fafc";
const HENDRA_PANTS = "#4b5563";
const HENDRA_SHOE = "#1c1917";
const HENDRA_HEAD: HeadEllipsoid = { rx: 0.298 * 1.12, ry: 0.298 * 0.98, rz: 0.298 * 1.02 };

const HENDRA_S3_QUIFF_MAIN: [number, number, number][] = [
  [0.16, 0.245, 0.14],
  [0.035, 0.302, 0.11],
  [-0.105, 0.285, 0.085],
  [-0.23, 0.205, 0.05],
];
const HENDRA_S3_QUIFF_MAIN_R = [0.034, 0.088, 0.08, 0.028];

const HENDRA_S3_QUIFF_SIDE: [number, number, number][] = [
  [0.095, 0.225, 0.135],
  [0.185, 0.235, 0.105],
  [0.265, 0.17, 0.06],
];
const HENDRA_S3_QUIFF_SIDE_R = [0.028, 0.058, 0.022];

export const PakHendraCharacter3D: React.FC<{
  readonly position?: [number, number, number];
  readonly rotation?: [number, number, number];
  readonly scale?: number;
  readonly expression?: PakHendraExpression;
  readonly pose?: PakHendraPose;
  readonly isTalking?: boolean;
  readonly mouthPreset?: MouthPreset;
  readonly mouthOpen?: number;
  readonly idleSeed?: number;
  readonly headPitch?: number;
  readonly headYaw?: number;
  readonly patCount?: number;
  readonly sweating?: boolean;
  readonly torsoPitch?: number;
  /** Holds a thick stack of printed office papers/reports across his arms (Ep 3 Scene 1). */
  readonly carryingPapers?: boolean;
  /** Optional distance-synced walk phase & velocity override to prevent foot-sliding. */
  readonly walkPhaseOverride?: number;
  readonly walkVelocityOverride?: number;
  /** Wears commuter half-face helmet (auto-hides top klimis quiff so zero clipping). */
  readonly wearingHelmet?: boolean;
  readonly helmetVisorOpen?: boolean;
  readonly helmetPutOnProgress?: number;
  readonly helmetShowStrap?: boolean;
  readonly helmetRotation?: [number, number, number];
  readonly helmetPositionOffset?: [number, number, number];
  readonly helmetShellColor?: string;
  readonly helmetStripeColor?: string;
  /** Optional handheld phone in right hand. */
  readonly holdingPhone?: boolean;
  /** Optional custom left/right arm overrides and props. */
  readonly leftArmOverride?: ArmJointConfig;
  readonly rightArmOverride?: ArmJointConfig;
  readonly leftHandProp?: React.ReactNode;
  readonly rightHandProp?: React.ReactNode;
  /** Enables Season 3 sculpted polish (surface-hugging mouth/brows, sleek klimis hair curve, seamless limbs & 4-finger hands, loafers). */
  readonly season3Quality?: boolean;
  readonly flatBlink?: boolean;
  /** Optional temple side (-1 = char right / viewer left, 1 = char left / viewer right) for panic sweat drop. */
  readonly sweatSide?: -1 | 1;
}> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1.1,
  expression = "warm_smile",
  pose = "idle",
  isTalking = false,
  mouthPreset,
  mouthOpen,
  idleSeed = 23,
  headPitch = 0,
  headYaw = 0,
  sweating = false,
  torsoPitch = 0,
  carryingPapers = false,
  walkPhaseOverride,
  walkVelocityOverride = 0,
  wearingHelmet = false,
  helmetVisorOpen = true,
  helmetPutOnProgress,
  helmetShowStrap = true,
  helmetRotation = [0, 0, 0],
  helmetPositionOffset = [0, 0, 0],
  helmetShellColor = "#334155",
  helmetStripeColor = "#38bdf8",
  holdingPhone = false,
  leftArmOverride,
  rightArmOverride,
  leftHandProp,
  rightHandProp,
  season3Quality = false,
  flatBlink = false,
  sweatSide = 1,
}) => {
  const useS3 = season3Quality;
  const isSpeaking = isTalking || (mouthOpen !== undefined && mouthOpen > 0.12);
  const { frame, breathY, torsoIdlePitch, headTiltIdleZ, headTalkNod, blink } = useClayIdleMotion(
    idleSeed,
    isSpeaking,
    false,
    useS3,
  );
  const animatedMouthOpen =
    mouthOpen !== undefined
      ? mouthOpen
      : isTalking
        ? 0.25 + Math.abs(Math.sin(frame * 0.4)) * 0.7
        : 0;

  const walkPhase =
    walkPhaseOverride !== undefined
      ? walkPhaseOverride
      : pose === "walking"
        ? Math.sin(frame * 0.2)
        : 0;

  // Arm animations matching sheet + S2 shoulder pat + Part 2 walking/clapping intro
  let rightArm: ArmJointConfig = { shoulder: [-0.08 - walkPhase * 0.3, 0, 0.13], elbowPitch: -0.2 };
  let leftArm: ArmJointConfig = { shoulder: [-0.08 + walkPhase * 0.3, 0, -0.13], elbowPitch: -0.2 };

  if (pose === "hands_hips") {
    rightArm = { shoulder: [-0.06, 0, 0.42], elbowPitch: -0.52, elbowRoll: -0.72 };
    leftArm = { shoulder: [-0.06, 0, -0.42], elbowPitch: -0.52, elbowRoll: 0.72 };
  } else if (pose === "clapping_intro") {
    const clap = Math.abs(Math.sin(frame * 0.38)) * 0.2;
    rightArm = { shoulder: [-0.58, -0.24, 0.06], elbowPitch: -0.9, elbowYaw: -0.22 + clap };
    leftArm = { shoulder: [-0.58, 0.24, -0.06], elbowPitch: -0.9, elbowYaw: 0.22 - clap };
  } else if (pose === "persuasive") {
    const wave = Math.sin(frame * 0.15) * 0.08;
    rightArm = { shoulder: [-0.48 + wave, 0.12, 0.16], elbowPitch: -0.8, elbowYaw: 0.18 };
    leftArm = { shoulder: [-0.12, 0, -0.14], elbowPitch: -0.3 };
  } else if (pose === "pat_shoulder") {
    // Left arm reaches outward & forward to rest on Ijal's shoulder twice
    const patBob = Math.sin(frame * 0.42) * 0.12;
    leftArm = { shoulder: [-0.74 + patBob, -0.18, -0.14], elbowPitch: -0.58 - patBob * 0.4 };
    rightArm = { shoulder: [-0.14, 0, 0.15], elbowPitch: -0.26 };
  } else if (pose === "pointing") {
    // Sharp blaming point outward toward Ijal during emergency meeting
    rightArm = { shoulder: [-1.18, -0.25, 0.22], elbowPitch: -0.18 };
    leftArm = { shoulder: [-0.2, 0, -0.14], elbowPitch: -0.35 };
  }

  if (carryingPapers) {
    // Both arms cradled forward supporting a thick stack of office report papers
    const talkLift = isSpeaking ? Math.sin(frame * 0.2) * 0.035 : 0;
    rightArm = { shoulder: [-0.58 - talkLift, -0.24, 0.08], elbowPitch: -0.96, elbowRoll: -0.12 };
    leftArm = { shoulder: [-0.58 - talkLift, 0.24, -0.08], elbowPitch: -0.96, elbowRoll: 0.12 };
  } else if (holdingPhone) {
    rightArm = { shoulder: [-0.66, 0.16, 0.08], elbowPitch: -1.04 };
  }

  if (helmetPutOnProgress !== undefined && helmetPutOnProgress > 0 && helmetPutOnProgress < 1) {
    const putOnArms = computeHelmetPutOnArms(helmetPutOnProgress);
    rightArm = putOnArms.rightArm;
    leftArm = putOnArms.leftArm;
  }
  if (rightArmOverride) {
    rightArm = rightArmOverride;
  }
  if (leftArmOverride) {
    leftArm = leftArmOverride;
  }

  const hideTopHairAndQuiff =
    wearingHelmet || (helmetPutOnProgress !== undefined && helmetPutOnProgress >= 0.58);

  const resolvedMouth: MouthPreset =
    mouthPreset ??
    (expression === "shocked"
      ? "shock_o"
      : expression === "warm_smile" || expression === "persuasive"
        ? "smile"
        : "neutral");

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <ClayLegsAndShoes3D
        isSitting={false}
        walkPhase={walkPhase}
        walkVelocity={walkVelocityOverride}
        pantsColor={HENDRA_PANTS}
        cuffColor={HENDRA_PANTS}
        shoeMainColor={HENDRA_SHOE}
        shoeToeColor={HENDRA_SHOE}
        soleColor="#111827"
        sculpted={useS3}
        shoeStyle="loafer"
      />

      <group position={[0, breathY + 0.52, 0]} rotation={[torsoPitch + torsoIdlePitch, 0, 0]}>
        {useS3 && (
          <mesh
            position={[0, -0.032, 0]}
            rotation={[0, 0, Math.PI / 2]}
            castShadow
            receiveShadow={false}
          >
            <capsuleGeometry args={[0.079, 0.216, 14, 24]} />
            <meshStandardMaterial color={HENDRA_PANTS} roughness={0.86} metalness={0.0} />
          </mesh>
        )}
        {/* Crisp White Collared Shirt Core */}
        {useS3 ? (
          <mesh geometry={BARREL_SHIRT_STD} scale={[1.02, 1, 0.78]} castShadow receiveShadow={false}>
            <meshStandardMaterial color={HENDRA_SHIRT} roughness={0.82} metalness={0.0} />
          </mesh>
        ) : (
          <mesh position={[0, 0.255, 0]} scale={[1.08, 1, 0.8]} castShadow receiveShadow>
            <capsuleGeometry args={[0.205, 0.25, 14, 24]} />
            <meshStandardMaterial color={HENDRA_SHIRT} roughness={0.82} metalness={0.0} />
          </mesh>
        )}

        {/* Tailored Navy Suit Blazer Back & Rounded Front Panels */}
        {useS3 ? (
          <mesh geometry={BARREL_BLAZER_OUTER} position={[0, 0, -0.022]} scale={[1.06, 1.01, 0.82]} castShadow receiveShadow={false}>
            <meshStandardMaterial color={HENDRA_BLAZER} roughness={0.82} metalness={0.02} />
          </mesh>
        ) : (
          <mesh position={[0, 0.245, -0.025]} scale={[1.15, 1.02, 0.84]} castShadow receiveShadow>
            <capsuleGeometry args={[0.212, 0.25, 14, 24]} />
            <meshStandardMaterial color={HENDRA_BLAZER} roughness={0.82} metalness={0.02} />
          </mesh>
        )}
        {[-1, 1].map((side) => (
          <mesh
            key={side}
            position={[side * 0.136, 0.232, 0.068]}
            rotation={[0, side * 0.3, 0]}
            scale={[0.72, 1.02, 0.64]}
            castShadow
            receiveShadow
          >
            <capsuleGeometry args={[0.138, 0.24, 12, 20]} />
            <meshStandardMaterial color={HENDRA_BLAZER} roughness={0.82} metalness={0.02} />
          </mesh>
        ))}

        {/* Neat Blazer V-Lapels & White Shirt Collar */}
        {[-1, 1].map((side) => (
          <React.Fragment key={side}>
            <mesh
              position={[side * 0.075, 0.355, 0.165]}
              rotation={[0.08, side * 0.2, -side * 0.24]}
              scale={[0.75, 1.0, 0.35]}
              castShadow
            >
              <capsuleGeometry args={[0.036, 0.17, 8, 12]} />
              <meshStandardMaterial color="#172554" roughness={0.82} metalness={0.02} />
            </mesh>
            <mesh
              position={[side * 0.06, useS3 ? 0.512 : 0.5, useS3 ? 0.064 : 0.088]}
              rotation={[0.42, -side * 0.2, side * 0.42]}
              scale={[1.0, 1.0, 0.45]}
              castShadow
            >
              <capsuleGeometry args={[0.036, 0.055, 8, 12]} />
              <meshStandardMaterial color={HENDRA_SHIRT} roughness={0.82} metalness={0.0} />
            </mesh>
          </React.Fragment>
        ))}

        <ClayLanyardBadge3D strapColor="#1d4ed8" badgeZ={0.188} />

        {/* Neck */}
        <mesh position={[0, 0.51, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.078, 0.088, 0.1, 18]} />
          <meshStandardMaterial color={HENDRA_SKIN} roughness={0.82} metalness={0.0} />
        </mesh>

        {/* Blazers Sleeves */}
        <ClayArm3D
          side={-1}
          shoulderX={useS3 ? 0.236 : 0.268}
          config={leftArm}
          upperColor={HENDRA_BLAZER}
          cuffColor={HENDRA_SHIRT}
          skinColor={HENDRA_SKIN}
          sculpted={useS3}
          prop={leftHandProp}
        />
        <ClayArm3D
          side={1}
          shoulderX={useS3 ? 0.236 : 0.268}
          config={rightArm}
          upperColor={HENDRA_BLAZER}
          cuffColor={HENDRA_SHIRT}
          skinColor={HENDRA_SKIN}
          sculpted={useS3}
          prop={
            rightHandProp ??
            (holdingPhone ? (
              <group position={[0, -0.255, 0.04]} rotation={[1.25, 0.15, 0]}>
                <mesh castShadow receiveShadow>
                  <boxGeometry args={[0.095, 0.175, 0.014]} />
                  <meshStandardMaterial color="#0f172a" roughness={0.5} metalness={0.2} />
                </mesh>
                <mesh position={[0, 0, -0.008]} rotation={[0, Math.PI, 0]}>
                  <planeGeometry args={[0.082, 0.155]} />
                  <meshStandardMaterial color="#e0f2fe" emissive="#bae6fd" emissiveIntensity={1.1} />
                </mesh>
              </group>
            ) : undefined)
          }
        />

        {/* Thick Stack of Office Papers/Reports Held in Front of Forearms */}
        {carryingPapers && (
          <group position={[0, 0.22, 0.34]} rotation={[-0.08, 0.04, 0]}>
            {/* Tan Manila Folder Base */}
            <mesh position={[0, -0.034, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.26, 0.014, 0.32]} />
              <meshStandardMaterial color="#d97706" roughness={0.86} />
            </mesh>
            {/* Layered Slightly Staggered Paper Sheets */}
            {[
              { y: -0.022, ry: 0.04, c: "#e2e8f0" },
              { y: -0.011, ry: -0.03, c: "#f8fafc" },
              { y: 0.0, ry: 0.02, c: "#f1f5f9" },
              { y: 0.012, ry: -0.04, c: "#ffffff" },
              { y: 0.024, ry: 0.015, c: "#f8fafc" },
            ].map((sheet, si) => (
              <mesh key={si} position={[0, sheet.y, 0]} rotation={[0, sheet.ry, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.24, 0.012, 0.3]} />
                <meshStandardMaterial color={sheet.c} roughness={0.88} />
              </mesh>
            ))}
            {/* Printed Report Header & Lines on Top Sheet */}
            <mesh position={[0, 0.031, -0.08]} rotation={[-Math.PI / 2, 0, 0.015]}>
              <planeGeometry args={[0.16, 0.028]} />
              <meshStandardMaterial color="#dc2626" roughness={0.85} />
            </mesh>
            {[-0.02, 0.03, 0.08].map((lz, li) => (
              <mesh key={li} position={[-0.01, 0.031, lz]} rotation={[-Math.PI / 2, 0, 0.015]}>
                <planeGeometry args={[0.17, 0.014]} />
                <meshStandardMaterial color="#64748b" roughness={0.88} />
              </mesh>
            ))}
            {/* Red Sticky Note Flag Peeking Out Right Side */}
            <mesh position={[0.125, 0.018, -0.05]} rotation={[0, 0.08, 0]} castShadow>
              <boxGeometry args={[0.04, 0.006, 0.05]} />
              <meshStandardMaterial color="#ef4444" roughness={0.78} />
            </mesh>
          </group>
        )}

        {/* Pak Hendra Head + Sleek Side-Part Hair */}
        <group position={[0, 0.81, 0]} rotation={[headPitch + headTalkNod, headYaw, headTiltIdleZ]}>
          <mesh scale={[1.12, 0.98, 1.02]} castShadow receiveShadow>
            <sphereGeometry args={[0.298, useS3 ? 52 : 44, useS3 ? 40 : 34]} />
            {useS3 ? (
              <meshPhysicalMaterial color={HENDRA_SKIN} roughness={0.78} sheen={0.16} sheenColor="#fda4af" />
            ) : (
              <meshStandardMaterial color={HENDRA_SKIN} roughness={0.82} metalness={0.0} />
            )}
          </mesh>

          {[-0.32, 0.32].map((earX, i) => (
            <mesh key={i} position={[earX, -0.01, -0.01]} scale={[0.7, 1, 0.7]} castShadow receiveShadow>
              <sphereGeometry args={[0.064, 16, 14]} />
              {useS3 ? (
                <meshPhysicalMaterial color={HENDRA_SKIN} roughness={0.78} sheen={0.14} sheenColor="#fda4af" />
              ) : (
                <meshStandardMaterial color={HENDRA_SKIN} roughness={0.82} metalness={0.0} />
              )}
            </mesh>
          ))}

          {/* Sleek Side-Parted Hair (Klimis) */}
          <mesh position={[0, 0.085, -0.025]} scale={[1.135, 0.92, 1.03]} castShadow receiveShadow>
            <sphereGeometry args={[0.295, useS3 ? 72 : 36, useS3 ? 36 : 26, 0, Math.PI * 2, 0, Math.PI * 0.54]} />
            <meshStandardMaterial color={HENDRA_HAIR} roughness={useS3 ? 0.62 : 0.78} metalness={0.04} />
          </mesh>
          {/* Main Combed Top Wave Swept Right-to-Left (hidden under helmet) */}
          {!hideTopHairAndQuiff &&
            (useS3 ? (
              <>
                <TaperedClayCurve3D
                  points={HENDRA_S3_QUIFF_MAIN}
                  radii={HENDRA_S3_QUIFF_MAIN_R}
                  color="#342a27"
                  roughness={0.58}
                  metalness={0.04}
                  flattenZ={0.86}
                />
                <TaperedClayCurve3D
                  points={HENDRA_S3_QUIFF_SIDE}
                  radii={HENDRA_S3_QUIFF_SIDE_R}
                  color={HENDRA_HAIR}
                  roughness={0.6}
                  metalness={0.04}
                  flattenZ={0.82}
                />
              </>
            ) : (
              <>
                <mesh
                  position={[-0.035, 0.275, 0.065]}
                  rotation={[0.24, 0.12, 0.16]}
                  scale={[1.48, 0.72, 1.08]}
                  castShadow
                >
                  <sphereGeometry args={[0.138, 22, 18]} />
                  <meshStandardMaterial color="#342a27" roughness={0.78} metalness={0.04} />
                </mesh>
                {/* Side Neat Parting Lobe */}
                <mesh
                  position={[0.138, 0.225, 0.055]}
                  rotation={[0.15, -0.15, -0.28]}
                  scale={[0.98, 0.58, 0.94]}
                  castShadow
                >
                  <sphereGeometry args={[0.108, 18, 16]} />
                  <meshStandardMaterial color={HENDRA_HAIR} roughness={0.78} metalness={0.04} />
                </mesh>
              </>
            ))}

          {wearingHelmet && (
            <ClayHelmet3D
              position={helmetPositionOffset}
              rotation={helmetRotation}
              shellColor={helmetShellColor}
              stripeColor={helmetStripeColor}
              visorOpen={helmetVisorOpen}
              showStrap={helmetShowStrap}
            />
          )}

          {/* Confident Nose */}
          <mesh position={[0, -0.02, 0.298]} scale={[1.22, 0.95, 0.95]} castShadow>
            <sphereGeometry args={[0.036, 16, 14]} />
            {useS3 ? (
              <meshPhysicalMaterial color={HENDRA_NOSE} roughness={0.78} sheen={0.14} sheenColor="#fda4af" />
            ) : (
              <meshStandardMaterial color={HENDRA_NOSE} roughness={0.82} metalness={0.0} />
            )}
          </mesh>

          {/* Expressive Warm/Persuasive/Shocked Eyes */}
          {[-0.108, 0.108].map((ex, idx) => (
            <group
              key={idx}
              position={[ex, 0.028, 0.27]}
              scale={flatBlink ? [1,blink,1] : useS3 ? (expression === "shocked" ? [1.15, 1.15, 1] : [1, 1, 1]) : expression === "shocked" ? [1.22, 1.25, 1] : [1, blink, 1]}
            >
              <mesh>
                <sphereGeometry args={[0.041, 18, 16]} />
                <meshStandardMaterial color="#ffffff" roughness={useS3 ? 0.55 : 0.78} metalness={0.0} />
              </mesh>
              <mesh position={[0, 0, expression === "shocked" ? 0.025 : 0.018]}>
                <sphereGeometry args={[expression === "shocked" ? 0.021 : 0.028, 16, 14]} />
                <meshStandardMaterial color="#1c1917" roughness={useS3 ? 0.28 : 0.65} metalness={0.0} />
              </mesh>
              <mesh
                position={[0.011, 0.011, useS3 && expression !== "shocked" ? 0.038 : expression === "shocked" ? 0.044 : 0.04]}
                scale={useS3 && expression !== "shocked" ? [1, 1, 0.6] : [1, 1, 1]}
              >
                <sphereGeometry args={[0.009, 10, 10]} />
                <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.55} />
              </mesh>
              {useS3 && !flatBlink && expression !== "shocked" && (
                <ClayEyelidCap3D eyeRadius={0.041} openScale={blink} skinColor={HENDRA_SKIN} />
              )}
            </group>
          ))}

          {/* Panic Sweat Drop Bead (when flustered/panicking in Zoom crisis) */}
          {sweating && (
            <mesh position={[sweatSide * 0.255, 0.075, 0.145]} scale={[0.7, 1.25, 0.7]}>
              <sphereGeometry args={[0.036, 12, 12]} />
              <meshStandardMaterial color="#7dd3fc" emissive="#38bdf8" emissiveIntensity={0.35} roughness={0.25} />
            </mesh>
          )}

          {/* Thick Authoritative Eyebrows */}
          {[-0.108, 0.108].map((bx, i) => {
            const tilt =
              expression === "persuasive"
                ? i === 0
                  ? -0.12
                  : 0.12
                : i === 0
                  ? 0.08
                  : -0.08;
            const angle = Math.PI / 2 - tilt;
            const by = expression === "shocked" ? 0.145 : expression === "warm_smile" ? 0.13 : 0.118;
            if (useS3) {
              return (
                <ClaySurfaceBrow3D
                  key={i}
                  x={bx}
                  y={by}
                  tilt={tilt}
                  halfWidth={0.045}
                  radius={0.0185}
                  color="#241c1a"
                  head={HENDRA_HEAD}
                />
              );
            }
            return (
              <mesh key={i} position={[bx, by, 0.278]} rotation={[0, 0, angle]} castShadow>
                <capsuleGeometry args={[0.02, 0.068, 8, 12]} />
                <meshStandardMaterial color="#241c1a" roughness={0.84} metalness={0.0} />
              </mesh>
            );
          })}

          <ClayMouth3D
            preset={resolvedMouth}
            mouthOpen={animatedMouthOpen}
            skinTone={HENDRA_NOSE}
            lipColor={useS3 ? HENDRA_SKIN : undefined}
            hugHead={useS3 ? HENDRA_HEAD : undefined}
          />
        </group>
      </group>
    </group>
  );
};

/* -------------------------------------------------------------------------- */
/*  RAKA — Anak Baru Ramah / Senior Lead Baru (Kemeja Biru Muda + Chino + Rapi) */
/* -------------------------------------------------------------------------- */

const RAKA_SKIN = "#d8a070";
const RAKA_NOSE = "#c88959";
const RAKA_HAIR = "#2c221e";
const RAKA_SHIRT = "#7dd3fc";
const RAKA_CUFF = "#bae6fd";
const RAKA_CHINO = "#cbb089";
const RAKA_SHOE = "#e2e8f0";
const RAKA_HEAD: HeadEllipsoid = { rx: 0.298 * 1.1, ry: 0.298 * 0.96, rz: 0.298 * 1.0 };

const RAKA_S3_QUIFF: [number, number, number][] = [
  [-0.145, 0.228, 0.145],
  [-0.015, 0.285, 0.135],
  [0.115, 0.268, 0.115],
  [0.215, 0.195, 0.065],
];
const RAKA_S3_QUIFF_R = [0.026, 0.076, 0.068, 0.024];

const RAKA_S3_SIDE: [number, number, number][] = [
  [-0.235, 0.165, 0.08],
  [-0.14, 0.225, 0.12],
  [-0.025, 0.24, 0.12],
];
const RAKA_S3_SIDE_R = [0.02, 0.052, 0.028];

export const RakaCharacter3D: React.FC<{
  readonly bodyVariant?: "legacy" | "premium";
  readonly feeling?: RakaFeeling;
  readonly dining?: {step?: Stance["step"]};
  readonly motionFeet?: Stance;
  readonly plantFeet?: boolean;
  /** Target relative to the planted hip group. Scene supplies the gripping hand. */
  readonly rightWrist?: [number, number, number];
  readonly position?: [number, number, number];
  readonly rotation?: [number, number, number];
  readonly scale?: number;
  readonly expression?: RakaExpression;
  readonly pose?: RakaPose;
  readonly sitProgress?: number;
  readonly walkPhaseOverride?: number;
  readonly walkVelocityOverride?: number;
  readonly isTalking?: boolean;
  readonly mouthPreset?: MouthPreset;
  readonly mouthOpen?: number;
  readonly idleSeed?: number;
  readonly headPitch?: number;
  readonly headYaw?: number;
  readonly worried?: boolean;
  readonly casual?: boolean;
  readonly gaze?: [number, number];
  readonly browLift?: number;
  readonly headRoll?: number;
  readonly leftArmOverride?: ArmJointConfig;
  readonly rightArmOverride?: ArmJointConfig;
  readonly headset?: boolean;
  readonly torsoPitch?: number;
  /** Enables Season 3 sculpted polish (surface-hugging mouth/brows, sleek quiff hair curve, seamless limbs & 4-finger hands, smooth blink). */
  readonly season3Quality?: boolean;
}> = ({
  bodyVariant, feeling, plantFeet, motionFeet, dining, rightWrist,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1.05,
  expression = "friendly",
  pose = "idle",
  sitProgress,
  walkPhaseOverride,
  walkVelocityOverride = 0,
  isTalking = false,
  mouthPreset,
  mouthOpen,
  idleSeed = 31,
  headPitch = 0,
  headYaw = 0,
  worried = false,
  casual = false,
  gaze = [0, 0],
  browLift = 0,
  headRoll = 0,
  leftArmOverride,
  rightArmOverride,
  headset = false,
  torsoPitch = 0,
  season3Quality = false,
}) => {
  const useS3 = season3Quality;
  const premium = useS3 && bodyVariant === "premium";
  const isSpeaking = isTalking || (mouthOpen !== undefined && mouthOpen > 0.12);
  const { frame, breathY, torsoIdlePitch, headTiltIdleZ, headTalkNod, blink } = useClayIdleMotion(
    idleSeed,
    isSpeaking,
    false,
    useS3,
  );
  const animatedMouthOpen =
    mouthOpen !== undefined
      ? mouthOpen
      : isTalking
        ? 0.25 + Math.abs(Math.sin(frame * 0.45)) * 0.65
        : 0;

  const isSitting = pose === "sitting_phone";
  const sitAmt =
    sitProgress !== undefined ? Math.max(0, Math.min(1, sitProgress)) : isSitting ? 1 : 0;
  const walkPhase = walkPhaseOverride ?? (pose === "walking" ? Math.sin(frame * 0.22) : 0);

  let rightArm: ArmJointConfig = { shoulder: [-0.06 - walkPhase * 0.32, 0, 0.12], elbowPitch: -0.2 };
  let leftArm: ArmJointConfig = { shoulder: [-0.06 + walkPhase * 0.32, 0, -0.12], elbowPitch: -0.2 };

  if (pose === "wave") {
    const waveRot = Math.sin(frame * 0.26) * 0.18;
    rightArm = { shoulder: [-0.95, 0.12, 0.35], elbowPitch: -1.15, elbowRoll: -0.35 + waveRot };
    leftArm = { shoulder: [-0.08, 0, -0.12], elbowPitch: -0.22 };
  } else if (pose === "talking") {
    rightArm = { shoulder: [-0.36 + Math.sin(frame * 0.18) * 0.1, 0.08, 0.14], elbowPitch: -0.64 };
    leftArm = { shoulder: [-0.24, -0.06, -0.14], elbowPitch: -0.45 };
  } else if (pose === "leaning_desk") {
    rightArm = { shoulder: [-0.52, 0.14, 0.12], elbowPitch: -0.58 };
    leftArm = { shoulder: [-0.28, -0.06, -0.12], elbowPitch: -0.42 };
  } else if (pose === "sitting_phone") {
    rightArm = { shoulder: [-0.76, 0, -0.32], elbowPitch: -1.06, elbowRoll: -0.28 };
    leftArm = { shoulder: [-0.76, 0, 0.32], elbowPitch: -1.06, elbowRoll: 0.28 };
  } else if (pose === "scratching_head") {
    const scratch = Math.sin(frame * 0.32) * 0.07;
    rightArm = { shoulder: [-1.42 + scratch, -0.22, -0.35], elbowPitch: -1.45, elbowRoll: 0.15 };
    leftArm = { shoulder: [-0.14, 0, -0.12], elbowPitch: -0.3 };
  }

  const feet = premium && motionFeet ? motionFeet : dining && premium ? diningStance(sitAmt, dining.step) : plantFeet && sitProgress !== undefined ? stance(sitAmt, 0) : undefined;
  const torsoBaseY = feet ? breathY : -0.12 * sitAmt + breathY;
  const phone = premium && pose === "sitting_phone";
  const right = rightWrist ? wristReach(rightWrist, torsoBaseY + 0.52, torsoPitch + torsoIdlePitch, 1) : rightArmOverride ?? (phone ? {shoulder: [-0.84, -0.21, 0.06], elbowPitch: -1.02} as ArmJointConfig : rightArm);
  const left = leftArmOverride ?? (phone ? {shoulder: [-0.48,0,-0.14], elbowPitch: -0.54} as ArmJointConfig : leftArm);
  const resolvedMouth: MouthPreset =
    mouthPreset ??
    (expression === "shocked"
      ? "shock_o"
      : expression === "awkward"
        ? "neutral"
        : expression === "friendly"
          ? "smile"
          : expression === "polite"
            ? "open_talk"
            : "neutral");

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <group position={feet?.root}>
      {premium ? <RakaBody torsoY={torsoBaseY + 0.52} torsoRotation={[torsoPitch+torsoIdlePitch,0,0]}
        left={left} right={right} sit={sitAmt} blended={sitProgress !== undefined} planted={feet}
        phase={walkPhase} velocity={walkVelocityOverride} pants={RAKA_CHINO} sweater={RAKA_SHIRT} shoe={RAKA_SHOE} /> :
      <ClayLegsAndShoes3D plantFeet={!!feet}
        isSitting={sitAmt > 0.5}
        sitProgress={sitProgress}
        walkPhase={walkPhase}
        walkVelocity={walkVelocityOverride}
        pantsColor={RAKA_CHINO}
        cuffColor="#b89b72"
        shoeMainColor={RAKA_SHOE}
        shoeToeColor="#ffffff"
        soleColor="#94a3b8"
        sculpted={useS3}
      />}

      <group position={[0, torsoBaseY + 0.52, 0]} rotation={[torsoPitch + torsoIdlePitch, 0, 0]}>
        {premium ? <RakaTrim /> : <>
        {useS3 && (
          <mesh
            position={[0, sitAmt > 0.5 ? 0 : -0.032, 0]}
            rotation={[0, 0, Math.PI / 2]}
            castShadow
            receiveShadow={false}
          >
            <capsuleGeometry args={[0.079, 0.216, 14, 24]} />
            <meshStandardMaterial color={RAKA_CHINO} roughness={0.86} metalness={0.0} />
          </mesh>
        )}
        {/* Neat Sky-Blue Long-Sleeve Button Dress Shirt */}
        {useS3 ? (
          <mesh geometry={BARREL_SHIRT_STD} scale={[1.01, 1, 0.78]} castShadow receiveShadow={false}>
            <meshStandardMaterial color={RAKA_SHIRT} roughness={0.84} metalness={0.0} />
          </mesh>
        ) : (
          <mesh position={[0, 0.25, 0]} scale={[1.06, 1, 0.8]} castShadow receiveShadow>
            <capsuleGeometry args={[0.205, 0.245, 14, 24]} />
            <meshStandardMaterial color={RAKA_SHIRT} roughness={0.84} metalness={0.0} />
          </mesh>
        )}
        {/* Crisp Button Placket & Collar */}
        <mesh position={[0, 0.24, 0.156]} castShadow>
          <boxGeometry args={[0.032, 0.24, 0.012]} />
          <meshStandardMaterial color={RAKA_CUFF} roughness={0.82} metalness={0.0} />
        </mesh>
        {[-1, 1].map((side) => (
          <mesh
            key={side}
            position={[side * 0.062, 0.5, 0.088]}
            rotation={[0.42, -side * 0.2, side * 0.42]}
            scale={[1, 1, 0.45]}
            castShadow
          >
            <capsuleGeometry args={[0.036, 0.055, 8, 12]} />
            <meshStandardMaterial color={RAKA_CUFF} roughness={0.82} metalness={0.0} />
          </mesh>
        ))}

        </>}
        {!casual && <ClayLanyardBadge3D strapColor="#0284c7" badgeZ={0.188} />}

        {/* Handheld Smartphone when chilling at desk */}
        {!premium && pose === "sitting_phone" && (
          <group position={[0, 0.4, 0.29]} rotation={[-0.45, 0, 0]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[0.104, 0.19, 0.014]} />
              <meshStandardMaterial color="#0f172a" roughness={0.5} metalness={0.2} />
            </mesh>
            <mesh position={[0, 0, -0.0085]} rotation={[0, Math.PI, 0]}>
              <planeGeometry args={[0.09, 0.172]} />
              <meshStandardMaterial color="#f8fafc" emissive="#bae6fd" emissiveIntensity={1.6} />
            </mesh>
          </group>
        )}

        {/* Neck */}
        <mesh position={[0, 0.51, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.075, 0.085, 0.1, 18]} />
          <meshStandardMaterial color={RAKA_SKIN} roughness={0.82} metalness={0.0} />
        </mesh>

        {/* Crisp Long-Sleeve Light Blue Arms */}
        <ClayArm3D
          side={-1}
          shoulderX={useS3 ? 0.22 : 0.25}
          attachmentsOnly={premium} config={left}
          upperColor={RAKA_SHIRT}
          cuffColor={RAKA_CUFF}
          skinColor={RAKA_SKIN}
          sculpted={useS3}
        />
        <ClayArm3D
          side={1}
          shoulderX={useS3 ? 0.22 : 0.25}
          attachmentsOnly={premium} config={right}
          hideDefaultHand={!!rightWrist || phone}
          prop={phone && !rightWrist ? (
            <group>
              <mesh position={[0, -0.209, 0]} castShadow>
                <capsuleGeometry args={[0.029, 0.041, 8, 16]} />
                <meshStandardMaterial color={RAKA_SKIN} roughness={0.82} />
              </mesh>
              <group position={[0, -0.245, 0]} rotation={[-(right.shoulder[0] + right.elbowPitch) - 0.18, -0.23, -right.shoulder[2]]}>
                <ClayCleanPhoneGrip3D skinColor={RAKA_SKIN} screenLit />
              </group>
            </group>
          ) : undefined}
          upperColor={RAKA_SHIRT}
          cuffColor={RAKA_CUFF}
          skinColor={RAKA_SKIN}
          sculpted={useS3}
        />

        {/* Raka Head + Fresh Modern Styled Hair */}
        <group position={[0, 0.8, 0]} rotation={[headPitch + headTalkNod, headYaw, headTiltIdleZ + headRoll]}>
          <mesh scale={[1.1, 0.96, 1.0]} castShadow receiveShadow>
            <sphereGeometry args={[0.298, useS3 ? 52 : 44, useS3 ? 40 : 34]} />
            {useS3 ? (
              <meshPhysicalMaterial color={RAKA_SKIN} roughness={0.78} sheen={0.16} sheenColor="#fda4af" />
            ) : (
              <meshStandardMaterial color={RAKA_SKIN} roughness={0.82} metalness={0.0} />
            )}
          </mesh>

          {[-0.318, 0.318].map((earX, i) => (
            <mesh key={i} position={[earX, -0.01, -0.01]} scale={[0.7, 1, 0.7]} castShadow receiveShadow>
              <sphereGeometry args={[0.064, 16, 14]} />
              {useS3 ? (
                <meshPhysicalMaterial color={RAKA_SKIN} roughness={0.78} sheen={0.14} sheenColor="#fda4af" />
              ) : (
                <meshStandardMaterial color={RAKA_SKIN} roughness={0.82} metalness={0.0} />
              )}
            </mesh>
          ))}

          {/* Wireless Over-Ear Headphones (when slacking at desk during Part 4 Scene 2) */}
          {headset && (
            <group>
              <mesh position={[0, 0.04, -0.01]} rotation={[0, 0, 0]} castShadow>
                <torusGeometry args={[0.335, 0.022, 10, 32, Math.PI]} />
                <meshStandardMaterial color="#1e293b" roughness={0.6} metalness={0.25} />
              </mesh>
              {[-0.338, 0.338].map((hx, idx) => (
                <mesh key={idx} position={[hx, -0.01, -0.01]} rotation={[0, 0, Math.PI / 2]} castShadow>
                  <cylinderGeometry args={[0.088, 0.088, 0.055, 18]} />
                  <meshStandardMaterial color="#0f172a" roughness={0.5} metalness={0.2} />
                </mesh>
              ))}
            </group>
          )}

          {premium ? <RakaHair headset={headset}/> : <>
          {/* Tapered Clean Modern Hair Cap + Swept-Up Volume Front */}
          <mesh position={[0, 0.085, -0.025]} scale={[1.12, 0.92, 1.02]} castShadow receiveShadow>
            <sphereGeometry args={[0.294, useS3 ? 72 : 34, useS3 ? 36 : 24, 0, Math.PI * 2, 0, Math.PI * 0.53]} />
            <meshStandardMaterial color={RAKA_HAIR} roughness={0.84} metalness={0.02} />
          </mesh>
          {useS3 ? (
            <>
              <TaperedClayCurve3D points={RAKA_S3_QUIFF} radii={RAKA_S3_QUIFF_R} color="#3b2f2a" roughness={0.82} flattenZ={0.86} />
              <TaperedClayCurve3D points={RAKA_S3_SIDE} radii={RAKA_S3_SIDE_R} color={RAKA_HAIR} roughness={0.84} flattenZ={0.82} />
            </>
          ) : (
            <>
              <mesh
                position={[0.03, 0.255, 0.115]}
                rotation={[-0.22, -0.14, -0.18]}
                scale={[1.28, 0.72, 0.98]}
                castShadow
              >
                <sphereGeometry args={[0.132, 22, 18]} />
                <meshStandardMaterial color="#3b2f2a" roughness={0.82} metalness={0.02} />
              </mesh>
              <mesh
                position={[-0.1, 0.225, 0.12]}
                rotation={[0.15, 0.2, 0.28]}
                scale={[0.92, 0.56, 0.88]}
                castShadow
              >
                <sphereGeometry args={[0.095, 16, 14]} />
                <meshStandardMaterial color={RAKA_HAIR} roughness={0.84} metalness={0.02} />
              </mesh>
            </>
          )}

          </>}
          {/* Nose */}
          <mesh position={[0, -0.02, 0.294]} scale={[1.15, 0.9, 0.9]} castShadow>
            <sphereGeometry args={[0.035, 16, 14]} />
            {useS3 ? (
              <meshPhysicalMaterial color={RAKA_NOSE} roughness={0.78} sheen={0.14} sheenColor="#fda4af" />
            ) : (
              <meshStandardMaterial color={RAKA_NOSE} roughness={0.82} metalness={0.0} />
            )}
          </mesh>

          {premium ? <RakaFace expression={expression} feeling={feeling} blink={blink} gaze={gaze}
            worried={worried} speech={animatedMouthOpen} preset={resolvedMouth} brow={browLift} skin={RAKA_SKIN}/> : <>
          {/* Bright Friendly Eyes (or Wide Shocked Eyes for Ep 5 Finale) */}
          {[-0.106, 0.106].map((ex, idx) => (
            <group
              key={idx}
              position={[ex, 0.028, 0.268]}
              scale={useS3 ? (expression === "shocked" ? [1.14, 1.16, 1] : [1, 1, 1]) : expression === "shocked" ? [1.22, 1.26, 1] : [1, blink, 1]}
            >
              <mesh>
                <sphereGeometry args={[0.04, 18, 16]} />
                <meshStandardMaterial color="#ffffff" roughness={useS3 ? 0.55 : 0.78} metalness={0.0} />
              </mesh>
              <mesh position={[gaze[0], gaze[1], expression === "shocked" ? 0.025 : 0.018]}>
                <sphereGeometry args={[expression === "shocked" ? 0.021 : 0.028, 16, 14]} />
                <meshStandardMaterial color="#1c1917" roughness={useS3 ? 0.28 : 0.65} metalness={0.0} />
              </mesh>
              <mesh
                position={[0.011 + gaze[0], 0.011 + gaze[1], useS3 && expression !== "shocked" ? 0.037 : expression === "shocked" ? 0.044 : 0.04]}
                scale={useS3 && expression !== "shocked" ? [1, 1, 0.6] : [1, 1, 1]}
              >
                <sphereGeometry args={[0.009, 10, 10]} />
                <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.55} />
              </mesh>
              {useS3 && expression !== "shocked" && (
                <ClayEyelidCap3D eyeRadius={0.04} openScale={blink} skinColor={RAKA_SKIN} />
              )}
            </group>
          ))}

          {/* Polite / Awkward / Shocked Brows */}
          {[-0.106, 0.106].map((bx, i) => {
            const by = expression === "shocked" ? 0.146 : expression === "awkward" ? 0.118 : 0.126;
            const rzTilt =
              expression === "shocked"
                ? i === 0
                  ? -0.22
                  : 0.22
                : expression === "awkward"
                  ? i === 0
                    ? -0.16
                    : 0.16
                  : i === 0
                    ? -0.1
                    : 0.1;
            if (useS3) {
              return (
                <ClaySurfaceBrow3D
                  key={i}
                  x={bx}
                  y={by + browLift}
                  tilt={worried ? -Math.sign(bx) * 0.44 : -rzTilt}
                  halfWidth={0.042}
                  radius={0.0165}
                  color={RAKA_HAIR}
                  head={RAKA_HEAD}
                />
              );
            }
            return (
              <mesh
                key={i}
                position={[bx, by, 0.274]}
                rotation={[0, 0, Math.PI / 2 + rzTilt]}
                castShadow
              >
                <capsuleGeometry args={[0.017, 0.062, 8, 12]} />
                <meshStandardMaterial color={RAKA_HAIR} roughness={0.84} metalness={0.0} />
              </mesh>
            );
          })}

          {worried && useS3 && animatedMouthOpen <= 0.12 ? (
            <TaperedClayCurve3D
              points={projectCurveOntoHead(
                [[-0.04, -0.114], [0, -0.103], [0.04, -0.114]],
                RAKA_HEAD,
                0.003,
              )}
              radii={[0.004, 0.007, 0.004]}
              color="#692525"
            />
          ) : (
            <ClayMouth3D
              preset={resolvedMouth}
              mouthOpen={animatedMouthOpen}
              skinTone={RAKA_NOSE}
              lipColor={useS3 ? RAKA_SKIN : undefined}
              hugHead={useS3 ? RAKA_HEAD : undefined}
            />
          )}
          </>}
        </group>
        </group>
      </group>
    </group>
  );
};

/* -------------------------------------------------------------------------- */
/*  OFFICE EXTRA — Background Colleagues in Meeting Room                      */
/* -------------------------------------------------------------------------- */

export const OfficeExtraCharacter3D: React.FC<{
  readonly position?: [number, number, number];
  readonly rotation?: [number, number, number];
  readonly shirtColor?: string;
  readonly hairColor?: string;
  readonly isClapping?: boolean;
  readonly idleSeed?: number;
  readonly season3Quality?: boolean;
}> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  shirtColor = "#0f766e",
  hairColor = "#292524",
  isClapping = false,
  idleSeed = 40,
  season3Quality = false,
}) => {
  const useS3 = season3Quality;
  const EXTRA_HEAD: HeadEllipsoid = { rx: 0.295 * 1.12, ry: 0.295 * 0.95, rz: 0.295 * 1.0 };
  const { frame, breathY, torsoIdlePitch, headTiltIdleZ, blink } = useClayIdleMotion(
    idleSeed,
    false,
    false,
    useS3,
  );
  const clap = isClapping ? Math.abs(Math.sin(frame * 0.38 + idleSeed)) * 0.22 : 0;

  const rightArm: ArmJointConfig = isClapping
    ? { shoulder: [-0.56, -0.24, 0.05], elbowPitch: -0.88, elbowYaw: -0.25 + clap }
    : { shoulder: [-0.38, -0.06, 0.08], elbowPitch: -0.58 };
  const leftArm: ArmJointConfig = isClapping
    ? { shoulder: [-0.56, 0.24, -0.05], elbowPitch: -0.88, elbowYaw: 0.25 - clap }
    : { shoulder: [-0.38, 0.06, -0.08], elbowPitch: -0.58 };

  return (
    <group position={position} rotation={rotation}>
      <ClayLegsAndShoes3D
        isSitting
        pantsColor="#334155"
        shoeMainColor="#1e293b"
        shoeToeColor="#1e293b"
        soleColor="#cbd5e1"
        sculpted={useS3}
        shoeStyle="loafer"
      />
      <group position={[0, -0.12 + breathY + 0.52, 0]} rotation={[torsoIdlePitch, 0, 0]}>
        <mesh position={[0, 0.25, 0]} scale={[1.06, 1, 0.8]} castShadow receiveShadow>
          <capsuleGeometry args={[0.205, 0.24, 12, 20]} />
          <meshStandardMaterial color={shirtColor} roughness={0.86} metalness={0.0} />
        </mesh>
        <mesh position={[0, 0.51, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.075, 0.085, 0.1, 14]} />
          <meshStandardMaterial color="#d29968" roughness={0.82} metalness={0.0} />
        </mesh>
        <ClayArm3D side={-1} shoulderX={useS3 ? 0.218 : 0.248} config={leftArm} upperColor={shirtColor} skinColor="#d29968" sculpted={useS3} />
        <ClayArm3D side={1} shoulderX={useS3 ? 0.218 : 0.248} config={rightArm} upperColor={shirtColor} skinColor="#d29968" sculpted={useS3} />
        <group position={[0, 0.8, 0]} rotation={[0, 0, headTiltIdleZ]}>
          <mesh scale={[1.12, 0.95, 1.0]} castShadow receiveShadow>
            <sphereGeometry args={[0.295, useS3 ? 40 : 28, useS3 ? 30 : 22]} />
            <meshStandardMaterial color="#d29968" roughness={0.82} metalness={0.0} />
          </mesh>
          <mesh position={[0, 0.085, -0.02]} scale={[1.14, 0.92, 1.02]} castShadow>
            <sphereGeometry args={[0.292, useS3 ? 48 : 24, useS3 ? 28 : 18, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
            <meshStandardMaterial color={hairColor} roughness={0.88} metalness={0.0} />
          </mesh>
          {[-0.1, 0.1].map((ex, i) => (
            <mesh key={i} position={[ex, 0.02, 0.27]} scale={[1, blink, 1]}>
              <sphereGeometry args={[0.026, 12, 10]} />
              <meshStandardMaterial color="#1c1917" roughness={0.78} metalness={0.0} />
            </mesh>
          ))}
          <ClayMouth3D
            preset="smile"
            skinTone="#c48152"
            lipColor={useS3 ? "#d29968" : undefined}
            position={[0, -0.1, 0.286]}
            hugHead={useS3 ? EXTRA_HEAD : undefined}
          />
        </group>
      </group>
    </group>
  );
};

/* -------------------------------------------------------------------------- */
/*  DIREKTUR — Silhouette / Back-Angle Authority Figure (Dark Charcoal Suit)  */
/* -------------------------------------------------------------------------- */

export const DirekturBackCharacter3D: React.FC<{
  readonly position?: [number, number, number];
  readonly rotation?: [number, number, number];
  readonly scale?: number;
  readonly isTalking?: boolean;
  readonly headPitch?: number;
  readonly headYaw?: number;
  readonly tableSlamProgress?: number;
  readonly season3Quality?: boolean;
}> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1.08,
  isTalking = false,
  headPitch = 0,
  headYaw = 0,
  tableSlamProgress = 0,
  season3Quality = false,
}) => {
  const useS3 = season3Quality;
  const { frame, breathY, torsoIdlePitch, headTiltIdleZ, headTalkNod } = useClayIdleMotion(
    77,
    isTalking,
    false,
    useS3,
  );
  const gesture = isTalking ? Math.sin(frame * 0.16) * 0.08 : 0;
  const slamPhase = Math.sin(Math.max(0, Math.min(1, tableSlamProgress)) * Math.PI);
  const slamShoulderPitch = slamPhase * 0.72;
  const slamLeanPitch = slamPhase * 0.22;

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <ClayLegsAndShoes3D
        isSitting
        pantsColor="#0f172a"
        shoeMainColor="#090d16"
        shoeToeColor="#090d16"
        soleColor="#1e293b"
        sculpted={useS3}
        shoeStyle="loafer"
      />
      <group position={[0, -0.12 + breathY + 0.52, 0]} rotation={[torsoIdlePitch + slamLeanPitch, 0, 0]}>
        {/* Dark Tailored Executive Suit Torso */}
        <mesh position={[0, 0.26, 0]} scale={[1.18, 1.04, 0.85]} castShadow receiveShadow>
          <capsuleGeometry args={[0.215, 0.25, 14, 24]} />
          <meshStandardMaterial color="#0f172a" roughness={0.84} metalness={0.04} />
        </mesh>
        <mesh position={[0, 0.51, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.078, 0.09, 0.1, 16]} />
          <meshStandardMaterial color="#c48758" roughness={0.82} metalness={0.0} />
        </mesh>
        <ClayArm3D
          side={-1}
          shoulderX={useS3 ? 0.236 : 0.265}
          config={{ shoulder: [-0.44 - slamShoulderPitch + gesture, 0.06, -0.12], elbowPitch: -0.62 + slamPhase * 0.35 }}
          upperColor="#0f172a"
          skinColor="#c48758"
          sculpted={useS3}
        />
        <ClayArm3D
          side={1}
          shoulderX={useS3 ? 0.236 : 0.265}
          config={{ shoulder: [-0.46 - slamShoulderPitch - gesture, -0.06, 0.12], elbowPitch: -0.65 + slamPhase * 0.35 }}
          upperColor="#0f172a"
          skinColor="#c48758"
          sculpted={useS3}
        />
        {/* Clean Back/Silhouette Head + Distinguished Salt-and-Pepper Hair */}
        <group position={[0, 0.81, 0]} rotation={[headPitch + headTalkNod, headYaw, headTiltIdleZ]}>
          <mesh scale={[1.12, 0.96, 1.02]} castShadow receiveShadow>
            <sphereGeometry args={[0.298, 34, 26]} />
            <meshStandardMaterial color="#c48758" roughness={0.82} metalness={0.0} />
          </mesh>
          <mesh position={[0, 0.06, -0.025]} scale={[1.15, 0.96, 1.05]} castShadow>
            <sphereGeometry args={[0.296, 28, 22, 0, Math.PI * 2, 0, Math.PI * 0.62]} />
            <meshStandardMaterial color="#1e293b" roughness={0.86} metalness={0.02} />
          </mesh>
          <mesh position={[0, -0.02, -0.06]} scale={[1.14, 0.72, 0.95]} castShadow>
            <sphereGeometry args={[0.282, 22, 18]} />
            <meshStandardMaterial color="#334155" roughness={0.88} metalness={0.02} />
          </mesh>
        </group>
      </group>
    </group>
  );
};

/* -------------------------------------------------------------------------- */
/*  BU SINTA (HRD) — Formal Dark Blazer, Neat Bun, Calm Articulated Delivery   */
/* -------------------------------------------------------------------------- */

export type BuSintaExpression = "neutral" | "serious" | "polite";
export type BuSintaPose =
  | "sitting_idle"
  | "talking"
  | "reading_doc"
  | "standing_idle"
  | "standing_arms_hips"
  | "standing_talking";

export const BuSintaCharacter3D: React.FC<{
  readonly position?: [number, number, number];
  readonly rotation?: [number, number, number];
  readonly scale?: number;
  readonly expression?: BuSintaExpression;
  readonly pose?: BuSintaPose;
  readonly isTalking?: boolean;
  readonly mouthPreset?: MouthPreset;
  readonly mouthOpen?: number;
  readonly headPitch?: number;
  readonly headYaw?: number;
  readonly idleSeed?: number;
  readonly standing?: boolean;
  readonly walkPhaseOverride?: number;
  readonly walkVelocityOverride?: number;
  readonly leftArmOverride?: ArmJointConfig;
  readonly rightArmOverride?: ArmJointConfig;
  /** Enables Season 3 sculpted polish (surface-hugging mouth/brows/blush, smooth blink/eyelids, seamless limbs & 4-finger hands, loafers). */
  readonly season3Quality?: boolean;
  readonly flatBlink?: boolean;
}> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  expression = "neutral",
  pose = "sitting_idle",
  isTalking = false,
  mouthPreset,
  mouthOpen,
  headPitch = 0,
  headYaw = 0,
  idleSeed = 61,
  standing = false,
  walkPhaseOverride = 0,
  walkVelocityOverride = 0,
  leftArmOverride,
  rightArmOverride,
  season3Quality = false,
  flatBlink = false,
}) => {
  const useS3 = season3Quality;
  const SINTA_HEAD: HeadEllipsoid = { rx: 0.286 * 1.08, ry: 0.286 * 0.94, rz: 0.286 * 0.98 };
  const { frame, breathY, torsoIdlePitch, headTiltIdleZ, headTalkNod, blink } = useClayIdleMotion(
    idleSeed,
    isTalking || (mouthOpen !== undefined && mouthOpen > 0.12),
    false,
    useS3,
  );
  const effectiveMouthOpen =
    mouthOpen !== undefined ? mouthOpen : isTalking ? 0.28 + Math.abs(Math.sin(frame * 0.44)) * 0.68 : 0;

  const isStanding =
    standing ||
    pose === "standing_idle" ||
    pose === "standing_arms_hips" ||
    pose === "standing_talking";
  const talkWave = isTalking ? Math.sin(frame * 0.24) * 0.08 : 0;
  let rightArm: ArmJointConfig = isStanding
    ? { shoulder: [-0.08 - walkPhaseOverride * 0.28, 0, 0.12], elbowPitch: -0.22 }
    : { shoulder: [-0.4, -0.05, 0.08], elbowPitch: -0.62 };
  let leftArm: ArmJointConfig = isStanding
    ? { shoulder: [-0.08 + walkPhaseOverride * 0.28, 0, -0.12], elbowPitch: -0.22 }
    : { shoulder: [-0.4, 0.05, -0.08], elbowPitch: -0.62 };

  if (pose === "talking") {
    rightArm = { shoulder: [-0.62 - talkWave, 0.06, 0.14], elbowPitch: -0.88 + talkWave * 0.5 };
    leftArm = { shoulder: [-0.44, 0.06, -0.08], elbowPitch: -0.64 };
  } else if (pose === "reading_doc") {
    rightArm = { shoulder: [-0.58, 0.02, 0.06], elbowPitch: -0.82 };
    leftArm = { shoulder: [-0.58, -0.02, -0.06], elbowPitch: -0.82 };
  } else if (pose === "standing_arms_hips") {
    rightArm = { shoulder: [-0.06, 0, 0.4], elbowPitch: -0.52, elbowRoll: -0.7 };
    leftArm = { shoulder: [-0.06, 0, -0.4], elbowPitch: -0.52, elbowRoll: 0.7 };
  } else if (pose === "standing_talking") {
    rightArm = { shoulder: [-0.62 - talkWave, 0.08, 0.16], elbowPitch: -0.88 + talkWave * 0.5 };
    leftArm = { shoulder: [-0.06, 0, -0.4], elbowPitch: -0.52, elbowRoll: 0.7 };
  }

  if (rightArmOverride) {
    rightArm = rightArmOverride;
  }
  if (leftArmOverride) {
    leftArm = leftArmOverride;
  }

  const resolvedMouth: MouthPreset =
    mouthPreset ?? (isTalking ? "open_talk" : expression === "polite" ? "smile" : "neutral");

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <ClayLegsAndShoes3D
        isSitting={!isStanding}
        walkPhase={walkPhaseOverride}
        walkVelocity={walkVelocityOverride}
        pantsColor="#0f172a"
        shoeMainColor="#1e293b"
        shoeToeColor="#1e293b"
        soleColor="#334155"
        sculpted={useS3}
        shoeStyle="loafer"
      />

      <group position={[0, (isStanding ? 0 : -0.12) + breathY + 0.52, 0]} rotation={[torsoIdlePitch, 0, 0]}>
        {useS3 && (
          <mesh
            position={[0, isStanding ? -0.032 : 0, 0]}
            rotation={[0, 0, Math.PI / 2]}
            castShadow
            receiveShadow={false}
          >
            <capsuleGeometry args={[0.079, 0.216, 14, 24]} />
            <meshStandardMaterial color="#0f172a" roughness={0.86} metalness={0.0} />
          </mesh>
        )}
        {/* Tailored HR Blazer Torso (straight barrel hem in S3 — zero egg/diaper waist!) */}
        {useS3 ? (
          <mesh geometry={BARREL_BLAZER_SINTA} scale={[0.96, 1.0, 0.74]} castShadow receiveShadow={false}>
            <meshStandardMaterial color="#243047" roughness={0.84} metalness={0.04} />
          </mesh>
        ) : (
          <mesh position={[0, 0.25, 0]} scale={[0.94, 1.0, 0.74]} castShadow receiveShadow>
            <capsuleGeometry args={[0.188, 0.24, 14, 24]} />
            <meshStandardMaterial color="#243047" roughness={0.84} metalness={0.04} />
          </mesh>
        )}
        {/* Crisp Cream Silk V-Neck Blouse */}
        <mesh position={[0, 0.35, 0.14]} scale={[0.46, 0.72, 0.2]} castShadow>
          <boxGeometry args={[0.3, 0.32, 0.16]} />
          <meshStandardMaterial color="#fafaf9" roughness={0.82} />
        </mesh>
        {/* Subtle Pearl Necklace */}
        {[-0.06, -0.03, 0, 0.03, 0.06].map((px, idx) => (
          <mesh key={idx} position={[px, 0.455 - Math.abs(px) * 0.25, 0.168]} castShadow>
            <sphereGeometry args={[0.013, 10, 10]} />
            <meshStandardMaterial color="#fef3c7" roughness={0.35} metalness={0.15} />
          </mesh>
        ))}
        {/* Blazer Lapels */}
        <mesh position={[-0.075, 0.36, 0.145]} rotation={[0.18, 0.1, -0.26]} castShadow>
          <boxGeometry args={[0.07, 0.24, 0.035]} />
          <meshStandardMaterial color="#334155" roughness={0.82} />
        </mesh>
        <mesh position={[0.075, 0.36, 0.145]} rotation={[0.18, -0.1, 0.26]} castShadow>
          <boxGeometry args={[0.07, 0.24, 0.035]} />
          <meshStandardMaterial color="#334155" roughness={0.82} />
        </mesh>

        {/* Neck */}
        <mesh position={[0, 0.51, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.065, 0.075, 0.1, 16]} />
          <meshStandardMaterial color="#d29968" roughness={0.82} />
        </mesh>

        <ClayArm3D side={-1} shoulderX={useS3 ? 0.194 : 0.215} config={leftArm} upperColor="#243047" cuffColor="#334155" skinColor="#d29968" sculpted={useS3} />
        <ClayArm3D side={1} shoulderX={useS3 ? 0.194 : 0.215} config={rightArm} upperColor="#243047" cuffColor="#334155" skinColor="#d29968" sculpted={useS3} />

        {/* Head + Smooth Sculpted Center-Parted Bob Hairstyle & Feminine Facial Features */}
        <group position={[0, 0.79, 0]} rotation={[headPitch + headTalkNod, headYaw, headTiltIdleZ]}>
          <mesh scale={[1.08, 0.94, 0.98]} castShadow receiveShadow>
            <sphereGeometry args={[0.286, useS3 ? 52 : 36, useS3 ? 40 : 28]} />
            {useS3 ? (
              <meshPhysicalMaterial color="#d29968" roughness={0.78} sheen={0.16} sheenColor="#fda4af" />
            ) : (
              <meshStandardMaterial color="#d29968" roughness={0.82} />
            )}
          </mesh>

          {/* Back & Crown Hair Dome (tilted back so hairline opens high above forehead) */}
          <mesh position={[0, 0.05, -0.035]} rotation={[-0.26, 0, 0]} scale={[1.12, 0.98, 1.04]} castShadow>
            <sphereGeometry args={[0.296, useS3 ? 72 : 32, useS3 ? 36 : 24, 0, Math.PI * 2, 0, Math.PI * 0.58]} />
            <meshStandardMaterial color="#3b2319" roughness={0.84} />
          </mesh>

          {/* Left & Right Center-Parted Hair Lobes ("Belah Tengah" sweeping smoothly into side bob) */}
          {[-1, 1].map((side) => (
            <group key={`hair-${side}`}>
              <mesh
                position={[side * 0.135, 0.145, 0.035]}
                rotation={[0.22, side * -0.18, side * -0.32]}
                scale={[0.88, 0.72, 1.08]}
                castShadow
              >
                <sphereGeometry args={[0.215, 28, 22]} />
                <meshStandardMaterial color="#3b2319" roughness={0.84} />
              </mesh>
              {/* Side Framing Bob Curtain (seamlessly connects crown lobes down past ears to jawline) */}
              <mesh
                position={[side * 0.258, -0.055, -0.01]}
                rotation={[0.06, 0, side * -0.1]}
                scale={[0.64, 1.15, 0.96]}
                castShadow
              >
                <capsuleGeometry args={[0.115, 0.17, 14, 20]} />
                <meshStandardMaterial color="#3b2319" roughness={0.84} />
              </mesh>
              {/* Soft Curved Bob End */}
              <mesh
                position={[side * 0.275, -0.2, -0.025]}
                rotation={[0, 0, side * 0.2]}
                scale={[0.92, 0.74, 0.98]}
                castShadow
              >
                <sphereGeometry args={[0.09, 18, 16]} />
                <meshStandardMaterial color="#3b2319" roughness={0.84} />
              </mesh>
              {/* Pearl Stud Earring peeking slightly in front of side hair */}
              <mesh position={[side * 0.285, -0.055, 0.078]} castShadow>
                <sphereGeometry args={[0.02, 12, 10]} />
                <meshStandardMaterial color="#fef3c7" roughness={0.3} metalness={0.15} />
              </mesh>
            </group>
          ))}

          {/* Full Back Hair Curtain */}
          <mesh position={[0, -0.065, -0.165]} scale={[1.2, 1.14, 0.66]} castShadow>
            <capsuleGeometry args={[0.215, 0.2, 14, 22]} />
            <meshStandardMaterial color="#3b2319" roughness={0.84} />
          </mesh>

          {/* Nose */}
          <mesh position={[0, -0.02, 0.282]} scale={[0.98, 0.82, 0.82]} castShadow>
            <sphereGeometry args={[0.028, 14, 12]} />
            <meshStandardMaterial color="#c48152" roughness={0.82} />
          </mesh>

          {/* Soft Cheek Blush */}
          {[-0.145, 0.145].map((cx, i) => {
            if (useS3) {
              const bl = evalHeadSurface(cx, -0.048, SINTA_HEAD, 0.002);
              return (
                <mesh key={i} position={bl.position} rotation={bl.rotation} scale={[1.25, 0.7, 0.22]}>
                  <sphereGeometry args={[0.036, 14, 10]} />
                  <meshStandardMaterial color="#e27462" transparent opacity={0.28} roughness={0.9} depthWrite={false} />
                </mesh>
              );
            }
            return (
              <mesh key={i} position={[cx, -0.048, 0.252]} scale={[1.2, 0.72, 0.3]}>
                <sphereGeometry args={[0.036, 12, 10]} />
                <meshStandardMaterial color="#f4978e" transparent opacity={0.42} roughness={0.9} />
              </mesh>
            );
          })}

          {/* Eyes + Winged Eyelashes */}
          {[-0.102, 0.102].map((ex, i) => {
            const side = i === 0 ? -1 : 1;
            return (
              <group key={i} position={[ex, 0.025, 0.26]} scale={flatBlink ? [1,blink,1] : useS3 ? [1, 1, 1] : [1, blink, 1]}>
                <mesh>
                  <sphereGeometry args={[0.038, 18, 16]} />
                  <meshStandardMaterial color="#ffffff" roughness={useS3 ? 0.55 : 0.78} />
                </mesh>
                <mesh position={[0, 0, 0.017]}>
                  <sphereGeometry args={[0.026, 16, 14]} />
                  <meshStandardMaterial color="#1c1917" roughness={useS3 ? 0.28 : 0.68} />
                </mesh>
                <mesh
                  position={[0.01, 0.01, useS3 ? 0.0358 : 0.038]}
                  scale={useS3 ? [1, 1, 0.6] : [1, 1, 1]}
                >
                  <sphereGeometry args={[0.008, 10, 10]} />
                  <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.52} />
                </mesh>
                {useS3 && !flatBlink && <ClayEyelidCap3D eyeRadius={0.038} openScale={blink} skinColor="#d29968" />}
                {/* Winged Eyelash Accent */}
                <mesh position={[side * 0.032, 0.024, 0.016]} rotation={[0, 0, side * -0.45]} castShadow>
                  <capsuleGeometry args={[0.006, 0.022, 6, 8]} />
                  <meshStandardMaterial color="#1c1917" roughness={0.8} />
                </mesh>
              </group>
            );
          })}

          {/* Thinner Gently Arched Eyebrows */}
          {[-0.102, 0.102].map((bx, i) => {
            const by = expression === "serious" ? 0.102 : 0.114;
            const rzTilt = expression === "serious" ? (i === 0 ? 0.14 : -0.14) : i === 0 ? -0.1 : 0.1;
            if (useS3) {
              return (
                <ClaySurfaceBrow3D
                  key={i}
                  x={bx}
                  y={by}
                  tilt={-rzTilt}
                  halfWidth={0.038}
                  archLift={0.01}
                  radius={0.0105}
                  color="#2b1d17"
                  head={SINTA_HEAD}
                />
              );
            }
            return (
              <mesh
                key={i}
                position={[bx, by, 0.266]}
                rotation={[0, 0, Math.PI / 2 + rzTilt]}
                castShadow
              >
                <capsuleGeometry args={[0.01, 0.056, 8, 12]} />
                <meshStandardMaterial color="#2b1d17" roughness={0.86} />
              </mesh>
            );
          })}

          {/* Soft Rosy Lips */}
          <ClayMouth3D
            preset={resolvedMouth}
            mouthOpen={effectiveMouthOpen}
            skinTone="#be4b63"
            lipColor={useS3 ? "#c96b7e" : undefined}
            position={[0, -0.1, 0.274]}
            hugHead={useS3 ? SINTA_HEAD : undefined}
          />
        </group>
      </group>
    </group>
  );
};

/* -------------------------------------------------------------------------- */
/*  MAS DIMAS — Tech / Project Lead Modern di Tempat Baru Ijal (Season 2 Ep 5)*/
/* -------------------------------------------------------------------------- */

export type MasDimasExpression = "warm" | "professional" | "proud" | "stressed";
export type MasDimasPose =
  | "sitting_idle"
  | "talking"
  | "pointing"
  | "idle"
  | "scratching_head"
  | "typing_seated";

const DIMAS_HEAD: HeadEllipsoid = { rx: 0.296 * 1.08, ry: 0.296 * 0.96, rz: 0.296 * 1.0 };
const DIMAS_S3_WAVE_MAIN: [number, number, number][] = [
  [-0.22, 0.195, 0.08],
  [-0.08, 0.276, 0.115],
  [0.06, 0.268, 0.12],
  [0.195, 0.215, 0.095],
];
const DIMAS_S3_WAVE_MAIN_R = [0.024, 0.072, 0.07, 0.028];
const DIMAS_S3_WAVE_SIDE: [number, number, number][] = [
  [0.045, 0.225, 0.12],
  [0.155, 0.238, 0.1],
  [0.255, 0.165, 0.05],
];
const DIMAS_S3_WAVE_SIDE_R = [0.026, 0.052, 0.02];
const DIMAS_S3_FROWN_PTS = projectCurveOntoHead(
  [
    [-0.04, -0.114],
    [-0.018, -0.1],
    [0, -0.097],
    [0.018, -0.1],
    [0.04, -0.114],
  ],
  DIMAS_HEAD,
  0.002,
);
const DIMAS_S3_FROWN_R = [0.0046, 0.0072, 0.0078, 0.0072, 0.0046];

export const MasDimasCharacter3D: React.FC<{
  readonly bodyVariant?: "legacy" | "premium";
  readonly feeling?: DimasFeeling;
  readonly gaze?: [number, number];
  readonly headRoll?: number;
  readonly torsoPitch?: number;
  readonly motionFeet?: Stance;
  readonly plantFeet?: boolean;
  readonly sitProgress?: number;
  /** Target relative to the planted hip group. Scene supplies the gripping hand. */
  readonly leftWrist?: [number, number, number];
  readonly holdingTumbler?: boolean;
  readonly position?: [number, number, number];
  readonly rotation?: [number, number, number];
  readonly scale?: number;
  readonly expression?: MasDimasExpression;
  readonly pose?: MasDimasPose;
  readonly isTalking?: boolean;
  readonly mouthPreset?: MouthPreset;
  readonly mouthOpen?: number;
  readonly headPitch?: number;
  readonly headYaw?: number;
  readonly idleSeed?: number;
  /** Enables Season 3 sculpted polish (surface-hugging mouth/brows, smooth wavy hair curve, seamless limbs & 4-finger hands, smooth blink). */
  readonly season3Quality?: boolean;
  /** Optional custom left/right arm overrides for seated tabletop poses. */
  readonly leftArmOverride?: ArmJointConfig;
  readonly rightArmOverride?: ArmJointConfig;
}> = ({
  bodyVariant, feeling, gaze = [0, 0], headRoll = 0, torsoPitch = 0, plantFeet, motionFeet, holdingTumbler, sitProgress, leftWrist,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1.04,
  expression = "warm",
  pose = "sitting_idle",
  isTalking = false,
  mouthPreset,
  mouthOpen,
  headPitch = 0,
  headYaw = 0,
  idleSeed = 77,
  season3Quality = false,
  leftArmOverride,
  rightArmOverride,
}) => {
  const useS3 = season3Quality;
  const premium = useS3 && bodyVariant === "premium";
  const isSpeaking = isTalking || (mouthOpen !== undefined && mouthOpen > 0.12);
  const { frame, breathY, torsoIdlePitch, headTiltIdleZ, headTalkNod, blink } = useClayIdleMotion(
    idleSeed,
    isSpeaking,
    false,
    useS3,
  );
  const effectiveMouthOpen =
    mouthOpen !== undefined ? mouthOpen : isTalking ? 0.26 + Math.abs(Math.sin(frame * 0.44)) * 0.66 : 0;

  const isSitting =
    pose === "sitting_idle" ||
    pose === "talking" ||
    pose === "pointing" ||
    pose === "typing_seated";
  const talkWave = isTalking ? Math.sin(frame * 0.24) * 0.08 : 0;

  let rightArm: ArmJointConfig = { shoulder: [-0.38, -0.05, 0.1], elbowPitch: -0.58 };
  let leftArm: ArmJointConfig = { shoulder: [-0.38, 0.05, -0.1], elbowPitch: -0.58 };

  if (pose === "talking") {
    rightArm = { shoulder: [-0.56 - talkWave, 0.08, 0.16], elbowPitch: -0.82 + talkWave * 0.4 };
    leftArm = { shoulder: [-0.4, 0.06, -0.1], elbowPitch: -0.62 };
  } else if (pose === "pointing") {
    rightArm = { shoulder: [-0.66, -0.18, 0.24], elbowPitch: -0.52 };
    leftArm = { shoulder: [-0.38, 0.06, -0.1], elbowPitch: -0.6 };
  } else if (pose === "idle") {
    rightArm = { shoulder: [-0.08, 0, 0.12], elbowPitch: -0.22 };
    leftArm = { shoulder: [-0.08, 0, -0.12], elbowPitch: -0.22 };
  } else if (pose === "scratching_head") {
    const scratch = Math.sin(frame * 0.32) * 0.07;
    rightArm = { shoulder: [-1.42 + scratch, -0.22, -0.35], elbowPitch: -1.45, elbowRoll: 0.15 };
    leftArm = { shoulder: [-0.14, 0, -0.12], elbowPitch: -0.3 };
  } else if (pose === "typing_seated") {
    const typeL = Math.sin(frame * 0.42) * 0.055;
    const typeR = Math.cos(frame * 0.48) * 0.055;
    leftArm = { shoulder: [-0.56 + typeL, 0.09, -0.08], elbowPitch: -0.78 - typeL * 0.4 };
    rightArm = { shoulder: [-0.56 + typeR, -0.09, 0.08], elbowPitch: -0.78 - typeR * 0.4 };
  }
  if (motionFeet?.gait && motionFeet.step && pose === "idle") {
    const stride = (motionFeet.step[1].z - motionFeet.step[0].z) / 0.32;
    rightArm.shoulder[0] += 0.28 * stride;
    leftArm.shoulder[0] -= 0.28 * stride;
  }
  if (holdingTumbler) {
    leftArm = { shoulder: [-0.45, 0.08, -0.16], elbowPitch: -0.96 };
  }
  if (rightArmOverride) {
    rightArm = rightArmOverride;
  }
  if (leftArmOverride) {
    leftArm = leftArmOverride;
  }

  const resolvedMouth: MouthPreset =
    mouthPreset ?? (isTalking ? "open_talk" : expression === "proud" || expression === "warm" ? "smile" : "neutral");

  const DIMAS_SKIN = "#d39b6e";
  const DIMAS_NOSE = "#c08558";
  const DIMAS_HAIR = "#231a16";
  const DIMAS_SHIRT = "#0f766e";
  const DIMAS_CUFF = "#115e59";

  const sit = Math.min(1, Math.max(0, sitProgress ?? Number(isSitting)));
  const feet = premium && motionFeet ? motionFeet : plantFeet ? stance(sit, 0) : undefined;
  const torsoY = (feet ? 0 : -0.12 * sit) + breathY + 0.52;
  const torso: [number, number, number] = [torsoIdlePitch + torsoPitch, 0, 0];
  if (leftWrist) leftArm = wristReach(leftWrist, torsoY, torso[0], -1);
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <group position={feet?.root}>
      {premium ? (
        <DimasBody torsoY={torsoY} torsoRotation={torso} left={leftArm} right={rightArm}
          sit={sit} blended={sitProgress !== undefined} planted={feet}
          phase={0} velocity={0} sweater={DIMAS_SHIRT} />
      ) : <ClayLegsAndShoes3D
        plantFeet={plantFeet}
        sitProgress={feet ? sit : sitProgress}
        isSitting={isSitting}
        pantsColor="#1e293b"
        cuffColor="#334155"
        shoeMainColor="#334155"
        shoeToeColor="#f8fafc"
        soleColor="#e2e8f0"
        sculpted={useS3}
      />}

      <group position={[0, torsoY, 0]} rotation={torso}>
        {premium ? <DimasTrim /> : <>
        {useS3 && (
          <mesh
            position={[0, isSitting ? 0 : -0.032, 0]}
            rotation={[0, 0, Math.PI / 2]}
            castShadow
            receiveShadow={false}
          >
            <capsuleGeometry args={[0.079, 0.216, 14, 24]} />
            <meshStandardMaterial color="#1e293b" roughness={0.86} metalness={0.0} />
          </mesh>
        )}
        {/* Modern Tailored Smart-Casual Teal Overshirt / Collared Shirt */}
        {useS3 ? (
          <mesh geometry={BARREL_SHIRT_STD} scale={[1.01, 1, 0.77]} castShadow receiveShadow={false}>
            <meshStandardMaterial color={DIMAS_SHIRT} roughness={0.82} />
          </mesh>
        ) : (
          <mesh position={[0, 0.25, 0]} scale={[1.06, 1, 0.78]} castShadow receiveShadow>
            <capsuleGeometry args={[0.205, 0.245, 14, 24]} />
            <meshStandardMaterial color={DIMAS_SHIRT} roughness={0.82} />
          </mesh>
        )}
        {/* Crisp White Inner Tee V-Neck Tucked Inside Collar */}
        <mesh position={[0, 0.43, 0.095]} scale={[0.92, 1, 0.48]} castShadow>
          <boxGeometry args={[0.14, 0.14, 0.08]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.84} />
        </mesh>
        {/* Open Shirt Collar Flaps */}
        {[-1, 1].map((side) => (
          <mesh
            key={side}
            position={[side * 0.068, 0.48, 0.092]}
            rotation={[0.45, -side * 0.22, side * 0.42]}
            scale={[1, 1, 0.42]}
            castShadow
          >
            <capsuleGeometry args={[0.036, 0.056, 8, 12]} />
            <meshStandardMaterial color={DIMAS_CUFF} roughness={0.8} />
          </mesh>
        ))}

        </>}
        {/* Modern Minimalist Navy Lanyard Badge ("PT NUSANTARA") */}
        <ClayLanyardBadge3D strapColor="#0f172a" badgeZ={premium ? 0.205 : undefined} />

        {/* Neck */}
        <mesh position={[0, 0.52, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.072, 0.082, 0.1, 16]} />
          <meshStandardMaterial color={DIMAS_SKIN} roughness={0.82} />
        </mesh>

        <ClayArm3D
          side={-1}
          shoulderX={useS3 ? 0.218 : 0.245}
          config={leftArm}
          attachmentsOnly={premium}
          hideDefaultHand={!!leftWrist || holdingTumbler}
          prop={holdingTumbler && !leftWrist ? <DimasCup arm={leftArm} torso={torso} skin={DIMAS_SKIN} /> : undefined}
          upperColor={DIMAS_SHIRT}
          cuffColor="#e2e8f0"
          skinColor={DIMAS_SKIN}
          sculpted={useS3}
        />
        <ClayArm3D
          side={1}
          shoulderX={useS3 ? 0.218 : 0.245}
          config={rightArm}
          attachmentsOnly={premium}
          upperColor={DIMAS_SHIRT}
          cuffColor="#e2e8f0"
          skinColor={DIMAS_SKIN}
          sculpted={useS3}
        />

        {/* Mas Dimas Head + Side-Swept Modern Wavy Hair */}
        <group position={[0, 0.8, 0]} rotation={[headPitch + headTalkNod, headYaw, headTiltIdleZ + headRoll]}>
          <mesh scale={[1.08, 0.96, 1.0]} castShadow receiveShadow>
            <sphereGeometry args={[0.296, useS3 ? 52 : 44, useS3 ? 40 : 34]} />
            {useS3 ? (
              <meshPhysicalMaterial color={DIMAS_SKIN} roughness={0.78} sheen={0.16} sheenColor="#fda4af" />
            ) : (
              <meshStandardMaterial color={DIMAS_SKIN} roughness={0.82} />
            )}
          </mesh>

          {[-0.314, 0.314].map((earX, i) => (
            <mesh key={i} position={[earX, -0.01, -0.01]} scale={[0.7, 1, 0.7]} castShadow receiveShadow>
              <sphereGeometry args={[0.064, 16, 14]} />
              {useS3 ? (
                <meshPhysicalMaterial color={DIMAS_SKIN} roughness={0.78} sheen={0.14} sheenColor="#fda4af" />
              ) : (
                <meshStandardMaterial color={DIMAS_SKIN} roughness={0.82} />
              )}
            </mesh>
          ))}

          {premium ? <DimasHair /> : <>
          {/* Hair Cap + Distinct Side-Parted Swept Hair (different from Raka & Hendra) */}
          <mesh position={[0, 0.085, -0.024]} scale={[1.1, 0.92, 1.02]} castShadow receiveShadow>
            <sphereGeometry args={[0.292, useS3 ? 72 : 34, useS3 ? 36 : 24, 0, Math.PI * 2, 0, Math.PI * 0.52]} />
            <meshStandardMaterial color={DIMAS_HAIR} roughness={0.84} />
          </mesh>
          {/* Side-Parted Sculpted Crown & Temporal Wave */}
          {useS3 ? (
            <>
              <TaperedClayCurve3D points={DIMAS_S3_WAVE_MAIN} radii={DIMAS_S3_WAVE_MAIN_R} color={DIMAS_HAIR} roughness={0.83} flattenZ={0.86} />
              <TaperedClayCurve3D points={DIMAS_S3_WAVE_SIDE} radii={DIMAS_S3_WAVE_SIDE_R} color="#332620" roughness={0.83} flattenZ={0.82} />
            </>
          ) : (
            <>
              <mesh
                position={[-0.055, 0.25, 0.09]}
                rotation={[-0.18, 0.16, 0.12]}
                scale={[1.25, 0.65, 1.05]}
                castShadow
              >
                <sphereGeometry args={[0.135, 22, 18]} />
                <meshStandardMaterial color={DIMAS_HAIR} roughness={0.83} />
              </mesh>
              <mesh
                position={[0.13, 0.215, 0.1]}
                rotation={[0.08, -0.24, -0.26]}
                scale={[0.85, 0.52, 0.9]}
                castShadow
              >
                <sphereGeometry args={[0.1, 18, 14]} />
                <meshStandardMaterial color="#332620" roughness={0.83} />
              </mesh>
            </>
          )}

          </>}
          {/* Nose */}
          <mesh position={[0, -0.02, 0.292]} scale={[1.12, 0.9, 0.9]} castShadow>
            <sphereGeometry args={[0.036, 16, 14]} />
            {useS3 ? (
              <meshPhysicalMaterial color={DIMAS_NOSE} roughness={0.78} sheen={0.14} sheenColor="#fda4af" />
            ) : (
              <meshStandardMaterial color={DIMAS_NOSE} roughness={0.82} />
            )}
          </mesh>

          {premium ? <DimasFace expression={expression} feeling={feeling} blink={blink} gaze={gaze}
            speech={effectiveMouthOpen} preset={resolvedMouth} skin={DIMAS_SKIN} /> : <>
          {/* Calm Confident Eyes */}
          {[-0.104, 0.104].map((ex, idx) => (
            <group key={idx} position={[ex, 0.026, 0.266]} scale={useS3 ? [1, 1, 1] : [1, blink, 1]}>
              <mesh>
                <sphereGeometry args={[0.039, 18, 16]} />
                <meshStandardMaterial color="#ffffff" roughness={useS3 ? 0.55 : 0.78} />
              </mesh>
              <mesh position={[0, 0, 0.017]}>
                <sphereGeometry args={[0.027, 16, 14]} />
                <meshStandardMaterial color="#1c1917" roughness={useS3 ? 0.28 : 0.65} />
              </mesh>
              <mesh
                position={[0.01, 0.01, useS3 ? 0.0365 : 0.039]}
                scale={useS3 ? [1, 1, 0.6] : [1, 1, 1]}
              >
                <sphereGeometry args={[0.0085, 10, 10]} />
                <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.55} />
              </mesh>
              {useS3 && <ClayEyelidCap3D eyeRadius={0.039} openScale={blink} skinColor={DIMAS_SKIN} />}
            </group>
          ))}

          {/* Relaxed / Furrowed Expressive Brows */}
          {[-0.104, 0.104].map((bx, i) => {
            const by =
              expression === "proud"
                ? 0.126
                : expression === "stressed"
                  ? 0.106
                  : 0.118;
            const rzTilt =
              expression === "stressed"
                ? i === 0
                  ? 0.24
                  : -0.24
                : i === 0
                  ? -0.08
                  : 0.08;
            if (useS3) {
              return (
                <ClaySurfaceBrow3D
                  key={i}
                  x={bx}
                  y={by}
                  tilt={-rzTilt}
                  halfWidth={0.042}
                  radius={0.0165}
                  color={DIMAS_HAIR}
                  head={DIMAS_HEAD}
                />
              );
            }
            return (
              <mesh
                key={i}
                position={[bx, by, 0.272]}
                rotation={[0, 0, Math.PI / 2 + rzTilt]}
                castShadow
              >
                <capsuleGeometry args={[0.017, 0.064, 8, 12]} />
                <meshStandardMaterial color={DIMAS_HAIR} roughness={0.84} />
              </mesh>
            );
          })}

          {expression === "stressed" && effectiveMouthOpen <= 0.12 ? (
            useS3 ? (
              <TaperedClayCurve3D
                points={DIMAS_S3_FROWN_PTS}
                radii={DIMAS_S3_FROWN_R}
                color="#6b2b1d"
                roughness={0.82}
                tubularSegments={20}
                radialSegments={10}
                castShadow={false}
              />
            ) : (
              <mesh position={[0, -0.126, 0.292]} rotation={[0, 0, Math.PI * 0.08]}>
                <torusGeometry args={[0.04, 0.011, 10, 20, Math.PI * 0.84]} />
                <meshStandardMaterial color="#6b2b1d" roughness={0.82} metalness={0.0} />
              </mesh>
            )
          ) : (
            <ClayMouth3D
              preset={resolvedMouth}
              mouthOpen={effectiveMouthOpen}
              skinTone={DIMAS_NOSE}
              lipColor={useS3 ? DIMAS_SKIN : undefined}
              hugHead={useS3 ? DIMAS_HEAD : undefined}
            />
          )}
          </>}
        </group>
        </group>
      </group>
    </group>
  );
};
