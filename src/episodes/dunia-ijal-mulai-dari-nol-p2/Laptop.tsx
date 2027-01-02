import { ClayLaptop3D } from "../../shared/three/sets/MeetingRoomSet3D";
import { useCanvasTexture } from "../../shared/three/StudioBase3D";
import { laptopX, lid, taps } from "./blocking";
import { progress } from "../../shared/three/universe/blocking";

function page(f: number): string[] {
  if (f >= 2739)
    return [
      "LAMARAN   /   JUNIOR",
      "Lamaran dikirim",
      "Menunggu kabar",
      f >= 2834 ? "Besok  •  Latihan grafik" : "CV dan latihan terlampir",
    ];
  if (f >= 2509)
    return [
      "JUNIOR   /   OPERASIONAL",
      "Cek lampiran",
      "CV Raka   +   Rekap latihan",
      "Kirim lamaran",
    ];
  if ((f >= 277 && f < 419) || (f >= 2204 && f < 2241))
    return [
      "JUNIOR      SENIOR   ×",
      "Analis Senior",
      "Pimpin proyek mandiri",
      "Analisis tingkat lanjut",
    ];
  if (f < 277 || f >= 1763)
    return [
      f < 2241 ? "JUNIOR      SENIOR" : "JUNIOR    /    TUTUP MALAM INI",
      "Analis Junior",
      f < 1943
        ? "Rekap data  •  Rangkuman"
        : f < 1978
          ? "✓ Rekap     Rangkuman"
          : "✓ Rekap     ✓ Rangkuman",
      f < 277 ? "Tutup malam ini" : "Grafik dasar  ·  Bisa belajar",
    ];
  if (f < 1050)
    return [
      "CV    /    RAKA",
      "Supervisor",
      "Memimpin semua proyek",
      "Pengalaman kerja",
    ];
  if (f < 1427)
    return [
      "LATIHAN     /     STOK",
      "Awal    Masuk    Keluar",
      " 12       +5          −4",
      f < 1300 ? "Total tertulis       12" : "Total benar        13",
    ];
  const keys = taps.filter((t) => t >= 1427 && t <= 1542 && t <= f).length;
  return [
    "CV    /    RAKA",
    "Supervisor",
    "Memeriksa rekap data".slice(0, keys * 2),
    "Menyusun rangkuman laporan".slice(0, Math.max(0, keys - 9) * 3),
  ];
}
export function Laptop({ f }: { f: number }) {
  const rows = page(f),
    stock = f >= 1050 && f < 1427;
  const index = stock ? (f < 1149 ? 0 : f < 1188 ? 1 : f < 1220 ? 2 : 3) : -1;
  const texture = useCanvasTexture(
    rows.join("|") + index,
    1032,
    648,
    (ctx, w, h) => {
      const ink = "#102e40",
        teal = "#086451",
        warning = stock && f < 1300 && index === 3;
      ctx.fillStyle = "#fff5dc";
      ctx.fillRect(0, 0, w, h);
      const rect = (y: number, height: number, color: string) => {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.roundRect(36, y, w - 72, height, 32);
        ctx.fill();
      };
      rect(25, 103, ink);
      rect(456, 151, warning ? "#a33d26" : teal);
      if (stock && index < 3) {
        ctx.fillStyle = "#ffc76a";
        ctx.fillRect([66, 340, 679][index], 158, 245, 270);
      }
      rows.forEach((r, i) => {
        ctx.font =
          "bold " +
          [47, stock ? 70 : 86, stock ? 94 : 64, 66][i] +
          "px sans-serif";
        ctx.fillStyle = i === 0 || i === 3 ? "white" : ink;
        ctx.fillText(r, 73, [94, 253, 391, 555][i], 882);
      });
    },
  );
  const keyboard = useCanvasTexture("p2-keycaps", 760, 320, (ctx, w, h) => {
    ctx.fillStyle = "#162030";
    ctx.fillRect(0, 0, w, h);
    for (let row = 0; row < 5; row++)
      for (let col = 0; col < 12; col++) {
        if (row === 4 && col > 3 && col < 9) continue;
        ctx.fillStyle = "#45576b";
        ctx.beginPath();
        ctx.roundRect(
          col * 63 + 6,
          row * 63 + 6,
          row === 4 && col === 3 ? 367 : 53,
          51,
          8,
        );
        ctx.fill();
        ctx.fillStyle = "#b7c4ce";
        ctx.fillRect(col * 63 + 25, row * 63 + 25, 13, 4);
      }
  });
  const close = lid(f);
  const press = taps.some((t) => Math.abs(f - t) < 2);
  const x =
    f < 1050
      ? 0.68
      : stock
        ? 0.16 + 0.31 * progress(f, 1128, 1156) + 0.33 * progress(f, 1176, 1203)
        : f < 2204
          ? 0.62
          : f < 2241
            ? 0.71
            : 0.68;
  const y = stock
    ? 0.6 + 0.26 * progress(f, 1208, 1232)
    : f >= 2509
      ? 0.59 + 0.26 * progress(f, 2670, 2732) - 0.68 * progress(f, 2743, 2760)
      : 0.18;
  return (
    <group position={[laptopX(f), 0.723, 1.03]} rotation={[0, -Math.PI / 2, 0]}>
      <mesh
        visible={close < 0.97}
        position={[0, 0.0185, 0.04]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <planeGeometry args={[0.38, 0.16]} />
        <meshStandardMaterial map={keyboard} />
      </mesh>
      <ClayLaptop3D
        lidCloseProgress={close}
        glowIntensity={0}
        screenCursor={{ x, y, clicking: press && !(f >= 1427 && f <= 1542) }}
      />
      <group
        position={[0, 0.012, -0.165]}
        rotation={[-0.28 + close * (Math.PI / 2 + 0.24), 0, 0]}
      >
        <mesh position={[0, 0.16, -0.012]}>
          <boxGeometry args={[0.462, 0.306, 0.005]} />
          <meshStandardMaterial color="#334357" roughness={0.82} />
        </mesh>
        <mesh position={[0, 0.16, -0.015]} rotation={[0, Math.PI, 0]}>
          <circleGeometry args={[0.031, 28]} />
          <meshStandardMaterial color="#91bcc0" />
        </mesh>
        <mesh position={[0, 0.16, 0.0145]}>
          <planeGeometry args={[0.432, 0.272]} />
          <meshBasicMaterial map={texture} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}
