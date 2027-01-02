import { memo, type PropsWithChildren } from "react";
import {
  Form as F,
  Glazing,
  range,
  sides,
  teak,
  ivory,
  iron,
} from "../locations/Clay";
import { CourtyardHouse } from "../locations/Courtyard";
import {
  Bedroom,
  Kitchen,
  Lounge,
  jade,
  mango,
  chili,
  wood,
  milk,
} from "./Furnishings";
import { Balcony } from "../lane/Frontage";
import { Row, Sign, MarketApron, Courtyard } from "../lane/Commons";
import { Tea } from "../lane/ServiceBay";
import { leaf, rooms, homeOrigin } from "./blocking";
import type { Point } from "../../universe/ShotCamera";

export function RoomLight({
  night = false,
  shop = false,
}: {
  night?: boolean;
  shop?: boolean;
}) {
  return (
    <>
      <color attach="background" args={[night ? "#223259" : "#a8dce6"]} />
      <hemisphereLight
        args={[
          night ? "#a6b8ff" : "#fff6eb",
          night ? "#855570" : "#ffceaa",
          night ? 1.02 : 1.919,
        ]}
      />
      <directionalLight
        position={[-3, 6, 4]}
        intensity={night ? 0.51 : 1.73}
        color={night ? "#9cbafa" : "#fff2d0"}
        castShadow
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={6}
        shadow-camera-bottom={-6}
        shadow-camera-far={24}
        shadow-bias={-0.0002}
        shadow-normalBias={0.013}
        shadow-mapSize={[1536, 1536]}
      />
      {night && (
        <pointLight
          position={[-0.52, 1.865, -0.61]}
          intensity={3.1}
          color="#ffcd92"
          distance={4}
        />
      )}
      <pointLight
        position={shop ? [0, 2.41, -1.75] : [-1.69, 1.53, -2.47]}
        intensity={night ? 5 : shop ? 3 : 0.69}
        color={shop ? "#eeffff" : "#ffb364"}
        distance={5.6}
      />
      <pointLight
        position={[1, 2.151, -5.19]}
        color="#ffe4ba"
        intensity={night ? 1.37 : 2.1}
        distance={4}
      />
    </>
  );
}
export function Floor({ w, d }: { w: number; d: number }) {
  return (
    <>
      <F
        at={[0, -0.09, -d / 2]}
        size={[w, 0.18, d]}
        color="#edcc9d"
        shadow={false}
      />
      <Row
        at={[0, 0, -0.55]}
        size={[w, 0.001, 0.011]}
        delta={[0, 0, -0.55]}
        n={Math.floor(d / 0.55)}
        color="#c69978"
      />
      <Row
        at={[-w / 2 + 0.56, 0, -d / 2]}
        size={[0.011, 0.001, d]}
        delta={[0.56, 0, 0]}
        n={Math.floor((w - 0.05) / 0.56)}
        color="#c69978"
      />
    </>
  );
}
export function Window({ at, night = false }: { at: Point; night?: boolean }) {
  return (
    <group position={at}>
      <F at={[0, 0, 0]} size={[1.337, 1.546, 0.092]} color={wood} />
      <mesh position={[0, 0, 0.05]}>
        <planeGeometry args={[1.222, 1.427]} />
        <meshBasicMaterial color={night ? "#2a446a" : "#aae1ef"} />
      </mesh>
      <F at={[0, 0, 0.081]} size={[0.046, 1.45, 0.041]} color={ivory} />
      <F at={[0, 0.421, 0.081]} size={[1.245, 0.051, 0.041]} color={ivory} />
      <F at={[0, -0.765, 0.067]} size={[1.443, 0.084, 0.221]} color={teak} />
      <F at={[0, 0.845, 0.105]} size={[1.537, 0.033, 0.054]} color={wood} />
      {sides.map((s) => (
        <group key={s}>
          {range(4).map((i) => (
            <F
              key={i}
              at={[s * (0.48 + i * 0.066), 0, 0.113 + 0.021 * (i % 2)]}
              kind="rod"
              size={[0.056, 1.644, 0.058]}
              color={i % 2 ? "#da7942" : "#ee984f"}
            />
          ))}
          <F
            at={[s * 0.573, -0.175, 0.175]}
            size={[0.309, 0.083, 0.031]}
            color={ivory}
          />
        </group>
      ))}
    </group>
  );
}
export function Door({ open }: { open: number }) {
  return (
    <group position={[0.57, 0, 0]} rotation={[0, leaf(open).angle, 0]}>
      <F at={[-0.57, 1.132, 0]} size={[1.14, 2.253, 0.079]} color={teak} />
      {sides.map((s) => (
        <group key={s}>
          <F
            at={[-0.57, 0.47, s * 0.046]}
            size={[0.943, 0.727, 0.052]}
            color="#b77846"
          />
          <F
            at={[-0.88, 0.943, s * 0.087]}
            kind="orb"
            size={[0.057, 0.057, 0.056]}
            color={mango}
          />
        </group>
      ))}
      {sides.map((s) => (
        <Glazing
          key={s}
          at={[-0.57 + s * 0.25, 1.564, 0.046]}
          w={0.433}
          h={1.035}
        />
      ))}
    </group>
  );
}
function Portal({ x, z }: { x: number; z: number }) {
  return (
    <group position={[x, 0, z]}>
      {sides.map((s) => (
        <F
          key={s}
          at={[s * 0.618, 1.144, 0]}
          size={[0.083, 2.288, 0.217]}
          color={teak}
        />
      ))}
      <F at={[0, 2.291, 0]} size={[1.388, 0.097, 0.224]} color={wood} />
      <F at={[0, 2.555, 0]} size={[1.286, 0.496, 0.156]} color={ivory} />
      <Row
        at={[-0.439, 2.498, 0.085]}
        size={[0.076, 0.16, 0.017]}
        n={7}
        delta={[0.146, 0, 0]}
        color={jade}
      />
    </group>
  );
}
export type Cut =
  | "roof"
  | "front"
  | "partition"
  | "left"
  | "right"
  | "back"
  | "divider";
const Shell = memo(function Shell({
  cut,
  night,
}: {
  cut: readonly Cut[];
  night: boolean;
}) {
  const { halfWidth: w, split, back, portal } = rooms;
  return (
    <>
      <F
        at={[0, -0.41, -2.248]}
        size={[44, 0.18, 44]}
        color="#8cbb76"
        shadow={false}
      />
      <Floor w={2 * w} d={-back} />
      {!cut.includes("front") && (
        <>
          {!cut.includes("roof") && (
            <group position={[-homeOrigin[0], -homeOrigin[1], -homeOrigin[2]]}>
              <CourtyardHouse compact openShell />
              <group position={[0.2, 0, 8.75]} rotation={[0, Math.PI, 0]}>
                <Balcony />
              </group>
              <F
                at={[0, -0.07, 4.2]}
                size={[16, 0.14, 4.21]}
                color="#dfbf96"
                shadow={false}
              />
            </group>
          )}
          <Portal x={0} z={0} />
          {sides.map((s) => (
            <group key={s}>
              <F
                at={[s * 1.714, 1.246, -0.14]}
                size={[2.178, 3.097, 0.146]}
                color="#93bc98"
              />
              <group
                position={[s * 1.69, 1.32, -0.24]}
                rotation={[0, Math.PI, 0]}
              >
                <Window at={[0, 0, 0]} night={night} />
              </group>
            </group>
          ))}
        </>
      )}
      {sides.map((s) => (
        <group key={s}>
          {!cut.includes(s === 1 ? "right" : "left") && (
            <>
              <F
                at={[s * (w - 0.07), 1.4, back / 2]}
                size={[0.14, 2.8, -back]}
                color={s === 1 ? "#f4cd90" : "#99c9b1"}
              />
              <F
                at={[s * (w - 0.15), 0.086, back / 2]}
                size={[0.052, 0.172, -back]}
                color={wood}
              />
            </>
          )}
          {!cut.includes("partition") && (
            <>
              <Portal x={s * portal} z={split} />
              <F
                at={[s * 2.109, 1.4, split]}
                size={[1.418, 2.8, 0.151]}
                color={s === 1 ? "#e9ac69" : "#93bc98"}
              />
            </>
          )}
        </group>
      ))}
      {!cut.includes("partition") && (
        <F at={[0, 1.4, split]} size={[0.403, 2.8, 0.15]} color={ivory} />
      )}
      {!cut.includes("divider") && (
        <F
          at={[0, 1.4, (split + back) / 2]}
          size={[0.15, 2.8, split - back]}
          color={ivory}
        />
      )}
      {!cut.includes("back") && (
        <>
          <F at={[0, 1.4, back]} size={[2 * w, 2.8, 0.141]} color="#95c6ad" />
          <Window at={[-1.873, 1.78, back + 0.102]} night={night} />
          <Window at={[0.839, 1.827, back + 0.102]} night={night} />
        </>
      )}
      <Lounge />
      <Bedroom />
      <Kitchen />
    </>
  );
});
const whole: Cut[] = [];
export function Home({
  cut = whole,
  open = 0,
  night = false,
  children,
}: PropsWithChildren<{
  cut?: readonly Cut[];
  open?: number;
  night?: boolean;
}>) {
  return (
    <>
      <Shell cut={cut} night={night} />
      {!cut.includes("front") && <Door open={open} />}
      {children}
    </>
  );
}

function Shelf() {
  return (
    <>
      <F at={[0, 1.028, -0.181]} size={[1.87, 2.057, 0.11]} color={jade} />
      {sides.map((s) => (
        <F
          key={s}
          at={[s * 0.912, 1.03, 0]}
          size={[0.062, 2.06, 0.418]}
          color={ivory}
        />
      ))}
      {range(4).map((j) => (
        <group key={j} position={[0, 0.147 + 0.461 * j, 0]}>
          <F at={[0, 0, 0]} size={[1.82, 0.062, 0.43]} color={milk} />
          <F at={[0, 0, 0.219]} size={[1.82, 0.076, 0.029]} color={mango} />
          {range(7).map((i) => (
            <group key={i} position={[(i - 3) * 0.248, 0, 0]}>
              {j === 2 ? (
                <group position={[0, 0.167, 0.013]}>
                  <Tea flavor={i < 4 ? "TEH" : "JERUK"} />
                </group>
              ) : (
                <>
                  <F
                    at={[0, 0.201, 0.02]}
                    size={[0.204, 0.336, 0.207]}
                    color={
                      [chili, mango, jade, "#5386ac"][
                        (j + Math.floor(i / 3)) % 4
                      ]
                    }
                  />
                  <F
                    at={[0, 0.237, 0.129]}
                    size={[0.164, 0.095, 0.013]}
                    color={milk}
                  />
                  <F
                    at={[0, 0.239, 0.14]}
                    kind="orb"
                    size={[0.052, 0.032, 0.008]}
                    color={j === 1 ? jade : chili}
                  />
                </>
              )}
            </group>
          ))}
        </group>
      ))}
    </>
  );
}
export const checkout: Point = [0.87, 0, -2.02];
const MarketShell = memo(function MarketShell({ front }: { front: boolean }) {
  return (
    <>
      <F
        at={[0, -0.174, 0]}
        size={[19, 0.083, 16]}
        color="#d6a975"
        shadow={false}
      />
      <Floor w={5.05} d={3.8} />
      <F at={[0, 1.7, -3.8]} size={[5.05, 3.4, 0.14]} color={milk} />
      <Sign
        at={[0, 2.466, -3.661]}
        label="MART MELATI"
        width={2.518}
        bg={jade}
      />
      {sides.map((s) => (
        <group key={s}>
          <F
            at={[s * 2.476, 1.7, -1.9]}
            size={[0.1, 3.4, 3.8]}
            color="#95d2be"
          />
          <group position={[s * 1.037, 0, -3.456]}>
            <Shelf />
          </group>
          {front && (
            <>
              <Glazing at={[1.51 * s, 1.435, 0.063]} w={1.65} h={1.87} clear />
              <F
                at={[1.577 * s, 0.248, 0]}
                size={[1.85, 0.496, 0.119]}
                color={jade}
              />
              <F
                at={[1.577 * s, 1.05, 0.079]}
                size={[1.85, 0.158, 0.026]}
                color={mango}
              />
              <F
                at={[0.67 * s, 1.217, 0]}
                size={[0.074, 2.434, 0.172]}
                color={iron}
              />
              <F
                at={[2.421 * s, 1.217, 0]}
                size={[0.172, 2.434, 0.172]}
                color={ivory}
              />
            </>
          )}
        </group>
      ))}
      {front && (
        <>
          <MarketApron />
          <group position={[-5.06, 0, -0.35]}>
            <Courtyard />
          </group>
          <F
            at={[4.88, 1.574, -0.91]}
            size={[4.5, 3.148, 3.38]}
            color="#e89763"
          />
          <Sign
            at={[4.49, 2.66, 0.87]}
            width={2.13}
            label="GANG MELATI"
            bg={jade}
          />
          <F at={[0, 2.861, 0]} size={[5.05, 1.079, 0.14]} color={ivory} />
          <F at={[0, 2.85, 0.48]} size={[5.24, 0.54, 1.292]} color={jade} />
          <Sign
            at={[0, 2.85, 1.17]}
            width={3.45}
            label="MART MELATI"
            bg={jade}
          />
          <F
            at={[0, -0.098, 1.041]}
            size={[5.184, 0.196, 2.087]}
            color="#d9b692"
          />
        </>
      )}
      <group position={[-2.119, 0, -1.79]} rotation={[0, Math.PI / 2, 0]}>
        <Shelf />
      </group>
      <group position={checkout}>
        <F
          at={[0.11, 0.348, 0.314]}
          size={[0.201, 0.696, 1.744]}
          color={jade}
        />
        <F
          at={[0.11, 0.716, 0.314]}
          size={[0.238, 0.066, 1.766]}
          color={ivory}
        />
        <F at={[0.11, 0.57, 1.2]} size={[0.211, 0.107, 0.046]} color={mango} />
        <F at={[0.61, 0.715, 0.819]} size={[0.78, 0.069, 0.55]} color={ivory} />
        <F at={[0.918, 0.34, 0.819]} size={[0.128, 0.68, 0.465]} color={jade} />
        <F
          at={[0.748, 0.826, 0.81]}
          size={[0.316, 0.158, 0.364]}
          color={iron}
        />
        <F
          at={[0.748, 1.034, 0.825]}
          size={[0.179, 0.324, 0.09]}
          color={iron}
        />
        <F at={[0.748, 1.184, 0.856]} size={[0.47, 0.243, 0.07]} color={iron} />
        <Sign at={[0.748, 1.184, 0.91]} width={0.352} label="KASIR" bg={jade} />
      </group>
    </>
  );
});
export function Market({
  open = 0,
  front = true,
  children,
}: PropsWithChildren<{ open?: number; front?: boolean }>) {
  return (
    <>
      <MarketShell front={front} />
      {front &&
        sides.map((s) => (
          <group key={s} position={[s * (0.32 + 0.631 * open), 0, 0.139]}>
            <Glazing at={[0, 1.176, 0]} w={0.631} h={2.352} clear />
            <F
              at={[-s * 0.263, 1.17, 0]}
              size={[0.04, 2.344, 0.049]}
              color={jade}
            />
            <F at={[0, 1.05, 0]} size={[0.631, 0.08, 0.047]} color={mango} />
          </group>
        ))}
      {children}
    </>
  );
}
