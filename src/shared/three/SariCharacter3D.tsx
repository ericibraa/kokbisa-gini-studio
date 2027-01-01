import { memo, useMemo, useEffect } from "react";
import * as THREE from "three";
import { TaperedClayCurve3D as Curve } from "./ClaySculptHelpers";
import {
  Clay,
  FemaleClayRig,
  SculptedLocks,
  hairShell,
  sides,
  surface,
  type FemaleActing,
  type FemaleProfile,
} from "./FemaleClayRig";

const color = "#392020",
  gold = "#f2af38";
const SweptHair = memo(function SweptHair({ sway }: { sway: number }) {
  const shell = useMemo(() => hairShell("tied"), []);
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
      <SculptedLocks name="Sari" color={color} />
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

      <Ponytail sway={sway} />
    </>
  );
});
const LeftCheek = memo(function LeftCheek() {
  // Local +Z faces the viewer, so anatomical left is +X.
  const x = 0.235,
    y = -0.048;
  return (
    <mesh
      name="SariLeftCheek"
      position={[x, y, surface(x, y)]}
      rotation={[0.17, 0.88, 0]}
      scale={[0.0059, 0.0059, 0.0016]}
    >
      <sphereGeometry args={[1, 16, 10]} />
      <meshStandardMaterial color="#794738" roughness={0.94} />
    </mesh>
  );
});
const Jacket = memo(function Jacket({ sit }: { sit: number }) {
  // Match the Blender SeatedHem shape key along the centre front.
  const hem = (y: number) => y + 0.49 * Math.max(0, 0.24 - y) * sit;
  // A curved triangular inset follows the shirt front, tucked under both lapels.
  const insert = useMemo(() => {
    const g = new THREE.PlaneGeometry(1, 1, 12, 16);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const v = Math.floor(i / 13) / 16,
        u = (i % 13) / 6 - 1;
      const x = u * 0.098 * Math.sin(v * 1.57);
      p.setXYZ(
        i,
        x,
        0.326 + 0.169 * v,
        0.222 - 0.052 * v - 0.066 * v ** 2 - 0.9 * x * x,
      );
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
            [0.004 * s, 0.325, 0.221],
            [0.06 * s, 0.395, 0.191],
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
          [0, 0.329, 0.22],
          [0, 0.289, 0.222],
          [0, 0.247, 0.209],
          [0, hem(0.181), 0.182],
          [0, hem(0.054), 0.17],
          [0, hem(0.015), 0.161],
        ]}
        radii={[0.012, 0.011, 0.011, 0.011, 0.011, 0.009]}
        flattenZ={0.5}
      />
      {[
        [0.076, 0.176],
        [0.181, 0.188],
        [0.285, 0.228],
      ].map(([y, z]) => (
        <Clay
          key={y}
          at={[0, hem(y), z]}
          size={[0.012, 0.012, 0.006]}
          color="#ffe5ac"
        />
      ))}
      <group position={[-0.117, 0.321, 0.21]} rotation={[-0.1, -0.74, 0.24]}>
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

const sari: FemaleProfile = {
  name: "Sari",
  garment: "cardigan",
  seed: 23,
  skin: "#efb992",
  blush: "#f5927a",
  fabric: "#097974",
  pants: "#323349",
  shoe: "#b45037",
  cuff: "#419b88",
  faceScale: [1, 1, 1],
  mouth: {
    halfWidth: 0.041,
    centerY: -0.103,
    jawTravel: 0.026,
    smileLift: 0.022,
  },
  eyeX: 0.102,
  eyeYRadius: 0.045,
  Hair: SweptHair,
  Details: LeftCheek,
  Trim: Jacket,
};
export function SariCharacter3D(props: FemaleActing) {
  return <FemaleClayRig {...props} profile={sari} />;
}

// The cross sections fan out after the tie, then taper into a curled tip.
function sculptTail() {
  const path = new THREE.CubicBezierCurve3(
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0.052, 0.072, -0.282),
    new THREE.Vector3(0.064, -0.335, -0.118),
    new THREE.Vector3(-0.047, -0.395, -0.194),
  );
  const colors = [];
  const brown = new THREE.Color("#452527");
  const shade = new THREE.Color("#28161b");
  const g = new THREE.PlaneGeometry(1, 1, 64, 48),
    p = g.attributes.position;
  const widths = [
    0.065, 0.078, 0.095, 0.115, 0.122, 0.113, 0.096, 0.074, 0.041, 0.001,
  ];
  for (let j = 0; j <= 48; j++) {
    const t = j / 48,
      center = path.getPoint(t),
      tangent = path.getTangent(t);
    const across = new THREE.Vector3(1, 0, 0);
    const normal = across.clone().cross(tangent).normalize();
    across.copy(tangent).cross(normal).normalize();
    const k = Math.min(widths.length - 2, Math.floor(t * (widths.length - 1)));
    const width = THREE.MathUtils.lerp(
      widths[k],
      widths[k + 1],
      t * (widths.length - 1) - k,
    );
    for (let i = 0; i <= 64; i++) {
      const a = (Math.PI * 2 * i) / 64;
      const wave = 8 * a + 2.2 * Math.sin(3.6 * t) + 0.63 * Math.cos(3 * a);
      colors.push(
        ...brown
          .clone()
          .lerp(shade, 0.36 * (1 - Math.cos(wave)))
          .toArray(),
      );
      const r =
        width *
        (1 +
          0.06 * Math.cos(wave) +
          -0.016 * Math.cos(2 * wave) +
          0.05 * Math.sin(3 * a + t));
      const v = center
        .clone()
        .addScaledVector(across, r * Math.cos(a))
        .addScaledVector(normal, r * 0.76 * Math.sin(a));
      p.setXYZ(j * 65 + i, v.x, v.y, v.z);
    }
  }
  g.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  g.computeVertexNormals();
  return g;
}
function Ponytail({ sway }: { sway: number }) {
  const tail = useMemo(sculptTail, []);
  useEffect(() => () => tail.dispose(), [tail]);
  return (
    <group position={[0.018, 0.04, -0.34]}>
      <Clay at={[-0.01, 0, 0.049]} size={[0.114, 0.098, 0.086]} color={color} />
      <mesh rotation={[0, 0, -0.22]} scale={[1.12, 1, 1]} castShadow>
        <torusGeometry args={[0.075, 0.022, 12, 40]} />
        <meshStandardMaterial color={gold} roughness={0.82} />
      </mesh>
      <mesh geometry={tail} rotation={[0, sway * 0.36, sway]} castShadow>
        <meshStandardMaterial
          vertexColors
          roughness={0.84}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}
