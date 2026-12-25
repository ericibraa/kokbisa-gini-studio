import type { Caption } from "@remotion/captions";
import timingJson from "./timing.json";

export type S3Ep05SceneId =
  | "s1_keputusan_objektif"
  | "s2_nusantara_pagi"
  | "s3_sore_bersama_lole"
  | "s5_post_credit";

export type SpeakerTurn = {
  readonly speaker: string;
  readonly startMs: number;
  readonly endMs: number;
  readonly startFrame: number;
  readonly endFrame: number;
};

export type S3Ep05Caption = Caption & {
  readonly speaker?: string;
};

export type S3Ep05SceneTiming = {
  readonly id: S3Ep05SceneId;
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
  readonly captions: S3Ep05Caption[];
};

export type S3Ep05TimingData = {
  readonly fps: number;
  readonly totalDurationInFrames: number;
  readonly totalDurationSec: number;
  readonly scenes: readonly S3Ep05SceneTiming[];
};

export const S3_EP05_FPS = 30;
export const S3_EP05_TIMING = timingJson as unknown as S3Ep05TimingData;
export const S3_EP05_TOTAL_FRAMES = S3_EP05_TIMING.totalDurationInFrames;

export const S3_EP05_SPEAKER_COLORS: Record<string, string> = {
  Ijal: "#facc15",
  Raka: "#38bdf8",
  Lole: "#fb923c",
  "Mas Dimas": "#2dd4bf",
  "Pak Hendra": "#a78bfa",
  Narator: "#f8fafc",
};

export const S3_EP05_EMPHASIS_WORDS: Record<string, string> = {
  kejujurannya: "#38bdf8",
  final: "#ef4444",
  resmi: "#2dd4bf",
  manajemen: "#f87171",
  sori: "#38bdf8",
  bohong: "#f87171",
  mantap: "#2dd4bf",
  standar: "#fbbf24",
  pulang: "#2dd4bf",
  kalah: "#ef4444",
  lamaran: "#facc15",
  lega: "#2dd4bf",
  membalas: "#facc15",
  bertahan: "#fbbf24",
  resign: "#ef4444",
  delapan: "#ef4444",
  pagi: "#fde047",
};

export const S3_EP05_EMPHASIS_PHRASES: readonly string[] = [
  "belum bisa melanjutkan",
  "sudah final",
  "kirim resmi",
  "berhenti bohong",
  "jangan lupa pulang",
  "kalah tender",
  "kirim lamaran",
  "tempat yang bener",
  "tiga staf resign",
  "jam delapan pagi",
];

export const getS3Ep05SceneTiming = (id: S3Ep05SceneId): S3Ep05SceneTiming => {
  const found = S3_EP05_TIMING.scenes.find((s) => s.id === id);
  if (!found) {
    throw new Error(`Missing S3 Ep05 scene timing for '${id}'`);
  }
  return found;
};

export const getSceneMouthOpen = (
  scene: S3Ep05SceneTiming,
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
  scene: S3Ep05SceneTiming,
  speaker: string,
  frame: number,
): boolean => {
  return scene.speakerTurns.some(
    (t) => t.speaker === speaker && frame >= t.startFrame && frame <= t.endFrame,
  );
};
