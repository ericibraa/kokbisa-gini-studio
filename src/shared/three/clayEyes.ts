import * as THREE from "three";
const { PI, sin, cos, sqrt } = Math;
const { smoothstep, lerp } = THREE.MathUtils;
export function iris() {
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
export function eyelids(
  open: number,
  side: number,
  smile: number,
  sad: number,
  surprise: number,
  lift: number,
  skin: string,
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
