import { Euler, Vector3 } from "three";
import { RoundedBoxMesh as Box } from "../../shared/three/StudioBase3D";
import { useCoffeeSleeveTexture } from "../../shared/three/SponsorSleeveTexture";
import type { Point } from "../../shared/three/universe/ShotCamera";
import type { ArmJointConfig } from "../../shared/three/ClayCharacterPrimitives";
import { progress as p } from "../../shared/three/universe/blocking";
import { send } from "../../data/s4_ep2";

export function mix(a: Point, b: Point, t: number): Point {
  return a.map((v, i) => v + (b[i] - v) * t) as Point;
}
// Two links of the S3 rig, in local character space. Aim at the centre of the palm.
export function grip(
  point: Point,
  x: number,
  hip: number,
  pitch: number,
): ArmJointConfig {
  const v = new Vector3(...point);
  v.y -= hip;
  v.applyAxisAngle(new Vector3(1, 0, 0), -pitch).sub(new Vector3(x, 0.422, 0));
  const a = 0.18,
    b = 0.224;
  const bend = Math.acos(
    Math.min(1, Math.max(-1, (v.lengthSq() - a * a - b * b) / (2 * a * b))),
  );
  const lift =
    Math.atan2(Math.hypot(v.x, v.z), -v.y) -
    Math.atan2(b * Math.sin(bend), a + b * Math.cos(bend));
  const e = new Euler(-lift, Math.atan2(v.x, v.z), 0, "YXZ").reorder("XYZ");
  return { shoulder: [e.x, e.y, e.z], elbowPitch: -bend };
}
export function Phone({
  at,
  rotation,
  lit = true,
}: {
  at: Point;
  rotation: Point;
  lit?: boolean;
}) {
  return (
    <group position={at} rotation={rotation}>
      <Box
        args={[0.137, 0.256, 0.021]}
        position={[0, 0, 0]}
        radius={0.01}
        color="#152439"
      />
      <Box
        args={[0.046, 0.052, 0.009]}
        position={[-0.036, 0.088, 0.013]}
        radius={0.004}
        color="#38526a"
      />
      <mesh position={[-0.036, 0.091, 0.018]}>
        <sphereGeometry args={[0.013]} />
        <meshStandardMaterial color="#0b1321" />
      </mesh>
      <mesh position={[0, 0, -0.011]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[0.119, 0.229]} />
        <meshBasicMaterial color={lit ? "#a1f1e4" : "#0c1520"} />
      </mesh>
    </group>
  );
}
export function Notebook({ at, angle }: { at: Point; angle: number }) {
  return (
    <group position={at} rotation={[angle, 0, 0]}>
      <Box
        args={[0.198, 0.268, 0.038]}
        radius={0.007}
        position={[0, 0, 0]}
        color="#ffedc9"
      />
      {[-1, 1].map((k) => (
        <Box
          key={k}
          args={[0.212, 0.282, 0.012]}
          radius={0.005}
          position={[0, 0, k * 0.021]}
          color="#167775"
        />
      ))}
      <Box
        args={[0.027, 0.282, 0.055]}
        radius={0.009}
        position={[-0.096, 0, 0]}
        color="#174b52"
      />
      <Box
        args={[0.012, 0.285, 0.057]}
        radius={0.004}
        position={[0.067, 0, 0]}
        color="#de9946"
      />
      <Box
        args={[0.105, 0.042, 0.004]}
        radius={0.002}
        position={[-0.013, 0.061, 0.028]}
        color="#fff0c5"
      />
      {[0.066, 0.057].map((y) => (
        <Box
          key={y}
          args={[0.071, 0.003, 0.002]}
          radius={0.001}
          position={[-0.013, y, 0.031]}
          color="#743923"
        />
      ))}
    </group>
  );
}
export function packing(f: number) {
  const lift = p(f, send + 8, send + 27),
    move = p(f, send + 18, send + 37),
    drop = p(f, send + 37, send + 53);
  const at: Point = [
    0.198 + 0.262 * move,
    0.803 + 0.261 * lift - 0.412 * drop,
    0.45 - 0.36 * move,
  ];
  const angle = (-Math.PI / 2) * (1 - lift);
  const palm: Point = [
    at[0] - 0.092 * lift,
    at[1] + 0.127 * Math.cos(angle) + 0.023,
    at[2] + 0.127 * Math.sin(angle) - 0.028 * lift,
  ];
  return { at, angle, palm };
}
function Cup() {
  const sleeve = useCoffeeSleeveTexture();
  return (
    <group position={[-0.39, 0.775, 0.497]}>
      <mesh position={[0, 0.105, 0]} castShadow>
        <cylinderGeometry args={[0.088, 0.066, 0.21, 40]} />
        <meshStandardMaterial color="#fff0dd" />
      </mesh>
      <mesh position={[0, 0.103, 0]} rotation={[0, Math.PI / 2 + 0.09, 0]}>
        <cylinderGeometry args={[0.086, 0.073, 0.11, 48]} />
        <meshStandardMaterial map={sleeve} />
      </mesh>
      <mesh position={[0, 0.218, 0]}>
        <cylinderGeometry args={[0.095, 0.095, 0.027, 36]} />
        <meshStandardMaterial color="#f6e8de" />
      </mesh>
    </group>
  );
}
export function Worktop({ morning }: { morning: boolean }) {
  return (
    <>
      <Box
        position={[-0.052, 0.74, 0.588]}
        args={[1.24, 0.066, 0.65]}
        radius={0.018}
        color="#b48356"
      />
      {[-0.56, 0.45].map((x) => (
        <Box
          key={x}
          position={[x, 0.36, 0.825]}
          args={[0.05, 0.72, 0.05]}
          radius={0.01}
          color="#3b4657"
        />
      ))}
      <Box
        position={[-0.6, 0.74, -0.03]}
        args={[0.14, 0.065, 0.62]}
        radius={0.012}
        color="#b48356"
      />
      <Box
        position={[0.05, 0.78, 0.748]}
        args={[0.26, 0.012, 0.19]}
        radius={0.005}
        color="#eee2cb"
      />
      <Box
        position={[0.07, 0.792, 0.73]}
        args={[0.23, 0.013, 0.014]}
        radius={0.006}
        color="#26385c"
      />
      {morning && <Cup />}
    </>
  );
}
export function Bag() {
  return (
    <group position={[0.46, 0.66, 0.09]}>
      <Box
        position={[0, -0.438, 0]}
        args={[0.41, 0.446, 0.31]}
        radius={0.02}
        color="#435574"
      />
      <Box
        position={[0, -0.19, 0]}
        args={[0.37, 0.045, 0.223]}
        radius={0.02}
        color="#402642"
      />
      {[-1, 1].map((k) => (
        <group key={k}>
          <Box
            position={[k * 0.175, 0, 0]}
            args={[0.034, 0.411, 0.224]}
            radius={0.016}
            color="#49283f"
          />
          <Box
            position={[0, 0, k * 0.109]}
            args={[0.38, 0.425, 0.029]}
            radius={0.014}
            color="#844358"
          />
          <Box
            position={[0, 0.18, k * 0.123]}
            args={[0.366, 0.04, 0.012]}
            radius={0.006}
            color="#492739"
          />
          <mesh position={[0, 0.183, k * 0.126]}>
            <torusGeometry args={[0.109, 0.012, 10, 32]} />
            <meshStandardMaterial color="#492739" />
          </mesh>
        </group>
      ))}
      <Box
        position={[0, 0.025, 0.13]}
        args={[0.233, 0.149, 0.02]}
        radius={0.01}
        color="#ac635d"
      />
      <Box
        position={[0, 0.076, 0.144]}
        args={[0.075, 0.026, 0.012]}
        radius={0.006}
        color="#f7b951"
      />
    </group>
  );
}
