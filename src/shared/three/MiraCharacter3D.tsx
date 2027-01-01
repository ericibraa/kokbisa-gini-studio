import { memo, useMemo, useEffect } from "react";
import * as THREE from "three";
import { TaperedClayCurve3D as Curve } from "./ClaySculptHelpers";
import {
  Clay,
  FemaleClayRig,
  hairShell,
  sides,
  surface,
  type FemaleActing,
  type FemaleProfile,
} from "./FemaleClayRig";

const Bob = memo(function Bob() {
  const color = "#231d2a";
  const shell = useMemo(() => hairShell("bob"), []);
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
  );
});
const MiraDetails = memo(function MiraDetails() {
  return (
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
      {sides.map((s) => (
        <group key={s}>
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
      ))}
    </>
  );
});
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

const mira: FemaleProfile = {
  name: "Mira",
  seed: 36,
  skin: "#ce885e",
  blush: "#e16a53",
  fabric: "#b64334",
  pants: "#3e3655",
  shoe: "#29757b",
  cuff: "#d36146",
  faceScale: [1.045, 0.96, 1],
  eyeX: 0.111,
  eyeYRadius: 0.04,
  Hair: Bob,
  Details: MiraDetails,
  Trim: Blouse,
};
export function MiraCharacter3D(props: FemaleActing) {
  return <FemaleClayRig {...props} profile={mira} />;
}
