import { memo, useLayoutEffect, useRef } from "react";
import { InstancedMesh, Object3D } from "three";
import { useCanvasTexture } from "../../StudioBase3D";
import {
  Form,
  Glazing,
  GardenPot,
  Tree,
  iron,
  ivory,
  range,
  sides,
  teak,
} from "../locations/Clay";
import { Balcony, Gable, Plot } from "./Frontage";
import { commonsLots as lots, road } from "./commonsMap";
import type { Point } from "../../universe/ShotCamera";
const jade = "#17665b",
  red = "#b8442c",
  sun = "#ffbc41";

// Repeating battens, net cord and road furniture share a draw per run.
export function Row({
  at,
  size,
  delta,
  n,
  color,
}: {
  at: Point;
  size: Point;
  delta: Point;
  n: number;
  color: string;
}) {
  const ref = useRef<InstancedMesh>(null);
  useLayoutEffect(() => {
    const o = new Object3D(),
      mesh = ref.current!;
    o.scale.set(...size);
    for (let i = 0; i < n; i++) {
      o.position
        .set(...delta)
        .multiplyScalar(i)
        .add({ x: at[0], y: at[1], z: at[2] });
      o.updateMatrix();
      mesh.setMatrixAt(i, o.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [at, size, delta, n]);
  return (
    <instancedMesh
      ref={ref}
      args={[undefined, undefined, n]}
      castShadow
      receiveShadow
    >
      <boxGeometry />
      <meshStandardMaterial color={color} roughness={0.9} />
    </instancedMesh>
  );
}
export function Sign({
  at,
  label,
  bg,
  width,
}: {
  at: Point;
  label: string;
  bg: string;
  width: number;
}) {
  const map = useCanvasTexture("commons-" + label + bg, 768, 128, (c, w, h) => {
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    c.fillStyle = ivory;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.font = "900 86px sans-serif";
    c.fillText(label, w / 2, h * 0.54, w - 46);
  });
  return (
    <group position={at}>
      <Form
        at={[0, 0, 0]}
        size={[width + 0.1, width / 6 + 0.1, 0.09]}
        color={ivory}
      />
      <mesh position={[0, 0, 0.048]}>
        <planeGeometry args={[width, width / 6]} />
        <meshStandardMaterial map={map} />
      </mesh>
    </group>
  );
}
export function Roof({ w, d }: { w: number; d: number }) {
  return (
    <>
      {sides.map((s) => (
        <group
          key={s}
          position={[0, 0.33, (s * d) / 4]}
          rotation={[s * Math.atan(1.32 / d), 0, 0]}
        >
          <Form at={[0, 0, 0]} size={[w, 0.15, d / 2 + 0.14]} color={red} />
          <Row
            at={[-w / 2 + 0.09, 0.078, 0]}
            size={[0.06, 0.055, d / 2 + 0.13]}
            delta={[(w - 0.18) / 22, 0, 0]}
            n={23}
            color="#de6941"
          />
          <Form
            at={[0, -0.06, s * (d / 4 + 0.06)]}
            size={[w, 0.16, 0.1]}
            color={ivory}
          />
        </group>
      ))}
      <Form
        kind="rod"
        at={[0, 0.72, 0]}
        size={[0.106, w + 0.1, 0.106]}
        turn={[0, 0, Math.PI / 2]}
        color={red}
      />
    </>
  );
}
function Post() {
  return (
    <>
      <group position={[0, 2.68, 0]}>
        <Roof w={4.16} d={3.1} />
      </group>
      <Form at={[0, 0.19, -0.24]} size={[3.64, 0.38, 2.35]} color="#c97d50" />
      <Form at={[0, 0.41, -0.24]} size={[3.72, 0.09, 2.39]} color={teak} />
      <Row
        at={[-1.72, 0.462, -0.23]}
        size={[0.148, 0.025, 2.32]}
        delta={[0.16, 0, 0]}
        n={22}
        color="#df9e58"
      />
      <Form at={[0, 1.68, -1.25]} size={[3.65, 2.56, 0.15]} color="#ffc773" />
      {sides.map((s) => (
        <group key={s} position={[s * 1.69, 0, 0]}>
          <Form at={[0, 1.53, 0.85]} size={[0.17, 2.93, 0.17]} color={jade} />
          <Row
            at={[0, 0.79, -1.1]}
            size={[0.09, 0.75, 0.082]}
            delta={[0, 0, 0.18]}
            n={11}
            color={teak}
          />
          <Form at={[0, 1.2, -0.1]} size={[0.17, 0.13, 2.04]} color={jade} />
        </group>
      ))}
      <Sign at={[0, 2.43, 1.04]} width={2.83} label="POS RONDA" bg={jade} />
      <Form at={[-0.5, 1.62, -1.13]} size={[1.84, 1.14, 0.095]} color={jade} />
      <Sign
        at={[-0.5, 1.99, -1.045]}
        width={1.37}
        label="JADWAL JAGA"
        bg={jade}
      />
      <Row
        at={[-0.5, 1.72, -1.07]}
        size={[1.54, 0.017, 0.024]}
        delta={[0, -0.14, 0]}
        n={5}
        color={ivory}
      />
      <Row
        at={[-1.2, 1.44, -1.07]}
        size={[0.017, 0.56, 0.024]}
        delta={[0.35, 0, 0]}
        n={5}
        color={ivory}
      />
      <Form
        kind="rod"
        at={[1.27, 1.84, 0.84]}
        size={[0.145, 1, 0.145]}
        color={sun}
      />
      <Form
        at={[1.27, 1.84, 0.983]}
        size={[0.046, 0.65, 0.024]}
        color="#582b21"
      />
      <Form at={[1.27, 2.41, 0.84]} size={[0.035, 0.22, 0.035]} color={teak} />
      <Form
        at={[0.86, 1.62, 0.89]}
        size={[0.065, 0.72, 0.066]}
        turn={[0, 0, -0.38]}
        color={teak}
      />
      <Form
        kind="rod"
        at={[-0.93, 0.69, 0.22]}
        size={[0.14, 0.44, 0.14]}
        color={jade}
      />
      <Form
        kind="rod"
        at={[-0.93, 0.94, 0.22]}
        size={[0.11, 0.08, 0.11]}
        color={ivory}
      />
      {[-0.57, -0.28].map((x) => (
        <Form
          key={x}
          kind="rod"
          at={[x, 0.55, 0.32]}
          size={[0.085, 0.16, 0.085]}
          color={ivory}
        />
      ))}
      <GardenPot at={[-1.62, 0, 1.24]} flowers />
    </>
  );
}
function Market() {
  return (
    <>
      <Form at={[0, 1.7, -1.9]} size={[5.05, 3.4, 3.8]} color={ivory} />
      <Form at={[0, 2.78, 0.48]} size={[5.25, 0.52, 1.29]} color={jade} />
      <Form at={[0, 2.52, 1.1]} size={[5.29, 0.1, 0.13]} color={sun} />
      <Sign at={[0, 2.85, 1.17]} width={3.45} label="MART MELATI" bg={jade} />
      <Form at={[0, 3.43, -1.6]} size={[5.35, 0.15, 4.65]} color={red} />
      {sides.map((s) => (
        <group key={s}>
          <Glazing at={[1.51 * s, 1.44, 0.06]} w={1.65} h={1.87} />
          <Glazing at={[0.327 * s, 1.18, 0.06]} w={0.62} h={2.32} />
          <Form
            at={[0.106 * s, 1.12, 0.14]}
            size={[0.046, 0.51, 0.08]}
            color={ivory}
          />
          <Form
            at={[1.5 * s, 1.05, 0.11]}
            size={[1.7, 0.19, 0.06]}
            color={sun}
          />
          <Form
            at={[1.5 * s, 0.88, 0.11]}
            size={[1.7, 0.13, 0.06]}
            color={jade}
          />
        </group>
      ))}
      <MarketApron />
    </>
  );
}
export function MarketApron() {
  return (
    <>
      {range(3).map((i) => (
        <group key={i} position={[-1.98 + i * 0.43, 0, 0.55]}>
          <Form
            kind="rod"
            at={[0, 0.29, 0]}
            size={[0.196, 0.58, 0.196]}
            color="#499dc1"
          />
          <Form
            kind="rod"
            at={[0, 0.62, 0]}
            size={[0.083, 0.112, 0.083]}
            color="#195d96"
          />
        </group>
      ))}
      <GardenPot at={[2.14, 0, 0.58]} scale={1.3} />
    </>
  );
}
export function Courtyard() {
  return (
    <>
      <Form at={[0, 1.55, -2.25]} size={[5.3, 3.1, 4.5]} color="#f6cb9c" />
      <group position={[0, 3.1, -1.72]}>
        <Roof w={5.68} d={6} />
      </group>
      <Form at={[0, 0.14, 0.64]} size={[5.4, 0.28, 1.45]} color="#c86e48" />
      <Form at={[-0.68, 1.43, 0.06]} size={[1.1, 2.4, 0.14]} color={jade} />
      <Glazing at={[1.12, 1.57, 0.09]} w={1.74} h={1.43} />
      <Row
        at={[-2.47, 1.7, 1.15]}
        size={[0.175, 2.97, 0.175]}
        delta={[2.47, 0, 0]}
        n={3}
        color={teak}
      />
      <Row
        at={[-2.45, 2.87, 1.11]}
        size={[0.12, 0.32, 0.11]}
        delta={[0.21, 0, 0]}
        n={24}
        color={ivory}
      />
      <Row
        at={[-2.15, 0.75, 0.47]}
        size={[0.76, 0.88, 0.07]}
        delta={[0, 0, 0.18]}
        n={3}
        color={jade}
      />
      <GardenPot at={[1.87, 0.28, 0.86]} flowers />
      <GardenPot at={[0.43, 0.28, 0.72]} />
      <Form at={[-1.58, 4.42, -1.75]} size={[1.27, 0.1, 1.22]} color={iron} />
      <Form
        kind="rod"
        at={[-1.58, 5, -1.75]}
        size={[0.56, 1.1, 0.56]}
        color="#f1812b"
      />
      <Form
        kind="rod"
        at={[-1.58, 5.59, -1.75]}
        size={[0.37, 0.1, 0.37]}
        color={iron}
      />
    </>
  );
}
function Pitch() {
  return (
    <>
      <Form
        at={[0, -0.0599, 0]}
        size={[7.32, 0.12, 10.6]}
        color="#418e7c"
        shadow={false}
      />
      <Form
        at={[0, 0.001, 0]}
        size={[6.5, 0.003, 0.065]}
        color={ivory}
        shadow={false}
      />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, 0]}>
        <ringGeometry args={[1, 1.06, 48]} />
        <meshStandardMaterial color={ivory} />
      </mesh>
      {sides.map((s) => (
        <group key={s}>
          <Form
            at={[s * 3.25, 0.001, 0]}
            size={[0.065, 0.003, 9.36]}
            color={ivory}
            shadow={false}
          />
          <group
            position={[0, 0, s * 4.65]}
            rotation={[0, s === 1 ? Math.PI : 0, 0]}
          >
            <Form
              at={[0, 0.001, 0]}
              size={[6.54, 0.003, 0.065]}
              color={ivory}
              shadow={false}
            />
            <Row
              at={[-1.13, 0.77, 0]}
              size={[0.09, 1.54, 0.09]}
              delta={[2.26, 0, 0]}
              n={2}
              color={ivory}
            />
            <Form at={[0, 1.55, 0]} size={[2.36, 0.1, 0.1]} color={ivory} />
            <Row
              at={[-1.12, 0.77, -0.22]}
              size={[0.014, 1.58, 0.014]}
              delta={[0.14, 0, 0]}
              n={17}
              color={ivory}
            />
            <Row
              at={[0, 0.06, -0.22]}
              size={[2.28, 0.014, 0.014]}
              delta={[0, 0.14, 0]}
              n={11}
              color={ivory}
            />
            {sides.map((i) => (
              <Form
                key={i}
                at={[1.12 * i, 0.77, -0.11]}
                size={[0.034, 1.57, 0.034]}
                turn={[-0.14, 0, 0]}
                color={iron}
              />
            ))}
          </group>
        </group>
      ))}
      <Form
        kind="orb"
        at={[-1.38, 0.155, -2.36]}
        size={[0.155, 0.155, 0.155]}
        color={sun}
      />
      <Form at={[4, 0.28, 0]} size={[0.51, 0.55, 8.5]} color="#d48254" />
      <Row
        at={[4, 0.59, -4.12]}
        size={[0.58, 0.09, 0.4]}
        delta={[0, 0, 0.42]}
        n={21}
        color={ivory}
      />
    </>
  );
}
function Avenue({ living }: { living: boolean }) {
  const length = road.end - road.start;
  return (
    <>
      <Form
        at={[14, -0.11, road.start + length / 2]}
        size={[road.right - road.left, 0.22, length]}
        color="#635e68"
        shadow={false}
      />
      <Row
        at={[14, 0.002, 18]}
        size={[0.08, 0.004, 1.36]}
        delta={[0, 0, 2.75]}
        n={9}
        color={ivory}
      />
      <Form
        at={[5, -0.11, 28.5]}
        size={[13.5, 0.22, 25]}
        color="#dcc19c"
        shadow={false}
      />
      <Form
        at={[24.5, -0.11, 29]}
        size={[16.5, 0.22, 24]}
        color="#e1b989"
        shadow={false}
      />
      <Form
        at={[15, -0.49, 32]}
        size={[52, 0.29, 26]}
        color="#80a75a"
        shadow={false}
      />
      {sides.map((s) => (
        <group key={s}>
          <Row
            at={[14 + s * 2.15, 0.002, 5.9]}
            size={[0.065, 0.004, 1.94]}
            delta={[0, 0, 2]}
            n={16}
            color="#f8da95"
          />
          {range(4).map((i) => (
            <group
              key={i}
              position={[
                14 + s * 2.56,
                0,
                living && s === -1 && i === 3 ? 32.1 : 9.85 + i * 7.9,
              ]}
            >
              <Form
                kind="rod"
                at={[0, 2.65, 0]}
                size={[0.064, 5.3, 0.064]}
                color={iron}
              />
              <Form
                at={[-s * 0.43, 5.14, 0]}
                size={[0.98, 0.08, 0.12]}
                color={iron}
              />
              <Form
                at={[-s * 0.85, 5.06, 0]}
                size={[0.58, 0.12, 0.31]}
                color={ivory}
              />
            </group>
          ))}
        </group>
      ))}
      {range(3).map((i) => (
        <group key={i} position={[14, 5.21, 8.15 + 7.9 * i]}>
          <Form at={[0, 0, 0]} size={[5.18, 0.027, 0.027]} color={iron} />
          {range(11).map((j) => (
            <group
              key={j}
              position={[0.46 * (j - 5), -0.25, 0]}
              rotation={[0, 0.15, 0]}
            >
              <Form at={[0, 0.125, 0]} size={[0.31, 0.25, 0.036]} color={red} />
              <Form
                at={[0, -0.125, 0]}
                size={[0.31, 0.25, 0.036]}
                color={ivory}
              />
            </group>
          ))}
        </group>
      ))}
      {(living ? [3, 4] : range(5)).map((i) => (
        <group key={i} position={[4 + i * 5.4, 0, 39]}>
          <Form
            at={[0, 1.7, 0]}
            size={[5.38, 3.44, 4]}
            color={["#d39767", "#80b1a5", "#ecc680"][i % 3]}
          />
          <Form at={[0, 3.5, 0]} size={[5.42, 0.32, 4.34]} color={red} />
          <Tree at={[0.86, 0, -2.68]} scale={1.5 + (i % 2) * 0.34} />
        </group>
      ))}
    </>
  );
}
export const Commons = memo(function Commons({
  court,
}: {
  court?: React.ReactNode;
}) {
  return (
    <>
      <Avenue living={!!court} />
      {/* The side wall of the existing orange veranda faces the new route. */}
      <group position={[12.63, 0, 11.15]} rotation={[0, Math.PI / 2, 0]}>
        <Form at={[0, 0.28, 0.023]} size={[4.52, 0.56, 0.049]} color={teak} />
        {sides.map((s) => (
          <group key={s} position={[1.13 * s, 1.64, 0.02]}>
            <Form at={[0, 0, 0.018]} size={[1.33, 1.39, 0.07]} color={ivory} />
            <Glazing at={[0, 0, 0.062]} w={1.16} h={1.23} />
            <Form at={[0, 0, 0.09]} size={[0.058, 1.24, 0.06]} color={ivory} />
            <Form
              at={[0, 0.31, 0.09]}
              size={[1.2, 0.058, 0.06]}
              color={ivory}
            />
            <Form at={[0, -0.7, 0.052]} size={[1.44, 0.1, 0.15]} color={jade} />
          </group>
        ))}
        <Sign
          at={[0, 2.66, 0.091]}
          width={2.13}
          label="GANG MELATI"
          bg={jade}
        />
      </group>
      <Form
        at={[8.1, -0.054, 14.77]}
        size={[7.28, 0.108, 2.46]}
        color="#dcc19c"
        shadow={false}
      />
      <Plot lot={lots.market}>
        <Market />
      </Plot>
      <Plot lot={lots.post}>
        <Post />
      </Plot>
      <Plot lot={lots.court}>{court ?? <Pitch />}</Plot>
      <Plot lot={lots.balcony}>
        <Balcony />
      </Plot>
      <Plot lot={lots.gable}>
        <Gable />
      </Plot>
      <Plot lot={lots.studio}>
        <Courtyard />
      </Plot>
      <Plot lot={lots.garden}>
        <Courtyard />
      </Plot>
      <Plot lot={lots.laundry}>
        <Balcony />
      </Plot>
      {(
        [
          [6.3, 18.15],
          [10.88, 24.06],
          [16.8, 29.2],
          [24.98, 17.74],
          [25.34, 24.26],
          [10, 31],
          [17.4, 35.6],
        ] as [number, number][]
      ).map(([x, z], i) => (
        <Tree key={i} at={[x, 0, z]} scale={1.25 + 0.18 * (i % 3)} />
      ))}
    </>
  );
});
