import { useEffect, useMemo, type ComponentProps } from "react";
import * as THREE from "three";
import { SkinnedClayBody } from "./IjalOrganicBody";
import { useKnitFabricBumpTexture } from "./StudioBase3D";
import { TaperedClayCurve3D as Curve } from "./ClaySculptHelpers";
import type { LoleExpression } from "./OfficeCharacters3D";
import type { MouthPreset } from "./ClayCharacterPrimitives";

const skin = "#cc9060",
  hair = "#241b18";
const { sin, cos, PI, sqrt, exp } = Math;
const bell = (x: number) => exp(-x * x);
const { smoothstep, lerp } = THREE.MathUtils;
export type LoleFeeling = {
  smile?: number;
  laugh?: number;
  sad?: number;
  deadpan?: number;
  surprise?: number;
};

export function LoleBody({
  plaid,
  ...props
}: Omit<
  ComponentProps<typeof SkinnedClayBody>,
  "flannel" | "sweater" | "knit" | "cream"
> & { plaid: THREE.Texture }) {
  const knit = useKnitFabricBumpTexture(4, 4);
  return (
    <SkinnedClayBody
      {...props}
      flannel={plaid}
      knit={knit}
      sweater="#fffafa"
      cream="#e2e8f0"
      toe="#64748b"
    />
  );
}
export function LoleTrim() {
  return (
    <>
      <mesh
        position={[0, 0.474, 0]}
        scale={[1, 0.92, 1]}
        rotation={[1.72, 0, 0]}
        castShadow
      >
        <torusGeometry args={[0.111, 0.014, 10, 40]} />
        <meshStandardMaterial color="#51515d" />
      </mesh>
      {[-1, 1].map((s) => (
        <group key={s}>
          <Curve
            points={[
              [s * 0.064, 0.015, 0.16],
              [s * 0.066, 0.14, 0.175],
              [s * 0.065, 0.285, 0.176],
              [s * 0.069, 0.402, 0.162],
              [s * 0.056, 0.474, 0.138],
            ]}
            radii={[0.004, 0.007, 0.006, 0.006, 0.004]}
            color="#681a20"
          />
          <Curve
            points={[
              [s * 0.056, 0.383, 0.162],
              [s * 0.096, 0.442, 0.143],
              [s * 0.105, 0.482, 0.063],
              [s * 0.088, 0.495, -0.058],
            ]}
            radii={[0.007, 0.043, 0.034, 0.015]}
            color="#881f2a"
            flattenZ={0.49}
          />
        </group>
      ))}
    </>
  );
}

export function LoleCheeks() {
  const face = useMemo(() => {
    const g = new THREE.SphereGeometry(0.302, 72, 48);
    const p = g.attributes.position,
      colors = [];
    const base = new THREE.Color(skin),
      warm = new THREE.Color("#d77652");
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i),
        y = p.getY(i),
        z = p.getZ(i);
      const tint =
        z > 0
          ? bell((Math.abs(x) - 0.148) / 0.082) * bell((y + 0.067) / 0.059)
          : 0;
      p.setXYZ(
        i,
        x * (1 + 0.014 * bell((y + 0.087) / 0.055)),
        y,
        z + 0.008 * tint,
      );
      colors.push(
        ...base
          .clone()
          .lerp(warm, tint * 0.48)
          .toArray(),
      );
    }
    g.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    g.computeVertexNormals();
    return g;
  }, []);
  useEffect(() => () => face.dispose(), [face]);
  return (
    <mesh geometry={face} scale={[1.13, 0.95, 1.02]} castShadow receiveShadow>
      <meshStandardMaterial vertexColors roughness={0.86} />
    </mesh>
  );
}

// Curved channels in a single clay surface. Vary the direction at the temples
// independently of the hairline so grooves never cut saw teeth into the fringe.
function texturedCrop() {
  const g = new THREE.SphereGeometry(1, 192, 64, 0, 2 * PI, 0, PI / 2);
  const p = g.attributes.position;
  const colors: number[] = [];
  const base = new THREE.Color(hair),
    warm = new THREE.Color("#51362c");
  for (let i = 0; i < p.count; i++) {
    const t = (Math.acos(Math.min(1, p.getY(i))) * 2) / PI;
    const phi = Math.atan2(p.getX(i), p.getZ(i));
    const x = sin(phi),
      z = cos(phi);
    const front = smoothstep(z, 0.08, 0.87);
    const edge =
      1.66 +
      0.36 * Math.max(0, -z) -
      front *
        (0.604 +
          0.048 * sin(3 * phi - 0.45) -
          0.068 * bell((phi + 0.42) / 0.2) +
          0.055 * bell((phi - 0.28) / 0.19) -
          0.05 * bell((phi - 0.55) / 0.14));
    // Hand-placed tufts taper into the forehead with different lengths and bends.
    const curl = phi + 0.11 * sin(5.7 * t + 2 * x);
    const tips =
      0.53 * bell((curl + 0.8) / 0.12) +
      0.82 * bell((curl + 0.38) / 0.1) +
      0.44 * bell((curl + 0.16) / 0.065) +
      0.91 * bell((curl - 0.065) / 0.14) +
      0.55 * bell((curl - 0.46) / 0.072) +
      0.78 * bell((curl - 0.72) / 0.14);
    const tuft = tips * smoothstep(t, 0.45, 0.92);
    const a = t * edge + 0.047 * tuft;
    const flow =
      phi + 0.17 * sin(3.5 * t + 1.2 * x) + 0.036 * sin(5 * phi - 2 * t);
    const wave = 19 * flow + 0.9 * sin(4 * flow + 2 * t);
    const ridges =
      0.48 * cos(wave) +
      0.31 * sin(31 * flow - 3 * t) +
      0.18 * cos(47 * flow + 2 * t);
    const grain =
      0.6 * sin(57 * flow + sin(wave)) + 0.4 * cos(72 * flow - 2 * t);
    const crown = smoothstep(t, 0, 0.48);
    const crest = front * bell((t - 0.76) / 0.21);
    const rim = smoothstep(t, 0.89, 1);
    const relief =
      crown *
      (0.0065 * ridges + 0.0013 * grain + 0.003 * cos(8 * flow) + 0.017 * tuft);
    const d =
      (0.032 + 0.011 * crest + relief + 0.031 * (1 - t) ** 2) * (1 - rim) -
      0.045 * rim;
    p.setXYZ(
      i,
      (0.339 + d) * sin(a) * x,
      (0.287 + d) * cos(a) + 0.012,
      (0.309 + d) * sin(a) * z - 0.008,
    );
    const tint =
      0.14 +
      0.25 * tuft +
      crown * (0.21 * ridges + 0.075 * grain + 0.09 * crest) -
      0.12 * rim;
    colors.push(...base.clone().lerp(warm, Math.max(0, tint)).toArray());
  }
  g.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  g.computeVertexNormals();
  return g;
}

// A broken fringe, broad crown and three short peaks preserve Lole's silhouette.
export function LoleHair({ fringe }: { fringe: boolean }) {
  const cap = useMemo(() => {
    if (fringe) return texturedCrop();
    const g = new THREE.SphereGeometry(1, 128, 56, 0, PI * 2, 0, PI / 2);
    const p = g.attributes.position,
      colors = [];
    const base = new THREE.Color(hair),
      warm = new THREE.Color("#422b23");
    for (let i = 0; i < p.count; i++) {
      const t = (Math.acos(Math.min(1, p.getY(i))) * 2) / PI;
      const phi = Math.atan2(p.getX(i), p.getZ(i)),
        x = sin(phi),
        z = cos(phi);
      const front = smoothstep(z, 0.1, 0.88);
      const edge =
        1.68 +
        0.36 * Math.max(0, -z) -
        front * (0.621 + 0.077 * sin(8 * phi + 0.68) + 0.056 * cos(14 * phi));
      const a = edge * t,
        rim = smoothstep(t, 0.91, 1);
      const flow = phi + 0.36 * sin(2.4 * t + 0.4) + 0.09 * sin(6 * phi) * t;
      const clump =
        0.6 * cos(12 * flow) +
        0.31 * sin(19 * flow + 0.3) +
        0.13 * cos(33 * flow);
      const crest = front * bell((t - 0.75) / 0.215);
      const volume =
        0.039 +
        0.022 * crest +
        0.012 * clump * smoothstep(t, 0, 0.46) +
        0.026 * (1 - t) ** 2;
      const d = volume * (1 - rim) - 0.054 * rim;
      p.setXYZ(
        i,
        (0.339 + d) * sin(a) * x,
        (0.287 + d) * cos(a) + 0.012,
        (0.309 + d) * sin(a) * z - 0.008,
      );
      colors.push(
        ...base
          .clone()
          .lerp(warm, Math.max(0, 0.23 + 0.24 * clump + 0.18 * crest) * t)
          .toArray(),
      );
    }
    g.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    g.computeVertexNormals();
    return g;
  }, [fringe]);
  useEffect(() => () => cap.dispose(), [cap]);
  return (
    <>
      <mesh geometry={cap} castShadow receiveShadow>
        <meshStandardMaterial vertexColors roughness={0.83} />
      </mesh>
      <Curve
        points={[
          [0.006, 0.29, -0.03],
          [0.029, 0.372, -0.038],
          [0.081, 0.452, -0.046],
        ]}
        radii={[0.072, 0.052, 0.009]}
        color={hair}
      />
      <Curve
        points={[
          [-0.029, 0.289, 0.013],
          [-0.068, 0.354, 0.026],
          [-0.126, 0.411, 0.017],
        ]}
        radii={[0.068, 0.045, 0.008]}
        color="#2d201b"
      />
      <Curve
        points={[
          [-0.029, 0.29, -0.105],
          [-0.045, 0.356, -0.13],
          [-0.024, 0.405, -0.191],
        ]}
        radii={[0.051, 0.038, 0.007]}
        color={hair}
      />
    </>
  );
}

function iris() {
  const g = new THREE.SphereGeometry(1, 40, 52);
  const p = g.attributes.position,
    colors = [];
  const dark = new THREE.Color("#211716"),
    brown = new THREE.Color("#623a28"),
    white = new THREE.Color("#fff5e4");
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i);
    const c = dark
      .clone()
      .lerp(
        brown,
        0.75 * smoothstep(y, 0.735, 0.81) * (1 - smoothstep(y, 0.81, 0.88)),
      )
      .lerp(white, 1 - smoothstep(y, 0.732, 0.759))
      .lerp(
        white,
        y > 0
          ? 0.9 * (1 - smoothstep(Math.hypot(x + 0.25, z + 0.21), 0.075, 0.174))
          : 0,
      );
    colors.push(...c.toArray());
  }
  g.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  return g.rotateX(PI / 2);
}
function eyelids(
  open: number,
  side: number,
  smile: number,
  sad: number,
  surprise: number,
  lift: number,
) {
  const g = new THREE.BufferGeometry(),
    pos = [],
    colors = [],
    indices = [];
  const base = new THREE.Color(skin),
    shade = new THREE.Color("#683927");
  const rows = 12;
  for (const sign of [1, -1]) {
    const first = pos.length / 3;
    for (let i = 0; i <= 36; i++) {
      const u = sin(PI * (i / 36 - 0.5)),
        h = sqrt(1 - u * u);
      const seam = (0.49 * smile - 0.16) * h - 0.13 * sad * u * side;
      const upper = 0.66 + lift + 0.76 * surprise - 0.26 * sad - 0.17 * smile;
      const lower = 1.22 - 0.46 * smile;
      const edge =
        seam + open * (sign === 1 ? upper : -lower) * (1 - 0.18 * u * u);
      for (let j = 0; j <= rows; j++) {
        const a = lerp(edge, sign * 1.98, j / rows);
        pos.push(u * 1.04, h * sin(a) * 1.04, h * cos(a) * 1.04);
        colors.push(
          ...base
            .clone()
            .lerp(shade, j === 0 ? 0.88 - 0.64 * open : j === 1 ? 0.09 : 0)
            .toArray(),
        );
        if (i && j) {
          const k = first + i * (rows + 1) + j,
            l = k - rows - 1;
          if (sign > 0) indices.push(l - 1, k - 1, k, l - 1, k, l);
          else indices.push(l - 1, k, k - 1, l - 1, l, k);
        }
      }
    }
  }
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  g.setIndex(indices);
  g.computeVertexNormals();
  const normals = g.attributes.normal,
    v = new THREE.Vector3(),
    tangent = new THREE.Vector3();
  for (let i = 0; i < normals.count; i++) {
    v.fromBufferAttribute(normals, i)
      .lerp(
        tangent.set(0.1 * pos[3 * i], 0.05 + 0.12 * pos[3 * i + 1], 1),
        0.87 - 0.61 * open,
      )
      .normalize();
    normals.setXYZ(i, v.x, v.y, v.z);
  }
  return g;
}

type FaceProps = {
  fringe: boolean;
  expression: LoleExpression;
  preset: MouthPreset;
  feeling?: LoleFeeling;
  gaze: [number, number];
  brow?: readonly number[];
  speech: number;
  tired: boolean;
  blink: number;
};
export function LoleFace({
  fringe,
  expression,
  preset,
  feeling,
  gaze,
  brow,
  speech,
  tired,
  blink,
}: FaceProps) {
  const laugh = feeling?.laugh ?? 0,
    sad = feeling?.sad ?? 0,
    surprise = feeling?.surprise ?? (preset === "shock_o" ? 1 : 0);
  const smile = Math.max(
    laugh,
    feeling?.smile ?? (preset === "smile" ? 0.62 : 0),
  );
  const open =
    THREE.MathUtils.clamp((blink - 0.08) / 0.92, 0, 1) *
    (1 - smoothstep(laugh, 0.4, 0.94)) *
    (tired ? 0.61 : 1);
  const serious = expression === "serious" || expression === "whisper";
  // Leave the seam, blink and directed reactions on B's original curves.
  const lift =
    fringe && !serious && !tired
      ? 0.19 *
        smoothstep(blink, 0.7, 1) *
        (1 -
          smoothstep(
            Math.max(
              smile,
              sad,
              surprise,
              Math.abs(gaze[0]),
              Math.abs(gaze[1]),
              feeling?.deadpan ?? 0,
            ),
            0,
            0.6,
          ))
      : 0;
  const ball = useMemo(iris, []);
  const lids = useMemo(
    () =>
      [-1, 1].map((side) => eyelids(open, side, smile, sad, surprise, lift)),
    [open, smile, sad, surprise, lift],
  );
  const lips = useMemo(() => {
    const g = new THREE.PlaneGeometry(2, 2, 40, 28),
      p = g.attributes.position,
      colors = [];
    const wine = new THREE.Color("#4c191a"),
      tongue = new THREE.Color("#ee8170"),
      teeth = new THREE.Color("#fff0d3");
    for (let i = 0; i < p.count; i++) {
      const u = p.getX(i),
        v = p.getY(i),
        width = 0.05 + 0.021 * smile - 0.023 * surprise;
      const x = u * width + 0.005 * smile;
      const y =
        -0.104 +
        (0.019 * smile - 0.022 * sad) * u * u +
        0.009 * smile * u +
        (0.005 + 0.028 * speech + 0.015 * laugh + 0.014 * surprise) *
          v *
          sqrt(1 - u * u);
      p.setXYZ(
        i,
        x,
        y,
        0.308 * sqrt(1 - (x / 0.341) ** 2 - (y / 0.287) ** 2) + 0.005,
      );
      const c = wine.clone();
      if (v > 0.36 + 0.65 * u * u && v < 0.93)
        c.lerp(teeth, Math.min(1, 3 * speech));
      if (v < -0.37 - 0.85 * u * u && v > -0.92)
        c.lerp(tongue, Math.min(1, 2 * speech));
      colors.push(...c.toArray());
    }
    g.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    g.computeVertexNormals();
    return g;
  }, [speech, smile, sad, surprise, laugh]);
  // Geometry supplied via mesh props is owned here, including animated replacements.
  useEffect(() => () => ball.dispose(), [ball]);
  useEffect(() => () => lids.forEach((lid) => lid.dispose()), [lids]);
  useEffect(() => () => lips.dispose(), [lips]);
  return (
    <>
      {[-1, 1].map((side, i) => (
        <group key={side}>
          <group
            position={[side * 0.108, 0.022, 0.285 - 0.009 * (1 - open)]}
            rotation={[0, side * 0.235, 0]}
            scale={[0.046, 0.041, 0.026]}
          >
            <mesh
              geometry={ball}
              rotation={[
                -0.33 * gaze[1] + 0.04,
                0.46 * gaze[0] - side * 0.155,
                0,
              ]}
            >
              <meshStandardMaterial vertexColors roughness={0.84} />
            </mesh>
            <mesh geometry={lids[i]}>
              <meshStandardMaterial vertexColors roughness={0.91} />
            </mesh>
          </group>
          <Curve
            points={[-1, -0.62, 0, 0.62, 1].map((u) => {
              const x = side * 0.108 + 0.052 * u;
              const y =
                0.097 +
                0.031 * surprise +
                (brow?.[i] ?? 0) +
                0.005 * (1 - u * u) +
                u * side * ((serious ? 0.01 : 0) - 0.022 * sad) +
                0.006 * smile * side;
              return [
                x,
                y,
                0.308 * sqrt(1 - (x / 0.341) ** 2 - (y / 0.287) ** 2) + 0.006,
              ];
            })}
            radii={[0.009, 0.017, 0.018, 0.017, 0.009]}
            color="#231916"
            flattenZ={0.72}
          />
        </group>
      ))}
      <mesh geometry={lips}>
        <meshStandardMaterial vertexColors roughness={0.8} />
      </mesh>
    </>
  );
}
