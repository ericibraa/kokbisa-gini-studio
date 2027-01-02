import { Euler, Vector3 } from "three";
import type { ArmJointConfig } from "../../shared/three/ClayCharacterPrimitives";
import type { Point, Shot } from "../../shared/three/universe/ShotCamera";
import timing from "./timing.json";

export const timeline = timing.scenes.map((s, i) => ({
  ...s,
  start: timing.scenes.slice(0, i).reduce((n, x) => n + x.durationInFrames, 0),
}));

export const duration = timing.totalDurationInFrames;

export const P2_SPEAKER_COLORS: Record<string, string> = {
  Raka: "#38bdf8",
  Ijal: "#a855f7",
};

export function dialogue(f: number) {
  const s = timeline.filter((sc) => sc.start <= f).at(-1) ?? timeline[0];
  const local = f - s.start;
  return (who: "Raka" | "Ijal") =>
    s.speakerTurns.some(
      (t) => t.speaker === who && local >= t.startFrame && local < t.endFrame,
    )
      ? (s.mouthEnvelopeBySpeaker[who]?.[local] ?? 0)
      : 0;
}

/**
 * Exact 2-bone analytical IK solver in torso space (matching P1 Premium)
 * so hands stay solidly planted on laptop, mugs, and thermos through breathing/leaning.
 */
export function reach(
  target: Point,
  shoulderX: number,
  hipY: number,
  pitch: number,
): ArmJointConfig {
  const v = new Vector3(...target);
  v.y -= hipY;
  v.applyAxisAngle(new Vector3(1, 0, 0), -pitch).sub(
    new Vector3(shoulderX, 0.422, 0),
  );
  const a = 0.18;
  const b = 0.226;
  const bend = Math.acos(
    Math.min(1, Math.max(-1, (v.lengthSq() - a * a - b * b) / (2 * a * b))),
  );
  const lift =
    Math.atan2(Math.hypot(v.x, v.z), -v.y) -
    Math.atan2(b * Math.sin(bend), a + b * Math.cos(bend));
  const e = new Euler(-lift, Math.atan2(v.x, v.z), 0, "YXZ").reorder("XYZ");
  return { shoulder: [e.x, e.y, e.z], elbowPitch: -bend };
}

/** P1-faithful patio seating around round table centered at [2, 0.71, 0.956]. */
export const seats: readonly Point[] = [
  [1.26, 0, 1.03], // 0: Raka (facing +X toward table)
  [2.0, 0, 0.24], // 1: Ijal (facing +Z toward table)
  [2.74, 0, 1.03], // 2: Empty 3rd chair (continuity with P1)
];

/** Laptop center on the round patio table (angled cleanly toward Raka & OTS camera). */
export const LAPTOP_POS: Point = [1.74, 0.712, 0.97];
export const LAPTOP_YAW = -Math.PI / 2 - 0.12;

/**
 * Motivated, emotionally driven cinematography across all 7 P2 scenes (3324 frames).
 * ShotCamera computes `from` and `to` relative to `target` in world axes.
 */
export const p2Shots: [Shot, ...Shot[]] = [
  // === S1: s01_junior [0..370] ===
  // 0..108: Hook CU Raka reacting in disbelief to "Junior?" on laptop
  {
    start: 0,
    framing: "closeUp",
    target: [1.34, 1.18, 1.02],
    from: [2.08, 0.16, 0.76],
    to: [1.92, 0.12, 0.64],
    fov: 40,
  },
  // 108..248: Reverse two-shot as Ijal walks out with mugs, sets them down, sits & asks dryly
  {
    start: 108,
    framing: "twoShot",
    target: [1.76, 1.08, 0.68],
    from: [0.32, 0.78, 3.68],
    to: [0.22, 0.56, 3.25],
    fov: 46,
  },
  // 248..370: Clean unobstructed screen insert showing Junior -> Senior tab switch ("Ya masa turun sejauh itu?")
  {
    start: 248,
    framing: "ots",
    target: [1.89, 0.86, 0.97],
    from: [-0.72, 0.18, 0.56],
    to: [-0.68, 0.16, 0.52],
    fov: 45,
  },

  // === S2: s02_cv_lama [370..918] ===
  // 370..482: Clean unobstructed CV screen ("Memimpin semua proyek")
  {
    start: 370,
    framing: "ots",
    target: [1.89, 0.86, 0.97],
    from: [-0.72, 0.18, 0.56],
    to: [-0.68, 0.16, 0.52],
    fov: 45,
  },
  // 482..588: Ijal reverse CU ("Lu sendiri ngerjain bagian mana?")
  {
    start: 482,
    framing: "closeUp",
    target: [2.0, 1.21, 0.34],
    from: [0.06, 0.24, 2.34],
    to: [0.04, 0.2, 2.18],
    fov: 40,
  },
  // 588..684: Raka medium CU deflecting ("Ya... laporan akhirnya gua yang kirim.")
  {
    start: 588,
    framing: "closeUp",
    target: [1.34, 1.18, 1.02],
    from: [2.14, 0.16, 0.86],
    to: [2.04, 0.14, 0.78],
    fov: 41,
  },
  // 684..742: Ijal calm single-question reverse CU ("Yang nyusun datanya?")
  {
    start: 684,
    framing: "closeUp",
    target: [2.0, 1.21, 0.34],
    from: [-0.08, 0.18, 2.16],
    to: [-0.06, 0.18, 2.08],
    fov: 39,
  },
  // 742..918: Slow push-in Raka CU dropping guard ("Tim. Gua lebih sering ngecek rekap...")
  {
    start: 742,
    framing: "closeUp",
    target: [1.33, 1.17, 1.02],
    from: [2.08, 0.14, 0.78],
    to: [1.86, 0.08, 0.6],
    fov: 40,
    endFov: 37.5,
  },

  // === S3: s03_buktinya [918..1415] ===
  // 918..1082: Warm two-shot as Ijal invites concrete proof & Raka opens practice sheet
  {
    start: 918,
    framing: "twoShot",
    target: [1.74, 1.08, 0.74],
    from: [0.34, 0.74, 3.65],
    to: [0.22, 0.64, 3.35],
    fov: 46,
  },
  // 1082..1238: Readable screen insert showing fictional stock rekap (12 + 5 - 4 = 13 vs 12)
  {
    start: 1082,
    framing: "ots",
    target: [1.89, 0.86, 0.97],
    from: [-0.72, 0.18, 0.56],
    to: [-0.68, 0.16, 0.52],
    fov: 45,
  },
  // 1238..1310: Raka CU — quiet focus & competence returning
  {
    start: 1238,
    framing: "closeUp",
    target: [1.34, 1.18, 1.02],
    from: [2.02, 0.14, 0.72],
    to: [1.94, 0.12, 0.66],
    fov: 40,
  },
  // 1310..1415: Ijal reverse CU nodding & pulling mug ("Nah, lu tahu salahnya di mana.")
  {
    start: 1310,
    framing: "closeUp",
    target: [1.98, 1.18, 0.4],
    from: [0.1, 0.28, 2.38],
    to: [0.06, 0.22, 2.22],
    fov: 41,
  },

  // === S4: s04_harga_diri [1415..1903] ===
  // 1415..1512: Screen insert showing revised CV bullets
  {
    start: 1415,
    framing: "ots",
    target: [1.89, 0.86, 0.97],
    from: [-0.72, 0.18, 0.56],
    to: [-0.68, 0.16, 0.52],
    fov: 45,
  },
  // 1512..1582: Raka CU clear-eyed disappointment ("Ternyata yang bisa gua tulis...")
  {
    start: 1512,
    framing: "closeUp",
    target: [1.33, 1.17, 1.02],
    from: [2.04, 0.14, 0.76],
    to: [1.92, 0.1, 0.68],
    fov: 40,
  },
  // 1582..1762: Ijal grounded warmth CU ("Bukan berarti lu nggak bisa apa-apa...")
  {
    start: 1582,
    framing: "closeUp",
    target: [2.0, 1.21, 0.34],
    from: [0.08, 0.22, 2.26],
    to: [0.02, 0.18, 2.1],
    fov: 40,
  },
  // 1762..1903: Raka worried CU ("Gajinya mungkin nggak segede dulu juga, ya.")
  {
    start: 1762,
    framing: "closeUp",
    target: [1.33, 1.17, 1.02],
    from: [2.06, 0.16, 0.84],
    to: [1.94, 0.12, 0.72],
    fov: 40,
  },

  // === S5: s05_pilih_posisi [1903..2500] ===
  // 1903..2022: Screen insert — Junior requirements checklist (2 checked, 1 to learn)
  {
    start: 1903,
    framing: "ots",
    target: [1.89, 0.86, 0.97],
    from: [-0.72, 0.18, 0.56],
    to: [-0.68, 0.16, 0.52],
    fov: 45,
  },
  // 2022..2238: Two-shot patio — Ijal matter-of-fact encouragement & Raka closing Senior tab
  {
    start: 2022,
    framing: "twoShot",
    target: [1.72, 1.08, 0.74],
    from: [0.28, 0.68, 3.55],
    to: [0.16, 0.58, 3.28],
    fov: 45,
  },
  // 2238..2390: Intimate emotional push-in Raka CU ("Gua takut temen gua tahu, Jal...")
  {
    start: 2238,
    framing: "closeUp",
    target: [1.33, 1.18, 1.02],
    from: [2.02, 0.12, 0.72],
    to: [1.82, 0.08, 0.58],
    fov: 39.5,
    endFov: 37,
  },
  // 2390..2500: Ijal warm dry callback CU ("Yang ngelamar kan lu, bukan temen lu.")
  {
    start: 2390,
    framing: "closeUp",
    target: [2.0, 1.21, 0.34],
    from: [-0.04, 0.2, 2.22],
    to: [0.02, 0.18, 2.08],
    fov: 39.5,
  },

  // === S6: s06_kirim [2500..3011] ===
  // 2500..2712: Raka calm resolve medium CU before sending
  {
    start: 2500,
    framing: "closeUp",
    target: [1.36, 1.16, 1.02],
    from: [2.14, 0.18, 0.88],
    to: [2.0, 0.14, 0.76],
    fov: 41,
  },
  // 2712..2792: Screen insert — clicking "Kirim Lamaran" -> "Lamaran dikirim"
  {
    start: 2712,
    framing: "ots",
    target: [1.89, 0.86, 0.97],
    from: [-0.72, 0.18, 0.56],
    to: [-0.68, 0.16, 0.52],
    fov: 45,
  },
  // 2792..2894: Raka warm relieved CU ("Udah kekirim. Besok gua belajar bikin grafik deh.")
  {
    start: 2792,
    framing: "closeUp",
    target: [1.34, 1.18, 1.02],
    from: [2.02, 0.14, 0.74],
    to: [1.9, 0.12, 0.66],
    fov: 40,
  },
  // 2894..3011: Ijal teasing reverse CU ("Sip. Sekarang baru kopi.")
  {
    start: 2894,
    framing: "closeUp",
    target: [1.98, 1.18, 0.42],
    from: [0.08, 0.26, 2.34],
    to: [0.04, 0.22, 2.2],
    fov: 40.5,
  },

  // === S7: s07_kopi [3011..3324] ===
  // 3011..3120: Two-shot — Raka closes laptop lid, Ijal checks cooled coffee ("Lah, kopi gua udah dingin.")
  {
    start: 3011,
    framing: "twoShot",
    target: [1.74, 1.08, 0.74],
    from: [0.24, 0.66, 3.55],
    to: [0.18, 0.6, 3.38],
    fov: 45,
  },
  // 3120..3240: Medium shot — Raka stands smoothly & picks up thermos ("Sini, gua bikinin lagi...")
  {
    start: 3120,
    framing: "medium",
    target: [1.56, 1.14, 0.88],
    from: [1.35, 0.46, 3.05],
    to: [1.18, 0.42, 2.88],
    fov: 44,
  },
  // 3240..3324: Warm wide kampung closing ("Bisa aja lu.")
  {
    start: 3240,
    framing: "wide",
    target: [1.84, 1.04, 0.82],
    from: [0.24, 1.16, 4.72],
    to: [0.22, 1.48, 5.42],
    fov: 48,
  },
];
