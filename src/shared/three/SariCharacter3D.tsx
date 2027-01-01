import { memo, useEffect, useMemo } from "react";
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
import { stance, type Stance } from "./ijalBlocking";

type Point = [number, number, number];
export type SariStudy = "simpul" | "bob";
const skin = "#ce885e",
  gold = "#f2af38";
const head = { rx: 0.302, ry: 0.285, rz: 0.284 };
const surface = (x: number, y: number) =>
  head.rz * Math.sqrt(Math.max(0, 1 - (x / head.rx) ** 2 - (y / head.ry) ** 2));
const sides = [-1, 1] as const;
function Clay({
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
function hairShell(bob: boolean) {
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
    const r =
      1 +
      0.012 * Math.sin(15 * u + 3 * t + Math.sin(4 * u)) * Math.sin(a) -
      0.27 * THREE.MathUtils.smoothstep(t, 0.88, 1);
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
const Hair = memo(function Hair({ bob }: { bob: boolean }) {
  const color = bob ? "#231d2a" : "#392020";
  const shell = useMemo(() => hairShell(bob), [bob]);
  useEffect(() => () => shell.dispose(), [shell]);
  return (
    <>
      <mesh geometry={shell} castShadow>
        <meshStandardMaterial
          color={color}
          side={THREE.DoubleSide}
          roughness={0.84}
        />
      </mesh>
      {bob ? (
        <>
          {sides.map((s) => (
            <group key={s}>
              <Clay
                at={[s * 0.29, 0.014, -0.035]}
                size={[0.094, 0.228, 0.213]}
                color={color}
                roll={s * 0.12}
              />
              <Clay
                at={[s * 0.16, 0.193, 0.182]}
                size={[0.159, 0.079, 0.072]}
                color={color}
                roll={-s * 0.47}
              />
            </group>
          ))}
          {[0, 0.029].map((y) => (
            <Clay
              key={y}
              at={[0.265, 0.082 + y, 0.196 - y * 0.13]}
              size={[0.052, 0.009, 0.012]}
              roll={0.23}
              color="#9ddacc"
            />
          ))}
        </>
      ) : (
        <>
          <Clay
            at={[0.047, 0.335, -0.047]}
            size={[0.166, 0.039, 0.161]}
            color={gold}
            roll={-0.22}
          />
          <Clay
            at={[0.065, 0.416, -0.096]}
            size={[0.168, 0.127, 0.147]}
            color={color}
            roll={-0.16}
          />
          <Clay
            at={[0.112, 0.439, -0.029]}
            size={[0.098, 0.111, 0.075]}
            color="#412323"
            roll={-0.41}
          />
          <Clay
            at={[-0.06, 0.215, 0.184]}
            size={[0.202, 0.076, 0.078]}
            roll={0.22}
            color={color}
          />
          <Clay
            at={[0.198, 0.184, 0.15]}
            size={[0.124, 0.065, 0.072]}
            roll={-0.67}
            color={color}
          />
          <Curve
            color={color}
            points={[
              [-0.175, 0.193, 0.178],
              [-0.248, 0.132, 0.151],
              [-0.268, 0.063, 0.139],
              [-0.251, 0.013, 0.168],
            ]}
            radii={[0.047, 0.036, 0.022, 0.002]}
          />
        </>
      )}
    </>
  );
});
type Feeling = { smile?: number; annoyed?: number; sad?: number };
// Blend colour into the face mesh to keep the cheek silhouette smooth.
const Cheeks = memo(function Cheeks() {
  const geometry = useMemo(() => {
    const g = new THREE.SphereGeometry(1, 80, 56);
    const p = g.attributes.position;
    const colors = [];
    const blush = new THREE.Color("#e16a53");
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
  }, []);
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
  bob,
}: Feeling & {
  blink: number;
  gaze: [number, number];
  speech: number;
  bob: boolean;
}) {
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
    [blink, smile, sad, annoyed],
  );
  useEffect(() => () => ball.dispose(), [ball]);
  useEffect(() => () => lids.forEach((g) => g.dispose()), [lids]);
  return (
    <group scale={bob ? [1.045, 0.96, 1] : [1, 1, 1]}>
      <Cheeks />
      <Hair bob={bob} />
      {bob && (
        <>
          <Curve
            points={[
              [-0.042, 0.022, 0.312],
              [0, 0.033, 0.32],
              [0.042, 0.022, 0.312],
            ]}
            radii={[0.007, 0.008, 0.007]}
            color="#753638"
          />
          {sides.map((s) => (
            <group key={s}>
              <mesh
                position={[s * 0.117, 0.017, 0.3]}
                rotation={[0, s * 0.155, 0]}
                scale={[1.13, 0.93, 1]}
              >
                <torusGeometry args={[0.074, 0.009, 10, 44]} />
                <meshStandardMaterial color="#793538" roughness={0.62} />
              </mesh>
              <Curve
                points={[
                  [s * 0.197, 0.023, 0.29],
                  [s * 0.244, 0.023, 0.243],
                  [s * 0.291, 0.02, 0.142],
                ]}
                radii={[0.01, 0.009, 0.007]}
                color="#793538"
              />
            </group>
          ))}
        </>
      )}
      {sides.map((s, i) => {
        const cx = s * (bob ? 0.111 : 0.102);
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
              scale={[0.045, bob ? 0.04 : 0.045, 0.025]}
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
            {[-1, 0, 1].map((k) => {
              const x = s * (0.152 + k * 0.016),
                y = -0.054 + 0.006 * (k % 2);
              return (
                <Clay
                  key={k}
                  at={[x, y, surface(x, y)]}
                  size={[0.0036, 0.0036, 0.0036]}
                  color="#a55339"
                />
              );
            })}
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
const Blouse = memo(function Blouse() {
  return (
    <>
      {sides.map((s) => (
        <group key={s}>
          <Curve
            points={[
              [0, 0.472, 0.14],
              [0.036 * s, 0.435, 0.151],
              [0.081 * s, 0.433, 0.14],
              [0.112 * s, 0.465, 0.081],
              [0.087 * s, 0.487, -0.04],
            ]}
            radii={[0.007, 0.035, 0.039, 0.025, 0.011]}
            flattenZ={0.46}
            color="#ffdbab"
          />
        </group>
      ))}
      {[0.362, 0.307].map((y) => (
        <Clay
          key={y}
          at={[0, y, 0.174]}
          size={[0.012, 0.012, 0.007]}
          color="#ffce73"
        />
      ))}
      <Curve
        points={[
          [0.044, 0.266, 0.174],
          [0.05, 0.19, 0.171],
          [0.103, 0.171, 0.156],
          [0.15, 0.193, 0.133],
          [0.15, 0.266, 0.129],
        ]}
        radii={[0.004, 0.004, 0.004, 0.004, 0.004]}
        color="#eb8872"
      />
      <Curve
        points={[
          [0.044, 0.266, 0.174],
          [0.102, 0.259, 0.16],
          [0.15, 0.266, 0.129],
        ]}
        radii={[0.007, 0.008, 0.007]}
        color="#f59e7b"
      />
    </>
  );
});
const Jacket = memo(function Jacket() {
  // A curved triangular inset follows the shirt front, tucked under both lapels.
  const insert = useMemo(() => {
    const g = new THREE.PlaneGeometry(1, 1, 12, 16);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const v = Math.floor(i / 13) / 16,
        u = (i % 13) / 6 - 1;
      const x = u * 0.098 * Math.sin(v * 1.57);
      p.setXYZ(i, x, 0.326 + 0.169 * v, 0.18 - 0.08 * v ** 4 - 2.0 * x * x);
    }
    g.computeVertexNormals();
    return g;
  }, []);
  useEffect(() => () => insert.dispose(), [insert]);
  const edge = "#60b9a2";
  return (
    <>
      <mesh geometry={insert}>
        <meshStandardMaterial
          color="#fff0d5"
          roughness={0.9}
          side={THREE.DoubleSide}
        />
      </mesh>
      {sides.map((s) => (
        <Curve
          key={s}
          color={edge}
          points={[
            [0.004 * s, 0.325, 0.174],
            [0.06 * s, 0.395, 0.172],
            [0.094 * s, 0.45, 0.14],
            [0.093 * s, 0.495, 0.081],
            [0.07 * s, 0.51, -0.054],
          ]}
          radii={[0.012, 0.021, 0.023, 0.017, 0.01]}
          flattenZ={0.58}
        />
      ))}
      <Curve
        color={edge}
        points={[
          [0, 0.329, 0.174],
          [0, 0.205, 0.173],
          [0, 0.054, 0.17],
          [0, 0.015, 0.161],
        ]}
        radii={[0.012, 0.011, 0.011, 0.009]}
        flattenZ={0.5}
      />
      {[0.076, 0.181, 0.285].map((y) => (
        <Clay
          key={y}
          at={[0, y, 0.18]}
          size={[0.012, 0.012, 0.006]}
          color="#ffe5ac"
        />
      ))}
      <group position={[-0.117, 0.321, 0.149]} rotation={[0, -0.4, 0.24]}>
        {Array.from({ length: 5 }, (_, i) => (
          <group key={i} rotation={[0, 0, i * Math.PI * 0.4]}>
            <Clay at={[0, 0.016, 0]} size={[0.01, 0.016, 0.007]} color={gold} />
          </group>
        ))}
        <Clay at={[0, 0, 0.005]} size={[0.01, 0.01, 0.008]} color="#fff3d1" />
      </group>
    </>
  );
});
export type SariProps = Feeling & {
  study?: SariStudy;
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
export function SariCharacter3D({
  study = "simpul",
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
}: SariProps) {
  const bob = study === "bob",
    fabric = bob ? "#b64334" : "#097974";
  const idle = useClayIdleMotion(23, mouthOpen > 0.06, false, true);
  const knit = useKnitFabricBumpTexture(7, 6);
  const sit = THREE.MathUtils.clamp(sitProgress, 0, 1);
  const planted = feet ?? stance(sit, 0);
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
    <group position={planted.root}>
      <SkinnedClayBody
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
        pants={bob ? "#3e3655" : "#323349"}
        shoe={bob ? "#29757b" : "#b45037"}
        cream="#e9d6b2"
      />
      <group position={[0, y, 0]} rotation={rotation}>
        {bob ? <Blouse /> : <Jacket />}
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
            cuffColor={bob ? "#d36146" : "#419b88"}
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
            bob={bob}
          />
        </group>
      </group>
    </group>
  );
}
