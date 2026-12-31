import React, { createContext, useContext, useEffect, useMemo } from "react";
import { Color, InstancedMesh, Object3D, CylinderGeometry, MeshStandardMaterial, SphereGeometry } from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { random } from "remotion";
import { useCanvasTexture } from "../../StudioBase3D";
import type { Point } from "../../universe/ShotCamera";

export const range = (n: number) => Array.from({ length: n }, (_, i) => i);
export const sides = [-1, 1];
export const ivory = "#fff0cd";
export const iron = "#224554";
export const teak = "#995239";

export type Finish = (color: string) => MeshStandardMaterial;
function createClay(surface?: Finish) {
  const geometry = {
    block: new RoundedBoxGeometry(1, 1, 1, 1, 0.045),
    orb: new SphereGeometry(1, 16, 12),
    rod: new CylinderGeometry(1, 1, 1, 18),
    pot: new CylinderGeometry(1, 0.71, 1, 24),
  };
  const finishes = new Map<string, MeshStandardMaterial>();
  return {
    geometry,
    detailed: !!surface,
    material(color: string) {
      let finish = finishes.get(color);
      if (!finish) {
        finish = surface?.(color) ?? new MeshStandardMaterial({ color, roughness: 0.85 });
        finishes.set(color, finish);
      }
      return finish;
    },
    dispose() {
      Object.values(geometry).forEach((g) => g.dispose());
      finishes.forEach((m) => m.dispose());
    },
  };
}

const Clay = createContext<ReturnType<typeof createClay> | null>(null);
export function ClayLibrary({ children, surface }: React.PropsWithChildren<{ surface?: Finish }>) {
  const kit = useMemo(() => createClay(surface), [surface]);
  useEffect(() => () => kit.dispose(), [kit]);
  return <Clay.Provider value={kit}>{children}</Clay.Provider>;
}

// Dimensions are full extents for blocks, radii for ellipsoids and X/Z radii for posts.
export function Form({
  at,
  size,
  color,
  kind = "block",
  turn,
  shadow = true,
}: {
  at: Point;
  size: Point;
  color: string;
  kind?: "block" | "orb" | "rod" | "pot";
  turn?: Point;
  shadow?: boolean;
}) {
  const kit = useContext(Clay);
  if (!kit) throw new Error("Form requires ClayLibrary");
  return (
    <mesh
      geometry={kit.geometry[kind]}
      material={kit.material(color)}
      position={at}
      scale={size}
      rotation={turn}
      castShadow={shadow}
      receiveShadow
    />
  );
}

export function Contact({ x, z, w, d, y = 0 }: { x: number; z: number; w: number; d: number; y?: number }) {
  return (
    <mesh position={[x, y + 0.003, z]} rotation={[-Math.PI / 2, 0, 0]} scale={[w / 2, d / 2, 1]}>
      <circleGeometry args={[1, 32]} />
      <meshBasicMaterial transparent color="#543023" opacity={0.16} depthWrite={false} />
    </mesh>
  );
}

export function Glazing({ at, w, h, clear = false }: { at: Point; w: number; h: number; clear?: boolean }) {
  const glass = useCanvasTexture("facade-glass-" + clear, 256, 256, (ctx, w, h) => {
    const light = ctx.createLinearGradient(0, 0, 0, h);
    light.addColorStop(0, clear ? "#abf0ff58" : "#438393");
    light.addColorStop(1, clear ? "#6bafc414" : "#183c4e");
    ctx.fillStyle = light;
    ctx.fillRect(0, 0, w, h);
    ctx.transform(1, 0, -0.56, 1, 0, 0);
    ctx.fillStyle = "#fff9db2e";
    for (const x of [74, 119, 265]) ctx.fillRect(x, 0, x === 119 ? 9 : 34, h);
  });
  return (
    <mesh position={at}>
      <planeGeometry args={[w, h]} />
      <meshBasicMaterial transparent={clear} depthWrite={!clear} map={glass} />
    </mesh>
  );
}

export function GardenPot({
  at,
  scale = 1,
  flowers = false,
}: {
  at: Point;
  scale?: number;
  flowers?: boolean;
}) {
  return (
    <group position={at} scale={scale}>
      <Form kind="pot" at={[0, 0.17, 0]} size={[0.23, 0.34, 0.23]} color={flowers ? "#e09e45" : "#b65538"} />
      <Form kind="rod" at={[0, 0.33, 0]} size={[0.25, 0.083, 0.25]} color={flowers ? "#ffe1a4" : "#e99365"} />
      <Form kind="rod" at={[0, 0.37, 0]} size={[0.21, 0.02, 0.21]} color="#5d392d" />
      {range(11).map((i) => (
        <group key={i} rotation={[0, i * 2.4, 0]}>
          <Form
            kind="orb"
            at={[0, 0.52 + 0.16 * random(i), 0.13]}
            size={[0.105, 0.22 + 0.14 * random(i + 3), 0.061]}
            turn={[0.35 + i * 0.086, 0, 0]}
            color={["#287c54", "#72a23f", "#458e40"][i % 3]}
          />
          {flowers && i % 2 === 0 && (
            <Form
              kind="orb"
              at={[0, 0.76 + 0.18 * random(i), 0.186]}
              size={[0.084, 0.07, 0.092]}
              color={i % 4 ? "#ed5470" : "#ffb0a6"}
            />
          )}
        </group>
      ))}
    </group>
  );
}

// One draw per crown. Place pairs of small clay leaves on the outer
// lobes, using the same spiral and heights as the supporting spheres.
function LeafPairs() {
  const ref = React.useRef<InstancedMesh>(null);
  React.useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const leaf = new Object3D();
    for (let i = 0; i < 12; i++) {
      const a = i * 2.4;
      for (let j = 0; j < 3; j++) {
        const b = a + (j - 1) * 0.54;
        const tilt = random(i * 3 + j + 23) * 1.5 - 0.55;
        const r = Math.cos(tilt);
        for (const side of sides) {
          leaf.position.set(
            Math.cos(a) * 0.84 + Math.cos(b) * r * 0.81 - side * Math.sin(b) * 0.069,
            2.48 + random(i) * 0.9 + Math.sin(tilt) * (0.7 + random(i + 2) * 0.25),
            Math.sin(a) * 0.68 + Math.sin(b) * r * 0.75 + side * Math.cos(b) * 0.069,
          );
          leaf.rotation.set(0.54 * side, -b, -0.36, "YZX");
          leaf.scale.set(0.061, 0.155, 0.079);
          leaf.updateMatrix();
          const index = i * 6 + j * 2 + (side > 0 ? 1 : 0);
          mesh.setMatrixAt(index, leaf.matrix);
          mesh.setColorAt(index, new Color(["#749c38", "#548437", "#92b94d", "#3f8647"][index % 4]));
        }
      }
    }
    mesh.computeBoundingSphere();
  }, []);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, 72]} receiveShadow>
      <sphereGeometry args={[1, 8, 6]} />
      <meshStandardMaterial roughness={0.82} />
    </instancedMesh>
  );
}

export function Tree({ at, scale = 1 }: { at: Point; scale?: number }) {
  const kit = useContext(Clay);
  return (
    <group position={at} scale={scale}>
      {kit?.detailed && <LeafPairs />}
      <Form kind="rod" at={[0, 1.26, 0]} size={[0.14, 2.52, 0.14]} color="#7c4933" />
      {sides.map((s) => (
        <Form
          key={s}
          kind="rod"
          at={[s * 0.32, 1.91, 0]}
          turn={[0, 0, -s * 0.69]}
          size={[0.08, 1.25, 0.08]}
          color="#7c4933"
        />
      ))}
      {range(12).map((i) => (
        <Form
          key={i}
          kind="orb"
          at={[Math.cos(i * 2.4) * 0.84, 2.48 + random(i) * 0.9, Math.sin(i * 2.4) * 0.68]}
          size={[0.82, 0.7 + random(i + 2) * 0.25, 0.76]}
          color={["#377543", "#58933d", "#96bd45", "#438842"][i % 4]}
        />
      ))}
    </group>
  );
}

export function Backdrop({ warm = false }: { warm?: boolean }) {
  const sky = useCanvasTexture("location-sky-" + warm, 32, 512, (ctx, w, h) => {
    const gradient = ctx.createLinearGradient(0, 0, 0, h);
    gradient.addColorStop(0, warm ? "#9e7baf" : "#459bdc");
    gradient.addColorStop(0.47, warm ? "#ffbb81" : "#93dff5");
    gradient.addColorStop(0.82, warm ? "#ffdda1" : "#fff5c9");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, w, h);
  });
  return (
    <>
      <mesh position={[0, 7, -19]}>
        <planeGeometry args={[110, 27]} />
        <meshBasicMaterial map={sky} fog={false} />
      </mesh>
      {[-8, -3, 4, 9].map((x, i) => (
        <group key={x} position={[x, 6.5 + (i % 3) * 1.05, -11]}>
          {[-1, 0, 1].map((j) => (
            <mesh key={j} position={[j, 0, 0]} scale={[1.4, j ? 0.32 : 0.72, 0.6]}>
              <sphereGeometry args={[1, 16, 12]} />
              <meshBasicMaterial color={warm ? "#ffe0b4" : "#fffdf2"} fog={false} />
            </mesh>
          ))}
        </group>
      ))}
      <Form at={[0, -0.23, -6.8]} size={[34, 0.2, 11]} color="#91ae68" shadow={false} />
      {range(10).map((i) => (
        <Form
          key={i}
          at={[(i - 5) * 2.7, 1.15, -8 - random(i) * 2]}
          size={[2.8, 2.8 + random(i) * 4, 3]}
          color={i % 2 ? "#8195ae" : "#7799a0"}
          shadow={false}
        />
      ))}
    </>
  );
}
