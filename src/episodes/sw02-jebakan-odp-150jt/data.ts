import type { Caption } from "@remotion/captions";
import timingJson from "./timing.json";

export type Sw02SceneId =
  | "s1_hook_intro"
  | "s2_odp_probation"
  | "s3_lembur_ijazah"
  | "s4_resign_pulang"
  | "s5_plot_twist_hrd"
  | "s6_deadpan_streisand"
  | "s7_ending_cta";

/**
 * Single Source of Truth for SW-02 Math/HUD Satire metrics (Section 4 of PRD).
 */
export const SW02_METRICS = {
  odpSalaryJt: 5.4,
  odpMonthsPlanned: 6,
  odpMonthsActual: 7,
  odpPenaltyJt: 100,
  odpPenaltyInMonths: 18.5, // 100 / 5.4 = 18.52
  probationSalaryJt: 5.9,
  salaryRaiseRb: 500, // +Rp 500 rb (+9.3%)
  salaryRaisePct: 9.3,
  newPenaltyJt: 150,
  penaltyJumpJt: 50, // +Rp 50 jt (+50%)
  penaltyJumpPct: 50,
  jumpMultiplierMonthly: 100, // 50 jt / 0.5 jt = 100x kenaikan gaji sebulan
  penaltyInMonthsProbation: 25.4, // 150 / 5.9 = 25.42
  lockMonthsMin: 50, // 7 + 7 + 36
  lockMonthsMax: 55, // 7 + 12 + 36
  lockYearsMin: 4.2,
  lockYearsMax: 4.6,
  normalOutTime: "16:30",
  actualOutTime: "18:00–19:00",
  overtimeRateRb: 25,
  overtimeMaxHoursPerDay: 3,
  overtimeMaxDailyRb: 75,
  overtimeHoursToPayOff: 6000, // 150,000,000 / 25,000
  overtimeDaysToPayOff: 2000, // 6000 / 3
  overtimeYearsApprox: 8, // 2000 / 250 hari kerja/tahun
} as const;

export type SpeakerTurn = {
  readonly speaker: string;
  readonly startMs: number;
  readonly endMs: number;
  readonly startFrame: number;
  readonly endFrame: number;
};

export type BeatTurn = SpeakerTurn & {
  readonly beatId?: string;
  readonly heard?: string;
};

export type Sw02Caption = Caption & {
  readonly speaker?: string;
};

export type Sw02SceneTiming = {
  readonly id: Sw02SceneId;
  readonly name: string;
  readonly audioFile: string;
  readonly durationSec: number;
  readonly spokenSec: number;
  readonly voDelayFrames: number;
  readonly voDurationFrames: number;
  readonly tailPaddingFrames: number;
  readonly durationInFrames: number;
  readonly transitionAfterFrames: number;
  readonly speakerTurns: readonly SpeakerTurn[];
  readonly beatTurns?: readonly BeatTurn[];
  readonly mouthEnvelopeBySpeaker: Readonly<Record<string, readonly number[]>>;
  readonly captions: Sw02Caption[];
};

export type Sw02TimingData = {
  readonly fps: number;
  readonly totalDurationInFrames: number;
  readonly totalDurationSec: number;
  readonly scenes: readonly Sw02SceneTiming[];
};

export const SW02_FPS = 30;
export const SW02_TIMING = timingJson as unknown as Sw02TimingData;
export const SW02_TOTAL_FRAMES = SW02_TIMING.totalDurationInFrames;

export const SW02_SPEAKER_COLORS: Record<string, string> = {
  Ijal: "#14b8a6",
  "Pak Anton": "#ef4444",
};

export const SW02_EMPHASIS_WORDS: Record<string, string> = {
  "150": "#ef4444",
  "100": "#f59e0b",
  denda: "#ef4444",
  tebusan: "#ef4444",
  resign: "#f59e0b",
  odp: "#14b8a6",
  probation: "#f59e0b",
  flat: "#ef4444",
  sedekah: "#f59e0b",
  ijazah: "#ef4444",
  ditahan: "#ef4444",
  paklaring: "#22c55e",
  tagihan: "#ef4444",
  rekeningnya: "#ef4444",
  "di-read": "#22c55e",
  streisand: "#14b8a6",
  viral: "#f59e0b",
  meledak: "#ef4444",
  diam: "#22c55e",
  aman: "#22c55e",
  reputasi: "#ef4444",
  dm: "#14b8a6",
};

export const SW02_EMPHASIS_PHRASES: readonly string[] = [
  "uang tebusan",
  "seratus lima puluh juta",
  "lima koma sembilan juta",
  "ijazah asli",
  "di-read doang",
  "ogah viral",
  "straisand efek",
  "tahan ijazah",
  "enam ribu jam",
  "de em anonim",
];

export function getSw02SceneTiming(id: Sw02SceneId): Sw02SceneTiming {
  const found = SW02_TIMING.scenes.find((s) => s.id === id);
  if (!found) {
    throw new Error(`Scene timing not found for ${id}`);
  }
  return found;
}

export function getSceneGlobalStartFrame(id: Sw02SceneId): number {
  let acc = 0;
  for (const s of SW02_TIMING.scenes) {
    if (s.id === id) return acc;
    acc += s.durationInFrames;
  }
  return acc;
}

export function isSpeakerTurnActive(
  scene: Sw02SceneTiming,
  speaker: string,
  frame: number,
): boolean {
  const localFrame = frame - scene.voDelayFrames;
  return scene.speakerTurns.some(
    (t) => t.speaker === speaker && localFrame >= t.startFrame && localFrame <= t.endFrame,
  );
}

export function getSceneMouthOpen(
  scene: Sw02SceneTiming,
  speaker: string,
  frame: number,
): number {
  const localFrame = Math.floor(frame - scene.voDelayFrames);
  if (localFrame < 0) return 0;
  const env = scene.mouthEnvelopeBySpeaker[speaker];
  if (!env || localFrame >= env.length) return 0;
  return env[localFrame] ?? 0;
}

export function getKeywordStartFrame(
  scene: Sw02SceneTiming,
  keyword: string,
  fallbackFrame: number,
): number {
  const lower = keyword.toLowerCase();
  const hit = scene.captions.find((c) => c.text.toLowerCase().includes(lower));
  if (!hit) return fallbackFrame;
  return scene.voDelayFrames + Math.round((hit.startMs / 1000) * SW02_FPS);
}
