import { StudyEyes, type HeadStudy } from "./IjalHeadStudies";
import { useMemo } from "react";
import * as THREE from "three";
import { TaperedClayCurve3D as Curve } from "./ClaySculptHelpers";
type Point = [number, number, number];
export type Feeling = {
  smile: number;
  surprise: number;
  doubt: number;
  laugh: number;
};

export function Pebble({
  at,
  size,
  color,
  tilt = 0,
  gloss = 0.78,
}: {
  at: Point;
  size: Point;
  color: string;
  tilt?: number;
  gloss?: number;
}) {
  return (
    <mesh position={at} scale={size} rotation={[0, 0, tilt]} castShadow>
      <sphereGeometry args={[1, 24, 16]} />
      <meshStandardMaterial color={color} roughness={gloss} />
    </mesh>
  );
}

// Tint in linear space so the blush follows cheek curvature and the key light.
export function ClayFace({ study }: { study?: HeadStudy }) {
  const surface = useMemo(() => {
    const g = new THREE.SphereGeometry(0.305, 80, 56);
    const p = g.attributes.position,
      colors = [];
    const base = new THREE.Color("#d29968"),
      warm = new THREE.Color("#ec7661");
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i),
        y = p.getY(i),
        z = p.getZ(i);
      const blush =
        z > 0
          ? Math.exp(
              -(
                ((Math.abs(x) - 0.159) / 0.078) ** 2 +
                ((y + 0.072) / 0.05) ** 2
              ),
            )
          : 0;
      p.setZ(i, z + 0.011 * blush);
      colors.push(
        ...base
          .clone()
          .lerp(warm, (study ? 0.37 : 0.68) * blush)
          .toArray(),
      );
    }
    g.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    g.computeVertexNormals();
    return g;
  }, [study]);
  return (
    <mesh
      geometry={surface}
      scale={[1.15, 0.95, 1.02]}
      castShadow
      receiveShadow
    >
      <meshStandardMaterial vertexColors roughness={0.86} />
    </mesh>
  );
}

export function HairCap() {
  const cap = useMemo(() => {
    const g = new THREE.SphereGeometry(
      1,
      72,
      32,
      0,
      Math.PI * 2,
      0,
      Math.PI / 2,
    );
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const t = (Math.acos(p.getY(i)) * 2) / Math.PI;
      const phi = Math.atan2(p.getZ(i), p.getX(i));
      const front = Math.max(0, Math.sin(phi));
      const a = t * (1.65 - 0.62 * front ** 1.4 + 0.04 * Math.cos(phi * 3));
      const rim = t > 0.99 ? 0.89 : t > 0.96 ? 0.99 : 1;
      p.setXYZ(
        i,
        0.361 * Math.cos(phi) * Math.sin(a) * rim,
        0.035 + 0.319 * Math.cos(a),
        0.324 * Math.sin(phi) * Math.sin(a) * rim,
      );
    }
    g.computeVertexNormals();
    return g;
  }, []);
  return (
    <mesh geometry={cap} castShadow>
      <meshStandardMaterial color="#38251e" roughness={0.83} />
    </mesh>
  );
}
export function Fringe() {
  // Broad swept ridges follow the cap. Keep the silhouette of the question mark.
  return (
    <>
      {[0, 1, 2].map((i) => {
        const points: Point[] = Array.from({ length: 7 }, (_, k) => {
          const t = k / 6,
            x = -0.256 + 0.447 * t + 0.012 * i,
            y = 0.155 + 0.074 * t + 0.031 * Math.sin(t * Math.PI) + i * 0.032;
          return [
            x,
            y,
            -0.003 +
              0.324 *
                Math.sqrt(
                  Math.max(
                    0.01,
                    1 - (x / 0.361) ** 2 - ((y - 0.035) / 0.319) ** 2,
                  ),
                ),
          ];
        });
        return (
          <Curve
            key={i}
            points={points}
            radii={[0.005, 0.026, 0.042, 0.039, 0.029, 0.016, 0.002]}
            flattenZ={0.74}
            color={["#412720", "#482e25", "#402820"][i]}
          />
        );
      })}
    </>
  );
}
export function Expression({
  study,
  feel,
  gaze,
  open,
  brow,
  mouth,
}: {
  study?: HeadStudy;
  feel: Feeling;
  gaze: readonly number[];
  open: number;
  brow: number;
  mouth: number;
}) {
  const { smile, surprise, doubt, laugh } = feel;
  const joy = Math.max(0, smile),
    sad = Math.max(0, -smile);
  const aperture = Math.max(
    0.012,
    open * (1 - 0.19 * joy - 0.91 * laugh - 0.19 * sad + 0.15 * surprise),
  );
  const width = 0.048 + 0.024 * joy - 0.017 * surprise - 0.009 * doubt;
  const height = 0.005 + 0.026 * mouth + 0.012 * surprise + 0.011 * laugh;
  const curve = smile * 0.021;
  // A single curved patch keeps teeth and tongue inside the lip contour.
  const smilePatch = useMemo(() => {
    const g = new THREE.PlaneGeometry(2, 2, 40, 28);
    const pos = g.attributes.position,
      colors = [];
    const dark = new THREE.Color("#531b21"),
      tongue = new THREE.Color("#ee8580"),
      tooth = new THREE.Color("#fff2db");
    for (let i = 0; i < pos.count; i++) {
      const u = pos.getX(i),
        v = pos.getY(i);
      const x = u * width,
        y =
          -0.107 +
          curve * u * u +
          0.009 * u * doubt +
          v * height * Math.sqrt(Math.max(0, 1 - u * u));
      const z =
        0.311 * Math.sqrt(1 - (x / 0.351) ** 2 - (y / 0.29) ** 2) +
        0.004 +
        0.003 * (1 - v * v) * (1 - u * u);
      pos.setXYZ(i, x, y, z);
      const inside = dark.clone();
      if (v < -0.34 - u * u * 0.97 && v > -0.91)
        inside.lerp(tongue, Math.min(1, mouth * 2));
      if (v > 0.22 + u * u * 0.88 && v < 0.91)
        inside.lerp(tooth, Math.min(1, mouth * 3) * Math.min(1, joy * 2));
      colors.push(...inside.toArray());
    }
    g.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    g.computeVertexNormals();
    return g;
  }, [curve, doubt, width, height, mouth, joy]);
  return (
    <>
      {study ? (
        <StudyEyes {...{ study, feel, gaze, open, brow }} />
      ) : (
        [-1, 1].map((side) => {
          const x = side * 0.11,
            y =
              0.123 +
              brow +
              0.017 * surprise +
              0.004 * joy +
              side * 0.016 * doubt;
          const slope = -side * (0.024 * sad + 0.015 * doubt) + 0.007 * doubt;
          const pupil = 0.024 - 0.005 * surprise;
          return (
            <group key={side}>
              <Curve
                points={[-1, -0.52, 0, 0.52, 1].map((u) => [
                  x + 0.052 * u,
                  y + slope * u + 0.012 * (1 - u * u),
                  0.278 - 0.017 * u * side - 0.015 * surprise,
                ])}
                radii={
                  side === 1
                    ? [0.009, 0.012, 0.012, 0.009, 0.003]
                    : [0.003, 0.009, 0.012, 0.012, 0.009]
                }
                color="#38221b"
              />
              <group
                position={[x, 0.026 + 0.006 * joy, 0.284]}
                scale={[1, aperture, 1]}
                visible={aperture > 0.1}
              >
                <Pebble
                  at={[0, 0, 0]}
                  size={[0.046, 0.047, 0.036]}
                  color="#fff7e8"
                />
                <group position={[0.011 * gaze[0], 0.008 * gaze[1], 0.032]}>
                  <Pebble
                    at={[0, 0, 0]}
                    size={[pupil * 1.19, pupil * 1.29, 0.011]}
                    color="#75412a"
                    gloss={0.38}
                  />
                  <Pebble
                    at={[0, 0.002, 0.006]}
                    size={[pupil * 0.91, pupil * 1.02, 0.009]}
                    color="#251814"
                    gloss={0.32}
                  />
                  <Pebble
                    at={[-0.009, 0.011, 0.015]}
                    size={[0.0075, 0.008, 0.003]}
                    color="#fffef4"
                  />
                  <Pebble
                    at={[0.01, -0.008, 0.015]}
                    size={[0.0035, 0.0035, 0.002]}
                    color="#ffd996"
                  />
                </group>
              </group>
              <Curve
                points={[-1, -0.55, 0, 0.55, 1].map((u) => [
                  x + 0.045 * u,
                  0.026 +
                    0.006 * joy +
                    (0.041 * aperture + 0.013) * (1 - u * u) ** 0.55 -
                    0.009 * aperture,
                  0.32 - 0.024 * u * u,
                ])}
                radii={[0.001, 0.004, 0.0045, 0.004, 0.001]}
                color="#502c22"
              />
            </group>
          );
        })
      )}
      <mesh geometry={smilePatch}>
        <meshStandardMaterial vertexColors roughness={0.8} />
      </mesh>
    </>
  );
}

export function Hoodie() {
  return (
    <>
      <Pebble
        at={[0, 0.432, -0.112]}
        size={[0.203, 0.115, 0.118]}
        color="#5633bf"
      />
      <mesh
        position={[0, 0.47, 0]}
        rotation={[1.72, 0, 0]}
        scale={[1, 0.86, 1]}
        castShadow
      >
        <torusGeometry args={[0.14, 0.032, 16, 48]} />
        <meshStandardMaterial color="#8761fc" />
      </mesh>
      <mesh
        position={[0, 0.075, 0]}
        scale={[1, 0.8, 0.77]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <torusGeometry args={[0.209, 0.019, 12, 56]} />
        <meshStandardMaterial color="#7950e9" />
      </mesh>
      <Pebble
        at={[0, 0.202, 0.155]}
        size={[0.157, 0.078, 0.034]}
        color="#6641dc"
      />
      {[-1, 1].map((s) => (
        <group key={s}>
          <Curve
            points={[
              [s * 0.066, 0.264, 0.179],
              [s * 0.091, 0.219, 0.183],
              [s * 0.136, 0.175, 0.159],
            ]}
            radii={[0.004, 0.006, 0.003]}
            color="#a48afa"
          />
          <Curve
            points={[
              [s * 0.042, 0.451, 0.148],
              [s * 0.053, 0.415, 0.17],
              [s * 0.046, 0.363, 0.184],
              [s * 0.06, 0.322 + s * 0.012, 0.187],
            ]}
            radii={[0.007, 0.006, 0.006, 0.006]}
            color="#ffedcd"
          />
          <Pebble
            at={[s * 0.06, 0.315 + s * 0.012, 0.187]}
            size={[0.009, 0.015, 0.009]}
            color="#ee9b39"
          />
          <mesh position={[s * 0.042, 0.45, 0.15]}>
            <torusGeometry args={[0.012, 0.003, 8, 18]} />
            <meshStandardMaterial color="#e7ac55" />
          </mesh>
        </group>
      ))}
    </>
  );
}
