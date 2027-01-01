import { IjalTwoBlock } from "./IjalTwoBlock";
import { useMemo } from "react";
import * as THREE from "three";
import { TaperedClayCurve3D as Curve } from "./ClaySculptHelpers";
import type { Feeling } from "./IjalFinish";

export type HeadStudy = "classic" | "wave" | "twoBlock";
const pi = Math.PI;
const clamp = THREE.MathUtils.clamp;
const smooth = THREE.MathUtils.smoothstep;

// A polar mesh paints a single soft glint into the iris. Rotate the whole
// sphere for gaze so the limbus and pupil keep their circular cross sections.
function globe(classic: boolean) {
  const g = new THREE.SphereGeometry(1, 48, 64);
  const p = g.attributes.position,
    colors = [];
  const white = new THREE.Color("#fff5e4"),
    pupil = new THREE.Color("#251813");
  const iris = new THREE.Color(classic ? "#543121" : "#794329");
  const rim = new THREE.Color("#36201a"),
    glint = new THREE.Color("#fff7e2");
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i);
    const angle = Math.acos(clamp(y, -1, 1));
    const radius = classic ? 0.733 : 0.709;
    const shine = Math.hypot(x + 0.218, z + 0.279);
    const c = pupil
      .clone()
      .lerp(iris, smooth(angle, radius - 0.23, radius - 0.1) * (0.7 + 0.3 * z))
      .lerp(rim, smooth(angle, radius - 0.085, radius - 0.035))
      .lerp(white, smooth(angle, radius - 0.02, radius + 0.02))
      .lerp(glint, y > 0 ? 0.89 * (1 - smooth(shine, 0.08, 0.174)) : 0);
    colors.push(...c.toArray());
  }
  g.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  return g.rotateX(pi / 2);
}

// At each horizontal slice, both lids wrap the globe along the same meridian.
// Move their meeting line up with the cheeks. The edge tint fades as they open.
function lids(
  classic: boolean,
  opening: number,
  joy: number,
  sad: number,
  laugh: number,
  side: number,
  soft: boolean,
) {
  const pos = [],
    colors = [],
    indices = [];
  const skin = new THREE.Color("#d29968"),
    crease = new THREE.Color("#733c28");
  const cols = 40,
    rows = 14;
  for (const sign of [1, -1]) {
    const start = pos.length / 3;
    for (let i = 0; i <= cols; i++) {
      const u = Math.sin(pi * (i / cols - 0.5)),
        span = Math.sqrt(1 - u * u);
      const seam =
        (0.45 * laugh + 0.11 * joy - 0.13) * (1 - u * u) -
        0.09 * u * u -
        0.11 * side * u * sad;
      const top = (classic ? 1.22 : 0.846) - 0.21 * sad - 0.18 * joy;
      const bottom = (classic ? 1.28 : 1.16) - 0.44 * joy;
      const edge =
        seam +
        opening *
          (sign > 0 ? top : -bottom) *
          (classic ? 1 - 0.14 * u * u : 1 - 0.48 * u * u) +
        side * u * opening * (classic ? 0 : 0.09);
      for (let j = 0; j <= rows; j++) {
        const v = j / rows;
        const a = THREE.MathUtils.lerp(edge, sign * 2.05, v);
        const r = 1.034 + 0.038 * Math.sin(pi * v);
        pos.push(u * r, Math.sin(a) * span * r, Math.cos(a) * span * r);
        const shade =
          j === 0
            ? 0.16 + 0.8 * (1 - Math.min(1, opening))
            : j === 1
              ? 0.04
              : 0;
        colors.push(...skin.clone().lerp(crease, shade).toArray());
        if (i && j) {
          const k = start + i * (rows + 1) + j,
            prev = k - rows - 1;
          if (sign > 0) indices.push(prev - 1, k - 1, k, prev - 1, k, prev);
          else indices.push(prev - 1, k, k - 1, prev - 1, prev, k);
        }
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  g.setIndex(indices);
  g.computeVertexNormals();
  if (soft) {
    // Blend the lid into the tangent of the cheek as the crease closes.
    // Keep the physical occlusion and the circular iris intact.
    const normals = g.getAttribute("normal");
    const n = new THREE.Vector3();
    const tangent = new THREE.Vector3();
    const closed = 1 - smooth(opening, 0.02, 0.92);
    for (let i = 0; i < normals.count; i++) {
      n.fromBufferAttribute(normals, i);
      const u = pos[i * 3],
        v = pos[i * 3 + 1];
      const amount =
        closed * (0.855 + 0.14 * smooth(Math.hypot(u, v), 0.4, 0.96));
      n.lerp(
        tangent.set(0.074 * u + side * 0.027, 0.094 * v + 0.06, 1),
        amount,
      ).normalize();
      normals.setXYZ(i, n.x, n.y, n.z);
    }
  }
  return g;
}

function Eye({
  soft,
  classic,
  gaze,
  opening,
  joy,
  sad,
  laugh,
  side,
}: {
  classic: boolean;
  soft: boolean;
  gaze: readonly number[];
  opening: number;
  joy: number;
  sad: number;
  laugh: number;
  side: number;
}) {
  const ball = useMemo(() => globe(classic), [classic]);
  const skin = useMemo(
    () => lids(classic, opening, joy, sad, laugh, side, soft),
    [classic, opening, joy, sad, laugh, side, soft],
  );
  return (
    <group
      position={[
        side * 0.11,
        0.025,
        0.289 - (soft ? 0.011 * (1 - smooth(opening, 0.02, 0.68)) : 0),
      ]}
      rotation={[0, side * 0.235, 0]}
      scale={classic ? [0.046, 0.046, 0.026] : [0.048, 0.045, 0.026]}
    >
      <mesh
        geometry={ball}
        rotation={[-0.28 * gaze[1], 0.444 * gaze[0] - side * 0.161, 0]}
      >
        <meshStandardMaterial vertexColors roughness={0.82} />
      </mesh>
      <mesh geometry={skin}>
        <meshStandardMaterial vertexColors roughness={0.88} />
      </mesh>
    </group>
  );
}

export function StudyEyes({
  study,
  feel,
  gaze,
  open,
  brow,
}: {
  study: HeadStudy;
  feel: Feeling;
  gaze: readonly number[];
  open: number;
  brow: number;
}) {
  const classic = study !== "wave",
    joy = Math.max(0, feel.smile),
    sad = Math.max(0, -feel.smile);
  const { surprise, laugh, doubt } = feel;
  // S3 blink reaches 0.08 at rest. Remap it to full contact without a visibility switch.
  const opening =
    clamp((open - 0.08) / 0.92, 0, 1) *
    (1 - smooth(laugh, 0.5, 0.94)) *
    (1 + 0.26 * surprise - 0.12 * sad);
  return (
    <>
      {[-1, 1].map((side) => {
        const base =
          0.124 + brow + 0.007 * surprise + 0.003 * joy + side * 0.014 * doubt;
        const slope = -side * (0.022 * sad + 0.014 * doubt) + 0.006 * doubt;
        const width = classic ? 0.046 : 0.055;
        return (
          <group key={side}>
            <Eye
              soft={study === "twoBlock"}
              {...{ classic, gaze, opening, joy, sad, laugh, side }}
            />
            <Curve
              points={[-1, -0.57, 0, 0.57, 1].map((u) => {
                const x = 0.11 * side + width * u;
                const y =
                  base +
                  slope * u +
                  (classic
                    ? 0.007 * (1 - u * u)
                    : 0.012 * (1 - (u - 0.18 * side) ** 2));
                return [
                  x,
                  y,
                  0.311 * Math.sqrt(1 - (x / 0.351) ** 2 - (y / 0.29) ** 2) +
                    0.008,
                ];
              })}
              radii={(classic
                ? [0.009, 0.013, 0.014, 0.012, 0.006]
                : [0.01, 0.014, 0.012, 0.009, 0.002]
              ).map((r, i, a) => (side > 0 ? r : a[4 - i]))}
              color="#3a241b"
              flattenZ={0.76}
            />
          </group>
        );
      })}
    </>
  );
}

// Continuous scalp with a rolled-under rim. The part is a valley in the
// surface and the asymmetric mass follows the sweep from crown to temple.
function sculpt(classic: boolean) {
  const g = new THREE.SphereGeometry(1, 144, 68, 0, pi * 2, 0, pi / 2);
  const p = g.attributes.position;
  const colors = [];
  const dark = new THREE.Color("#35231e"),
    warm = new THREE.Color("#503124");
  const bell = (n: number) => Math.exp(-n * n);
  for (let i = 0; i < p.count; i++) {
    const t = (Math.acos(clamp(p.getY(i), 0, 1)) * 2) / pi;
    const phi = Math.atan2(p.getZ(i), p.getX(i)),
      x = Math.cos(phi),
      front = Math.max(0, Math.sin(phi));
    const s = classic ? x : -x;
    const part = 0.48 - 0.32 * (1 - t);
    const bank = bell((s + 0.38) / 0.54);
    const notch = bell((s - part) / 0.105);
    const side = bell((s - 0.71) / 0.24);
    const line =
      1.79 -
      front ** 0.94 *
        (0.994 -
          0.123 * bank +
          0.038 * notch -
          0.105 * side +
          (classic ? 0 : 0.054));
    const a = t * line;
    const rim = smooth(t, 0.91, 1);
    const crest = classic ? 0.731 - 0.34 * s - 0.26 * s * s : 0.62 - 0.24 * s;
    const fold =
      bell((t - crest) / (classic ? 0.173 : 0.29)) * bell((s + 0.25) / 0.61);
    const channel = bell((t - crest + 0.226) / 0.055) * bell((s + 0.35) / 0.52);
    const returnWave =
      bell((t - 0.53 + 0.24 * s) / 0.19) * bell((s - 0.71) / 0.28);
    const comb = front ** 0.84 * smooth(t, 0, 0.29) * (1 - rim);
    const mass =
      comb *
      ((classic ? 0.27 : 0.19) * fold -
        0.065 * channel -
        0.082 * notch +
        0.116 * returnWave);
    const r = 1 + mass - 0.27 * rim ** 2;
    const roll = classic ? 0.12 : 0.14;
    p.setXYZ(
      i,
      0.36 * x * Math.sin(a) * r,
      0.035 + 0.317 * Math.cos(a) + mass * roll - 0.043 * rim,
      0.324 * Math.sin(phi) * Math.sin(a) * r,
    );
    colors.push(
      ...dark
        .clone()
        .lerp(warm, comb * (0.72 * fold + 0.35 * returnWave))
        .toArray(),
    );
  }
  g.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  g.computeVertexNormals();
  return g;
}
export function StudyHair({ study }: { study: HeadStudy }) {
  if (study === "twoBlock") return <IjalTwoBlock />;
  return <OriginalHair classic={study === "classic"} />;
}
function OriginalHair({ classic }: { classic: boolean }) {
  const cap = useMemo(() => sculpt(classic), [classic]);
  return (
    <>
      <mesh geometry={cap} castShadow receiveShadow>
        <meshStandardMaterial vertexColors roughness={0.85} />
      </mesh>
      {classic ? (
        <Curve
          points={[
            [0.111, 0.234, 0.211],
            [0.024, 0.215, 0.266],
            [-0.07, 0.211, 0.269],
            [-0.177, 0.198, 0.231],
            [-0.257, 0.143, 0.165],
          ]}
          radii={[0.004, 0.027, 0.034, 0.026, 0.005]}
          color="#462a1e"
          flattenZ={0.9}
          tubularSegments={42}
          radialSegments={20}
        />
      ) : (
        <Curve
          points={[
            [-0.117, 0.234, 0.213],
            [-0.024, 0.249, 0.242],
            [0.089, 0.258, 0.225],
            [0.178, 0.235, 0.212],
            [0.25, 0.187, 0.166],
            [0.289, 0.114, 0.091],
          ]}
          radii={[0.006, 0.049, 0.081, 0.074, 0.042, 0.005]}
          color="#43291e"
          flattenZ={0.9}
          tubularSegments={40}
          radialSegments={20}
        />
      )}
    </>
  );
}
