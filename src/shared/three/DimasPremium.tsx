import { useMemo, useEffect, type ComponentProps } from "react";
import * as THREE from "three";
import { SkinnedClayBody } from "./IjalOrganicBody";
import { useKnitFabricBumpTexture } from "./StudioBase3D";
import { TaperedClayCurve3D as Curve } from "./ClaySculptHelpers";
import { iris, eyelids } from "./clayEyes";
import { CupGrip, cupRotation } from "./CharacterDetails";
import type { MasDimasExpression } from "./OfficeCharacters3D";
import type { ArmJointConfig, MouthPreset } from "./ClayCharacterPrimitives";

const { sin, cos, PI, sqrt, exp } = Math;
const bell = (x: number) => exp(-x * x);
const { smoothstep, clamp } = THREE.MathUtils;
export type DimasFeeling = { concern?: number; smile?: number; pride?: number };

export function DimasBody(
  props: Omit<
    ComponentProps<typeof SkinnedClayBody>,
    "knit" | "cream" | "pants" | "shoe"
  >,
) {
  const knit = useKnitFabricBumpTexture(6, 5);
  return (
    <SkinnedClayBody
      {...props}
      overshirt
      knit={knit}
      pants="#1e293b"
      shoe="#334155"
      cream="#e2e8f0"
      toe="#f8fafc"
    />
  );
}

export function DimasTrim() {
  return (
    <>
      <mesh
        position={[0, 0.445, 0.131]}
        rotation={[-0.34, 0, 0]}
        scale={[0.063, 0.081, 0.032]}
        castShadow
      >
        <sphereGeometry args={[1, 28, 20]} />
        <meshStandardMaterial color="#f4eee2" roughness={0.9} />
      </mesh>
      {[-1, 1].map((s) => (
        <group key={s}>
          <Curve
            points={[
              [s * 0.004, 0.347, 0.179],
              [s * 0.046, 0.418, 0.166],
              [s * 0.083, 0.477, 0.11],
              [s * 0.105, 0.502, 0.036],
              [s * 0.081, 0.499, -0.07],
            ]}
            radii={[0.005, 0.024, 0.036, 0.031, 0.018]}
            color="#125752"
            flattenZ={0.55}
          />
          <Curve
            points={[
              [s * 0.096, 0.392, 0.156],
              [s * 0.092, 0.432, 0.15],
              [s * 0.084, 0.477, 0.119],
              [s * 0.102, 0.491, 0.055],
            ]}
            radii={[0.005, 0.036, 0.043, 0.023]}
            color="#197f76"
            flattenZ={0.5}
          />
        </group>
      ))}
      <Curve
        points={[
          [0, -0.026, 0.173],
          [0, 0.04, 0.174],
          [0, 0.19, 0.174],
          [0, 0.3, 0.181],
          [0, 0.357, 0.176],
        ]}
        radii={[0.008, 0.012, 0.012, 0.013, 0.009]}
        color="#11655e"
        flattenZ={0.44}
      />
      {[0.035, 0.126, 0.217, 0.31].map((y) => (
        <mesh
          key={y}
          position={[0, y, y > 0.25 ? 0.187 : 0.181]}
          scale={[1, 1, 0.55]}
          castShadow
        >
          <sphereGeometry args={[0.008, 12, 8]} />
          <meshStandardMaterial color="#ccb486" roughness={0.71} />
        </mesh>
      ))}
      <Curve
        points={[
          [0.076, 0.311, 0.171],
          [0.117, 0.313, 0.156],
          [0.162, 0.32, 0.132],
        ]}
        radii={[0.004, 0.008, 0.004]}
        color="#175f5b"
      />
    </>
  );
}

export function DimasCup({
  arm,
  torso,
  skin,
}: {
  arm: ArmJointConfig;
  torso: [number, number, number];
  skin: string;
}) {
  return (
    <group position={[0, -0.206, 0]} rotation={cupRotation(torso, arm)}>
      <group name="DimasTumbler" position={[0, 0, 0.078]}>
        <CupGrip skin={skin} />
        <mesh castShadow>
          <cylinderGeometry args={[0.056, 0.046, 0.166, 32]} />
          <meshStandardMaterial color="#354052" roughness={0.76} />
        </mesh>
        <mesh position={[0, 0.086, 0]} castShadow>
          <cylinderGeometry args={[0.055, 0.06, 0.017, 32]} />
          <meshStandardMaterial color="#e5d9ba" />
        </mesh>
        <mesh position={[0, 0.099, 0]}>
          <cylinderGeometry args={[0.047, 0.051, 0.01, 32]} />
          <meshStandardMaterial color="#282e38" />
        </mesh>
        {[-0.073, 0.064].map((y) => (
          <mesh key={y} position={[0, y, 0]} rotation={[PI / 2, 0, 0]}>
            <torusGeometry args={[y > 0 ? 0.055 : 0.047, 0.003, 8, 32]} />
            <meshStandardMaterial color="#c9975d" />
          </mesh>
        ))}
      </group>
    </group>
  );
}

// Two banks of a low, off-centre wave. The part narrows into the crown.
export function DimasHair() {
  const cap = useMemo(() => {
    const g = new THREE.SphereGeometry(1, 176, 56, 0, 2 * PI, 0, PI / 2);
    const p = g.attributes.position,
      colors: number[] = [];
    const dark = new THREE.Color("#211815"),
      warm = new THREE.Color("#503729"),
      grey = new THREE.Color("#817063");
    for (let i = 0; i < p.count; i++) {
      const t = (Math.acos(clamp(p.getY(i), -1, 1)) * 2) / PI;
      const phi = Math.atan2(p.getX(i), p.getZ(i)),
        x = sin(phi),
        z = cos(phi);
      const front = smoothstep(z, 0.03, 0.91);
      const part = phi - 0.53 + 0.17 * sin(t * PI);
      const split = bell(part / 0.091);
      const edge =
        1.61 +
        0.32 * Math.max(-z, 0) -
        front *
          (0.55 +
            0.071 * cos(3 * phi - 1.1) +
            0.08 * split -
            0.019 * bell((phi + 0.33) / 0.37));
      const a = t * edge;
      const sweep =
        phi + 0.48 * sin(3.45 * t - 0.25) * front + 0.09 * sin(3 * phi + 3 * t);
      const waves =
        0.0032 * cos(13 * sweep) +
        0.0019 * sin(24 * sweep + 3 * t) +
        0.0008 * cos(48 * sweep);
      const lift = bell((t - 0.61) / 0.33) * front;
      const roll =
        0.046 * bell((phi + 0.36) / 0.78) +
        0.027 * bell((phi - 0.94) / 0.46) -
        0.019 * split;
      const rim = smoothstep(t, 0.89, 1);
      const d =
        (0.026 +
          0.031 * (1 - t) ** 2 +
          roll * lift +
          waves * smoothstep(t, 0, 0.37)) *
          (1 - rim) -
        0.038 * rim;
      p.setXYZ(
        i,
        (0.32 + d) * sin(a) * x - 0.019 * lift,
        (0.284 + d) * cos(a) + 0.012 + 0.016 * lift,
        (0.296 + d) * sin(a) * z - 0.005 + 0.017 * lift,
      );
      const temple =
        bell((Math.abs(phi) - 1.34) / 0.22) * smoothstep(t, 0.64, 0.93);
      colors.push(
        ...dark
          .clone()
          .lerp(
            warm,
            clamp(
              0.17 + 0.21 * lift + waves * 32 - 0.15 * split - 0.13 * rim,
              0,
              0.67,
            ),
          )
          .lerp(grey, 0.13 * temple)
          .toArray(),
      );
    }
    g.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    g.computeVertexNormals();
    return g;
  }, []);
  useEffect(() => () => cap.dispose(), [cap]);
  return (
    <mesh geometry={cap} castShadow receiveShadow>
      <meshStandardMaterial vertexColors roughness={0.84} />
    </mesh>
  );
}

const surface = (x: number, y: number) =>
  0.296 * sqrt(1 - (x / 0.31968) ** 2 - (y / 0.28416) ** 2);
export function DimasFace({
  expression,
  feeling = {},
  blink,
  gaze,
  speech,
  preset,
  skin,
}: {
  expression: MasDimasExpression;
  feeling?: DimasFeeling;
  blink: number;
  gaze: [number, number];
  speech: number;
  preset: MouthPreset;
  skin: string;
}) {
  const concern = feeling.concern ?? Number(expression === "stressed");
  const pride = feeling.pride ?? Number(expression === "proud");
  const smile =
    feeling.smile ??
    (pride
      ? 0.86
      : expression === "warm"
        ? 0.62
        : preset === "smile"
          ? 0.48
          : 0);
  const open = clamp(blink, 0, 1) * (1 - 0.12 * pride - 0.09 * concern);
  const ball = useMemo(iris, []);
  const lids = useMemo(
    () =>
      [-1, 1].map((s) =>
        eyelids(open, s, smile * 0.72, concern * 0.28, 0, 0.28, skin),
      ),
    [open, smile, concern, skin],
  );
  useEffect(() => () => ball.dispose(), [ball]);
  useEffect(() => () => lids.forEach((g) => g.dispose()), [lids]);
  const lip = useMemo(() => {
    const g = new THREE.PlaneGeometry(2, 2, 40, 24),
      p = g.attributes.position,
      colors: number[] = [];
    const inside = new THREE.Color("#56231b"),
      teeth = new THREE.Color("#fff1d6"),
      tongue = new THREE.Color("#d6735c");
    const round = preset === "shock_o";
    for (let i = 0; i < p.count; i++) {
      const u = p.getX(i),
        v = p.getY(i);
      const x = u * (round ? 0.029 : 0.048 + 0.013 * smile - 0.005 * concern);
      const corners = (0.002 + 0.025 * smile - 0.015 * concern) * u * u;
      const y =
        -0.107 +
        corners +
        0.003 * pride * u +
        v *
          (0.0058 + 0.031 * speech + (round ? 0.012 : 0)) *
          sqrt(Math.max(0, 1 - u * u));
      p.setXYZ(i, x, y, surface(x, y) + 0.004);
      const c = inside.clone();
      if (v > 0.51 + 0.34 * u * u && v < 0.97)
        c.lerp(teeth, smoothstep(speech, 0.17, 0.55));
      if (v < -0.52 - 0.49 * u * u)
        c.lerp(tongue, smoothstep(speech, 0.22, 0.73));
      colors.push(...c.toArray());
    }
    g.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    g.computeVertexNormals();
    return g;
  }, [speech, preset, smile, concern, pride]);
  useEffect(() => () => lip.dispose(), [lip]);
  return (
    <>
      {[-1, 1].map((side, i) => (
        <group key={side}>
          <group
            position={[side * 0.104, 0.026, 0.274 - 0.008 * (1 - open)]}
            rotation={[0, side * 0.255, 0]}
            scale={[0.043, 0.038, 0.026]}
          >
            <mesh
              geometry={ball}
              rotation={[-0.43 * gaze[1], 0.47 * gaze[0] - side * 0.18, 0]}
            >
              <meshStandardMaterial vertexColors roughness={0.83} />
            </mesh>
            <mesh geometry={lids[i]}>
              <meshStandardMaterial vertexColors roughness={0.9} />
            </mesh>
          </group>
          <Curve
            points={[-1, -0.56, 0, 0.61, 1].map((u) => {
              const x = side * (0.104 + 0.052 * u),
                y =
                  0.104 +
                  0.009 * (1 - u * u) -
                  0.003 * u +
                  0.012 * pride +
                  0.004 * side * smile +
                  (0.014 * u - 0.009) * concern;
              return [x, y, surface(x, y) + 0.006];
            })}
            radii={[0.009, 0.015, 0.015, 0.011, 0.004]}
            color="#2a1d18"
            flattenZ={0.69}
          />
        </group>
      ))}
      <mesh geometry={lip}>
        <meshStandardMaterial vertexColors roughness={0.87} />
      </mesh>
    </>
  );
}
