import { useMemo } from "react";
import * as THREE from "three";

const { sin, cos, PI, exp } = Math;
const { smoothstep: fade } = THREE.MathUtils;
const bell = (v: number) => exp(-v * v);

// Rings run out from the crown. Both layers turn under the head at the
// hairline. Index the seam cyclically so highlights continue across the nape.
function haircut(crop: boolean) {
  const columns = 192,
    rows = crop ? 32 : 80;
  const positions: number[] = [],
    colors: number[] = [],
    faces: number[] = [];
  const base = new THREE.Color(crop ? "#493027" : "#34221d");
  const light = new THREE.Color(crop ? "#644236" : "#56362a");
  for (let j = 0; j <= rows; j++) {
    const t = j / rows;
    for (let i = 0; i < columns; i++) {
      if (!crop && j === 0 && i > 0) break; // one shared crown vertex
      const phi = (2 * PI * i) / columns;
      const x = sin(phi),
        z = cos(phi),
        front = fade(z, 0.03, 0.94),
        back = fade(-z, 0, 0.86);
      const part = 0.46 - 0.3 * (1 - t);
      const main = bell((x + 0.39) / 0.59);
      const cleft = bell((x - part) / 0.154);
      // Raise the grade above each ear. Keep a soft neckline behind the jaw.
      const edge = crop
        ? 1.636 +
          (0.411 + 0.038 * sin(4 * phi - 0.36) + 0.014 * sin(9 * phi)) * back -
          0.95 * fade(z, 0.23, 0.81) -
          0.166 * bell((z + 0.024) / 0.185)
        : 1.29 +
          0.153 * back -
          front * (0.492 - 0.16 * main + 0.023 * cleft) +
          0.028 * sin(5 * phi + 0.8) +
          0.019 * sin(9 * phi - 0.4);
      const a = edge * (crop ? 0.52 + 0.48 * t : t);
      const rim = fade(t, crop ? 0.86 : 0.871, 1);
      const growth =
        phi + 0.27 * sin(phi + 0.5) * (1 - t) + 0.45 * (1 - t) ** 2;
      // Unequal lobes and a few shallow pressed grooves turn out from the whorl.
      const waves =
        12 * growth +
        0.57 * sin(5 * growth + 0.8) +
        0.42 * sin(3 * growth - 2 * t);
      const clumps =
        0.53 * cos(waves) +
        0.26 * cos(21 * growth + 0.6 * sin(4 * growth)) +
        0.21 * cos(7 * growth + 1);
      const fine =
        0.57 * cos(48 * growth + 0.8 * sin(9 * growth)) +
        0.43 * cos(35 * growth + 0.75 * sin(7 * growth + t));
      const crown = fade(t, 0, 0.36);
      const sweep = t + 0.415 * x + 0.15 * x * x;
      const bang = bell((sweep - 0.66) / 0.231) * main;
      const parting = cleft * bell((t - 0.66) / 0.42);
      const fold = bell((sweep - 0.49) / 0.049) * main;
      const temple = bell((x - 0.73) / 0.23) * bell((t - 0.71) / 0.29);
      const relief =
        front *
        (0.045 * bang - 0.012 * fold - 0.009 * parting + 0.023 * temple);
      // Fade the swirl before the fringe. A single curved fold takes over
      // above the brow instead of crossing two patterns of ridges.
      const comb = fade(front, 0.13, 0.86) * (1 - fade(x, 0.04, 0.54));
      const roll = bell((sweep - 0.712 - 0.086 * x * x) / 0.082) * main;
      const top = bell((sweep - 0.325) / 0.118) * main;
      const texture =
        (1 - comb) * clumps +
        comb *
          (1.16 * roll +
            0.82 * top -
            0.58 * fold +
            0.31 * cos(43 * sweep + 2 * x + sin(6 * x + t)) +
            0.13 * cos(69 * sweep - 4 * x * x));
      const grain =
        comb * cos(81 * sweep + 2 * sin(8 * x + 3 * t)) + (1 - comb) * fine;
      const volume = crop
        ? 0.006 + 0.00094 * fine + 0.0009 * clumps
        : 0.066 -
          0.04 * fade(t, 0.12, 0.92) +
          0.008 * main * front * crown +
          crown * (relief + 0.0062 * texture + 0.00081 * grain);
      const depth = volume * (1 - rim) - (crop ? 0.023 : 0.045) * rim * rim;
      const height = crop ? 0 : 0.013 * crown * front * main * (1 - rim);
      positions.push(
        (0.351 + depth) * sin(a) * x,
        (0.29 + depth) * cos(a) + height,
        (0.311 + depth) * sin(a) * z,
      );
      const warmth = crop
        ? 0.24 + 0.16 * fine + 0.08 * clumps
        : 0.28 + 0.35 * bang + 0.212 * texture + 0.066 * grain - 0.15 * parting;
      colors.push(
        ...base
          .clone()
          .lerp(light, Math.max(0, warmth) * (crop ? 1 : crown) * (1 - rim))
          .toArray(),
      );
      if (j) {
        const start = crop ? j * columns : 1 + (j - 1) * columns;
        const b = start + i,
          c = start + ((i + 1) % columns);
        if (!crop && j === 1) faces.push(0, b, c);
        else faces.push(b - columns, b, c, c, c - columns, b - columns);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  g.setIndex(faces);
  g.computeVertexNormals();
  return g;
}
export function IjalTwoBlock() {
  const layers = useMemo(() => [haircut(true), haircut(false)], []);
  return (
    <>
      {layers.map((geometry, i) => (
        <mesh key={i} geometry={geometry} castShadow receiveShadow>
          <meshStandardMaterial vertexColors roughness={i ? 0.79 : 0.91} />
        </mesh>
      ))}
    </>
  );
}
