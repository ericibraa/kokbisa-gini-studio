import type { Caption } from "@remotion/captions";
import timingJson from "./timing.json";

export type S2Ep01SceneId =
  | "s0_cold_open"
  | "s1_kantor_pagi"
  | "s2_ruang_hendra"
  | "s3_kantor_siang";

export type SpeakerTurn = {
  readonly speaker: string;
  readonly startMs: number;
  readonly endMs: number;
  readonly startFrame: number;
  readonly endFrame: number;
};

export type S2Ep01Caption = Caption & {
  readonly speaker?: string;
};

export type S2Ep01SceneTiming = {
  readonly id: S2Ep01SceneId;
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
  readonly captions: S2Ep01Caption[];
};

export type S2Ep01TimingData = {
  readonly fps: number;
  readonly totalDurationInFrames: number;
  readonly totalDurationSec: number;
  readonly scenes: readonly S2Ep01SceneTiming[];
};

export const S2_EP01_FPS = 30;
export const S2_EP01_TIMESKIP_FRAMES = 42; // 1.4s "DAY 1 / 30" TimeSkipCard between Cold Open and Scene 1
export const S2_EP01_TIMING = timingJson as unknown as S2Ep01TimingData;
export const S2_EP01_TOTAL_FRAMES =
  S2_EP01_TIMING.totalDurationInFrames + S2_EP01_TIMESKIP_FRAMES;

export const S2_EP01_SPEAKER_COLORS: Record<string, string> = {
  Narator: "#cbd5e1",
  Ijal: "#facc15",
  Lole: "#4ade80",
  "Pak Hendra": "#a78bfa",
  Raka: "#38bdf8",
};

export const S2_EP01_EMPHASIS_WORDS: Record<string, string> = {
  pergi: "#facc15",
  cabut: "#4ade80",
  resign: "#fbbf24",
  notice: "#ef4444",
  handover: "#38bdf8",
  terbengkalai: "#ef4444",
  revisi: "#f97316",
  lanjut: "#4ade80",
  sendiri: "#fbbf24",
  paklaring: "#ef4444",
  "100%": "#facc15",
};

export const S2_EP01_EMPHASIS_PHRASES: readonly string[] = [
  "one month notice",
  "30 hari",
  "tiga puluh hari",
  "berjalan seperti biasa",
  "jangan sampai terbengkalai",
  "lu yang lanjut",
  "tanggung jawab",
  "hari terakhir",
  "tanda tanganin",
  "pegang semua",
];

export const getS2Ep01SceneTiming = (id: S2Ep01SceneId): S2Ep01SceneTiming => {
  const found = S2_EP01_TIMING.scenes.find((s) => s.id === id);
  if (!found) {
    throw new Error(`Missing S2 Ep01 scene timing for '${id}'`);
  }
  return found;
};

export const getSceneMouthOpen = (
  scene: S2Ep01SceneTiming,
  speaker: string,
  frame: number,
): number => {
  const track = scene.mouthEnvelopeBySpeaker[speaker];
  if (!track || frame < 0 || frame >= track.length) {
    return 0;
  }
  return track[frame] ?? 0;
};

export const isSpeakerTurnActive = (
  scene: S2Ep01SceneTiming,
  speaker: string,
  frame: number,
): boolean => {
  return scene.speakerTurns.some(
    (t) => t.speaker === speaker && frame >= t.startFrame && frame <= t.endFrame,
  );
};

export const getSceneGlobalStartFrame = (id: S2Ep01SceneId): number => {
  let cursor = 0;
  for (const s of S2_EP01_TIMING.scenes) {
    if (s.id === id) {
      return cursor;
    }
    cursor += s.durationInFrames - s.transitionAfterFrames;
    if (s.id === "s0_cold_open") {
      cursor += S2_EP01_TIMESKIP_FRAMES;
    }
  }
  return cursor;
};

export const getKeywordStartFrame = (
  scene: S2Ep01SceneTiming,
  keyword: string,
  fallbackFrame: number,
): number => {
  const tok = scene.captions.find((c) => c.text.toLowerCase().includes(keyword.toLowerCase()));
  if (!tok) {
    return fallbackFrame;
  }
  return scene.voDelayFrames + Math.round((tok.startMs / 1000) * S2_EP01_FPS);
};
