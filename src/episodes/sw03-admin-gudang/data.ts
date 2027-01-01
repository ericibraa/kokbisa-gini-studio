import type { Caption } from "@remotion/captions";
import timingJson from "./timing.json";

export type Sw03SceneId =
  | "s1_hook"
  | "s2_hari_awal"
  | "s3_pelan_rapi"
  | "s4_beban_bertambah"
  | "s5_pulang_malam"
  | "s6_pintu_baru"
  | "s7_twist_dua_orang"
  | "s8_payoff_closing";

export type SpeakerTurn = {
  readonly speaker: string;
  readonly startMs: number;
  readonly endMs: number;
  readonly startFrame: number;
  readonly endFrame: number;
};

export type Sw03Caption = Caption & {
  readonly speaker?: string;
};

export type Sw03SceneTiming = {
  readonly id: Sw03SceneId;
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
  readonly mouthEnvelopeBySpeaker: Readonly<Record<string, readonly number[]>>;
  readonly captions: Sw03Caption[];
};

export type Sw03TimingData = {
  readonly fps: number;
  readonly totalDurationInFrames: number;
  readonly totalDurationSec: number;
  readonly scenes: readonly Sw03SceneTiming[];
};

export const SW03_FPS = 30;
export const SW03_TIMING = timingJson as unknown as Sw03TimingData;
export const SW03_TOTAL_FRAMES = SW03_TIMING.totalDurationInFrames;

export const SW03_SPEAKER_COLORS: Record<string, string> = {
  Ijal: "#14b8a6",
  Ardi: "#60a5fa",
};

export const SW03_EMPHASIS_WORDS: Record<string, string> = {
  admin: "#14b8a6",
  gudang: "#f59e0b",
  selisih: "#ef4444",
  berantakan: "#ef4444",
  kelar: "#22c55e",
  pembelian: "#f59e0b",
  lembur: "#ef4444",
  jenuh: "#ef4444",
  naik: "#22c55e",
  tinggi: "#22c55e",
  alhamdulillah: "#22c55e",
  pergi: "#ef4444",
  dua: "#f59e0b",
  orang: "#f59e0b",
};

export const SW03_EMPHASIS_PHRASES: readonly string[] = [
  "satu gudang",
  "nama samaran",
  "kepala gudang",
  "uang lembur",
  "pulang malam",
  "dua orang",
  "satu admin",
];

export function getSw03SceneTiming(id: Sw03SceneId): Sw03SceneTiming {
  const found = SW03_TIMING.scenes.find((s) => s.id === id);
  if (!found) {
    throw new Error(`SW03 scene timing not found for ${id}`);
  }
  return found;
}

export function getSw03GlobalStartFrame(id: Sw03SceneId): number {
  let acc = 0;
  for (const s of SW03_TIMING.scenes) {
    if (s.id === id) return acc;
    acc += s.durationInFrames - s.transitionAfterFrames;
  }
  return acc;
}

export function isSw03SpeakerActive(
  scene: Sw03SceneTiming,
  speaker: string,
  frame: number,
): boolean {
  return scene.speakerTurns.some(
    (t) => t.speaker === speaker && frame >= t.startFrame && frame <= t.endFrame,
  );
}

export function getSw03MouthOpen(
  scene: Sw03SceneTiming,
  speaker: string,
  frame: number,
): number {
  const idx = Math.floor(frame);
  if (idx < 0) return 0;
  const env = scene.mouthEnvelopeBySpeaker[speaker];
  if (!env || idx >= env.length) return 0;
  return env[idx] ?? 0;
}

export function getSw03KeywordFrame(
  scene: Sw03SceneTiming,
  keyword: string,
  fallbackFrame: number,
): number {
  const lower = keyword.toLowerCase();
  const hit = scene.captions.find((c) => c.text.toLowerCase().includes(lower));
  if (!hit) return fallbackFrame;
  return scene.voDelayFrames + Math.round((hit.startMs / 1000) * SW03_FPS);
}
