import {
  Contact,
  Form,
  ivory,
  sides,
  teak,
} from "../../shared/three/sets/locations/Clay";
import { useCanvasTexture } from "../../shared/three/StudioBase3D";
import { progress as p } from "../../shared/three/universe/blocking";
import type { Point } from "../../shared/three/universe/ShotCamera";
import { LAPTOP_POS, LAPTOP_YAW, seats } from "./direction";

const blue = "#164957";
const top = 0.71;

export type LaptopScreenMode =
  | "junior_shock"
  | "senior_tab"
  | "cv_old"
  | "practice_err"
  | "practice_fixed"
  | "cv_revised"
  | "junior_check"
  | "apply_ready"
  | "apply_sent";

export function laptopScreenMode(f: number): LaptopScreenMode {
  if (f < 258) return "junior_shock";
  if (f < 390) return "senior_tab";
  if (f < 1070) return "cv_old";
  if (f < 1218) return "practice_err";
  if (f < 1415) return "practice_fixed";
  if (f < 1765) return "cv_revised";
  if (f < 2240) return "junior_check";
  if (f < 2742) return "apply_ready";
  return "apply_sent";
}

function drawLaptopScreen(
  ctx: CanvasRenderingContext2D,
  mode: LaptopScreenMode,
) {
  const W = 1024;
  const H = 640;

  const box = (
    x: number,
    y: number,
    w: number,
    h: number,
    color: string,
    r = 16,
  ) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fill();
  };
  const txt = (
    s: string,
    x: number,
    y: number,
    size = 30,
    color = "#0f172a",
    weight = "700",
  ) => {
    ctx.font = `${weight} ${size}px sans-serif`;
    ctx.fillStyle = color;
    ctx.fillText(s, x, y);
  };

  // Clean browser chrome (100% fictional KarirPagi portal)
  box(0, 0, W, H, "#f8fafc", 0);
  box(0, 0, W, 68, "#1e293b", 0);

  const showSeniorTab =
    mode === "junior_shock" ||
    mode === "senior_tab" ||
    mode === "cv_old" ||
    mode === "practice_err" ||
    mode === "practice_fixed" ||
    mode === "cv_revised" ||
    mode === "junior_check";

  // Tab 1: Junior
  const tab1Active =
    mode === "junior_shock" ||
    mode === "junior_check" ||
    mode === "apply_ready" ||
    mode === "apply_sent";
  box(24, 14, 290, 54, tab1Active ? "#f8fafc" : "#334155", 12);
  txt("Lowongan: Junior", 44, 49, 24, tab1Active ? "#0f172a" : "#cbd5e1");

  // Tab 2: Senior (closed by Raka in S5!)
  if (showSeniorTab) {
    const tab2Active = mode === "senior_tab";
    box(326, 14, 280, 54, tab2Active ? "#f8fafc" : "#334155", 12);
    txt("Lowongan: Senior", 346, 49, 24, tab2Active ? "#0f172a" : "#cbd5e1");
    txt("×", 576, 48, 26, tab2Active ? "#ef4444" : "#94a3b8");
  }

  // Tab 3: CV / Latihan
  const tab3Active =
    mode === "cv_old" ||
    mode === "cv_revised" ||
    mode === "practice_err" ||
    mode === "practice_fixed";
  box(showSeniorTab ? 618 : 326, 14, 280, 54, tab3Active ? "#f8fafc" : "#334155", 12);
  txt(
    mode === "practice_err" || mode === "practice_fixed" ? "Latihan Rekap" : "CV — Raka",
    (showSeniorTab ? 618 : 326) + 22,
    49,
    24,
    tab3Active ? "#0f172a" : "#cbd5e1",
  );

  if (mode === "junior_shock" || mode === "junior_check") {
    box(44, 96, 936, 506, "#ffffff", 22);
    box(76, 128, 210, 44, "#fef3c7", 999);
    txt("LEVEL: JUNIOR", 98, 158, 22, "#b45309");
    box(700, 128, 248, 44, "#fee2e2", 999);
    txt("Deadline: Malam ini", 722, 158, 21, "#b91c1c");

    txt("Junior Staff Rekap & Data", 76, 232, 44, "#0f172a");
    txt("Persyaratan utama:", 76, 294, 28, "#475569");

    const reqs = [
      { label: "Memeriksa rekap data harian", done: mode === "junior_check" },
      { label: "Menyusun rangkuman laporan", done: mode === "junior_check" },
      { label: "Dasar visualisasi grafik (bisa dipelajari)", done: false, learn: true },
    ];
    reqs.forEach((r, i) => {
      const y = 330 + i * 74;
      box(76, y, 872, 58, r.done ? "#dcfce7" : r.learn ? "#fef9c3" : "#f1f5f9", 12);
      txt(
        r.done ? "✓" : r.learn ? "•" : "○",
        100,
        y + 39,
        30,
        r.done ? "#15803d" : r.learn ? "#a16207" : "#64748b",
      );
      txt(r.label, 146, y + 38, 27, "#1e293b", "600");
    });
  } else if (mode === "senior_tab") {
    box(44, 96, 936, 506, "#ffffff", 22);
    box(76, 128, 210, 44, "#e0e7ff", 999);
    txt("LEVEL: SENIOR", 98, 158, 22, "#3730a3");
    txt("Senior Operations & Data Lead", 76, 232, 42, "#0f172a");
    txt("Persyaratan wajib:", 76, 294, 28, "#475569");
    [
      "• Memimpin proyek lintas tim secara mandiri",
      "• Analisis data tingkat lanjut & peramalan",
      "• Pengalaman membangun sistem pelaporan",
    ].forEach((line, i) => {
      box(76, 330 + i * 74, 872, 58, "#fef2f2", 12);
      txt(line, 100, 368 + i * 74, 27, "#991b1b", "600");
    });
  } else if (mode === "cv_old" || mode === "cv_revised") {
    box(44, 96, 936, 506, "#ffffff", 22);
    txt("CURRICULUM VITAE — RAKA", 76, 154, 34, "#0f172a");
    txt("Pengalaman Kerja (Jabatan Resmi)", 76, 202, 24, "#64748b", "600");
    if (mode === "cv_old") {
      box(76, 242, 872, 92, "#fef3c7", 14);
      txt("• Memimpin semua proyek operasional", 104, 298, 32, "#92400e");
      box(76, 356, 872, 74, "#f1f5f9", 14);
      txt("• Bertanggung jawab atas seluruh laporan", 104, 403, 28, "#475569", "600");
    } else {
      box(76, 234, 872, 62, "#fee2e2", 12);
      txt("Memimpin semua proyek", 104, 275, 26, "#991b1b", "500");
      ctx.strokeStyle = "#dc2626";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(100, 266);
      ctx.lineTo(410, 266);
      ctx.stroke();

      box(76, 320, 872, 84, "#dcfce7", 14);
      txt("✓ Memeriksa rekap data & cek selisih", 104, 372, 30, "#166534");
      box(76, 424, 872, 84, "#dcfce7", 14);
      txt("✓ Menyusun rangkuman laporan tim", 104, 476, 30, "#166534");
    }
  } else if (mode === "practice_err" || mode === "practice_fixed") {
    const fixed = mode === "practice_fixed";
    box(44, 96, 936, 506, "#ffffff", 22);
    txt("LATIHAN REKAP STOK (FIKTIF)", 76, 154, 34, "#0f172a");

    const cols = [
      { label: "Stok Awal", val: "12", bg: "#f1f5f9", tc: "#0f172a" },
      { label: "Masuk", val: "+5", bg: "#ecfeff", tc: "#0e7490" },
      { label: "Keluar", val: "-4", bg: "#fff7ed", tc: "#c2410c" },
      {
        label: fixed ? "Total Benar" : "Total Tercatat",
        val: fixed ? "13 ✓" : "12 !",
        bg: fixed ? "#dcfce7" : "#fee2e2",
        tc: fixed ? "#15803d" : "#dc2626",
      },
    ];
    cols.forEach((c, i) => {
      const x = 76 + i * 222;
      box(x, 200, 204, 210, c.bg, 18);
      txt(c.label, x + 22, 250, 24, "#475569", "600");
      txt(c.val, x + 36, 350, 68, c.tc, "800");
    });

    box(76, 444, 872, 110, fixed ? "#dcfce7" : "#fef3c7", 16);
    txt(
      fixed
        ? "Selisih 1 ditemukan & diperbaiki: 12 + 5 - 4 = 13"
        : "Cek rumus: 12 + 5 - 4 = 13 (selisih 1 dari angka tertulis!)",
      104,
      510,
      29,
      fixed ? "#166534" : "#92400e",
    );
  } else if (mode === "apply_ready" || mode === "apply_sent") {
    const sent = mode === "apply_sent";
    box(44, 96, 936, 506, "#ffffff", 22);
    txt("Junior Staff Rekap & Data", 76, 162, 40, "#0f172a");
    box(76, 204, 872, 74, "#f1f5f9", 14);
    txt("Lampiran: CV_Raka_Revisi.pdf  •  Latihan_Rekap.pdf", 104, 251, 26, "#334155", "600");

    if (sent) {
      box(182, 336, 660, 180, "#dcfce7", 24);
      txt("✓  LAMARAN DIKIRIM", 282, 418, 44, "#15803d", "800");
      txt("Status: Menunggu review rekruter", 296, 474, 28, "#166534", "600");
    } else {
      box(282, 368, 460, 112, "#0f766e", 22);
      txt("KIRIM LAMARAN", 364, 437, 38, "#ffffff", "800");
    }
  }
}

export function Laptop3D({ f }: { f: number }) {
  const mode = laptopScreenMode(f);
  const map = useCanvasTexture(`p2-laptop-${mode}`, 1024, 640, (ctx) =>
    drawLaptopScreen(ctx, mode),
  );
  // Smoothly closes laptop lid at start of S7 (3015..3044)
  const lidClose = p(f, 3015, 3044);
  const lidAngle = -0.26 + lidClose * (Math.PI / 2 + 0.24);

  return (
    <group position={LAPTOP_POS} rotation={[0, LAPTOP_YAW, 0]}>
      {/* Base chassis */}
      <Form at={[0, 0.011, 0]} size={[0.38, 0.022, 0.27]} color="#cbd5e1" />
      {/* Keyboard well */}
      <Form
        at={[0, 0.023, -0.02]}
        size={[0.33, 0.005, 0.14]}
        color="#334155"
        shadow={false}
      />
      {/* Trackpad */}
      <Form
        at={[0, 0.023, 0.088]}
        size={[0.11, 0.004, 0.068]}
        color="#94a3b8"
        shadow={false}
      />
      {/* Hinged Lid */}
      <group position={[0, 0.022, -0.13]} rotation={[lidAngle, 0, 0]}>
        <Form at={[0, 0.132, 0]} size={[0.38, 0.264, 0.014]} color="#94a3b8" />
        <Form
          at={[0, 0.132, 0.006]}
          size={[0.358, 0.242, 0.004]}
          color="#1e293b"
          shadow={false}
        />
        <mesh position={[0, 0.132, 0.01]}>
          <planeGeometry args={[0.342, 0.214]} />
          <meshBasicMaterial toneMapped={false} map={map} />
        </mesh>
      </group>
    </group>
  );
}

function Chair({ at, yaw }: { at: Point; yaw: number }) {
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

function Mug({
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
        size={[0.075, 0.145, 0.075]}
        color={color}
      />
      <Form
        kind="rod"
        at={[0, 0.072, 0]}
        size={[0.065, 0.002, 0.065]}
        color={ivory}
      />
      <Form
        kind="rod"
        at={[0, 0.074, 0]}
        size={[0.065 * fill, 0.002, 0.065 * fill]}
        color="#4e281a"
      />
      <mesh position={[0.08, 0, 0]}>
        <torusGeometry args={[0.042, 0.012, 10, 28]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={[0, 0.072, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.07, 0.007, 10, 32]} />
        <meshStandardMaterial color={ivory} />
      </mesh>
    </group>
  );
}

export function p2PropsState(f: number) {
  // Ijal brings both mugs out (0..136) and sets them cleanly on the patio table
  const mugsArrived = p(f, 114, 136);
  const ijalWalkZ = -0.78 + 1.02 * p(f, 12, 112);

  // Amber mug (Raka's coffee)
  const rakaMug: Point =
    f < 114
      ? [1.8, 0.94, ijalWalkZ + 0.34]
      : [
          1.8 + (1.68 - 1.8) * mugsArrived,
          0.94 + (top + 0.072 - 0.94) * mugsArrived,
          0.58 + (1.28 - 0.58) * mugsArrived,
        ];

  // Teal mug (Ijal's coffee — Ijal pulls it closer on S3 recognition at f=1325)
  const ijalPull = p(f, 1320, 1352);
  const ijalMug: Point =
    f < 114
      ? [2.18, 0.94, ijalWalkZ + 0.34]
      : [
          2.18 + (2.14 - 2.18) * mugsArrived,
          0.94 + (top + 0.072 - 0.94) * mugsArrived,
          0.58 + (0.68 - 0.58) * mugsArrived - 0.09 * ijalPull,
        ];

  // Thermos sits on table right-back until Raka picks it up in S7 (3156..3192)
  const grabThermos = p(f, 3156, 3186);
  const thermos: Point = [
    2.24 - 0.44 * grabThermos,
    top + 0.16 + 0.22 * grabThermos,
    0.96 + 0.04 * grabThermos,
  ];

  return { rakaMug, ijalMug, thermos, mugsArrived, grabThermos };
}

/**
 * P2 Patio furniture & props on lots.home (exact P1 table/chair coordinates & colors).
 */
export function PatioP2({ f }: { f: number }) {
  const { rakaMug, ijalMug, thermos } = p2PropsState(f);
  const rakaStandPull = 0.22 * p(f, 3118, 3148);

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
          at={i === 0 ? [s[0] - rakaStandPull, 0, s[2]] : s}
          yaw={((1 - i) * Math.PI) / 2}
        />
      ))}

      {/* Round patio table */}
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

      {/* Interactive readable laptop */}
      <Laptop3D f={f} />

      {/* Two coffee mugs (amber = Raka, teal = Ijal) */}
      <Mug at={rakaMug} angle={Math.PI} color="#f1a32c" />
      <Mug at={ijalMug} angle={0.15} color="#119b99" />

      {/* Thermos */}
      <group position={thermos}>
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
        <Form
          at={[0, 0.17, 0.034]}
          kind="rod"
          size={[0.11, 0.041, 0.17]}
          color="#da6740"
        />
        <Form
          at={[0, 0.005, -0.102]}
          kind="rod"
          size={[0.047, 0.174, 0.04]}
          color="#da6740"
        />
        {sides.map((s) => (
          <Form
            key={s}
            at={[0, 0.085 * s, -0.084]}
            kind="rod"
            size={[0.047, 0.03, 0.075]}
            color="#da6740"
          />
        ))}
      </group>
    </>
  );
}
