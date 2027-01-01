import { memo, useEffect, useMemo } from "react";
import { useLoader } from "@react-three/fiber";
import { staticFile } from "remotion";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import * as THREE from "three";
import {
  ClayArm3D,
  ClayMouth3D,
  useClayIdleMotion,
  type ArmJointConfig,
} from "./ClayCharacterPrimitives";
import { TaperedClayCurve3D as Curve } from "./ClaySculptHelpers";
import { iris, eyelids } from "./clayEyes";
import { SkinnedClayBody } from "./IjalOrganicBody";
import { useKnitFabricBumpTexture } from "./StudioBase3D";
import { lowSeatStance } from "./sariBlocking";
import { type Stance } from "./ijalBlocking";

type Point = [number, number, number];
export type FemaleProfile = {
  name: "Sari" | "Mira";
  garment: "blouse" | "cardigan";
  seed: number;
  skin: string;
  blush: string;
  fabric: string;
  pants: string;
  shoe: string;
  cuff: string;
  faceScale: Point;
  eyeX: number;
  eyeYRadius: number;
  Hair: React.ComponentType<{ sway: number }>;
  Details: React.ComponentType;
  Trim: React.ComponentType<{ sit: number }>;
};
export function SculptedLocks({
  name,
  color,
}: {
  name: FemaleProfile["name"];
  color: string;
}) {
  const { scene } = useLoader(
    GLTFLoader,
    staticFile("shared/female/locks-v1.glb"),
  );
  const locks = scene.getObjectByName(name);
  if (!(locks instanceof THREE.Mesh))
    throw new Error("Missing hair mesh for " + name);
  return (
    <mesh geometry={locks.geometry} castShadow>
      <meshStandardMaterial color={color} roughness={0.86} />
    </mesh>
  );
}
const gold = "#f2af38";
const head = { rx: 0.302, ry: 0.285, rz: 0.284 };
export const surface = (x: number, y: number) =>
  head.rz * Math.sqrt(Math.max(0, 1 - (x / head.rx) ** 2 - (y / head.ry) ** 2));
export const sides = [-1, 1] as const;
export function Clay({
  at,
  size,
  color,
  roll = 0,
}: {
  at: Point;
  size: Point;
  color: string;
  roll?: number;
}) {
  return (
    <mesh position={at} scale={size} rotation={[0, 0, roll]} castShadow>
      <sphereGeometry args={[1, 28, 18]} />
      <meshStandardMaterial color={color} roughness={0.87} />
    </mesh>
  );
}
// Sweep a continuous hairline down behind the ears. Round the edge into
// the scalp and bend the grooves toward the off-centre knot.
export function hairShell(style: "bob" | "tied") {
  const bob = style === "bob";
  const g = new THREE.PlaneGeometry(1, 1, 96, 44);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const u = ((i % 97) / 96) * Math.PI * 2,
      t = Math.floor(i / 97) / 44;
    const front = THREE.MathUtils.smoothstep(Math.cos(u), 0.08, 0.76);
    const a =
      t *
        THREE.MathUtils.lerp(
          bob ? 2.37 : 2.15 - 0.57 * Math.pow(Math.sin(u), 8),
          bob ? 1.035 : 0.91,
          front,
        ) +
      0.044 * t * Math.sin(3 * u);
    const pull = Math.atan2(Math.cos(a) - 0.13, Math.sin(a) * Math.sin(u));
    const phase =
      18 * pull + 1.35 * Math.cos(4 * pull) + 1.65 * Math.cos(u) * Math.sin(a);
    const grooves = bob
      ? 0.012 * Math.sin(15 * u + 3 * t + Math.sin(4 * u)) * Math.sin(a)
      : (0.012 * Math.cos(phase) -
          0.004 * Math.cos(phase * 2) +
          0.008 * Math.cos(7 * pull)) *
        THREE.MathUtils.smoothstep(Math.sin(a) * Math.cos(u), -0.99, -0.88);
    const r = 1 + grooves - 0.27 * THREE.MathUtils.smoothstep(t, 0.88, 1);
    const flare = bob ? 1 + 0.14 * t * t : 1;
    p.setXYZ(
      i,
      0.333 * r * Math.sin(a) * Math.sin(u) * flare,
      0.327 * r * Math.cos(a) + 0.013,
      0.316 * r * Math.sin(a) * Math.cos(u) * flare,
    );
  }
  g.computeVertexNormals();
  return g;
}
type Feeling = { smile?: number; annoyed?: number; sad?: number };
// Blend colour into the face mesh to keep the cheek silhouette smooth.
const Cheeks = memo(function Cheeks({ skin, blush: shade }: FemaleProfile) {
  const geometry = useMemo(() => {
    const g = new THREE.SphereGeometry(1, 80, 56);
    const p = g.attributes.position;
    const colors = [];
    const blush = new THREE.Color(shade);
    for (let i = 0; i < p.count; i++) {
      const u = (Math.abs(p.getX(i)) - 0.52) / 0.19,
        v = (p.getY(i) + 0.19) / 0.114;
      colors.push(
        ...new THREE.Color(skin)
          .lerp(blush, p.getZ(i) > 0 ? 0.7 * Math.exp(-u * u - v * v) : 0)
          .toArray(),
      );
    }
    g.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    return g;
  }, [skin, shade]);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return (
    <mesh geometry={geometry} scale={[head.rx, head.ry, head.rz]} castShadow>
      <meshStandardMaterial vertexColors roughness={0.84} />
    </mesh>
  );
});
function Face({
  blink,
  smile = 0,
  annoyed = 0,
  sad = 0,
  gaze,
  speech,
  profile,
  sway,
}: Feeling & {
  blink: number;
  gaze: [number, number];
  speech: number;
  profile: FemaleProfile;
  sway: number;
}) {
  const { skin, Hair, Details } = profile;
  const ball = useMemo(iris, []);
  const lids = useMemo(
    () =>
      sides.map((s) =>
        eyelids(
          blink,
          s,
          smile * 0.72,
          sad,
          0,
          0.257 - 0.26 * annoyed + 0.07 * s * annoyed,
          skin,
        ),
      ),
    [blink, smile, sad, annoyed, skin],
  );
  useEffect(() => () => ball.dispose(), [ball]);
  useEffect(() => () => lids.forEach((g) => g.dispose()), [lids]);
  return (
    <group scale={profile.faceScale}>
      <Cheeks {...profile} />
      <Hair sway={sway} />
      <Details />
      {sides.map((s, i) => {
        const cx = s * profile.eyeX;
        return (
          <group key={s}>
            <Clay
              at={[s * 0.295, -0.034, 0.032]}
              size={[0.042, 0.054, 0.04]}
              color={skin}
            />
            <Clay
              at={[s * 0.307, -0.071, 0.059]}
              size={[0.015, 0.018, 0.012]}
              color={gold}
            />
            <group
              position={[
                cx,
                0.019,
                surface(cx, 0.019) - 0.004 - 0.008 * (1 - blink),
              ]}
              rotation={[0, s * 0.34, 0]}
              scale={[0.045, profile.eyeYRadius, 0.025]}
            >
              <mesh
                geometry={ball}
                rotation={[-gaze[1], gaze[0] - 0.268 * s, 0]}
              >
                <meshStandardMaterial vertexColors roughness={0.8} />
              </mesh>
              <mesh geometry={lids[i]}>
                <meshStandardMaterial vertexColors roughness={0.88} />
              </mesh>
            </group>
            <Curve
              color="#452324"
              flattenZ={0.58}
              radii={[0.006, 0.011, 0.011, 0.008, 0.002]}
              points={[-1, -0.5, 0, 0.5, 1].map((u) => {
                const x = cx + s * u * 0.053,
                  y =
                    0.102 +
                    0.013 * (1 - u * u) -
                    0.007 * u +
                    0.018 * annoyed * u -
                    0.019 * sad * u +
                    0.012 * s * annoyed +
                    0.005 * smile;
                return [x, y, surface(x, y) + 0.004];
              })}
            />
          </group>
        );
      })}
      <Clay at={[0, -0.027, 0.282]} size={[0.03, 0.022, 0.023]} color={skin} />
      {speech > 0.06 ? (
        <ClayMouth3D
          hugHead={head}
          position={[0, -0.105, 0.26]}
          mouthOpen={speech}
          preset="open_talk"
          skinTone={skin}
          lipColor="#984733"
        />
      ) : (
        <Curve
          color="#712d27"
          radii={[0.003, 0.006, 0.007, 0.006, 0.003]}
          points={[-1, -0.5, 0, 0.5, 1].map((u) => {
            const x = u * (0.041 + 0.013 * smile),
              y =
                -0.103 +
                (0.021 * smile - 0.014 * sad + 0.002) * u * u +
                0.008 * annoyed * u;
            return [x, y, surface(x, y) + 0.003];
          })}
        />
      )}
    </group>
  );
}
export type FemaleActing = Feeling & {
  feet?: Stance;
  sitProgress?: number;
  lean?: number;
  stride?: number;
  gesture?: number;
  mouthOpen?: number;
  gaze?: [number, number];
  headYaw?: number;
  leftArmOverride?: ArmJointConfig;
  rightArmOverride?: ArmJointConfig;
};
export function FemaleClayRig({
  profile,
  feet,
  sitProgress = 0,
  lean = 0,
  stride = 0,
  gesture = 0,
  mouthOpen = 0,
  gaze = [0, 0],
  headYaw = 0,
  leftArmOverride,
  rightArmOverride,
  ...feeling
}: FemaleActing & { profile: FemaleProfile }) {
  const { skin, fabric, Trim } = profile;
  const idle = useClayIdleMotion(profile.seed, mouthOpen > 0.06, false, true);
  const knit = useKnitFabricBumpTexture(7, 6);
  const sit = THREE.MathUtils.clamp(sitProgress, 0, 1);
  const planted = feet ?? lowSeatStance(sit);
  const y = 0.52 + idle.breathY;
  const rotation: Point = [
    idle.torsoIdlePitch + 0.24 * lean + 0.045 * (feeling.sad ?? 0),
    -0.065 * stride - 0.12 * gesture,
    0,
  ];
  const arm = (s: number): ArmJointConfig => {
    const raise = s === 1 ? gesture : 0;
    return {
      shoulder: [
        -0.11 + s * 0.37 * stride - 0.48 * sit - (0.9 - 0.36 * sit) * raise,
        0,
        s * (0.15 + 0.44 * raise),
      ],
      elbowPitch: -0.26 - 0.43 * sit - (1.13 - 0.55 * sit) * raise,
      handOpen: raise,
    };
  };
  const left = leftArmOverride ?? arm(-1),
    right = rightArmOverride ?? arm(1);
  return (
    <group name={profile.name} position={planted.root}>
      <SkinnedClayBody
        garment={profile.garment}
        dressShirt
        planted={planted}
        torsoY={y}
        torsoRotation={rotation}
        left={left}
        right={right}
        sit={sit}
        blended
        phase={stride}
        velocity={0}
        knit={knit}
        sweater={fabric}
        pants={profile.pants}
        shoe={profile.shoe}
        cream="#e9d6b2"
      />
      <group position={[0, y, 0]} rotation={rotation}>
        <Trim sit={sit} />
        <Clay at={[0, 0.513, 0]} size={[0.082, 0.097, 0.081]} color={skin} />
        {sides.map((s) => (
          <ClayArm3D
            key={s}
            side={s}
            config={s === 1 ? right : left}
            attachmentsOnly
            shoulderX={0.22}
            upperColor={fabric}
            skinColor={skin}
            sculpted
            cuffColor={profile.cuff}
          />
        ))}
        <group
          position={[0, 0.798, 0]}
          rotation={[
            idle.headTalkNod + 0.086 * (feeling.sad ?? 0) - 0.13 * lean,
            headYaw,
            idle.headTiltIdleZ -
              0.09 * gesture +
              0.064 * (feeling.annoyed ?? 0),
          ]}
        >
          <Face
            {...feeling}
            blink={idle.blink}
            gaze={gaze}
            speech={mouthOpen}
            profile={profile}
            sway={stride * 0.095 + gesture * 0.042}
          />
        </group>
      </group>
    </group>
  );
}
