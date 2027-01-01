import { StudyHair, type HeadStudy } from "./IjalHeadStudies";
import { ClayFace, Expression, Fringe, HairCap, Hoodie, type Feeling } from "./IjalFinish";
import { diningStance, type Stance, stance, strideHeight } from "./ijalBlocking";
import { IjalOrganicBody, IjalOrganicHem } from "./IjalOrganicBody";
import { IjalKnit, type BodyActing, type Outfit } from "./CharacterDetails";
import React, { useMemo } from "react";
import * as THREE from "three";
import { useKnitFabricBumpTexture } from "./StudioBase3D";
import {
  ClayArm3D,
  ClayHelmet3D,
  ClayLanyardBadge3D,
  ClayLegsAndShoes3D,
  ClayMouth3D,
  computeHelmetPutOnArms,
  type ArmJointConfig,
  type MouthPreset,
  useClayIdleMotion,
} from "./ClayCharacterPrimitives";
import {
  ClayRibbedBand3D,
  evalHeadSurface,
  type HeadEllipsoid,
  projectCurveOntoHead,
  TaperedClayCurve3D,
} from "./ClaySculptHelpers";

export type IjalExpression =
  | "neutral"
  | "curious"
  | "aha"
  | "sleepy"
  | "shocked"
  | "proud"
  | "shy";

export type QnaGestureKind =
  | "relaxed"
  | "wave"
  | "explain"
  | "point_up"
  | "shrug"
  | "nod_chuckle"
  | "read_phone";

export type SelfieGestureKind = "idle" | "wave" | "point_down";

export type IjalPose =
  | "idle"
  | "thinking"
  | "talking"
  | "walking"
  | "holding_mug"
  | "holding_coffee_freeze"
  | "sitting_typing"
  | "sitting_sleep_drop"
  | "sitting_idle"
  | "sitting_scooter"
  | "sitting_holding_phone"
  | "sitting_clap"
  | "sitting_adjust_collar"
  | "sitting_selfie_pov"
  | "sitting_qna_talk"
  | "standing_pull_phone"
  | "standing_tap_camera"
  | "push_door"
  | "stretch";

export type IjalCharacterProps = {
  /** Experimental S3 clothing. Unsupported poses retain the original body. */
  readonly bodyVariant?: "legacy" | "organic" | "premium";
  readonly headStudy?: HeadStudy;
  readonly feeling?: Feeling;
  /** Grounded sitProgress uses a fixed seat and both soles as anchors. */
  readonly dining?: {step?: Stance["step"]};
  readonly motionFeet?: Stance;
  readonly plantFeet?: boolean;
  readonly weightShift?: number;
  readonly customRightHand?: boolean;
  readonly position?: [number, number, number];
  readonly rotation?: [number, number, number];
  readonly scale?: number;
  readonly expression?: IjalExpression;
  readonly pose?: IjalPose;
  readonly isTalking?: boolean;
  /** Fatigue cues for late-night overtime scenes: dark eye bags + drooping eyelids. */
  readonly tiredEyes?: boolean;
  /** Stricken shock-freeze state for Part 2 ending: flat brows, frozen open mouth, white lens sheen. */
  readonly shockFreeze?: boolean;
  /** Subtle glossy wet highlight glint on lower eye rim for touching emotional close-ups (not crying). */
  readonly dewyEyes?: boolean;
  /** Soft low-contrast blue-white phone bounce sheen across glasses lenses (gentler than monitor bar). */
  readonly softPhoneLensGlow?: boolean;
  /** Subtle monitor glow reflection on golden glasses lenses. */
  readonly glassesReflection?: boolean;
  /** Optional explicit mouth shape preset; falls back cleanly to expression/lip-sync. */
  readonly mouthPreset?: MouthPreset;
  /** Real audio RMS envelope (0..1) for frame-accurate lip sync. */
  readonly mouthOpen?: number;
  /** Offset phase seed so idle blinking & breathing look distinct per scene/character. */
  readonly idleSeed?: number;
  /** Optional corporate lanyard badge for office scenes. */
  readonly showLanyard?: boolean;
  /** Renders laptop shoulder bag when clocking out at 17:00. */
  readonly carryBag?: boolean;
  /** Renders sculpted two-strap matte backpack on Ijal's back (for Part 5 finale exit). */
  readonly carryBackpack?: boolean;
  /** Emits bright cool screen glow from handheld phone onto Ijal's face during sitting_holding_phone / standing_pull_phone. */
  readonly phoneScreenLit?: boolean;
  /** Progress (0..1) for standing_pull_phone: 0..0.34 reach pocket, 0.34..0.78 pull out to chest, 0.78..1.0 unlock & glow. */
  readonly phoneOpenProgress?: number;
  /** Optional peak pointLight intensity for handheld screen glow (use lower value in bright daylight scenes). */
  readonly phoneGlowScale?: number;
  /** Extra head forward droop in radians (e.g. microsleep head-drop). */
  readonly headPitch?: number;
  /** Extra head left/right turn in radians (e.g. glancing nervously in dark room). */
  readonly headYaw?: number;
  /** Extra upper-body forward slump in radians. */
  readonly torsoPitch?: number;
  readonly outfit?: Outfit;
  /** Fit the casual hoodie details to the Season 3 torso. */
  readonly fittedHoodie?: boolean;
  readonly acting?: BodyActing;
  /** Subtle upward eyebrow expressiveness lift (meters). */
  readonly browLift?: number;
  /** Optional distance-synced walk phase (-1..1) overriding default idle sine to eliminate foot-sliding. */
  readonly walkPhaseOverride?: number;
  /** Optional walk velocity derivative (-1..1) so only the forward-swinging foot lifts while stance foot stays planted. */
  readonly walkVelocityOverride?: number;
  /** Keep S3 soles level for a distance-driven walk on flat ground. */
  readonly levelStride?: boolean;
  /** Optional smooth sit blend 0 (standing) -> 1 (seated comfortably on bench) avoiding leg snap. */
  readonly sitProgress?: number;
  /** Enables Season 2 upgraded materials (knit wool sheen + bump map, skin sheen, clearcoat glass lenses) & tuft follow-through. */
  readonly season2Quality?: boolean;
  /** Enables Season 3 sculpted polish (surface-hugging curved mouth/brows, tapered bangs & `?` tuft, ribbed cuffs/waistband, rounded collar, 4-finger hands, satin metallic glasses, smooth blink/eyelids). 100% preserves Ijal's face & colors. */
  readonly season3Quality?: boolean;
  /** Normalized [x, y] pupil gaze target (-1..1) so eyes glance cleanly toward stickers or camera lens. */
  readonly eyeGaze?: readonly [number, number];
  /** Conversational acting gesture for sitting_qna_talk mode. */
  readonly qnaGesture?: QnaGestureKind;
  /** Subtle volume-preserving vertical squash/stretch multiplier (1 = neutral). */
  readonly squashY?: number;
  /** Places sleek smartphone in Ijal's left hand during sitting_qna_talk so he can read/scroll questions physically. */
  readonly holdingPhoneInHand?: boolean;
  /** Illuminates handheld smartphone screen softly while scrolling/reading next question. */
  readonly phoneReadingLit?: boolean;
  /** Subtle right-arm gesture during sitting_selfie_pov (left arm keeps holding selfie camera). */
  readonly selfieGesture?: SelfieGestureKind;
  /** Smooth 0..1 blend weight into selfieGesture to avoid arm snap. */
  readonly selfieGestureMix?: number;
  /** Reclined/seated on bed under blanket wearing a plain casual home t-shirt (no collar/lanyard). */
  readonly onBed?: boolean;
  /** Wears Season 2 commuter half-face helmet (auto-hides `?` hair tuft so zero clipping). */
  readonly wearingHelmet?: boolean;
  /** Keeps clear helmet visor pivoted open above forehead (default true for facial expression & cliffhanger). */
  readonly helmetVisorOpen?: boolean;
  /** Optional 0..1 animation progress for reaching helmet, lifting over head, buckling strap, and returning hands. */
  readonly helmetPutOnProgress?: number;
  /** Shows buckled chin strap under jaw (animates cleanly after helmet lands). */
  readonly helmetShowStrap?: boolean;
  /** Optional local helmet tilt/rotation offset (e.g. slightly crooked after slapstick scuffle). */
  readonly helmetRotation?: [number, number, number];
  /** Optional local helmet position offset. */
  readonly helmetPositionOffset?: [number, number, number];
  /** Optional custom left/right arm overrides for episode-specific acting poses. */
  readonly leftArmOverride?: ArmJointConfig;
  readonly rightArmOverride?: ArmJointConfig;
  /** Optional prop attached to left/right hand pivot. */
  readonly leftHandProp?: React.ReactNode;
  readonly rightHandProp?: React.ReactNode;
  /** Optional seated leg side perched casually up on the chair ("nangkring"). */
  readonly raisedKneeSide?: -1 | 1;
  /** Playful cocky head tilt + extra sly eyebrow lift for casual tengil poses. */
  readonly cheekyTilt?: boolean;
};

const SKIN = "#d29968";
const NOSE_SKIN = "#c48152";
const HAIR = "#38251e";
const SWEATER = "#6d4aff";
const CUFF = "#8b5cf6";
const HOME_TEE = "#4b7c74";
const HOME_TEE_CUFF = "#5d938a";
const COLLAR = "#faf3e0";
const PANTS = "#334155";
const SHOE_AMBER = "#d97706";
const GLASSES_GOLD = "#fbbf24";
const GLASSES_GOLD_SATIN = "#f5b935";
const IJAL_HEAD: HeadEllipsoid = { rx: 0.305 * 1.15, ry: 0.305 * 0.95, rz: 0.305 * 1.02 };

const IJAL_S3_BANG_MAIN = projectCurveOntoHead(
  [
    [-0.31, 0.132],
    [-0.185, 0.168],
    [-0.025, 0.168],
    [0.125, 0.175],
    [0.295, 0.128],
  ],
  IJAL_HEAD,
  -0.005,
);
const IJAL_S3_BANG_MAIN_R = [0.006, 0.044, 0.056, 0.046, 0.006];

const IJAL_S3_BANG_TOP = projectCurveOntoHead(
  [
    [-0.25, 0.195],
    [-0.1, 0.222],
    [0.05, 0.228],
    [0.19, 0.202],
    [0.275, 0.16],
  ],
  IJAL_HEAD,
  -0.005,
);
const IJAL_S3_BANG_TOP_R = [0.006, 0.036, 0.044, 0.036, 0.006];

const IJAL_S3_TUFT_PTS: [number, number, number][] = [
  [-0.008, -0.04, 0.0],
  [-0.022, 0.018, 0.004],
  [-0.032, 0.072, 0.004],
  [-0.026, 0.128, 0.0],
  [0.02, 0.168, -0.003],
  [0.078, 0.148, -0.004],
  [0.088, 0.092, -0.002],
  [0.056, 0.058, 0.002],
];
const IJAL_S3_TUFT_R = [0.028, 0.024, 0.021, 0.02, 0.02, 0.019, 0.018, 0.013];

const IJAL_S3_COLLAR_BACK_PTS: [number, number, number][] = [
  [-0.088, 0.498, 0.064],
  [-0.098, 0.506, -0.01],
  [0.0, 0.514, -0.088],
  [0.098, 0.506, -0.01],
  [0.088, 0.498, 0.064],
];
const IJAL_S3_COLLAR_BACK_R = [0.016, 0.018, 0.019, 0.018, 0.016];

const IJAL_S3_GLASSES_BRIDGE_PTS: [number, number, number][] = [
  [-0.024, 0.01, 0.001],
  [0.0, 0.021, 0.008],
  [0.024, 0.01, 0.001],
];
const IJAL_S3_GLASSES_BRIDGE_R = [0.0075, 0.008, 0.0075];

const IJAL_S3_TEMPLE_PTS = (side: -1 | 1): [number, number, number][] => [
  [side * 0.198, 0.006, -0.004],
  [side * 0.308, 0.018, -0.14],
  [side * 0.346, 0.036, -0.268],
  [side * 0.338, 0.028, -0.342],
];
const temples = ([-1, 1] as const).map((side) => ({
  side,
  points: IJAL_S3_TEMPLE_PTS(side),
}));

const IjalBrow = React.memo(function IjalBrow({
  x, y, tilt,
}: { x: number; y: number; tilt: number }) {
  const halfW = 0.044;
  const dy = Math.sin(tilt) * halfW;
  const browPts = projectCurveOntoHead(
    [
      [x - halfW, y - dy],
      [x, y + 0.008],
      [x + halfW, y + dy],
    ],
    IJAL_HEAD,
    0.004,
  );
  return (
    <TaperedClayCurve3D
      points={browPts}
      radii={[0.013, 0.0175, 0.013]}
      color="#2b1d17"
      roughness={0.86}
      tubularSegments={16}
      radialSegments={10}
      castShadow={false}
    />
  );
});

const IJAL_S3_TEMPLE_R = [0.0064, 0.0064, 0.0062, 0.0056];

function resolveMouthPreset(expression: IjalExpression, mouthPreset?: MouthPreset): MouthPreset {
  if (mouthPreset) return mouthPreset;
  if (expression === "shocked") return "shock_o";
  if (expression === "aha" || expression === "proud" || expression === "shy") return "smile";
  if (expression === "sleepy") return "open_talk";
  return "neutral";
}

export const SculptedBackpack3D: React.FC<{
  readonly position?: [number, number, number];
  readonly rotation?: [number, number, number];
  readonly showStraps?: boolean;
  readonly standalone?: boolean;
}> = ({ position = [0, 0, 0], rotation = [0, 0, 0], showStraps = true, standalone = false }) => {
  const { leftStrapGeom, rightStrapGeom } = useMemo(() => {
    const buildStrap = (sx: number) =>
      new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3([
          new THREE.Vector3(sx, 0.39, -0.155),
          new THREE.Vector3(sx, 0.495, -0.105),
          new THREE.Vector3(sx, 0.542, 0.01),
          new THREE.Vector3(sx, 0.475, 0.125),
          new THREE.Vector3(sx, 0.34, 0.156),
          new THREE.Vector3(sx, 0.19, 0.156),
        ]),
        28,
        0.015,
        10,
        false,
      );
    return {
      leftStrapGeom: buildStrap(-0.146),
      rightStrapGeom: buildStrap(0.146),
    };
  }, []);

  return (
    <group position={position} rotation={rotation}>
      {/* Continuous seamless shoulder straps arcing cleanly above clavicle and down sweater front */}
      {showStraps &&
        [
          { geom: leftStrapGeom, sx: -0.146 },
          { geom: rightStrapGeom, sx: 0.146 },
        ].map(({ geom, sx }, idx) => (
          <group key={idx}>
            <mesh geometry={geom} castShadow>
              <meshStandardMaterial color="#1e293b" roughness={0.86} metalness={0.02} />
            </mesh>
            {/* Matte amber buckle clasp near strap hem */}
            <mesh position={[sx, 0.19, 0.158]} castShadow>
              <boxGeometry args={[0.036, 0.024, 0.02]} />
              <meshStandardMaterial color="#d97706" roughness={0.55} metalness={0.18} />
            </mesh>
          </group>
        ))}
      {/* Main backpack body */}
      <group position={[0, standalone ? 0.19 : 0.24, standalone ? 0 : -0.22]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.32, 0.38, 0.14]} />
          <meshStandardMaterial color="#1e293b" roughness={0.84} metalness={0.04} />
        </mesh>
        {/* Front lower zip pocket */}
        <mesh position={[0, -0.07, -0.076]} castShadow receiveShadow>
          <boxGeometry args={[0.26, 0.16, 0.045]} />
          <meshStandardMaterial color="#334155" roughness={0.82} metalness={0.04} />
        </mesh>
        {/* Accent zipper trim */}
        <mesh position={[0, 0.02, -0.074]} castShadow>
          <boxGeometry args={[0.24, 0.014, 0.014]} />
          <meshStandardMaterial color="#f59e0b" roughness={0.65} metalness={0.12} />
        </mesh>
        {/* Top carry loop */}
        <mesh position={[0, 0.21, 0.01]} castShadow>
          <torusGeometry args={[0.036, 0.011, 8, 16, Math.PI]} />
          <meshStandardMaterial color="#0f172a" roughness={0.86} />
        </mesh>
      </group>
    </group>
  );
};

const HandheldSmartphone3D: React.FC<{
  readonly position: [number, number, number];
  readonly rotation: [number, number, number];
  readonly scale?: number;
  readonly screenLit: boolean;
  readonly glowIntensity?: number;
}> = ({ position, rotation, scale = 1, screenLit, glowIntensity = 1 }) => {
  const glow = screenLit ? Math.max(0, Math.min(1, glowIntensity)) : 0;
  return (
    <group>
      <group position={position} rotation={rotation} scale={scale}>
        {/* Sleek Slate Phone Body (camera side toward viewer, lit glass toward Ijal) */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.11, 0.2, 0.015]} />
          <meshStandardMaterial color="#0f172a" roughness={0.5} metalness={0.2} />
        </mesh>
        {/* Camera Module Bump Facing Viewer */}
        <mesh position={[-0.024, 0.056, 0.01]} castShadow>
          <boxGeometry args={[0.036, 0.04, 0.006]} />
          <meshStandardMaterial color="#020617" roughness={0.35} metalness={0.4} />
        </mesh>
        {/* Emissive Screen Facing Ijal's Face */}
        <mesh position={[0, 0, -0.0085]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[0.094, 0.178]} />
          <meshStandardMaterial
            color={glow > 0.05 ? "#f8fafc" : "#1e293b"}
            emissive={glow > 0.05 ? "#bae6fd" : "#000000"}
            emissiveIntensity={2.4 * glow}
          />
        </mesh>
      </group>
      {glow > 0.05 && (
        <>
          <pointLight
            position={[position[0], position[1] + 0.15, position[2] + 0.035]}
            intensity={2.4 * glow}
            color="#e0f2fe"
            decay={1.4}
            distance={2.2}
          />
          <pointLight
            position={[position[0], position[1] + 0.27, position[2] + 0.095]}
            intensity={1.1 * glow}
            color="#93c5fd"
            decay={1.4}
            distance={1.8}
          />
        </>
      )}
    </group>
  );
};

export const IjalCharacter3D: React.FC<IjalCharacterProps> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  expression = "neutral",
  pose = "idle",
  isTalking = false,
  tiredEyes = false,
  shockFreeze = false,
  dewyEyes = false,
  softPhoneLensGlow = false,
  glassesReflection = false,
  mouthPreset,
  mouthOpen,
  idleSeed = 0,
  showLanyard,
  carryBag = false,
  carryBackpack = false,
  phoneScreenLit = false,
  phoneOpenProgress = 1,
  phoneGlowScale = 1,
  headPitch = 0,
  headYaw = 0,
  torsoPitch = 0,
  outfit,
  fittedHoodie = false,
  acting,
  browLift = 0,
  walkPhaseOverride,
  walkVelocityOverride,
  levelStride,
  sitProgress,
  season2Quality = false,
  season3Quality = false,
  bodyVariant = "legacy",
  headStudy,
  feeling,
  plantFeet, motionFeet, dining,
  weightShift = 0,
  customRightHand,
  eyeGaze = [0, 0],
  qnaGesture = "relaxed",
  squashY = 1,
  holdingPhoneInHand = false,
  phoneReadingLit = false,
  selfieGesture = "idle",
  selfieGestureMix = 1,
  onBed = false,
  wearingHelmet = false,
  helmetVisorOpen = true,
  helmetPutOnProgress,
  helmetShowStrap = true,
  helmetRotation = [0, 0, 0],
  helmetPositionOffset = [0, 0, 0],
  leftArmOverride,
  rightArmOverride,
  leftHandProp,
  rightHandProp,
  raisedKneeSide,
  cheekyTilt = false,
}) => {
  const useS2 = season2Quality || season3Quality;
  const useS3 = season3Quality;
  const knitBumpTex = useKnitFabricBumpTexture(6, 5);
  // Smooth barrel-profile knit sweater torso (LatheGeometry) that flows straight down into the ribbed hem with ZERO shelf/ledge!
  const useFittedHoodie = fittedHoodie && season3Quality && outfit === "casual" && !onBed;
  const sweaterTorsoGeom = useMemo(() => {
    const pts: THREE.Vector2[] = [];
    const steps = 20;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps; // 0 = bottom hem (y=0.088), 1 = neck opening (y=0.515)
      const y = 0.088 + t * 0.427;
      let r: number;
      if (t < 0.35) {
        // Gentle straight-barrel lower sweater seamlessly meeting ribbed waistband radius 0.214
        r = 0.212 + Math.sin((t / 0.35) * (Math.PI / 2)) * 0.008;
      } else if (t < 0.72) {
        // Full cozy chest belly curving smoothly toward shoulders
        const u = (t - 0.35) / 0.37;
        r = 0.22 - u * 0.018;
      } else {
        // Smooth rounded shoulder slope into crewneck collar
        const u = (t - 0.72) / 0.28;
        r = 0.202 * Math.cos(u * (Math.PI / 2) * 0.72);
      }
      pts.push(new THREE.Vector2(Math.max(0.06, r), y));
    }
    const g = new THREE.LatheGeometry(pts, 40);
    g.computeVertexNormals();
    return g;
  }, []);
  const effectiveMouthOpen =
    mouthOpen !== undefined
      ? mouthOpen
      : isTalking
        ? 0.25 + Math.abs(Math.sin(idleSeed + Math.PI * 0.25)) * 0.45
        : 0;

  const { frame, breathY, torsoIdlePitch, headTiltIdleZ, headTalkNod, blink } = useClayIdleMotion(
    idleSeed,
    (isTalking || effectiveMouthOpen > 0.12) && !shockFreeze,
    expression === "sleepy",
    useS3,
  );

  const animatedMouthOpen =
    mouthOpen !== undefined
      ? mouthOpen
      : isTalking
        ? 0.25 + Math.abs(Math.sin(frame * 0.48)) * 0.75
        : 0;

  const isSitting =
    onBed ||
    pose === "sitting_typing" ||
    pose === "sitting_sleep_drop" ||
    pose === "sitting_idle" ||
    pose === "sitting_scooter" ||
    pose === "sitting_holding_phone" ||
    pose === "sitting_clap" ||
    pose === "holding_coffee_freeze" ||
    pose === "sitting_adjust_collar" ||
    pose === "sitting_selfie_pov" ||
    pose === "sitting_qna_talk";

  const sitBlend = sitProgress !== undefined ? Math.max(0, Math.min(1, sitProgress)) : isSitting ? 1 : 0;
  const organic = bodyVariant !== "legacy" && useS3 && !onBed && !raisedKneeSide;
  const premium = organic && bodyVariant === "premium";
  const planted = premium && motionFeet ? motionFeet : dining && premium ? diningStance(sitBlend, dining.step) : organic && (plantFeet ?? (premium && sitProgress !== undefined))
    ? stance(sitBlend, weightShift)
    : undefined;
  const isWalkingMotion = !planted &&
    sitBlend < 0.05 &&
    (pose === "walking" ||
      (walkPhaseOverride !== undefined && Math.abs(walkPhaseOverride) > 0.005));
  const walkPhase =
    walkPhaseOverride !== undefined
      ? walkPhaseOverride
      : pose === "walking"
        ? Math.sin(frame * 0.22)
        : 0;
  const walkVelocity =
    walkVelocityOverride !== undefined
      ? walkVelocityOverride
      : pose === "walking"
        ? Math.cos(frame * 0.22)
        : 0;
  // Match hip vertical height to stance leg foreshortening (-L * (1 - cos(swing))) so planted shoes never hover
  const level = levelStride && useS3 && !planted && sitBlend === 0;
  const strideDropY = level ? strideHeight(walkPhase) :
    sitBlend < 0.05 ? -0.49 * (1 - Math.cos(Math.abs(walkPhase) * 0.36)) : 0;
  const walkLeanPitch = isWalkingMotion ? 0.045 : 0;
  const walkTorsoTwist = isWalkingMotion ? walkPhase * 0.055 : 0;
  const typeL = pose === "sitting_typing" ? Math.sin(frame * 0.85) * 0.08 : 0;
  const typeR = pose === "sitting_typing" ? Math.cos(frame * 0.85) * 0.08 : 0;

  const headExprTilt = shockFreeze
    ? 0
    : cheekyTilt
      ? -0.1
      : expression === "curious"
        ? 0.08
        : expression === "aha" || expression === "proud"
          ? -0.04
          : expression === "shy"
            ? 0.05
            : 0;

  const tuftBounce = shockFreeze
    ? 0
    : expression === "aha" ||
        expression === "proud" ||
        expression === "curious" ||
        expression === "shocked"
      ? Math.sin(frame * 0.2) * 0.08
      : Math.sin(frame * 0.06) * 0.025;

  let rightArm: ArmJointConfig = { shoulder: [-walkPhase * 0.35, 0, 0.12], elbowPitch: -0.2 };
  let leftArm: ArmJointConfig = { shoulder: [walkPhase * 0.35, 0, -0.12], elbowPitch: -0.2 };

  if (pose === "sitting_typing") {
    rightArm = { shoulder: [-0.56 + typeR, -0.06, 0.08], elbowPitch: -0.68 + typeR * 0.5 };
    leftArm = { shoulder: [-0.56 + typeL, 0.06, -0.08], elbowPitch: -0.68 + typeL * 0.5 };
  } else if (pose === "sitting_idle") {
    rightArm = { shoulder: [-0.42, -0.05, 0.08], elbowPitch: -0.58 };
    leftArm = { shoulder: [-0.42, 0.05, -0.08], elbowPitch: -0.58 };
  } else if (pose === "sitting_scooter") {
    const idleTalk = isTalking ? Math.sin(frame * 0.24) * 0.08 : 0;
    rightArm = { shoulder: [-0.82 - idleTalk, 0.02, 0.08], elbowPitch: -0.26 - idleTalk * 0.4 };
    leftArm = { shoulder: [-0.82, -0.02, -0.08], elbowPitch: -0.26 };
  } else if (pose === "sitting_holding_phone") {
    // Three.js Euler XYZ applies Z/roll before X pitch, converging both hands to (±0.09, 0.39, 0.309)
    rightArm = { shoulder: [-0.8, 0, -0.34], elbowPitch: -1.08, elbowRoll: -0.3 };
    leftArm = { shoulder: [-0.8, 0, 0.34], elbowPitch: -1.08, elbowRoll: 0.3 };
  } else if (pose === "sitting_adjust_collar") {
    const pull = Math.sin(frame * 0.14) * 0.06;
    rightArm = { shoulder: [-0.72 + pull, 0.22, 0.1], elbowPitch: -1.18 };
    leftArm = { shoulder: [-0.42, 0.05, -0.08], elbowPitch: -0.58 };
  } else if (pose === "holding_coffee_freeze") {
    // Holds coffee cup upright frozen mid-sip at chest height above captions
    rightArm = { shoulder: [-0.66, 0.14, 0.08], elbowPitch: -1.1 };
    leftArm = { shoulder: [-0.38, 0.05, -0.08], elbowPitch: -0.54 };
  } else if (pose === "sitting_clap") {
    const clapPulse = Math.abs(Math.sin(frame * 0.36)) * 0.22;
    rightArm = { shoulder: [-0.58, -0.24, 0.05], elbowPitch: -0.88, elbowYaw: -0.25 + clapPulse };
    leftArm = { shoulder: [-0.58, 0.24, -0.05], elbowPitch: -0.88, elbowYaw: 0.25 - clapPulse };
  } else if (pose === "sitting_sleep_drop") {
    rightArm = { shoulder: [-0.28, -0.05, 0.1], elbowPitch: -0.45 };
    leftArm = { shoulder: [-0.28, 0.05, -0.1], elbowPitch: -0.45 };
  } else if (pose === "thinking") {
    rightArm = { shoulder: [-0.68, 0.18, 0.1], elbowPitch: -1.1 };
    leftArm = { shoulder: [-0.32, -0.12, -0.16], elbowPitch: -0.68 };
  } else if (pose === "holding_mug") {
    rightArm = { shoulder: [-0.46, 0.08, 0.1], elbowPitch: -0.78 };
    leftArm = { shoulder: [-0.04, 0, -0.12], elbowPitch: -0.2 };
  } else if (pose === "talking") {
    const outZ = useS3 ? 0.25 : 0.14;
    rightArm = { shoulder: [-0.35 + Math.sin(frame * 0.18) * 0.12, 0, outZ], elbowPitch: -0.58 };
    leftArm = { shoulder: [-0.28 + Math.cos(frame * 0.16) * 0.1, 0, -outZ], elbowPitch: -0.48 };
  } else if (pose === "standing_pull_phone") {
    const p = Math.max(0, Math.min(1, phoneOpenProgress));
    const smooth = (t: number) => {
      const c = Math.max(0, Math.min(1, t));
      return c * c * (3 - 2 * c);
    };
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    if (p <= 0.34) {
      const e = smooth(p / 0.34);
      rightArm = { shoulder: [lerp(0, 0.1, e), 0, lerp(0.12, -0.05, e)], elbowPitch: lerp(-0.2, -0.5, e) };
      leftArm = { shoulder: [0, 0, -0.12], elbowPitch: -0.2 };
    } else if (p <= 0.78) {
      const e = smooth((p - 0.34) / 0.44);
      rightArm = {
        shoulder: [lerp(0.1, -0.8, e), 0, lerp(-0.05, -0.34, e)],
        elbowPitch: lerp(-0.5, -1.08, e),
        elbowRoll: lerp(0, -0.3, e),
      };
      leftArm = {
        shoulder: [lerp(0, -0.8, e), 0, lerp(-0.12, 0.34, e)],
        elbowPitch: lerp(-0.2, -1.08, e),
        elbowRoll: lerp(0, 0.3, e),
      };
    } else {
      const tapPhase = p <= 0.92 ? Math.sin(((p - 0.78) / 0.14) * Math.PI) : 0;
      rightArm = {
        shoulder: [-0.8 - tapPhase * 0.06, 0, -0.34],
        elbowPitch: -1.08 + tapPhase * 0.08,
        elbowRoll: -0.3,
      };
      leftArm = { shoulder: [-0.8, 0, 0.34], elbowPitch: -1.08, elbowRoll: 0.3 };
    }
  } else if (pose === "standing_tap_camera") {
    // Reaches right hand (side=+1) upward toward camera lens so tapping hand stays inside portrait view
    rightArm = {
      shoulder: [-1.76, -0.16, -0.06],
      elbowPitch: -0.14,
      elbowYaw: 0.04,
    };
    leftArm = {
      shoulder: [0.06, 0, -0.16],
      elbowPitch: -0.28,
    };
  } else if (pose === "sitting_qna_talk") {
    const speakPulse = animatedMouthOpen;
    const talkWave = Math.sin(frame * 0.22) * (0.35 + speakPulse * 0.65);
    const holdLeftArm: ArmJointConfig = holdingPhoneInHand
      ? { shoulder: [-0.52, 0, 0.18], elbowPitch: -0.78, elbowRoll: 0.14 }
      : { shoulder: [-0.42, 0.06, -0.14], elbowPitch: -0.58 };

    if (qnaGesture === "read_phone") {
      // Lifts left palm holding smartphone comfortably while right hand lightly swipes/scrolls screen
      const swipe = Math.sin(frame * 0.55) * 0.055;
      leftArm = { shoulder: [-0.76, 0, 0.26], elbowPitch: -1.06, elbowRoll: 0.24 };
      rightArm = {
        shoulder: [-0.72 + swipe, 0, -0.28],
        elbowPitch: -1.02 - swipe * 0.4,
        elbowRoll: -0.24,
      };
    } else if (qnaGesture === "wave") {
      const waveSwing = Math.sin(frame * 0.36) * 0.24;
      rightArm = { shoulder: [-1.48, 0.14, 0.28], elbowPitch: -1.05, elbowRoll: 0.2 + waveSwing };
      leftArm = holdLeftArm;
    } else if (qnaGesture === "point_up") {
      const pointBounce = Math.sin(frame * 0.18) * 0.05;
      rightArm = { shoulder: [-1.32 + pointBounce, -0.12, 0.16], elbowPitch: -0.62 };
      leftArm = holdLeftArm;
    } else if (qnaGesture === "shrug") {
      rightArm = { shoulder: [-0.62, -0.24, 0.36], elbowPitch: -1.12, elbowYaw: 0.28 };
      leftArm = holdingPhoneInHand
        ? { shoulder: [-0.58, 0, 0.24], elbowPitch: -0.92, elbowRoll: 0.18 }
        : { shoulder: [-0.62, 0.24, -0.36], elbowPitch: -1.12, elbowYaw: -0.28 };
    } else if (qnaGesture === "explain") {
      rightArm = {
        shoulder: [-0.68 - speakPulse * 0.16, 0.12, 0.22 + talkWave * 0.08],
        elbowPitch: -0.96 - talkWave * 0.1,
      };
      leftArm = holdingPhoneInHand
        ? { shoulder: [-0.54, 0, 0.18], elbowPitch: -0.8 - talkWave * 0.04, elbowRoll: 0.14 }
        : {
            shoulder: [-0.56 - speakPulse * 0.1, -0.1, -0.2 - talkWave * 0.06],
            elbowPitch: -0.82 + talkWave * 0.08,
          };
    } else {
      // "relaxed" or "nod_chuckle": casual conversation resting near thighs with natural subtle beat
      rightArm = {
        shoulder: [-0.42 - speakPulse * 0.08, -0.04, 0.14],
        elbowPitch: -0.62 - talkWave * 0.06,
      };
      leftArm = holdingPhoneInHand
        ? { shoulder: [-0.48, 0, 0.16], elbowPitch: -0.74, elbowRoll: 0.12 }
        : {
            shoulder: [-0.4 - speakPulse * 0.05, 0.04, -0.14],
            elbowPitch: -0.58,
          };
    }
  } else if (pose === "push_door") {
    rightArm = { shoulder: [-1.12, -0.08, 0.08], elbowPitch: -0.32 };
    leftArm = { shoulder: [-0.96 + walkPhase * 0.2, 0.08, -0.08], elbowPitch: -0.38 };
  } else if (pose === "stretch") {
    const reach = Math.sin(frame * 0.08) * 0.06;
    rightArm = { shoulder: [-1.85 + reach, -0.25, 0.42], elbowPitch: -0.35 };
    leftArm = { shoulder: [-1.85 - reach, 0.25, -0.42], elbowPitch: -0.35 };
  } else if (pose === "sitting_selfie_pov") {
    const selfieSway = Math.sin(frame * 0.052) * 0.025;
    leftArm = { shoulder: [-1.18 + selfieSway, -0.18, -0.22], elbowPitch: -0.34 };
    const mix = Math.max(0, Math.min(1, selfieGestureMix));
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    const baseRight: [number, number, number, number] = [-0.42, -0.05, 0.08, -0.58];
    if (selfieGesture === "wave") {
      const waveSwing = Math.sin(frame * 0.36) * 0.24;
      rightArm = {
        shoulder: [lerp(baseRight[0], -1.36, mix), lerp(baseRight[1], 0.12, mix), lerp(baseRight[2], 0.22, mix)],
        elbowPitch: lerp(baseRight[3], -0.96, mix),
        elbowRoll: lerp(0, 0.16 + waveSwing, mix),
      };
    } else if (selfieGesture === "point_down") {
      const tapBob = Math.sin(frame * 0.42) * 0.06;
      rightArm = {
        shoulder: [lerp(baseRight[0], -0.56, mix), lerp(baseRight[1], -0.14, mix), lerp(baseRight[2], -0.34, mix)],
        elbowPitch: lerp(baseRight[3], -0.22 + tapBob, mix),
      };
    } else {
      rightArm = { shoulder: [-0.42, -0.05, 0.08], elbowPitch: -0.58 };
    }
  } else if (sitProgress !== undefined && (planted || sitBlend > 0.001)) {
    // Relaxed sitting arms resting comfortably toward knees/bench seat as sitBlend settles from 0 -> 1
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    rightArm = {
      shoulder: [lerp(-walkPhase * 0.35, -0.38, sitBlend), lerp(0, -0.06, sitBlend), lerp(0.12, 0.14, sitBlend)],
      elbowPitch: lerp(-0.2, -0.54, sitBlend),
    };
    leftArm = {
      shoulder: [lerp(walkPhase * 0.35, -0.38, sitBlend), lerp(0, 0.06, sitBlend), lerp(-0.12, -0.14, sitBlend)],
      elbowPitch: lerp(-0.2, -0.54, sitBlend),
    };
  }

  if (helmetPutOnProgress !== undefined && helmetPutOnProgress > 0 && helmetPutOnProgress < 1) {
    const putOn = computeHelmetPutOnArms(helmetPutOnProgress);
    rightArm = putOn.rightArm;
    leftArm = putOn.leftArm;
  }
  if (rightArmOverride) {
    rightArm = rightArmOverride;
  }
  if (leftArmOverride) {
    leftArm = leftArmOverride;
  }

  const hideTopHairAndTuft =
    wearingHelmet || (helmetPutOnProgress !== undefined && helmetPutOnProgress >= 0.36);

  const study = premium && !hideTopHairAndTuft ? headStudy : undefined;
  const torsoBaseY = planted ? breathY : -0.12 * sitBlend + breathY;
  const resolvedMouth = resolveMouthPreset(expression, mouthPreset);
  const topColor = onBed ? HOME_TEE : SWEATER;
  const topCuffColor = onBed ? HOME_TEE_CUFF : CUFF;
  const effectiveTorsoPitch = onBed && torsoPitch === 0 ? -0.16 : torsoPitch;

  const mood = feeling ?? {
    smile: resolvedMouth === "smile" ? 0.7 : 0,
    surprise: resolvedMouth === "shock_o" ? 1 : 0,
    doubt: 0,
    laugh: 0,
  };
  const torsoRotation: [number, number, number] = [effectiveTorsoPitch + torsoIdlePitch + walkLeanPitch, walkTorsoTwist + (acting?.torsoYaw ?? 0), acting?.torsoRoll ?? 0];
  const invRootSq = 1 / Math.sqrt(Math.max(0.85, Math.min(1.15, squashY)));

  return (
    <group position={position} rotation={rotation} scale={[scale * invRootSq, scale * squashY, scale * invRootSq]}>
      <group position={planted?.root ?? [0, strideDropY, 0]}>
        {organic ? (
          <IjalOrganicBody premium={premium} planted={planted}
            torsoY={torsoBaseY + 0.52}
            torsoRotation={torsoRotation}
            left={leftArm}
            right={rightArm}
            sit={sitBlend}
            blended={sitProgress !== undefined}
            phase={walkPhase}
            velocity={walkVelocity}
            levelStride={level}
            knit={knitBumpTex}
            sweater={SWEATER}
            pants={PANTS}
            shoe={SHOE_AMBER}
            cream={COLLAR}
          />
        ) : !onBed && (
          <ClayLegsAndShoes3D
            isSitting={isSitting}
            sitProgress={sitProgress}
            walkPhase={walkPhase}
            walkVelocity={walkVelocity}
            levelStride={level}
            pantsColor={PANTS}
            shoeMainColor={SHOE_AMBER}
            shoeToeColor={COLLAR}
            soleColor={COLLAR}
            sculpted={useS3}
            raisedKneeSide={raisedKneeSide}
          />
        )}

        {/* Upper Body Group (pivots cleanly around hips for slump/nod/idle breathing) */}
        <group
          position={[0, torsoBaseY + 0.52, 0]}
          rotation={torsoRotation}
        >
        {/* Cream Shirt Hem (oval-matched cleanly beneath barrel sweater rib hem when standing; tucked away when S3 seated so dark hips merge seamlessly with thighs) */}
        {!onBed &&
          !(useS3 && isSitting && !planted) &&
          (organic ? <IjalOrganicHem color={COLLAR} tuck={planted ? sitBlend : 0} /> : useS3 ? (
            <mesh position={[0, 0.012, 0]} scale={[1.05, 1, 0.8]} castShadow receiveShadow>
              <cylinderGeometry args={[0.194, 0.204, 0.068, 36]} />
              <meshStandardMaterial color={COLLAR} roughness={0.85} metalness={0.0} />
            </mesh>
          ) : (
            <mesh position={[0, 0.02, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.21, 0.23, 0.09, 24]} />
              <meshStandardMaterial color={COLLAR} roughness={0.85} metalness={0.0} />
            </mesh>
          ))}
        {/* Horizontal trouser hip capsule centered EXACTLY on both leg axes (±0.108, r=0.079) — zero corners, zero clipping, seamless merge! */}
        {!organic && useS3 && !onBed && (
          <mesh
            position={[0, -0.032, 0]}
            rotation={[0, 0, Math.PI / 2]}
            castShadow
            receiveShadow={false}
          >
            <capsuleGeometry args={[0.079, 0.216, 14, 24]} />
            <meshStandardMaterial color={PANTS} roughness={0.86} metalness={0.0} />
          </mesh>
        )}

        {/* Purple Knitted Sweater / Casual Home Tee Torso (smooth barrel LatheGeometry in S3 = zero waist shelf!) */}
        {organic ? null : useS3 && !onBed ? (
          <mesh
            geometry={sweaterTorsoGeom}
            scale={[1.04, 1, 0.79]}
            castShadow
            receiveShadow={false}
          >
            <meshPhysicalMaterial
              color={topColor}
              bumpMap={knitBumpTex}
              bumpScale={0.0055}
              roughness={0.88}
              metalness={0.0}
              sheen={0.58}
              sheenColor="#c4b5fd"
            />
          </mesh>
        ) : (
          <mesh position={[0, 0.25, 0]} scale={[1.08, 1, 0.82]} castShadow receiveShadow>
            <capsuleGeometry args={[0.21, 0.24, 14, 24]} />
            {useS2 ? (
              <meshPhysicalMaterial
                color={topColor}
                bumpMap={knitBumpTex}
                bumpScale={onBed ? 0.0025 : 0.0055}
                roughness={0.88}
                metalness={0.0}
                sheen={onBed ? 0.35 : 0.58}
                sheenColor={onBed ? "#a7f3d0" : "#c4b5fd"}
              />
            ) : (
              <meshStandardMaterial color={topColor} roughness={0.88} metalness={0.0} />
            )}
          </mesh>
        )}

        {/* Ribbed Waistband / Tee Hem */}
        {useS3 && !onBed ? (
          <>
            <ClayRibbedBand3D
              count={premium ? 60 : 42}
              radiusX={0.216}
              radiusZ={0.165}
              ribRadius={premium ? .006 : .01}
              ribHeight={premium ? .023 : .044}
              color={topCuffColor}
              bumpMap={knitBumpTex}
              position={[0, 0.072, 0]}
            />
            {/* Soft ribbed crewneck rim */}
            {!useFittedHoodie && (
              <mesh position={[0, 0.478, 0.008]} rotation={[Math.PI / 2 + 0.14, 0, 0]} scale={[1.08, 0.96, 1]} castShadow>
                <torusGeometry args={[0.106, 0.02, 12, 32]} />
                <meshPhysicalMaterial
                  color={topCuffColor}
                  bumpMap={knitBumpTex}
                  bumpScale={0.003}
                  roughness={0.86}
                  sheen={0.44}
                  sheenColor="#ddd6fe"
                />
              </mesh>
            )}
          </>
        ) : (
          <mesh position={[0, 0.07, 0]} scale={[1.08, 1, 0.84]} castShadow receiveShadow>
            <cylinderGeometry args={[0.215, 0.215, 0.07, 24]} />
            {useS2 ? (
              <meshPhysicalMaterial
                color={topCuffColor}
                bumpMap={knitBumpTex}
                bumpScale={onBed ? 0.002 : 0.004}
                roughness={0.88}
                sheen={onBed ? 0.3 : 0.5}
                sheenColor={onBed ? "#a7f3d0" : "#ddd6fe"}
              />
            ) : (
              <meshStandardMaterial color={topCuffColor} roughness={0.88} metalness={0.0} />
            )}
          </mesh>
        )}

        {/* Crisp Cream Shirt Collar (hidden in casual home tee mode) */}
        {outfit && !onBed && (premium && useFittedHoodie ? <Hoodie /> : <IjalKnit outfit={outfit} fittedHoodie={useFittedHoodie} />)}
        {!onBed && outfit !== "casual" &&
          (useS3 ? (
            <>
              {[-1, 1].map((side) => (
                <mesh
                  key={side}
                  position={[side * 0.058, 0.494, 0.126]}
                  rotation={[0.48, -side * 0.2, -side * 0.4]}
                  scale={[1.28, 0.78, 0.34]}
                  castShadow
                  receiveShadow
                >
                  <sphereGeometry args={[0.056, 22, 16]} />
                  <meshStandardMaterial color={COLLAR} roughness={0.82} metalness={0.0} />
                </mesh>
              ))}
              <TaperedClayCurve3D
                points={IJAL_S3_COLLAR_BACK_PTS}
                radii={IJAL_S3_COLLAR_BACK_R}
                color={COLLAR}
                roughness={0.82}
                tubularSegments={22}
                radialSegments={10}
              />
            </>
          ) : (
            <>
              <mesh position={[-0.065, 0.51, 0.08]} rotation={[0.45, 0.2, -0.45]} castShadow>
                <boxGeometry args={[0.12, 0.07, 0.05]} />
                <meshStandardMaterial color={COLLAR} roughness={0.82} metalness={0.0} />
              </mesh>
              <mesh position={[0.065, 0.51, 0.08]} rotation={[0.45, -0.2, 0.45]} castShadow>
                <boxGeometry args={[0.12, 0.07, 0.05]} />
                <meshStandardMaterial color={COLLAR} roughness={0.82} metalness={0.0} />
              </mesh>
            </>
          ))}

        {(showLanyard ?? outfit === "work") && !onBed && <ClayLanyardBadge3D strapColor="#475569" badgeZ={0.185} />}

        {/* Two-Handed Smartphone (Sitting or Standing Pocket Pull-Out) */}
        {pose === "sitting_holding_phone" && (
          <HandheldSmartphone3D
            position={[0, 0.41, 0.305]}
            rotation={[-0.48, 0, 0]}
            screenLit={phoneScreenLit}
            glowIntensity={phoneGlowScale}
          />
        )}
        {pose === "standing_pull_phone" && (() => {
          const p = Math.max(0, Math.min(1, phoneOpenProgress));
          if (p < 0.16) {
            return null;
          }
          const smooth = (t: number) => {
            const c = Math.max(0, Math.min(1, t));
            return c * c * (3 - 2 * c);
          };
          const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
          const isPullingOut = p <= 0.34;
          const eLift = isPullingOut ? 0 : smooth((p - 0.34) / 0.44);
          const emerge = smooth((p - 0.16) / 0.18);
          const phonePos: [number, number, number] = isPullingOut
            ? [lerp(0.188, 0.205, emerge), lerp(-0.085, -0.015, emerge), lerp(0.04, 0.085, emerge)]
            : [
                lerp(0.205, 0, eLift),
                lerp(-0.015, 0.41, eLift),
                lerp(0.085, 0.305, eLift) + Math.sin(eLift * Math.PI) * 0.11,
              ];
          const phoneRot: [number, number, number] = isPullingOut
            ? [0.24, -0.42, -0.22]
            : [lerp(0.24, -0.48, eLift), lerp(-0.42, 0, eLift), lerp(-0.22, 0, eLift)];
          const glow = p >= 0.8 ? smooth((p - 0.8) / 0.12) * phoneGlowScale : 0;
          return (
            <HandheldSmartphone3D
              position={phonePos}
              rotation={phoneRot}
              scale={isPullingOut ? 0.65 + emerge * 0.35 : 1}
              screenLit={phoneScreenLit || p >= 0.8}
              glowIntensity={glow}
            />
          );
        })()}

        {/* Sleek Slate Laptop Messenger Bag (for 17:00 walkout) */}
        {carryBag && (
          <group>
            <mesh position={[0.02, 0.22, 0.01]} rotation={[0, 0, -0.58]} castShadow>
              <torusGeometry args={[0.225, 0.016, 8, 28]} />
              <meshStandardMaterial color="#1e293b" roughness={0.86} metalness={0.02} />
            </mesh>
            <group position={[-0.27, -0.02, -0.04]} rotation={[0.05, 0.12, -0.06]}>
              <mesh castShadow receiveShadow>
                <boxGeometry args={[0.1, 0.24, 0.34]} />
                <meshStandardMaterial color="#1e293b" roughness={0.84} metalness={0.04} />
              </mesh>
              <mesh position={[-0.052, 0.04, 0]} castShadow>
                <boxGeometry args={[0.012, 0.12, 0.33]} />
                <meshStandardMaterial color="#334155" roughness={0.82} metalness={0.04} />
              </mesh>
            </group>
          </group>
        )}

        {/* Sculpted Matte Backpack (Part 5 finale exit walkout) */}
        {carryBackpack && <SculptedBackpack3D />}

        {/* Neck */}
        <mesh position={[0, 0.51, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.075, 0.085, 0.1, 18]} />
          <meshStandardMaterial color={SKIN} roughness={0.82} metalness={0.0} />
        </mesh>

        {/* Articulated Arms with Overlapping Shoulder/Elbow Sphere Joints */}
        <ClayArm3D
          attachmentsOnly={organic}
          side={-1}
          config={leftArm}
          upperColor={topColor}
          upperBumpMap={useS2 ? knitBumpTex : undefined}
          fabricSheen={useS2}
          cuffColor={topCuffColor}
          skinColor={SKIN}
          shoulderX={useS3 ? 0.212 : 0.248}
          sculpted={useS3}
          ribbedCuff={useS3 && !onBed}
          prop={
            leftHandProp ??
            (holdingPhoneInHand ? (
              <HandheldSmartphone3D
                position={[-0.015, -0.24, 0.045]}
                rotation={[2.12, 0.12, -0.14]}
                scale={0.92}
                screenLit={phoneReadingLit}
                glowIntensity={phoneReadingLit ? 0.42 : 0}
              />
            ) : undefined)
          }
        />
        <ClayArm3D
          attachmentsOnly={organic}
          side={1}
          config={rightArm}
          hideDefaultHand={customRightHand}
          upperColor={topColor}
          upperBumpMap={useS2 ? knitBumpTex : undefined}
          fabricSheen={useS2}
          cuffColor={topCuffColor}
          skinColor={SKIN}
          shoulderX={useS3 ? 0.212 : 0.248}
          sculpted={useS3}
          ribbedCuff={useS3 && !onBed}
          prop={
            rightHandProp ??
            (pose === "holding_mug" || pose === "holding_coffee_freeze" ? (
              <group
                position={[0, -0.288, 0.044]}
                rotation={[pose === "holding_coffee_freeze" ? 1.76 : 1.24, 0, -0.06]}
              >
                <mesh castShadow receiveShadow>
                  <cylinderGeometry args={[0.052, 0.044, 0.115, 20]} />
                  <meshStandardMaterial color="#fafaf9" roughness={0.82} metalness={0.0} />
                </mesh>
                <mesh position={[0, -0.004, 0]} castShadow>
                  <cylinderGeometry args={[0.0515, 0.0455, 0.058, 20]} />
                  <meshStandardMaterial color="#b47b4e" roughness={0.86} metalness={0.0} />
                </mesh>
                <mesh position={[0, 0.059, 0]} castShadow>
                  <cylinderGeometry args={[0.054, 0.052, 0.018, 20]} />
                  <meshStandardMaterial color="#ffffff" roughness={0.8} metalness={0.0} />
                </mesh>
              </group>
            ) : undefined)
          }
        />

        {/* Head Group (Smooth Clay Squircle + ? Hair Tuft + Golden Round Glasses) */}
        <group
          position={[0, 0.8, 0]}
          rotation={[headPitch + headTalkNod, headYaw, headExprTilt + headTiltIdleZ + (acting?.headRoll ?? 0)]}
        >
          {premium ? <ClayFace study={study} /> : <mesh scale={[1.15, 0.95, 1.02]} castShadow receiveShadow>
            <sphereGeometry args={[0.305, 48, 36]} />
            {useS2 ? (
              <meshPhysicalMaterial
                color={SKIN}
                roughness={useS3 ? 0.78 : 0.8}
                metalness={0.0}
                sheen={0.18}
                sheenColor="#fda4af"
              />
            ) : (
              <meshStandardMaterial color={SKIN} roughness={0.82} metalness={0.0} />
            )}
          </mesh>}

          {/* Ears */}
          {[-0.33, 0.33].map((earX, i) => (
            <mesh key={i} position={[earX, -0.01, -0.01]} scale={[0.7, 1, 0.7]} castShadow receiveShadow>
              <sphereGeometry args={[0.066, 16, 16]} />
              {useS3 ? (
                <meshPhysicalMaterial color={SKIN} roughness={0.78} sheen={0.14} sheenColor="#fda4af" />
              ) : (
                <meshStandardMaterial color={SKIN} roughness={0.82} metalness={0.0} />
              )}
            </mesh>
          ))}

          {/* Hair Cap & Side-Swept Bangs (upper bangs & `?` tuft hidden automatically under helmet) */}
          {study ? <StudyHair study={study} /> : premium ? <HairCap /> : <mesh position={[0, 0.08, -0.025]} scale={[1.165, 0.92, 1.025]} castShadow receiveShadow>
            <sphereGeometry args={[0.298, useS3 ? 96 : 36, useS3 ? 44 : 28, 0, Math.PI * 2, 0, Math.PI * 0.54]} />
            <meshStandardMaterial color={HAIR} roughness={0.88} metalness={0.0} />
          </mesh>}
          {useS3 &&
            [-1, 1].map((side) => (
              <mesh
                key={`sb-${side}`}
                position={[side * 0.298, 0.032, -0.068]}
                rotation={[0.08, 0, -side * 0.14]}
                scale={[0.38, 1.0, 0.68]}
                castShadow
              >
                <sphereGeometry args={[0.085, 18, 16]} />
                <meshStandardMaterial color={HAIR} roughness={0.86} />
              </mesh>
            ))}
          {premium && !study && !hideTopHairAndTuft && <Fringe />}
          {!hideTopHairAndTuft && (
            <>
              {premium ? null : useS3 ? (
                <>
                  <TaperedClayCurve3D
                    points={IJAL_S3_BANG_MAIN}
                    radii={IJAL_S3_BANG_MAIN_R}
                    color={HAIR}
                    roughness={0.86}
                    tubularSegments={36}
                    radialSegments={16}
                    flattenZ={0.62}
                  />
                  <TaperedClayCurve3D
                    points={IJAL_S3_BANG_TOP}
                    radii={IJAL_S3_BANG_TOP_R}
                    color={HAIR}
                    roughness={0.86}
                    tubularSegments={30}
                    radialSegments={14}
                    flattenZ={0.62}
                  />
                </>
              ) : (
                <>
                  <mesh
                    position={[-0.07, 0.21, 0.165]}
                    rotation={[0.2, 0.2, -0.15]}
                    scale={[1.2, 0.65, 0.75]}
                    castShadow
                  >
                    <sphereGeometry args={[0.11, 18, 16]} />
                    <meshStandardMaterial color={HAIR} roughness={0.88} metalness={0.0} />
                  </mesh>
                  <mesh
                    position={[0.09, 0.2, 0.165]}
                    rotation={[0.2, -0.2, 0.2]}
                    scale={[1.1, 0.6, 0.72]}
                    castShadow
                  >
                    <sphereGeometry args={[0.095, 18, 16]} />
                    <meshStandardMaterial color={HAIR} roughness={0.88} metalness={0.0} />
                  </mesh>
                </>
              )}

              {/* Signature Question-Mark ("?") Hair Tuft with Secondary Follow-Through */}
              <group
                position={[0.03, 0.34, 0.01]}
                rotation={[
                  useS2 ? -headTalkNod * 1.35 : 0,
                  0,
                  tuftBounce + (useS2 ? -headTiltIdleZ * 1.4 : 0),
                ]}
              >
                {useS3 ? (
                  <TaperedClayCurve3D
                    points={IJAL_S3_TUFT_PTS}
                    radii={IJAL_S3_TUFT_R}
                    color={HAIR}
                    roughness={0.84}
                    tubularSegments={36}
                    radialSegments={14}
                  />
                ) : (
                  <>
                    <mesh position={[0, 0.08, 0]} rotation={[0, 0, -0.45]} castShadow>
                      <torusGeometry args={[0.068, 0.022, 10, 24, Math.PI * 1.4]} />
                      <meshStandardMaterial color={HAIR} roughness={0.86} metalness={0.0} />
                    </mesh>
                    <mesh position={[-0.03, 0.02, 0]} rotation={[0, 0, 0.25]} castShadow>
                      <capsuleGeometry args={[0.022, 0.055, 8, 12]} />
                      <meshStandardMaterial color={HAIR} roughness={0.86} metalness={0.0} />
                    </mesh>
                    <mesh position={[0.055, 0.09, 0]} castShadow>
                      <sphereGeometry args={[0.024, 12, 12]} />
                      <meshStandardMaterial color={HAIR} roughness={0.86} metalness={0.0} />
                    </mesh>
                  </>
                )}
              </group>
            </>
          )}

          {wearingHelmet && (
            <ClayHelmet3D
              position={helmetPositionOffset}
              rotation={helmetRotation}
              shellColor="#1e293b"
              stripeColor="#fbbf24"
              visorOpen={helmetVisorOpen}
              showStrap={helmetShowStrap}
            />
          )}

          {/* Soft Warm Blush Cheeks (always subtle flush in S3, stronger for Shy / Proud) */}
          {!premium && (useS3 || expression === "shy" || expression === "proud") &&
            [-0.17, 0.17].map((bx, i) => {
              if (useS3) {
                const bl = evalHeadSurface(bx, -0.058, IJAL_HEAD, 0.002);
                const blushOpacity = expression === "shy" || expression === "proud" ? 0.26 : 0.14;
                return (
                  <mesh
                    key={i}
                    position={bl.position}
                    rotation={bl.rotation}
                    scale={[1.38, 0.72, 0.22]}
                  >
                    <sphereGeometry args={[0.038, 14, 10]} />
                    <meshStandardMaterial
                      color="#e27462"
                      transparent
                      opacity={blushOpacity}
                      roughness={0.9}
                      depthWrite={false}
                    />
                  </mesh>
                );
              }
              return (
                <mesh key={i} position={[bx, -0.055, 0.25]} scale={[1.35, 0.75, 0.4]}>
                  <sphereGeometry args={[0.038, 12, 10]} />
                  <meshStandardMaterial color="#f87171" transparent opacity={0.42} roughness={0.9} />
                </mesh>
              );
            })}

          {/* Rounded Nose */}
          <mesh position={[0, -0.02, 0.3]} scale={[1.2, 0.9, 0.9]} castShadow>
            <sphereGeometry args={[0.036, 16, 14]} />
            {useS3 ? (
              <meshPhysicalMaterial color={NOSE_SKIN} roughness={0.78} sheen={0.14} sheenColor="#fda4af" />
            ) : (
              <meshStandardMaterial color={NOSE_SKIN} roughness={0.82} metalness={0.0} />
            )}
          </mesh>

          {/* Eyes (supports sleepy/tired drooping lids + shockFreeze stillness + smooth S3 skin eyelids) */}
          {!premium && [-0.11, 0.11].map((ex, idx) => {
            const opening = acting?.eyeOpen ?? blink;
            const eyeScaleY = shockFreeze ? 1.04 : tiredEyes ? Math.min(opening, 0.64) : opening;
            const lidClose = Math.max(0, Math.min(1, 1 - eyeScaleY));
            const lidRotX = -0.68 + lidClose * 2.08;
            return (
              <React.Fragment key={idx}>
                <group
                  position={[ex, 0.025, 0.275]}
                  scale={useS3 ? [1, 1, 1] : [1, eyeScaleY, 1]}
                >
                  <mesh>
                    <sphereGeometry args={[0.042, 20, 18]} />
                    <meshStandardMaterial color="#ffffff" roughness={useS3 ? 0.55 : 0.78} metalness={0.0} />
                  </mesh>
                  <mesh position={[eyeGaze[0] * 0.013, eyeGaze[1] * 0.01, 0.018]}>
                    <sphereGeometry args={[shockFreeze ? 0.024 : 0.03, 18, 16]} />
                    <meshStandardMaterial color="#1c1917" roughness={useS3 ? 0.28 : 0.65} metalness={0.0} />
                  </mesh>
                  <mesh position={[0.012 + eyeGaze[0] * 0.013, 0.012 + eyeGaze[1] * 0.01, 0.042]}>
                    <sphereGeometry args={[0.01, 10, 10]} />
                    <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.62} />
                  </mesh>
                  {dewyEyes && (
                    <>
                      {/* Delicate warm glossy lower-rim tear sheen (subtle glistening, no tears flowing) */}
                      <mesh
                        position={[0, -0.021, 0.037]}
                        rotation={[0.25, 0, Math.PI * 1.15]}
                        scale={[1.02, 0.34, 0.25]}
                      >
                        <torusGeometry args={[0.027, 0.0032, 8, 18, Math.PI * 0.7]} />
                        <meshStandardMaterial
                          color="#e0f2fe"
                          emissive="#bae6fd"
                          emissiveIntensity={0.32}
                          transparent
                          opacity={0.36}
                          roughness={0.12}
                        />
                      </mesh>
                      <mesh position={[-0.01 + eyeGaze[0] * 0.01, -0.013 + eyeGaze[1] * 0.008, 0.041]}>
                        <sphereGeometry args={[0.0048, 8, 8]} />
                        <meshStandardMaterial
                          color="#f0f9ff"
                          emissive="#e0f2fe"
                          emissiveIntensity={0.58}
                          transparent
                          opacity={0.68}
                        />
                      </mesh>
                    </>
                  )}
                  {useS3 && !shockFreeze && lidClose > 0.04 && (
                    <mesh rotation={[lidRotX, 0, 0]}>
                      <sphereGeometry args={[0.0445, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.52]} />
                      <meshPhysicalMaterial
                        color={SKIN}
                        roughness={0.8}
                        sheen={0.14}
                        sheenColor="#fda4af"
                      />
                    </mesh>
                  )}
                </group>
                {/* Faint Tired Under-Eye Circles for Late-Night Overtime */}
                {tiredEyes && (
                  <mesh
                    position={[ex, -0.028, 0.28]}
                    rotation={[0.2, 0, Math.PI * 1.05]}
                    scale={[1.1, 0.55, 0.5]}
                  >
                    <torusGeometry args={[0.036, 0.01, 8, 16, Math.PI * 0.9]} />
                    <meshStandardMaterial color="#6d5044" roughness={0.9} transparent opacity={0.55} />
                  </mesh>
                )}
              </React.Fragment>
            );
          })}

          {/* Thick Expressive Horizontal Eyebrows (projected flush onto forehead curve in S3!) */}
          {!premium && [
            {
              x: -0.11,
              y:
                (shockFreeze
                  ? 0.102
                  : cheekyTilt
                    ? 0.104
                    : expression === "curious" || expression === "proud"
                      ? 0.135
                      : expression === "aha" || expression === "shocked"
                        ? 0.145
                        : tiredEyes
                          ? 0.106
                          : 0.115) + browLift,
              rz:
                Math.PI / 2 +
                (shockFreeze
                  ? 0.16
                  : cheekyTilt
                    ? 0.1
                    : expression === "curious"
                      ? -0.18
                      : expression === "sleepy" || expression === "shy" || tiredEyes
                        ? 0.12
                        : -0.06),
              tilt:
                shockFreeze
                  ? -0.16
                  : cheekyTilt
                    ? -0.1
                    : expression === "curious"
                      ? 0.18
                      : expression === "sleepy" || expression === "shy" || tiredEyes
                        ? -0.12
                        : 0.06,
            },
            {
              x: 0.11,
              y:
                (shockFreeze
                  ? 0.102
                  : cheekyTilt
                    ? 0.128
                    : expression === "curious"
                      ? 0.11
                      : expression === "aha" || expression === "shocked" || expression === "proud"
                        ? 0.14
                        : tiredEyes
                          ? 0.106
                          : 0.115) + browLift,
              rz:
                Math.PI / 2 +
                (shockFreeze
                  ? -0.16
                  : cheekyTilt
                    ? -0.18
                    : expression === "curious"
                      ? 0.22
                      : expression === "sleepy" || expression === "shy" || tiredEyes
                        ? -0.12
                        : 0.06),
              tilt:
                shockFreeze
                  ? 0.16
                  : cheekyTilt
                    ? 0.18
                    : expression === "curious"
                      ? -0.22
                      : expression === "sleepy" || expression === "shy" || tiredEyes
                        ? 0.12
                        : -0.06,
            },
          ].map((b, i) => {
            if (useS3) {
              return <IjalBrow key={i} {...b} />;
            }
            return (
              <mesh key={i} position={[b.x, b.y, 0.28]} rotation={[0, 0, b.rz]} castShadow>
                <capsuleGeometry args={[0.018, 0.065, 8, 12]} />
                <meshStandardMaterial color="#2b1d17" roughness={0.86} metalness={0.0} />
              </mesh>
            );
          })}

          {/* Golden-Yellow Round Wire-Frame Glasses (#fbbf24 / satin gold in S3) */}
          <group position={[0, 0.022, 0.3]}>
            {[-0.11, 0.11].map((gx, i) => (
              <React.Fragment key={i}>
                <mesh position={[gx, 0, 0]} castShadow>
                  <torusGeometry args={[0.088, useS3 ? 0.0092 : 0.011, 14, 36]} />
                  <meshStandardMaterial
                    color={useS3 ? GLASSES_GOLD_SATIN : GLASSES_GOLD}
                    roughness={study ? .51 : useS3 ? 0.25 : 0.78}
                    metalness={study ? .43 : premium ? .32 : useS3 ? 0.76 : 0.05}
                  />
                </mesh>
                {useS2 && !glassesReflection && !shockFreeze && (
                  <mesh position={[gx, 0, 0.001]}>
                    <circleGeometry args={[useS3 ? 0.082 : 0.079, 28]} />
                    <meshPhysicalMaterial
                      color="#e0f2fe"
                      transparent
                      opacity={study ? .036 : useS3 ? 0.1 : 0.11}
                      roughness={useS3 ? 0.05 : 0.08}
                      clearcoat={1.0}
                      clearcoatRoughness={useS3 ? 0.04 : 0.1}
                      depthWrite={!useS3}
                    />
                  </mesh>
                )}
                {softPhoneLensGlow && !glassesReflection && !shockFreeze && (
                  <mesh position={[gx, -0.014, 0.002]}>
                    <circleGeometry args={[0.072, 24, Math.PI * 1.08, Math.PI * 0.84]} />
                    <meshStandardMaterial
                      color="#dbeafe"
                      emissive="#bae6fd"
                      emissiveIntensity={0.42}
                      transparent
                      opacity={0.16}
                      roughness={0.15}
                      depthWrite={false}
                    />
                  </mesh>
                )}
                {(glassesReflection || shockFreeze) && (
                  <>
                    <mesh position={[gx, 0, 0.002]}>
                      <circleGeometry args={[0.078, 22]} />
                      <meshStandardMaterial
                        color="#e0f2fe"
                        emissive="#ffffff"
                        emissiveIntensity={0.65}
                        transparent
                        opacity={0.22}
                        roughness={0.2}
                      />
                    </mesh>
                    {/* Crisp Diagonal Screen Highlight Bar Across Lens */}
                    <mesh position={[gx - 0.02, 0.012, 0.004]} rotation={[0, 0, -0.55]}>
                      <planeGeometry args={[0.024, 0.095]} />
                      <meshStandardMaterial
                        color="#ffffff"
                        emissive="#e0f2fe"
                        emissiveIntensity={1.1}
                        transparent
                        opacity={0.58}
                      />
                    </mesh>
                  </>
                )}
              </React.Fragment>
            ))}
            {useS3 ? (
              <>
                <TaperedClayCurve3D
                  points={IJAL_S3_GLASSES_BRIDGE_PTS}
                  radii={IJAL_S3_GLASSES_BRIDGE_R}
                  color={GLASSES_GOLD_SATIN}
                  roughness={0.25}
                  metalness={0.76}
                  tubularSegments={16}
                  radialSegments={10}
                  castShadow={false}
                />
                {temples.map(({ side, points }) => (
                  <TaperedClayCurve3D
                    key={side}
                    points={points}
                    radii={IJAL_S3_TEMPLE_R}
                    color={GLASSES_GOLD_SATIN}
                    roughness={0.25}
                    metalness={0.76}
                    tubularSegments={22}
                    radialSegments={10}
                    castShadow={false}
                  />
                ))}
              </>
            ) : (
              <>
                <mesh position={[0, 0.012, 0]} rotation={[0, 0, Math.PI / 2]}>
                  <cylinderGeometry args={[0.009, 0.009, 0.055, 10]} />
                  <meshStandardMaterial color={GLASSES_GOLD} roughness={0.78} metalness={0.05} />
                </mesh>
                {[-1, 1].map((side) => (
                  <mesh
                    key={side}
                    position={[side * 0.21, 0.005, -0.14]}
                    rotation={[Math.PI / 2, 0, 0]}
                  >
                    <cylinderGeometry args={[0.008, 0.008, 0.28, 10]} />
                    <meshStandardMaterial color={GLASSES_GOLD} roughness={0.78} metalness={0.05} />
                  </mesh>
                ))}
              </>
            )}
          </group>

          {/* 4-Preset Clay Mouth + Amplitude Lip Sync (surface-hugging curved mouth in S3!) */}
          {premium ? <Expression study={study} feel={mood} gaze={eyeGaze} open={acting?.eyeOpen ?? blink} mouth={animatedMouthOpen} brow={browLift} /> : <ClayMouth3D
            preset={mouthPreset ?? (shockFreeze ? "open_talk" : resolvedMouth)}
            mouthOpen={mouthPreset !== undefined ? animatedMouthOpen : shockFreeze ? 0.32 : animatedMouthOpen}
            skinTone={NOSE_SKIN}
            lipColor={useS3 ? SKIN : undefined}
            hugHead={useS3 ? IJAL_HEAD : undefined}
          />}
        </group>
      </group>
    </group>
    </group>
  );
};
