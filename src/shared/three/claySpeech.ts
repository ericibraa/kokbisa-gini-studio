import * as THREE from "three";

export type MouthShape = {
  halfWidth: number;
  centerY: number;
  jawTravel: number;
  smileLift: number;
};

const { smoothstep } = THREE.MathUtils;
const lip = new THREE.Color("#722d29");
const interior = new THREE.Color("#501a21");
const enamel = new THREE.Color("#fff0d8");
const tongue = new THREE.Color("#dc7664");

export function speechPatch() {
  const patch = new THREE.PlaneGeometry(2, 2, 40, 28);
  patch.setAttribute(
    "color",
    new THREE.BufferAttribute(
      new Float32Array(patch.attributes.position.count * 3),
      3,
    ),
  );
  return patch;
}

// Keep the corners anchored to the expression. The jaw carries more
// of the vowel opening than the upper lip, even during a frown.
export function shapeSpeech(
  patch: THREE.PlaneGeometry,
  surface: (x: number, y: number) => number,
  shape: MouthShape,
  speech: number,
  smile: number,
  sad: number,
  annoyed: number,
) {
  const { position, uv, color } = patch.attributes;
  const width = shape.halfWidth + 0.014 * smile + 0.004 * speech - 0.003 * sad;
  const lift = 0.002 + shape.smileLift * smile - 0.015 * sad;
  const jaw = shape.jawTravel * speech;
  const reveal = smoothstep(speech, 0.12, 0.56);
  const tint = new THREE.Color();
  for (let i = 0; i < position.count; i++) {
    const u = 2 * uv.getX(i) - 1,
      v = 2 * uv.getY(i) - 1;
    const span = 1 - u * u;
    const x = u * width;
    const y =
      shape.centerY +
      lift * u * u +
      0.008 * annoyed * u -
      0.39 * jaw * span +
      v * (0.006 + jaw) * Math.sqrt(span);
    position.setXYZ(
      i,
      x,
      y,
      surface(x, y) + 0.0025 + 0.002 * span * (1 - v * v),
    );
    const inner =
      (1 - smoothstep(Math.abs(v), 0.78, 1)) *
      (1 - smoothstep(Math.abs(u), 0.68, 1));
    tint
      .copy(lip)
      .lerp(interior, inner * smoothstep(speech, 0, 0.3))
      .lerp(
        enamel,
        inner *
          reveal *
          smoothstep(v, 0.36 - 0.16 * smile, 0.55 - 0.16 * smile),
      )
      .lerp(
        tongue,
        inner *
          reveal *
          smoothstep(-v, 0.22 + 0.32 * u * u, 0.56 + 0.32 * u * u),
      );
    color.setXYZ(i, tint.r, tint.g, tint.b);
  }
  position.needsUpdate = color.needsUpdate = true;
  patch.computeVertexNormals();
  patch.computeBoundingSphere();
}
