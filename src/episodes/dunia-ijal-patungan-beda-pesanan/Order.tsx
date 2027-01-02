import { useCanvasTexture } from "../../shared/three/StudioBase3D";
import { Phone } from "../s4-ep02-catatan-tambahan/Items";
import {
  Form as F,
  ivory,
  range,
} from "../../shared/three/sets/locations/Clay";
import { Mug, RoundTable } from "../dunia-ijal-mulai-dari-nol-p1/Props";
import { beat } from "../../shared/three/motion";
import {
  clock,
  device,
  serving,
  friends,
  paid,
  present,
  price,
  service,
  side,
  slip,
  spoon,
  menuX,
  type Friend,
} from "./stage";

const ink = "#172e36",
  mint = "#126553",
  coral = "#bc4626",
  honey = "#ffce54";
const money = (value: number) => "Rp" + value + ".000";
function Ticket({
  f,
  menu = false,
  shop = false,
}: {
  f: number;
  menu?: boolean;
  shop?: boolean;
}) {
  const t = clock(f);
  const lines = menu ? ["Nasi telur", "Lauk + es teh", "Komplit"] : friends;
  const row = menu
    ? f < 492
      ? 0
      : f < 602
        ? 1
        : 2
    : t < 1790
      ? 0
      : t < 2086
        ? -1
        : t < 2258
          ? 1
          : t < 2444
            ? -1
            : t < 2494
              ? 0
              : t < 2524
                ? 1
                : 2;
  const settled = friends.filter((n) => t >= paid[n]).length;
  const total = friends
    .filter((n) => t >= paid[n])
    .reduce((sum, n) => sum + price[n], 0);
  const tex = useCanvasTexture(
    [menu, shop, row, settled].join("/"),
    720,
    890,
    (c, w, h) => {
      c.fillStyle = "#fff6de";
      c.fillRect(0, 0, w, h);
      const text = (
        s: string,
        x: number,
        y: number,
        size: number,
        color: string,
        align: CanvasTextAlign = "left",
      ) => {
        c.font = "bold " + size + "px sans-serif";
        c.fillStyle = color;
        c.textAlign = align;
        c.fillText(s, x, y, 630);
      };
      c.fillStyle = mint;
      c.fillRect(0, 0, w, 195);
      text("WARUNG PAGI", 360, 92, 75, "white", "center");
      text(
        menu ? "MENU SIANG" : shop ? "PEMBAYARAN MASUK" : "NOTA   •   018",
        360,
        161,
        48,
        honey,
        "center",
      );
      lines.forEach((label, i) => {
        const y = 315 + i * 132;
        const done = i < settled;
        if (done || (!shop && row === i)) {
          c.fillStyle = done ? "#bee4c8" : "#ffda76";
          c.fillRect(14, y - 88, 692, 121);
        }
        text((done ? "✓ " : "") + label, 35, y, menu ? 48 : 65, ink);
        text(money(price[friends[i]]), 687, y, menu ? 52 : 63, ink, "right");
      });
      c.fillStyle = ink;
      c.fillRect(28, 656, 664, 5);
      if (menu) text("Pilih sesuai selera", 360, 789, 61, coral, "center");
      else {
        text(shop ? "Masuk" : "Total", 36, 785, 68, ink);
        text(money(shop ? total : 180), 685, 785, 70, mint, "right");
        text(
          shop && settled === 3 ? "LUNAS   •   3 DARI 3" : "TERIMA KASIH",
          360,
          856,
          39,
          coral,
          "center",
        );
      }
    },
  );
  return (
    <mesh>
      <planeGeometry args={[0.208, 0.258]} />
      <meshBasicMaterial map={tex} toneMapped={false} />
    </mesh>
  );
}
export function Till({ f }: { f: number }) {
  return (
    <group
      position={[0.205, 1.007, -2.066]}
      rotation={[-0.34, 0, 0]}
      scale={1.32}
    >
      <F at={[0, 0, -0.015]} size={[0.231, 0.281, 0.028]} color={ink} />
      {f >= 2570 ? (
        <Ticket f={f} shop />
      ) : (
        <F at={[0, 0, 0]} size={[0.211, 0.26, 0.002]} color="#213942" />
      )}
    </group>
  );
}
export function Mobile({ name, f }: { name: Friend; f: number }) {
  const { center, tilt } = device(name, f),
    t = clock(f),
    s = side[name];
  const done = t >= paid[name],
    calc = name === "Mira" && t < 2400;
  const draft = name === "Lole" && t >= 1300 && t < 2378;
  const value =
    calc && t < 1199
      ? 180
      : calc || draft || (name === "Lole" && t < 1300)
        ? 60
        : price[name];
  const title =
    calc || (name === "Lole" && t < 1300)
      ? "Kalkulator"
      : done
        ? "Terkirim"
        : "Bayar";
  const on =
    t > 1037 && (name !== "Sari" || t > 2638) && (name !== "Lole" || t > 1210);
  const tex = useCanvasTexture(
    [name, title, value, on].join("-"),
    476,
    916,
    (c, w, h) => {
      c.fillStyle = ink;
      c.fillRect(0, 0, w, h);
      if (!on) return;
      const text = (str: string, y: number, size: number, col: string) => {
        c.font = "bold " + size + "px sans-serif";
        c.textAlign = "center";
        c.fillStyle = col;
        c.fillText(str, 238, y, 437);
      };
      text(title, 122, 72, "#ffffff");
      text(
        title === "Kalkulator"
          ? value === 180
            ? "Total nota"
            : "180.000  ÷  3"
          : "Warung Pagi",
        267,
        58,
        "#a3ddc7",
      );
      text(money(value), 412, 91, honey);
      if (title === "Kalkulator") {
        for (let i = 0; i < 9; i++) {
          const x = 93 + (i % 3) * 146,
            y = 527 + Math.floor(i / 3) * 132;
          c.fillStyle = "#34545b";
          c.beginPath();
          c.arc(x, y, 55, 0, Math.PI * 2);
          c.fill();
          c.fillStyle = "white";
          c.font = "bold 53px sans-serif";
          c.fillText("" + (i + 1), x, y + 18);
        }
      } else {
        text(name, 548, 62, "white");
        c.fillStyle = done ? "#a5e6ca" : honey;
        c.beginPath();
        c.roundRect(26, 633, 424, 158, 51);
        c.fill();
        c.fillStyle = ink;
        c.font = "bold 52px sans-serif";
        c.textAlign = "center";
        c.fillText(done ? "✓ Berhasil" : "Konfirmasi", 238 + 50 * s, 733, 298);
      }
    },
  );
  const press =
    beat(t, paid[name] - 7, paid[name], paid[name] + 2, paid[name] + 10) +
    (name === "Mira"
      ? beat(t, 1186, 1199, 1202, 1213)
      : name === "Lole"
        ? beat(t, 1340, 1372, 1390, 1418)
        : 0);
  return (
    <group position={center} rotation={[tilt, 0, 0]}>
      <Phone at={[0, 0, 0]} rotation={[0, 0, 0]} lit={on} />
      <mesh position={[0, 0, -0.012]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[0.12, 0.23]} />
        <meshBasicMaterial map={tex} toneMapped={false} />
      </mesh>
      {press > 0 && (
        <F
          kind="orb"
          at={[
            s * (0.082 - 0.027 * press),
            -0.058,
            -0.025 - (draft ? 0.009 : 0),
          ]}
          size={[0.026 * press, 0.015 * press, 0.013 * press]}
          color={name === "Lole" ? "#cc9060" : "#f8c4a2"}
        />
      )}
    </group>
  );
}

export function Plate({
  name,
  leftovers,
  portion = 1,
}: {
  name: Friend | "extra";
  leftovers: boolean;
  portion?: number;
}) {
  const egg = name === "Lole",
    extra = name === "extra",
    rich = name === "Mira" || extra;
  return (
    <group>
      <F
        kind="rod"
        at={[0, 0.012, 0]}
        size={[0.148, 0.024, 0.148]}
        color={ivory}
      />
      <mesh position={[0, 0.026, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.14, 0.012, 8, 36]} />
        <meshStandardMaterial color={rich ? "#bd5229" : "#24877d"} />
      </mesh>
      {range(leftovers ? 5 : 10).map((i) => (
        <F
          key={i}
          kind="orb"
          at={[0.084 * Math.cos(i * 2.4), 0.031, 0.099 * Math.sin(i * 2.4)]}
          size={[0.017, 0.007, 0.012]}
          color={i % 2 ? "#c36c28" : "#619835"}
        />
      ))}
      {!leftovers && (
        <group scale={portion}>
          {!extra && (
            <F
              kind="orb"
              at={[0, 0.036, -0.029]}
              size={[0.096, 0.061, 0.079]}
              color="#fff9df"
            />
          )}
          {egg ? (
            <>
              <F
                kind="orb"
                at={[0.017, 0.063, 0.033]}
                size={[0.091, 0.024, 0.071]}
                color="#ffffeb"
              />
              <F
                kind="orb"
                at={[0.018, 0.087, 0.032]}
                size={[0.041, 0.025, 0.04]}
                color="#ff9f18"
              />
            </>
          ) : (
            range(rich ? 4 : 1).map((i) => (
              <group
                key={i}
                position={[
                  0.06 * Math.cos(i * 2.5),
                  0.058 + i * 0.018,
                  0.056 * Math.sin(i * 2.5) + 0.019,
                ]}
                rotation={[0, i * 2, 0]}
              >
                <F
                  kind="orb"
                  at={[0, 0, 0]}
                  size={[0.063, 0.04, 0.042]}
                  color={i % 2 ? "#dc722b" : "#a54419"}
                />
                <F
                  kind="rod"
                  at={[-0.058, 0, 0]}
                  turn={[0, 0, 1.57]}
                  size={[0.011, 0.069, 0.011]}
                  color={ivory}
                />
              </group>
            ))
          )}
        </group>
      )}
    </group>
  );
}
function Spoon({ f }: { f: number }) {
  const {
    tip,
    handle: [x, y, z],
  } = spoon(f);
  const len = Math.hypot(x, y, z);
  return (
    <group position={[tip[0], tip[1], tip[2] - 0.84]}>
      <F
        kind="orb"
        at={[0, 0, 0]}
        size={[0.048, 0.012, 0.035]}
        color="#9aaeba"
      />
      <group
        rotation={[
          0,
          Math.atan2(-z, x),
          Math.atan2(y, Math.hypot(x, z)),
          "YXZ",
        ]}
      >
        <F
          at={[len * 0.58, 0, 0]}
          size={[len * 1.21, 0.014, 0.024]}
          color="#b0c3c9"
        />
      </group>
      {f >= 785 && f < 813 && (
        <group scale={Math.min(1, (813 - f) / 5)}>
          <F
            kind="orb"
            at={[0, 0.022, 0]}
            size={[0.038, 0.021, 0.03]}
            color={ivory}
          />
          <F
            kind="orb"
            at={[0.006, 0.04, 0]}
            size={[0.022, 0.012, 0.019]}
            color={honey}
          />
        </group>
      )}
    </group>
  );
}
export function Food({ f }: { f: number }) {
  const now = present(f),
    menu = !now && f < service;
  const bill = slip(f);
  return (
    <>
      <group scale={[1.2, 1, 1.2]}>
        <group position={[-2, 0, -0.956]}>
          <RoundTable />
        </group>
      </group>
      {menu ? (
        <group
          position={[menuX(f), 0.716, -0.025]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={2.15}
        >
          <Ticket menu f={f} />
        </group>
      ) : (
        <>
          {(["Lole", "Sari", "Mira", "extra"] as const).map((n, i) => {
            const [x, z] = [
              [0, -0.354],
              [-0.368, 0],
              [0.368, 0],
              [0.02, 0.099],
            ][i];
            return (
              <group
                key={n}
                position={n === "Mira" && !now ? serving(f) : [x, 0.71, z]}
              >
                <Plate
                  name={n}
                  leftovers={now || (f >= 785 && n === "Lole")}
                  portion={f >= 785 ? 0.65 : 1}
                />
              </group>
            );
          })}
          {(now || f >= 785) && <Spoon f={f} />}
          <Mug
            at={[-0.212, 0.785, 0.353]}
            angle={2.61}
            color="#ea8a30"
            fill={now ? 0.62 : 1}
          />

          <Mug
            at={[0.245, 0.785, 0.345]}
            angle={Math.PI / 2}
            color="#20ada1"
            fill={now ? 0.5 : 1}
          />
          {now && (
            <group
              position={bill}
              rotation={[
                -Math.PI / 2 + 0.44 * beat(f, 2242, 2282, 2332, 2375),
                0,
                0,
              ]}
            >
              <F
                at={[0, 0, -0.003]}
                size={[0.212, 0.262, 0.005]}
                color={ivory}
              />
              <Ticket f={f} />
            </group>
          )}
        </>
      )}
    </>
  );
}
