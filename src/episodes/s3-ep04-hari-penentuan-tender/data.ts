import type { Caption } from "@remotion/captions";
import timingJson from "./timing.json";

export type S3Ep04SceneId =
  | "s1_pembukaan_final"
  | "s2_tiga_pertanyaan"
  | "s3_raka_meledak_cliffhanger";

export type SpeakerTurn = {
  readonly speaker: string;
  readonly startMs: number;
  readonly endMs: number;
  readonly startFrame: number;
  readonly endFrame: number;
};

export type S3Ep04Caption = Caption & {
  readonly speaker?: string;
};

export type S3Ep04SceneTiming = {
  readonly id: S3Ep04SceneId;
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
  readonly captions: S3Ep04Caption[];
};

export type S3Ep04TimingData = {
  readonly fps: number;
  readonly totalDurationInFrames: number;
  readonly totalDurationSec: number;
  readonly scenes: readonly S3Ep04SceneTiming[];
};

export const S3_EP04_FPS = 30;
export const S3_EP04_TIMING = timingJson as unknown as S3Ep04TimingData;
export const S3_EP04_TOTAL_FRAMES = S3_EP04_TIMING.totalDurationInFrames;

export const S3_EP04_SPEAKER_COLORS: Record<string, string> = {
  Ijal: "#facc15",
  Raka: "#38bdf8",
  "Mas Dimas": "#2dd4bf",
  "Pak Hendra": "#a78bfa",
};

export const S3_EP04_EMPHASIS_WORDS: Record<string, string> = {
  sla: "#38bdf8",
  "99%": "#38bdf8",
  efisiensinya: "#fbbf24",
  "40%": "#fbbf24",
  standar: "#fbbf24",
  standarnya: "#fbbf24",
  beda: "#f87171",
  ragu: "#f87171",
  tiga: "#facc15",
  pertama: "#facc15",
  kedua: "#facc15",
  ketiga: "#f87171",
  "38%": "#fbbf24",
  "24": "#38bdf8",
  celah: "#f87171",
  prosedur: "#2dd4bf",
  resmi: "#2dd4bf",
  pribadi: "#ef4444",
  log: "#ef4444",
  aktual: "#ef4444",
  raka: "#38bdf8",
  berantakan: "#ef4444",
  kurang: "#f87171",
  teliti: "#f87171",
  malu: "#ef4444",
  maaf: "#38bdf8",
  diem: "#facc15",
  bukan: "#fde047",
  belum: "#ef4444",
  tercapai: "#ef4444",
  nyuruh: "#ef4444",
};

export const S3_EP04_EMPHASIS_PHRASES: readonly string[] = [
  "kerjaan sendiri",
  "tiga hal",
  "tiga puluh delapan persen",
  "cari celah",
  "prosedur resmi",
  "di luar forum",
  "bukti log aktual",
  "kurang teliti",
  "minta maaf sekarang",
  "bukan salah saya",
  "bukan salah ketik",
  "belum tercapai",
];

export const getS3Ep04SceneTiming = (id: S3Ep04SceneId): S3Ep04SceneTiming => {
  const found = S3_EP04_TIMING.scenes.find((s) => s.id === id);
  if (!found) {
    throw new Error(`Missing S3 Ep04 scene timing for '${id}'`);
  }
  return found;
};

export const getSceneMouthOpen = (
  scene: S3Ep04SceneTiming,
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
  scene: S3Ep04SceneTiming,
  speaker: string,
  frame: number,
): boolean => {
  return scene.speakerTurns.some(
    (t) => t.speaker === speaker && frame >= t.startFrame && frame <= t.endFrame,
  );
};

export const getSceneGlobalStartFrame = (id: S3Ep04SceneId): number => {
  let cursor = 0;
  for (const s of S3_EP04_TIMING.scenes) {
    if (s.id === id) return cursor;
    cursor += s.durationInFrames - s.transitionAfterFrames;
  }
  return cursor;
};
