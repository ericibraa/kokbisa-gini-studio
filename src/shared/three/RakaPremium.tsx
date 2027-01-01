import { useMemo, useEffect, type ComponentProps } from "react";
import * as THREE from "three";
import { SkinnedClayBody } from "./IjalOrganicBody";
import { useKnitFabricBumpTexture } from "./StudioBase3D";
import { TaperedClayCurve3D as Curve } from "./ClaySculptHelpers";
import { iris, eyelids } from "./clayEyes";
import type { RakaExpression } from "./OfficeCharacters3D";
import type { MouthPreset } from "./ClayCharacterPrimitives";

const { sin, cos, PI, sqrt, exp } = Math;
const bell = (x: number) => exp(-x * x);
const { smoothstep, clamp } = THREE.MathUtils;
export type RakaFeeling = {
  doubt?: number;
  sad?: number;
  smile?: number;
  relief?: number;
};

export function RakaBody(
  props: Omit<ComponentProps<typeof SkinnedClayBody>, "knit" | "cream">,
) {
  const knit = useKnitFabricBumpTexture(8, 6);
  return (
    <SkinnedClayBody
      {...props}
      dressShirt
      knit={knit}
      cream="#94a3b8"
      toe="#ffffff"
    />
  );
}

export function RakaTrim() {
  return (
    <>
      <Curve
        points={[
          [0, 0, 0.155],
          [0, 0.045, 0.17],
          [0, 0.19, 0.171],
          [0, 0.32, 0.173],
          [0, 0.41, 0.165],
          [0, 0.48, 0.123],
        ]}
        radii={[0.011, 0.014, 0.014, 0.014, 0.015, 0.012]}
        color="#a2e1fc"
        flattenZ={0.44}
      />
      {[0.055, 0.141, 0.227, 0.313, 0.399].map((y) => (
        <mesh
          key={y}
          position={[0, y, y > 0.39 ? 0.171 : 0.179]}
          scale={[1, 1, 0.5]}
          castShadow
        >
          <sphereGeometry args={[0.008, 12, 8]} />
          <meshStandardMaterial color="#fcf7e7" />
        </mesh>
      ))}
      {[-1, 1].map((s) => (
        <Curve
          key={s}
          points={[
            [0.046 * s, 0.412, 0.173],
            [0.067 * s, 0.461, 0.14],
            [0.102 * s, 0.5, 0.069],
            [0.09 * s, 0.51, -0.063],
          ]}
          radii={[0.005, 0.046, 0.033, 0.017]}
          color="#b5eaff"
          flattenZ={0.44}
        />
      ))}
      <Curve
        points={[
          [0.057, 0.306, 0.167],
          [0.105, 0.293, 0.153],
          [0.153, 0.307, 0.128],
        ]}
        radii={[0.003, 0.005, 0.003]}
        color="#69b4dc"
      />
      <Curve
        points={[
          [0.057, 0.306, 0.167],
          [0.057, 0.25, 0.166],
          [0.103, 0.219, 0.15],
          [0.15, 0.249, 0.128],
          [0.153, 0.307, 0.128],
        ]}
        radii={[0.001, 0.002, 0.002, 0.002, 0.001]}
        color="#65b0d9"
      />
    </>
  );
}

// Roll the front up from the temples. Furrows bend around an off-centre crest.
export function RakaHair({ headset }: { headset: boolean }) {
  const cap = useMemo(() => {
    const g = new THREE.SphereGeometry(1, 176, 56, 0, 2 * PI, 0, PI / 2);
    const p = g.attributes.position,
      colors: number[] = [];
    const dark = new THREE.Color("#271d1b"),
      light = new THREE.Color("#674634");
    for (let i = 0; i < p.count; i++) {
      const t = (Math.acos(clamp(p.getY(i), -1, 1)) * 2) / PI;
      const phi = Math.atan2(p.getX(i), p.getZ(i)),
        x = sin(phi),
        z = cos(phi);
      const front = smoothstep(z, 0.08, 0.88);
      const edge =
        1.59 +
        0.39 * Math.max(-z, 0) -
        front *
          (0.55 +
            0.072 * x +
            0.093 * bell((phi + 0.47) / 0.18) -
            0.047 * bell((phi - 0.04) / 0.31));
      const a = t * edge;
      const wave = phi - 0.52 * sin(2.7 * t) * front + 0.11 * sin(3 * phi + t);
      const relief =
        (0.003 * cos(18 * wave) +
          0.0017 * sin(31 * wave + 3 * t) +
          0.0007 * cos(57 * wave)) *
        smoothstep(t, 0, 0.36);
      const roll = front * bell((t - 0.54) / 0.36) * bell((phi - 0.2) / 0.88);
      const rim = smoothstep(t, 0.91, 1);
      const d =
        (0.024 + 0.018 * (1 - t) + 0.047 * roll + relief) * (1 - rim) -
        0.036 * rim;
      p.setXYZ(
        i,
        (0.328 + d) * sin(a) * x + 0.025 * roll,
        (0.286 + d) * cos(a) + 0.009 + 0.045 * roll,
        (0.298 + d) * sin(a) * z + 0.027 * roll - 0.005,
      );
      colors.push(
        ...dark
          .clone()
          .lerp(
            light,
            clamp(0.13 + 0.21 * roll + relief * 37 - 0.08 * rim, 0, 0.65),
          )
          .toArray(),
      );
    }
    g.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    g.computeVertexNormals();
    return g;
  }, []);
  useEffect(() => () => cap.dispose(), [cap]);
  return (
    <mesh
      geometry={cap}
      scale={headset ? [0.96, 0.94, 1] : 1}
      castShadow
      receiveShadow
    >
      <meshStandardMaterial vertexColors roughness={0.81} />
    </mesh>
  );
}

const surface = (x: number, y: number) =>
  0.298 * sqrt(1 - (x / 0.3278) ** 2 - (y / 0.28608) ** 2);
export function RakaFace({
  expression,
  feeling = {},
  worried,
  blink,
  gaze,
  brow,
  speech,
  preset,
  skin,
}: {
  expression: RakaExpression;
  feeling?: RakaFeeling;
  worried: boolean;
  blink: number;
  gaze: [number, number];
  brow: number;
  speech: number;
  preset: MouthPreset;
  skin: string;
}) {
  const doubt = feeling.doubt ?? (expression === "awkward" ? 0.7 : 0);
  const sad = feeling.sad ?? (worried ? 0.78 : 0);
  const relief = feeling.relief ?? 0;
  const smile =
    feeling.smile ??
    (preset === "smile" ? 0.8 : expression === "polite" ? 0.28 : 0);
  const shock = Number(preset === "shock_o" || expression === "shocked");
  const open = clamp(blink, 0, 1) * (1 - 0.12 * doubt - 0.21 * relief);
  const ball = useMemo(iris, []);
  const lids = useMemo(
    () =>
      [-1, 1].map((s) =>
        eyelids(
          open,
          s,
          smile * 0.64,
          sad,
          shock * 0.65,
          0.38 - 0.075 * s * doubt,
          skin,
        ),
      ),
    [open, smile, sad, shock, doubt, skin],
  );
  useEffect(() => () => ball.dispose(), [ball]);
  useEffect(() => () => lids.forEach((g) => g.dispose()), [lids]);
  const lip = useMemo(() => {
    const g = new THREE.PlaneGeometry(2, 2, 36, 24),
      p = g.attributes.position,
      colors: number[] = [];
    const inside = new THREE.Color("#5c2420"),
      teeth = new THREE.Color("#fff4d8"),
      tongue = new THREE.Color("#cf7061");
    for (let i = 0; i < p.count; i++) {
      const u = p.getX(i),
        v = p.getY(i);
      const x = u * (0.042 + 0.016 * smile - 0.009 * doubt - 0.016 * shock);
      const y =
        -0.106 +
        (0.023 * smile - 0.015 * sad) * u * u -
        0.005 * doubt * u +
        0.005 * relief +
        v *
          (0.005 + 0.029 * speech + 0.009 * shock) *
          sqrt(Math.max(0, 1 - u * u));
      p.setXYZ(i, x, y, surface(x, y) + 0.004);
      const c = inside.clone();
      if (v > 0.46 + 0.43 * u * u && v < 0.97)
        c.lerp(teeth, smoothstep(speech, 0.18, 0.53));
      if (v < -0.53 - 0.5 * u * u) c.lerp(tongue, smoothstep(speech, 0.2, 0.7));
      colors.push(...c.toArray());
    }
    g.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    g.computeVertexNormals();
    return g;
  }, [speech, doubt, smile, sad, shock, relief]);
  useEffect(() => () => lip.dispose(), [lip]);
  return (
    <>
      {[-1, 1].map((side, i) => (
        <group key={side}>
          <group
            position={[side * 0.106, 0.028, 0.276 - 0.008 * (1 - open)]}
            rotation={[0, side * 0.25, 0]}
            scale={[0.041, 0.042, 0.027]}
          >
            <mesh
              geometry={ball}
              rotation={[
                -clamp(gaze[1] * 35, -0.58, 0.58),
                clamp(gaze[0] * 36, -0.56, 0.56) - side * 0.17,
                0,
              ]}
            >
              <meshStandardMaterial vertexColors roughness={0.79} />
            </mesh>
            <mesh geometry={lids[i]}>
              <meshStandardMaterial vertexColors roughness={0.87} />
            </mesh>
          </group>
          <Curve
            points={[-1, -0.58, 0, 0.57, 1].map((u) => {
              const x = side * (0.106 + 0.048 * u),
                y =
                  0.101 +
                  brow +
                  0.012 * (1 - u * u) -
                  0.004 * u +
                  0.021 * shock +
                  0.011 * side * doubt -
                  (0.016 * sad + 0.006 * doubt) * u -
                  0.006 * relief;
              return [x, y, surface(x, y) + 0.005];
            })}
            radii={[0.006, 0.012, 0.013, 0.01, 0.004]}
            color="#362520"
            flattenZ={0.7}
          />
        </group>
      ))}
      <mesh geometry={lip}>
        <meshStandardMaterial vertexColors roughness={0.86} />
      </mesh>
    </>
  );
}
