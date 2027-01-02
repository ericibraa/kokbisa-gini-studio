import { pullout } from "./journey";
import {
  Form,
  Contact,
  teak,
  ivory,
  sides,
} from "../../shared/three/sets/locations/Clay";
import { useCanvasTexture } from "../../shared/three/StudioBase3D";
import { progress as p } from "../../shared/three/universe/blocking";
import { beat } from "../../shared/three/universe/acting";
import type { Point } from "../../shared/three/universe/ShotCamera";
import { seats } from "./direction";

const blue = "#164957";
export function Phone({ f, familyPitch }: { f: number; familyPitch?: number }) {
  const sent = f >= 704,
    received = f >= 599;
  const draft =
    "Sori, ada urusan mendadak.".slice(
      0,
      Math.round(26 * (p(f, 104, 159) - p(f, 627, 646))),
    ) + "Gua udah di depan, Jal.".slice(0, Math.round(23 * p(f, 650, 688)));
  const map = useCanvasTexture(
    familyPitch !== undefined ? "family" : [draft, sent, received].join("/"),
    600,
    1130,
    (c) => {
      const box = (
        x: number,
        y: number,
        w: number,
        h: number,
        color: string,
        r = 24,
      ) => {
        c.fillStyle = color;
        c.beginPath();
        c.roundRect(x, y, w, h, r);
        c.fill();
      };
      const label = (
        s: string,
        x: number,
        y: number,
        n = 40,
        color = "#152639",
      ) => {
        c.font = "bold " + n + "px sans-serif";
        c.fillStyle = color;
        c.fillText(s, x, y);
      };
      box(0, 0, 600, 1130, "#f6eddb", 0);
      box(0, 0, 600, 156, blue, 0);
      if (familyPitch !== undefined) {
        label("‹   Keluarga", 26, 73, 52, ivory);
        label("Grup keluarga", 88, 124, 31, "#a8e3df");
        box(194, 276, 212, 61, "#dfd6c6");
        label("Hari ini", 238, 318, 34, blue);
        box(22, 376, 555, 288, "white");
        label("Habis keluar,", 45, 449, 53);
        label("rencananya kerja", 45, 519, 53);
        label("di mana, Rak?", 45, 589, 53);
        label("09.24", 455, 642, 30, "#637381");
        box(14, 912, 572, 108, "white");
        label("Pesan", 46, 981, 42, "#72818a");
        box(190, 1090, 220, 10, blue);
        return;
      }
      label("‹   Ngopi pagi, yuk", 26, 69, 49, ivory);
      label("Ijal, Lole, kamu", 84, 123, 31, "#a8e3df");
      box(22, 179, 515, 159, "white");
      label("Lole", 43, 221, 33, "#ba4c37");
      label("Senin gua mulai", 43, 270);
      label("di kantor baru!", 43, 315);
      box(22, 357, 541, 159, "white");
      label("Ijal", 43, 400, 33, "#197775");
      label("Mampir rumah gua", 43, 448);
      label("aja. Jam sepuluh.", 43, 493);
      if (received) {
        box(22, 536, 522, 152, "white");
        label("Ijal", 43, 578, 33, "#197775");
        label("Gua udah siapin", 43, 624);
        label("kopi lu.", 43, 667);
      }
      if (sent) {
        box(126, 721, 451, 140, "#a0efcc");
        label("Gua udah di", 146, 779);
        label("depan, Jal.", 146, 826);
        label("✓✓", 485, 839, 32, blue);
      }
      box(14, 869, 572, 166, "white");
      if (!sent && draft) {
        const cut = draft.startsWith("S") ? 16 : 12;
        label(draft.slice(0, cut), 32, 931, 39);
        label(draft.slice(cut), 32, 977, 39);
      } else label("Pesan", 34, 980, 39, "#72818a");
      box(477, 920, 92, 92, sent ? "#92bcb1" : "#087765", 46);
      label("➤", 494, 985, 58, "white");
      box(190, 1090, 220, 10, blue);
    },
  );
  return (
    <group
      rotation={
        familyPitch !== undefined
          ? [familyPitch, Math.PI, 0]
          : [0.47, Math.PI - 0.57, 0]
      }
    >
      <Form at={[0, 0, 0]} size={[0.184, 0.34, 0.021]} color="#182638" />
      <Form
        at={[0.054, 0.124, -0.011]}
        size={[0.052, 0.066, 0.012]}
        color={blue}
      />
      <mesh position={[0.055, 0.132, -0.019]}>
        <sphereGeometry args={[0.015]} />
        <meshStandardMaterial color="#122033" />
      </mesh>
      <mesh position={[0, 0, 0.011]}>
        <planeGeometry args={[0.17, 0.321]} />
        <meshBasicMaterial toneMapped={false} map={map} />
      </mesh>
    </group>
  );
}

export function Chair({ at, yaw }: { at: Point; yaw: number }) {
  return (
    <group position={at} rotation={[0, yaw, 0]}>
      <Contact x={0} z={0} w={0.65} d={0.61} />
      {sides.map((s) => (
        <group key={s}>
          <Form
            at={[s * 0.215, 0.225, 0.19]}
            size={[0.048, 0.45, 0.05]}
            color={teak}
          />
          <Form
            at={[s * 0.215, 0.502, -0.23]}
            size={[0.048, 1, 0.052]}
            color={teak}
          />
          <Form
            at={[s * 0.215, 0.23, 0]}
            size={[0.032, 0.04, 0.44]}
            color={teak}
          />
        </group>
      ))}
      <Form at={[0, 0.411, 0]} size={[0.53, 0.062, 0.49]} color={teak} />
      <Form at={[0, 0.45, 0]} size={[0.504, 0.038, 0.47]} color="#eaa247" />
      {[0.72, 0.91].map((y) => (
        <Form
          key={y}
          at={[0, y, -0.23]}
          size={[0.5, 0.145, 0.045]}
          color="#247776"
        />
      ))}
    </group>
  );
}
const top = 0.71;
export function Mug({
  at,
  color,
  angle,
  fill = 1,
}: {
  at: Point;
  color: string;
  angle: number;
  fill?: number;
}) {
  return (
    <group position={at} rotation={[0, angle, 0]}>
      <Form
        kind="rod"
        at={[0, 0, 0]}
        size={[0.079, 0.15, 0.079]}
        color={color}
      />
      <Form
        kind="rod"
        at={[0, 0.075, 0]}
        size={[0.068, 0.002, 0.068]}
        color={ivory}
      />
      <Form
        kind="rod"
        at={[0, 0.077, 0]}
        size={[0.068 * fill, 0.002, 0.068 * fill]}
        color="#4e281a"
      />
      <mesh position={[0.085, 0, 0]}>
        <torusGeometry args={[0.044, 0.013, 10, 28]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={[0, 0.075, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.073, 0.007, 10, 32]} />
        <meshStandardMaterial color={ivory} />
      </mesh>
    </group>
  );
}
export function coffee(f: number) {
  const tip = beat(f, 398, 421, 448, 472);
  const lift = beat(f, 383, 404, 466, 490);
  const jug: Point = [
    1.788 + 0.205 * p(f, 460, 482),
    top + 0.16 + 0.155 * lift,
    0.643 - 0.04 * lift,
  ];
  const take = p(f, 1731, 1760);
  const toast = beat(f, 2058, 2103, 2141, 2182);
  const cup: Point = [
    1.79 - 0.086 * p(f, 1446, 1481) - 0.11 * take,
    top + 0.075 + 0.186 * take + 0.115 * toast,
    0.887 - 0.077 * take,
  ];
  return { jug, cup, tip };
}
export const tealMug: Point = [2.15, top + 0.075, 0.665];
export const redMug: Point = [2.334, top + 0.075, 1.093];

export function Patio({
  f,
  premium,
  teal = tealMug,
  red = redMug,
  tilt = 0,
  tealAngle = 0,
  redAngle = -0.8,
}: {
  f: number;
  premium?: boolean;
  teal?: Point;
  red?: Point;
  tilt?: number;
  tealAngle?: number;
  redAngle?: number;
}) {
  const { jug, cup, tip } = coffee(f);
  return (
    <>
      <Form
        at={[2, -0.023, 0.773]}
        size={[2.32, 0.046, 1.79]}
        color="#e2c199"
      />
      {seats.map((s, i) => (
        <Chair
          key={i}
          at={
            premium && i === 0
              ? [s[0] - pullout("raka", f), 0, s[2]]
              : premium && i === 1
                ? [s[0], 0, s[2] - pullout("ijal", f)]
                : s
          }
          yaw={((1 - i) * Math.PI) / 2}
        />
      ))}
      <RoundTable />
      <Mug at={cup} angle={Math.PI} color="#f1a32c" fill={p(f, 422, 445)} />
      <group position={teal} rotation={[-tilt, 0, 0]}>
        <Mug at={[0, 0, 0]} angle={tealAngle} color="#119b99" />
      </group>
      <Mug at={red} angle={redAngle} color="#de6051" />
      <Thermos jug={jug} tip={tip} />
      {f >= 421 && f <= 448 && (
        <Form
          kind="rod"
          at={[1.788, 0.902, 0.851]}
          size={[0.011, 0.247, 0.011]}
          color="#703620"
        />
      )}
    </>
  );
}

export function RoundTable() {
  return (
    <>
      <Contact x={2} z={0.956} w={1.1} d={0.91} />
      <Form
        kind="rod"
        at={[2, 0.04, 0.956]}
        size={[0.25, 0.08, 0.25]}
        color={blue}
      />
      <Form
        kind="rod"
        at={[2, 0.34, 0.956]}
        size={[0.078, 0.63, 0.078]}
        color={blue}
      />
      <Form
        kind="rod"
        at={[2, 0.661, 0.956]}
        size={[0.512, 0.098, 0.512]}
        color={teak}
      />
      <Form
        kind="rod"
        at={[2, 0.684, 0.956]}
        size={[0.515, 0.044, 0.515]}
        color="#dfa46b"
      />
    </>
  );
}

export function Thermos({ jug, tip }: { jug: Point; tip: number }) {
  return (
    <group position={jug} rotation={[1.04 * tip, 0, 0]}>
      <Form
        at={[0, 0, 0]}
        kind="rod"
        size={[0.079, 0.32, 0.079]}
        color={blue}
      />
      <Form
        at={[0, 0.119, 0]}
        kind="rod"
        size={[0.083, 0.045, 0.083]}
        color={ivory}
      />
      <Form at={[0, 0.17, 0.034]} size={[0.11, 0.041, 0.17]} color="#da6740" />
      <Form
        at={[0, 0.005, -0.102]}
        size={[0.047, 0.174, 0.04]}
        color="#da6740"
      />
      {sides.map((s) => (
        <Form
          key={s}
          at={[0, 0.085 * s, -0.084]}
          size={[0.047, 0.03, 0.075]}
          color="#da6740"
        />
      ))}
    </group>
  );
}
