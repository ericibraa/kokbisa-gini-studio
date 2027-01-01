import React, { useEffect, useMemo } from "react";
import { useCurrentFrame } from "remotion";
import * as THREE from "three";
import {
  type ArmJointConfig,
  ClayArm3D,
  ClayLanyardBadge3D,
  type MouthPreset,
  useClayIdleMotion,
} from "../../shared/three/ClayCharacterPrimitives";
import { TaperedClayCurve3D as Curve } from "../../shared/three/ClaySculptHelpers";
import { eyelids, iris } from "../../shared/three/clayEyes";
import {
  IjalCharacter3D,
  type IjalExpression,
  type IjalPose,
  type QnaGestureKind,
} from "../../shared/three/IjalCharacter3D";
import type { Feeling } from "../../shared/three/IjalFinish";
import { SkinnedClayBody } from "../../shared/three/IjalOrganicBody";
import { stance } from "../../shared/three/ijalBlocking";
import { productionCast } from "../../shared/three/productionCast";
import { useKnitFabricBumpTexture } from "../../shared/three/StudioBase3D";

const { sin, cos, PI, sqrt, exp } = Math;
const bell = (x: number) => exp(-x * x);
const { smoothstep, clamp } = THREE.MathUtils;

const PREMIUM_IJAL = productionCast("premium").ijal;

export type IjalHostProps = {
  readonly position?: [number, number, number];
  readonly rotation?: [number, number, number];
  readonly isTalking: boolean;
  readonly mouthOpen: number;
  readonly expression?: IjalExpression;
  readonly feeling?: Feeling;
  readonly holdingPhone?: boolean;
  readonly pose?: IjalPose;
  readonly qnaGesture?: QnaGestureKind;
  readonly browLift?: number;
  readonly headYaw?: number;
  readonly headPitch?: number;
  readonly torsoPitch?: number;
  readonly eyeGaze?: readonly [number, number];
};

/**
 * Host Ijal using approved Premium V2.5 (Two-block hair, fitted hoodie, amber glasses).
 * Keeps natural lighting by eliminating harsh upward phone glare.
 */
export const IjalHostV25: React.FC<IjalHostProps> = ({
  position = [0, 0.0, 0.08],
  rotation = [0, -0.08, 0],
  isTalking,
  mouthOpen,
  expression = "curious",
  feeling,
  holdingPhone = false,
  pose,
  qnaGesture = "explain",
  browLift = 0.012,
  headYaw = 0,
  headPitch = 0,
  torsoPitch = 0,
  eyeGaze = [0.02, 0.03],
}) => {
  const resolvedPose: IjalPose =
    pose ?? (holdingPhone ? "sitting_holding_phone" : "sitting_qna_talk");

  return (
    <IjalCharacter3D
      {...PREMIUM_IJAL}
      outfit="casual"
      position={position}
      rotation={rotation}
      pose={resolvedPose}
      qnaGesture={qnaGesture}
      sitProgress={1}
      plantFeet
      phoneScreenLit={holdingPhone}
      phoneGlowScale={holdingPhone ? 0.045 : 0}
      softPhoneLensGlow={holdingPhone}
      expression={expression}
      feeling={feeling}
      isTalking={isTalking}
      mouthPreset={isTalking ? "open_talk" : "smile"}
      mouthOpen={mouthOpen}
      browLift={browLift}
      headYaw={headYaw}
      headPitch={headPitch}
      torsoPitch={torsoPitch}
      eyeGaze={eyeGaze}
      showLanyard={false}
    />
  );
};

export type SamaranRole = "ardi" | "pengganti1" | "pengganti2" | "pekerjaA" | "pekerjaB";

export type WorkerPose =
  | "standing_clipboard"
  | "carrying_box"
  | "scanning_rack"
  | "working_desk"
  | "exhausted_desk"
  | "walking_out"
  | "new_office_smile";

export type WorkerExpression = "focused" | "relieved" | "annoyed" | "tired" | "happy" | "neutral";

export type WorkerFeeling = {
  readonly focus?: number;
  readonly smile?: number;
  readonly tired?: number;
  readonly annoyed?: number;
  readonly surprise?: number;
};

type RoleConfig = {
  readonly garment: "overshirt" | "dressShirt";
  readonly shirt: string;
  readonly collar: string;
  readonly collarLight: string;
  readonly innerTee: string;
  readonly pants: string;
  readonly shoe: string;
  readonly toe: string;
  readonly sole: string;
  readonly skin: string;
  readonly blush: string;
  readonly nose: string;
  readonly hairDark: string;
  readonly hairWarm: string;
  readonly hairStyle: "textured_crop" | "curly" | "buzz" | "center_part" | "bob";
  readonly hasGlasses?: boolean;
  readonly glassesColor?: string;
  readonly lanyardColor: string;
  readonly headScale: [number, number, number];
};

const ROLE_CONFIGS: Record<SamaranRole, RoleConfig> = {
  ardi: {
    // Ardi: unique anonymized warehouse admin — slate workwear overshirt, warm tan clay skin,
    // textured short modern crop (distinct from Raka's swept crest, Dimas's wave, and Ijal's two-block).
    garment: "overshirt",
    shirt: "#4e677e",
    collar: "#3b5063",
    collarLight: "#5c7791",
    innerTee: "#ebe4d6",
    pants: "#27313d",
    shoe: "#37414f",
    toe: "#e8e2d5",
    sole: "#d5cfc2",
    skin: "#d7a176",
    blush: "#e57d67",
    nose: "#c58d62",
    hairDark: "#1f1916",
    hairWarm: "#4f3a2c",
    hairStyle: "textured_crop",
    lanyardColor: "#0f766e",
    headScale: [1.09, 0.955, 1.01],
  },
  pengganti1: {
    garment: "overshirt",
    shirt: "#526955",
    collar: "#3f5342",
    collarLight: "#647f67",
    innerTee: "#f2ece1",
    pants: "#2c322f",
    shoe: "#3a403d",
    toe: "#ebe6dc",
    sole: "#d6d1c7",
    skin: "#d39c72",
    blush: "#e07b66",
    nose: "#bf885e",
    hairDark: "#1b1715",
    hairWarm: "#3b2e26",
    hairStyle: "curly",
    hasGlasses: true,
    glassesColor: "#334155",
    lanyardColor: "#475569",
    headScale: [1.07, 0.96, 1.0],
  },
  pengganti2: {
    garment: "dressShirt",
    shirt: "#364b68",
    collar: "#2a3b52",
    collarLight: "#465f82",
    innerTee: "#f1ece2",
    pants: "#232a34",
    shoe: "#2e3642",
    toe: "#ece7dd",
    sole: "#d3cec3",
    skin: "#cc946a",
    blush: "#dc7965",
    nose: "#b77f56",
    hairDark: "#1e1a18",
    hairWarm: "#3d332d",
    hairStyle: "buzz",
    lanyardColor: "#475569",
    headScale: [1.11, 0.945, 1.0],
  },
  pekerjaA: {
    garment: "dressShirt",
    shirt: "#49697d",
    collar: "#385263",
    collarLight: "#5b7e94",
    innerTee: "#f3ede2",
    pants: "#263039",
    shoe: "#36404a",
    toe: "#eee8dc",
    sole: "#d7d2c6",
    skin: "#d9a47b",
    blush: "#e4806b",
    nose: "#c58f67",
    hairDark: "#221b18",
    hairWarm: "#48372e",
    hairStyle: "center_part",
    lanyardColor: "#0284c7",
    headScale: [1.08, 0.96, 1.0],
  },
  pekerjaB: {
    garment: "overshirt",
    shirt: "#7e6b57",
    collar: "#635342",
    collarLight: "#927d67",
    innerTee: "#f5efe4",
    pants: "#2d2824",
    shoe: "#3f3833",
    toe: "#efe9dd",
    sole: "#dad4c8",
    skin: "#dead84",
    blush: "#ea8672",
    nose: "#ca976f",
    hairDark: "#211916",
    hairWarm: "#4a372c",
    hairStyle: "bob",
    hasGlasses: true,
    glassesColor: "#57534e",
    lanyardColor: "#0f766e",
    headScale: [1.06, 0.97, 0.99],
  },
};

export type WarehouseWorkerProps = {
  readonly role: SamaranRole;
  readonly position?: [number, number, number];
  readonly rotation?: [number, number, number];
  readonly pose?: WorkerPose;
  readonly expression?: WorkerExpression;
  readonly feeling?: WorkerFeeling;
  readonly eyeGaze?: readonly [number, number];
  readonly mouthOpen?: number;
  readonly isTalking?: boolean;
  readonly showLanyard?: boolean;
  readonly walkPhase?: number;
  readonly walkVelocity?: number;
  readonly headYaw?: number;
  readonly headPitch?: number;
  readonly headRoll?: number;
  readonly torsoPitch?: number;
  readonly sitProgress?: number;
  readonly scale?: number;
};

/**
 * Workwear overshirt / collared shirt trim built with TaperedClayCurve3D to sit cleanly
 * over the Premium V2.5 SkinnedClayBody (distinct utility workwear look for SW03 cast).
 */
const WorkwearTrim: React.FC<{ readonly cfg: RoleConfig }> = ({ cfg }) => (
  <group>
    {/* Inner matte crew tee tucked cleanly inside open collar */}
    <mesh position={[0, 0.445, 0.116]} rotation={[-0.3, 0, 0]} scale={[0.056, 0.072, 0.022]} castShadow>
      <sphereGeometry args={[1, 26, 18]} />
      <meshStandardMaterial color={cfg.innerTee} roughness={0.9} />
    </mesh>
    {/* Sculpted workwear collar lapels */}
    {[-1, 1].map((s) => (
      <group key={s}>
        <Curve
          points={[
            [s * 0.005, 0.352, 0.178],
            [s * 0.048, 0.422, 0.165],
            [s * 0.084, 0.478, 0.108],
            [s * 0.104, 0.502, 0.034],
            [s * 0.08, 0.498, -0.068],
          ]}
          radii={[0.005, 0.023, 0.034, 0.03, 0.017]}
          color={cfg.collar}
          flattenZ={0.54}
        />
        <Curve
          points={[
            [s * 0.095, 0.395, 0.155],
            [s * 0.091, 0.435, 0.148],
            [s * 0.084, 0.478, 0.118],
            [s * 0.101, 0.491, 0.054],
          ]}
          radii={[0.005, 0.034, 0.041, 0.022]}
          color={cfg.collarLight}
          flattenZ={0.48}
        />
      </group>
    ))}
    {/* Front button placket */}
    <Curve
      points={[
        [0, -0.022, 0.173],
        [0, 0.045, 0.174],
        [0, 0.19, 0.174],
        [0, 0.3, 0.181],
        [0, 0.358, 0.176],
      ]}
      radii={[0.008, 0.012, 0.012, 0.013, 0.009]}
      color={cfg.collar}
      flattenZ={0.44}
    />
    {[0.04, 0.13, 0.22, 0.31].map((y) => (
      <mesh key={y} position={[0, y, y > 0.25 ? 0.187 : 0.181]} scale={[1, 1, 0.55]} castShadow>
        <sphereGeometry args={[0.0078, 12, 8]} />
        <meshStandardMaterial color="#d2c3a3" roughness={0.72} />
      </mesh>
    ))}
    {/* Left & right utility chest pocket flap lines + tucked pen on Ardi */}
    {[-1, 1].map((s) => (
      <Curve
        key={`pocket-${s}`}
        points={[
          [s * 0.072, 0.314, 0.171],
          [s * 0.116, 0.316, 0.156],
          [s * 0.16, 0.321, 0.133],
        ]}
        radii={[0.004, 0.0085, 0.004]}
        color={cfg.collar}
      />
    ))}
    {cfg.garment === "overshirt" ? (
      /* Tucked warehouse marker pen clipped into chest pocket */
      <group position={[0.105, 0.345, 0.166]} rotation={[0.08, 0, -0.06]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.007, 0.007, 0.065, 10]} />
          <meshStandardMaterial color="#1e293b" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.025, 0.005]}>
          <boxGeometry args={[0.005, 0.026, 0.005]} />
          <meshStandardMaterial color="#eab308" roughness={0.45} />
        </mesh>
      </group>
    ) : null}
  </group>
);

/**
 * Vertex-colored Premium clay cranium with natural linear-space cheek blush.
 */
const WorkerClayHeadShell: React.FC<{ readonly cfg: RoleConfig }> = ({ cfg }) => {
  const geo = useMemo(() => {
    const g = new THREE.SphereGeometry(0.298, 64, 48);
    const p = g.attributes.position;
    const colors: number[] = [];
    const base = new THREE.Color(cfg.skin);
    const warm = new THREE.Color(cfg.blush);
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i);
      const y = p.getY(i);
      const z = p.getZ(i);
      const blush =
        z > 0
          ? exp(-(((Math.abs(x) - 0.152) / 0.075) ** 2 + ((y + 0.068) / 0.05) ** 2))
          : 0;
      p.setZ(i, z + 0.008 * blush);
      colors.push(...base.clone().lerp(warm, 0.34 * blush).toArray());
    }
    g.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    g.computeVertexNormals();
    return g;
  }, [cfg.skin, cfg.blush]);

  useEffect(() => () => geo.dispose(), [geo]);

  return (
    <mesh geometry={geo} scale={cfg.headScale} castShadow receiveShadow>
      <meshStandardMaterial vertexColors roughness={0.84} />
    </mesh>
  );
};

/**
 * High-resolution procedural sculpted clay hair mesh — unique silhouettes per SW03 role.
 * Ardi's `textured_crop` is a short, textured forward-cropped fringe with crisp tapered sides,
 * visually distinct from Ijal (two-block), Raka (swept crest), Dimas (off-center wave), and Lole.
 */
const WorkerSculptedHair: React.FC<{ readonly cfg: RoleConfig }> = ({ cfg }) => {
  const cap = useMemo(() => {
    const g = new THREE.SphereGeometry(1, 160, 52, 0, 2 * PI, 0, PI / 2);
    const p = g.attributes.position;
    const colors: number[] = [];
    const dark = new THREE.Color(cfg.hairDark);
    const warm = new THREE.Color(cfg.hairWarm);
    const [sx, sy, sz] = cfg.headScale;
    const rx = 0.298 * sx;
    const ry = 0.298 * sy;
    const rz = 0.298 * sz;

    for (let i = 0; i < p.count; i++) {
      const t = (Math.acos(clamp(p.getY(i), -1, 1)) * 2) / PI;
      const phi = Math.atan2(p.getX(i), p.getZ(i));
      const x = sin(phi);
      const z = cos(phi);
      const front = smoothstep(z, 0.05, 0.92);
      const rim = smoothstep(t, 0.89, 1);

      let edge = 1.54 + 0.34 * Math.max(-z, 0) - front * 0.56;
      let d = 0.022;
      let highlight = 0.16;

      if (cfg.hairStyle === "textured_crop") {
        // Ardi: short modern textured crop — choppy micro-fringe across forehead, tidy tapered sides
        const fringeTeeth =
          0.038 * cos(7 * phi + 0.4) + 0.024 * sin(11 * phi - 0.8) + 0.016 * bell((phi - 0.12) / 0.42);
        edge = 1.54 + 0.34 * Math.max(-z, 0) - front * (0.48 - fringeTeeth);
        const crownVolume = 0.038 * (1 - t) ** 1.55 + 0.026 * bell((t - 0.5) / 0.34) * front;
        const sideTaper = -0.014 * bell((Math.abs(phi) - 1.48) / 0.38) * smoothstep(t, 0.42, 0.92);
        const strands =
          (0.0062 * cos(14 * phi + 2.6 * t) + 0.0034 * sin(25 * phi - 3.2 * t)) *
          smoothstep(t, 0.06, 0.42);
        d = (0.025 + crownVolume + sideTaper + strands) * (1 - rim) - 0.034 * rim;
        highlight = clamp(0.22 + 0.28 * (1 - t) + strands * 42 - 0.14 * rim, 0, 0.72);
      } else if (cfg.hairStyle === "curly") {
        edge = 1.6 + 0.3 * Math.max(-z, 0) - front * (0.46 + 0.05 * cos(9 * phi));
        const puffs =
          (0.019 * (0.5 + 0.5 * sin(10 * phi + 4 * t) * cos(8 * t - 3 * phi)) +
            0.012 * bell((t - 0.48) / 0.38)) *
          smoothstep(t, 0.06, 0.35);
        d = (0.032 + 0.022 * (1 - t) + puffs) * (1 - rim) - 0.035 * rim;
        highlight = clamp(0.14 + puffs * 12 - 0.12 * rim, 0, 0.55);
      } else if (cfg.hairStyle === "buzz") {
        edge = 1.48 + 0.32 * Math.max(-z, 0) - front * 0.56;
        const grain = 0.0022 * cos(32 * phi + 18 * t);
        d = (0.014 + 0.008 * (1 - t) + grain) * (1 - rim) - 0.028 * rim;
        highlight = clamp(0.12 + 0.18 * (1 - t) - 0.1 * rim, 0, 0.42);
      } else if (cfg.hairStyle === "bob") {
        edge = 1.92 + 0.14 * Math.max(-z, 0) - front * (0.76 + 0.08 * bell(phi / 0.22));
        const smoothWave = 0.005 * cos(9 * phi + 1.5 * t) * smoothstep(t, 0.2, 0.6);
        d = (0.03 + 0.022 * (1 - t) + smoothWave) * (1 - rim) - 0.032 * rim;
        highlight = clamp(0.18 + 0.22 * (1 - t) - 0.12 * rim, 0, 0.6);
      } else {
        // center_part
        const part = bell(phi / 0.12) * front;
        edge = 1.62 + 0.28 * Math.max(-z, 0) - front * (0.5 + 0.09 * part);
        const curtain = 0.028 * bell((Math.abs(phi) - 0.58) / 0.42) * front * bell((t - 0.56) / 0.34);
        const strands = 0.0034 * cos(14 * phi + 2 * t) * smoothstep(t, 0.05, 0.4);
        d = (0.026 + 0.024 * (1 - t) + curtain - 0.016 * part + strands) * (1 - rim) - 0.035 * rim;
        highlight = clamp(0.17 + 0.2 * curtain * 12 - 0.15 * part - 0.12 * rim, 0, 0.62);
      }

      const a = t * edge;
      const forwardShift = cfg.hairStyle === "textured_crop" ? 0.01 * bell((t - 0.65) / 0.3) * front : 0;
      p.setXYZ(
        i,
        (rx + d) * sin(a) * x,
        (ry + d) * cos(a) + 0.01,
        (rz + d) * sin(a) * z - 0.004 + forwardShift,
      );
      colors.push(...dark.clone().lerp(warm, highlight).toArray());
    }

    g.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    g.computeVertexNormals();
    return g;
  }, [cfg]);

  useEffect(() => () => cap.dispose(), [cap]);

  return (
    <mesh geometry={cap} castShadow receiveShadow>
      <meshStandardMaterial vertexColors roughness={0.84} />
    </mesh>
  );
};

/**
 * Expressive V2.5 clay eyes (iris + dynamic eyelids), tapered curved brows, and
 * vertex-colored lip-sync mouth with teeth & tongue.
 */
const WorkerPremiumFace: React.FC<{
  readonly cfg: RoleConfig;
  readonly expression: WorkerExpression;
  readonly feeling?: WorkerFeeling;
  readonly blink: number;
  readonly gaze: readonly [number, number];
  readonly speech: number;
  readonly preset: MouthPreset;
}> = ({ cfg, expression, feeling = {}, blink, gaze, speech, preset }) => {
  const [sx, sy, sz] = cfg.headScale;
  const rx = 0.298 * sx;
  const ry = 0.298 * sy;
  const rz = 0.298 * sz;

  const surfaceZ = (x: number, y: number) =>
    rz * sqrt(Math.max(0.02, 1 - (x / rx) ** 2 - (y / ry) ** 2));

  const annoyed = feeling.annoyed ?? Number(expression === "annoyed");
  const tired = feeling.tired ?? Number(expression === "tired");
  const focus = feeling.focus ?? Number(expression === "focused");
  const smile =
    feeling.smile ??
    (expression === "happy"
      ? 0.85
      : expression === "relieved"
        ? 0.58
        : preset === "smile"
          ? 0.42
          : 0);
  const surprise = feeling.surprise ?? 0;

  const open = clamp(blink, 0, 1) * (1 - 0.34 * tired - 0.14 * annoyed - 0.08 * focus);
  const ball = useMemo(iris, []);
  const lids = useMemo(
    () =>
      [-1, 1].map((s) =>
        eyelids(
          open,
          s,
          smile * 0.72,
          tired * 0.48 + annoyed * 0.22,
          surprise * 0.65,
          0.26 - 0.1 * focus,
          cfg.skin,
        ),
      ),
    [open, smile, tired, annoyed, surprise, focus, cfg.skin],
  );
  useEffect(() => () => ball.dispose(), [ball]);
  useEffect(() => () => lids.forEach((g) => g.dispose()), [lids]);

  const lip = useMemo(() => {
    const g = new THREE.PlaneGeometry(2, 2, 40, 24);
    const p = g.attributes.position;
    const colors: number[] = [];
    const inside = new THREE.Color("#56231b");
    const teeth = new THREE.Color("#fff1d6");
    const tongue = new THREE.Color("#d6735c");
    const round = preset === "shock_o";

    for (let i = 0; i < p.count; i++) {
      const u = p.getX(i);
      const v = p.getY(i);
      const x = u * (round ? 0.029 : 0.046 + 0.014 * smile - 0.005 * (annoyed + tired));
      const corners = (0.001 + 0.024 * smile - 0.014 * annoyed - 0.01 * tired) * u * u;
      const y =
        -0.105 +
        corners +
        v *
          (0.0056 + 0.03 * speech + (round ? 0.012 : 0)) *
          sqrt(Math.max(0, 1 - u * u));
      p.setXYZ(i, x, y, surfaceZ(x, y) + 0.0045);

      const c = inside.clone();
      if (v > 0.52 + 0.34 * u * u && v < 0.97) {
        c.lerp(teeth, smoothstep(speech, 0.17, 0.55));
      }
      if (v < -0.52 - 0.49 * u * u) {
        c.lerp(tongue, smoothstep(speech, 0.22, 0.72));
      }
      colors.push(...c.toArray());
    }
    g.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    g.computeVertexNormals();
    return g;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [speech, preset, smile, annoyed, tired, rx, ry, rz]);

  useEffect(() => () => lip.dispose(), [lip]);

  return (
    <group>
      {/* Sculpted clay eyes + dynamic eyelids + surface-hugging brows */}
      {[-1, 1].map((side, i) => (
        <group key={side}>
          <group
            position={[side * 0.104, 0.026, rz * 0.922 - 0.008 * (1 - open)]}
            rotation={[0, side * 0.25, 0]}
            scale={[0.043, 0.038, 0.026]}
          >
            <mesh geometry={ball} rotation={[-0.42 * gaze[1], 0.46 * gaze[0] - side * 0.18, 0]}>
              <meshStandardMaterial vertexColors roughness={0.82} />
            </mesh>
            <mesh geometry={lids[i]}>
              <meshStandardMaterial vertexColors roughness={0.9} />
            </mesh>
          </group>
          <Curve
            points={[-1, -0.55, 0, 0.6, 1].map((u) => {
              const x = side * (0.104 + 0.052 * u);
              const y =
                0.105 +
                0.009 * (1 - u * u) -
                0.003 * u +
                0.006 * smile +
                0.016 * surprise +
                (-0.014 * u - 0.008) * annoyed +
                (0.014 * u - 0.008) * tired +
                (-0.006 * u - 0.004) * focus;
              return [x, y, surfaceZ(x, y) + 0.006] as [number, number, number];
            })}
            radii={[0.009, 0.0145, 0.0145, 0.011, 0.0045]}
            color={cfg.hairDark}
            flattenZ={0.68}
          />
        </group>
      ))}

      {/* Subtle warm sculpted clay nose */}
      <mesh position={[0, -0.022, rz * 0.995]} scale={[0.028, 0.024, 0.022]} castShadow>
        <sphereGeometry args={[1, 18, 14]} />
        <meshStandardMaterial color={cfg.nose} roughness={0.84} />
      </mesh>

      {/* Lip-synced clay mouth */}
      <mesh geometry={lip}>
        <meshStandardMaterial vertexColors roughness={0.86} />
      </mesh>

      {/* Optional modern slim metal glasses for roles that wear them */}
      {cfg.hasGlasses ? (
        <group position={[0, 0.026, rz * 1.03]}>
          {[-0.104, 0.104].map((gx, idx) => (
            <mesh key={idx} position={[gx, 0, 0]} castShadow>
              <torusGeometry args={[0.06, 0.0065, 10, 28]} />
              <meshStandardMaterial
                color={cfg.glassesColor ?? "#334155"}
                metalness={0.45}
                roughness={0.34}
              />
            </mesh>
          ))}
          <mesh position={[0, 0.008, 0.002]}>
            <boxGeometry args={[0.088, 0.007, 0.007]} />
            <meshStandardMaterial
              color={cfg.glassesColor ?? "#334155"}
              metalness={0.45}
              roughness={0.34}
            />
          </mesh>
        </group>
      ) : null}
    </group>
  );
};

/**
 * Realistic corrugated cardboard box prop held cleanly between both sculpted hands.
 */
const HeldCorrugatedBoxProp: React.FC = () => (
  <group position={[0, 0.285, 0.345]} rotation={[0.03, 0, 0]}>
    {/* Main corrugated carton */}
    <mesh castShadow receiveShadow>
      <boxGeometry args={[0.38, 0.26, 0.29]} />
      <meshStandardMaterial color="#b98a56" roughness={0.88} />
    </mesh>
    {/* Subtle top flap seam shadow + kraft packing tape */}
    <mesh position={[0, 0.132, 0]} castShadow>
      <boxGeometry args={[0.384, 0.005, 0.056]} />
      <meshStandardMaterial color="#d4b584" roughness={0.62} />
    </mesh>
    {/* Side vertical tape tails */}
    {[-0.192, 0.192].map((sx, idx) => (
      <mesh key={idx} position={[sx, 0.095, 0]}>
        <boxGeometry args={[0.004, 0.075, 0.056]} />
        <meshStandardMaterial color="#d4b584" roughness={0.62} />
      </mesh>
    ))}
    {/* Side recessed carry handle slots */}
    {[-0.191, 0.191].map((sx, idx) => (
      <mesh key={`slot-${idx}`} position={[sx, 0.02, 0]}>
        <boxGeometry args={[0.004, 0.028, 0.088]} />
        <meshStandardMaterial color="#6e4d2c" roughness={0.92} />
      </mesh>
    ))}
    {/* Generic shipping/stock label (no real brand or numbers) */}
    <mesh position={[0.095, 0.032, 0.147]}>
      <boxGeometry args={[0.105, 0.068, 0.003]} />
      <meshStandardMaterial color="#f5f0e6" roughness={0.78} />
    </mesh>
    <mesh position={[0.095, 0.046, 0.149]}>
      <boxGeometry args={[0.082, 0.012, 0.002]} />
      <meshStandardMaterial color="#dc2626" roughness={0.65} />
    </mesh>
    <mesh position={[0.085, 0.02, 0.149]}>
      <boxGeometry args={[0.066, 0.008, 0.002]} />
      <meshStandardMaterial color="#334155" roughness={0.7} />
    </mesh>
    <mesh position={[0.095, 0.006, 0.149]}>
      <boxGeometry args={[0.082, 0.008, 0.002]} />
      <meshStandardMaterial color="#64748b" roughness={0.7} />
    </mesh>
  </group>
);

/**
 * Wooden warehouse stock clipboard attached directly to the sculpted left hand.
 */
const HeldClipboardProp: React.FC = () => (
  <group position={[0.035, -0.228, 0.065]} rotation={[0.42, 0.24, -0.18]}>
    <mesh castShadow receiveShadow>
      <boxGeometry args={[0.21, 0.28, 0.016]} />
      <meshStandardMaterial color="#875a36" roughness={0.82} />
    </mesh>
    {/* Cream stock checklist sheet */}
    <mesh position={[0, -0.008, 0.01]} receiveShadow>
      <boxGeometry args={[0.175, 0.232, 0.004]} />
      <meshStandardMaterial color="#f7f2e8" roughness={0.78} />
    </mesh>
    {/* Printed checklist bars (abstract, no sensitive data) */}
    {[0.065, 0.032, -0.002, -0.036, -0.07].map((ly, idx) => (
      <group key={idx} position={[0, ly, 0.013]}>
        <mesh position={[-0.056, 0, 0]}>
          <boxGeometry args={[0.016, 0.016, 0.002]} />
          <meshStandardMaterial color={idx < 2 ? "#22c55e" : "#ef4444"} roughness={0.6} />
        </mesh>
        <mesh position={[0.012, 0, 0]}>
          <boxGeometry args={[0.098, 0.008, 0.002]} />
          <meshStandardMaterial color="#64748b" roughness={0.7} />
        </mesh>
      </group>
    ))}
    {/* Brushed metal spring clip */}
    <mesh position={[0, 0.124, 0.014]} castShadow>
      <boxGeometry args={[0.076, 0.026, 0.014]} />
      <meshStandardMaterial color="#94a3b8" metalness={0.55} roughness={0.38} />
    </mesh>
  </group>
);

/**
 * Slim warehouse marker pen gripped cleanly in the right hand while checking stock.
 */
const HeldPenProp: React.FC = () => (
  <group position={[-0.018, -0.228, 0.035]} rotation={[1.05, -0.25, 0.32]}>
    <mesh castShadow>
      <cylinderGeometry args={[0.008, 0.006, 0.135, 12]} />
      <meshStandardMaterial color="#1e293b" roughness={0.48} />
    </mesh>
    <mesh position={[0, -0.072, 0]}>
      <coneGeometry args={[0.006, 0.018, 10]} />
      <meshStandardMaterial color="#cbd5e1" roughness={0.4} />
    </mesh>
  </group>
);

/**
 * Handheld barcode scanner attached to right hand for scanning_rack pose.
 */
const HeldScannerProp: React.FC = () => (
  <group position={[0, -0.228, 0.045]} rotation={[0.06, 0.08, 0]}>
    <mesh castShadow>
      <boxGeometry args={[0.044, 0.115, 0.048]} />
      <meshStandardMaterial color="#1e293b" roughness={0.48} />
    </mesh>
    <mesh position={[0, 0.05, 0.048]} rotation={[0.06, 0, 0]} castShadow>
      <boxGeometry args={[0.056, 0.044, 0.098]} />
      <meshStandardMaterial color="#334155" roughness={0.42} />
    </mesh>
    {/* Yellow industrial bumper trim on scanner head */}
    <mesh position={[0, 0.052, 0.094]}>
      <boxGeometry args={[0.06, 0.048, 0.014]} />
      <meshStandardMaterial color="#eab308" roughness={0.5} />
    </mesh>
    {/* Crisp red scan beam reaching directly onto rack carton */}
    <mesh position={[0, 0.05, 0.31]}>
      <boxGeometry args={[0.012, 0.008, 0.42]} />
      <meshStandardMaterial
        color="#ef4444"
        emissive="#ef4444"
        emissiveIntensity={2.0}
        transparent
        opacity={0.76}
      />
    </mesh>
  </group>
);

/**
 * Commuter work bag gripped cleanly by right hand when walking out.
 */
const HeldWorkBagProp: React.FC = () => (
  <group position={[0.025, -0.355, 0.02]}>
    <mesh castShadow receiveShadow>
      <boxGeometry args={[0.14, 0.25, 0.32]} />
      <meshStandardMaterial color="#27313d" roughness={0.8} />
    </mesh>
    <mesh position={[0, 0.14, 0]} castShadow>
      <torusGeometry args={[0.052, 0.012, 8, 16, PI]} />
      <meshStandardMaterial color="#171d24" roughness={0.76} />
    </mesh>
  </group>
);

/**
 * Premium V2.5 anonymized warehouse character built on SkinnedClayBody + clayEyes +
 * sculpted clay head/hair/hands — zero primitive-capsule regression.
 */
export const WarehouseWorker3D: React.FC<WarehouseWorkerProps> = ({
  role,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  pose = "standing_clipboard",
  expression = "focused",
  feeling,
  eyeGaze = [0, 0.02],
  mouthOpen = 0,
  isTalking = false,
  showLanyard = true,
  walkPhase = 0,
  walkVelocity = 0,
  headYaw = 0,
  headPitch = 0,
  headRoll = 0,
  torsoPitch: torsoPitchOverride,
  sitProgress,
  scale = 1,
}) => {
  const frame = useCurrentFrame();
  const cfg = ROLE_CONFIGS[role];
  const knit = useKnitFabricBumpTexture(6, 5);

  const seed = role === "ardi" ? 7 : role === "pengganti1" ? 13 : role === "pengganti2" ? 19 : 29;
  const { breathY, torsoIdlePitch, headTiltIdleZ, headTalkNod, blink } = useClayIdleMotion(
    seed,
    isTalking,
    expression === "tired",
    true,
  );

  const isSittingPose =
    pose === "working_desk" || pose === "exhausted_desk" || pose === "new_office_smile";
  const sitAmt = clamp(sitProgress ?? Number(isSittingPose), 0, 1);
  const feet = stance(sitAmt, 0);
  const torsoY = breathY + 0.52;

  const baseTorsoPitch =
    torsoPitchOverride ??
    (pose === "exhausted_desk"
      ? 0.2
      : pose === "working_desk"
        ? 0.07
        : pose === "carrying_box"
          ? -0.04
          : 0.02);
  const torsoRotation: [number, number, number] = [baseTorsoPitch + torsoIdlePitch, 0, 0];

  // Tuned FK arm joint configurations so sculpted 4-finger hands physically contact props
  let leftArm: ArmJointConfig = {
    shoulder: [0.06, 0, 0.14],
    elbowPitch: -0.22,
    handOpen: 0.4,
  };
  let rightArm: ArmJointConfig = {
    shoulder: [0.06, 0, -0.14],
    elbowPitch: -0.22,
    handOpen: 0.4,
  };

  if (pose === "carrying_box") {
    const stepBob = Math.sin(walkPhase * 2) * 0.015;
    leftArm = {
      shoulder: [-0.46 + stepBob, 0.12, 0.14],
      elbowPitch: -1.16,
      elbowYaw: 0.22,
      handOpen: 0.25,
    };
    rightArm = {
      shoulder: [-0.46 + stepBob, -0.12, -0.14],
      elbowPitch: -1.16,
      elbowYaw: -0.22,
      handOpen: 0.25,
    };
  } else if (pose === "standing_clipboard") {
    const penMotion = Math.sin(frame * 0.15) * 0.055;
    leftArm = {
      shoulder: [-0.34, 0.16, 0.1],
      elbowPitch: -1.18,
      elbowYaw: 0.34,
      handOpen: 0.18,
    };
    rightArm = {
      shoulder: [-0.42 + penMotion, -0.22, -0.12],
      elbowPitch: -1.16 - penMotion * 0.6,
      elbowYaw: -0.36,
      handOpen: 0.15,
    };
  } else if (pose === "scanning_rack") {
    const scanSweep = Math.sin(frame * 0.16) * 0.11;
    leftArm = {
      shoulder: [-0.34, 0.18, 0.1],
      elbowPitch: -1.14,
      elbowYaw: 0.34,
      handOpen: 0.2,
    };
    rightArm = {
      shoulder: [-0.84 + scanSweep, -0.14, -0.08],
      elbowPitch: -0.54,
      elbowYaw: -0.12,
      handOpen: 0.15,
    };
  } else if (pose === "working_desk") {
    const typeWave = Math.sin(frame * 0.42) * 0.055;
    leftArm = {
      shoulder: [-0.38 + typeWave, 0.12, 0.1],
      elbowPitch: -1.16,
      elbowYaw: 0.22,
      handOpen: 0.42,
    };
    rightArm = {
      shoulder: [-0.38 - typeWave, -0.12, -0.1],
      elbowPitch: -1.16,
      elbowYaw: -0.22,
      handOpen: 0.42,
    };
  } else if (pose === "exhausted_desk") {
    const slowSigh = Math.sin(frame * 0.06) * 0.02;
    leftArm = {
      shoulder: [-0.32 + slowSigh, 0.14, 0.14],
      elbowPitch: -1.04,
      elbowYaw: 0.24,
      handOpen: 0.65,
    };
    rightArm = {
      shoulder: [-0.32 + slowSigh, -0.14, -0.14],
      elbowPitch: -1.04,
      elbowYaw: -0.24,
      handOpen: 0.65,
    };
  } else if (pose === "new_office_smile") {
    const gentleRest = Math.sin(frame * 0.11) * 0.03;
    leftArm = {
      shoulder: [-0.3 + gentleRest, 0.14, 0.12],
      elbowPitch: -1.08,
      elbowYaw: 0.2,
      handOpen: 0.48,
    };
    rightArm = {
      shoulder: [-0.3 - gentleRest, -0.14, -0.12],
      elbowPitch: -1.08,
      elbowYaw: -0.2,
      handOpen: 0.48,
    };
  } else if (pose === "walking_out") {
    const swing = Math.sin(walkPhase) * 0.42;
    leftArm = {
      shoulder: [swing * 0.6, 0, 0.12],
      elbowPitch: -0.26,
      handOpen: 0.45,
    };
    rightArm = {
      shoulder: [-0.14, 0, -0.14],
      elbowPitch: -0.22,
      handOpen: 0.15,
    };
  }

  const resolvedMouth: MouthPreset = isTalking
    ? "open_talk"
    : expression === "happy" || expression === "relieved"
      ? "smile"
      : "neutral";
  const speechAmount = isTalking ? clamp(Math.max(0.16, mouthOpen), 0, 1) : 0;

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <group position={feet.root}>
        {/* Premium V2.5 SkinnedClayBody GLB foundation */}
        <SkinnedClayBody
          overshirt={cfg.garment === "overshirt"}
          dressShirt={cfg.garment === "dressShirt"}
          knit={knit}
          torsoY={torsoY}
          torsoRotation={torsoRotation}
          left={leftArm}
          right={rightArm}
          sit={sitAmt}
          blended={sitProgress !== undefined}
          planted={feet}
          phase={walkPhase}
          velocity={walkVelocity}
          levelStride
          sweater={cfg.shirt}
          pants={cfg.pants}
          shoe={cfg.shoe}
          toe={cfg.toe}
          cream={cfg.sole}
        />

        {/* Upper body attachments: collar trim, lanyard, neck, sculpted hands & props, Premium head */}
        <group position={[0, torsoY, 0]} rotation={torsoRotation}>
          <WorkwearTrim cfg={cfg} />

          {showLanyard ? (
            <ClayLanyardBadge3D strapColor={cfg.lanyardColor} badgeZ={0.194} />
          ) : null}

          {/* Neck */}
          <mesh position={[0, 0.515, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.072, 0.082, 0.105, 18]} />
            <meshStandardMaterial color={cfg.skin} roughness={0.82} />
          </mesh>

          {/* Left Sculpted 4-Finger Hand + Clipboard attachment */}
          <ClayArm3D
            side={-1}
            shoulderX={0.218}
            attachmentsOnly
            sculpted
            config={leftArm}
            upperColor={cfg.shirt}
            cuffColor={cfg.collarLight}
            skinColor={cfg.skin}
            prop={
              pose === "standing_clipboard" || pose === "scanning_rack" ? (
                <HeldClipboardProp />
              ) : undefined
            }
          />

          {/* Right Sculpted 4-Finger Hand + Pen / Scanner / Bag attachment */}
          <ClayArm3D
            side={1}
            shoulderX={0.218}
            attachmentsOnly
            sculpted
            config={rightArm}
            upperColor={cfg.shirt}
            cuffColor={cfg.collarLight}
            skinColor={cfg.skin}
            prop={
              pose === "standing_clipboard" ? (
                <HeldPenProp />
              ) : pose === "scanning_rack" ? (
                <HeldScannerProp />
              ) : pose === "walking_out" ? (
                <HeldWorkBagProp />
              ) : undefined
            }
          />

          {/* Corrugated cardboard box gripped solidly between both hands */}
          {pose === "carrying_box" ? <HeldCorrugatedBoxProp /> : null}

          {/* Premium Clay Head + Sculpted Hair + Expressive clayEyes & Lip-Sync Face */}
          <group
            position={[0, 0.8, 0]}
            rotation={[
              headPitch + headTalkNod + (pose === "exhausted_desk" ? 0.16 : 0),
              headYaw,
              headTiltIdleZ + headRoll + (expression === "tired" ? 0.04 : 0),
            ]}
          >
            <WorkerClayHeadShell cfg={cfg} />

            {/* Sculpted Ears */}
            {[-0.312, 0.312].map((earX, idx) => (
              <mesh
                key={idx}
                position={[earX, -0.01, -0.01]}
                scale={[0.68, 1.0, 0.68]}
                castShadow
                receiveShadow
              >
                <sphereGeometry args={[0.062, 18, 14]} />
                <meshStandardMaterial color={cfg.skin} roughness={0.84} />
              </mesh>
            ))}

            <WorkerSculptedHair cfg={cfg} />

            <WorkerPremiumFace
              cfg={cfg}
              expression={expression}
              feeling={feeling}
              blink={blink}
              gaze={eyeGaze}
              speech={speechAmount}
              preset={resolvedMouth}
            />
          </group>
        </group>
      </group>
    </group>
  );
};
