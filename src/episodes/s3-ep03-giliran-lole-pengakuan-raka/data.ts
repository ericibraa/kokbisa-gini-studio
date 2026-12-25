import type { Caption } from "@remotion/captions";
import timingJson from "./timing.json";

export type S3Ep03SceneId =
  | "s1_lembur_kantor_lama"
  | "s2_lole_curhat_ijal"
  | "s3_chat_raka_cliffhanger";

export type SpeakerTurn = {
  readonly speaker: string;
  readonly startMs: number;
  readonly endMs: number;
  readonly startFrame: number;
  readonly endFrame: number;
};

export type S3Ep03Caption = Caption & {
  readonly speaker?: string;
};

export type S3Ep03SceneTiming = {
  readonly id: S3Ep03SceneId;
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
  readonly captions: S3Ep03Caption[];
};

export type S3Ep03TimingData = {
  readonly fps: number;
  readonly totalDurationInFrames: number;
  readonly totalDurationSec: number;
  readonly scenes: readonly S3Ep03SceneTiming[];
};

export const S3_EP03_FPS = 30;
export const S3_EP03_TIMESKIP_FRAMES = 24; // ~0.8s crisp "22:10 • DI LUAR JAM KANTOR"
export const S3_EP03_TIMING = timingJson as unknown as S3Ep03TimingData;
export const S3_EP03_TOTAL_FRAMES =
  S3_EP03_TIMING.totalDurationInFrames + S3_EP03_TIMESKIP_FRAMES;

export const S3_EP03_SPEAKER_COLORS: Record<string, string> = {
  Ijal: "#facc15",
  Lole: "#4ade80",
  Raka: "#38bdf8",
  "Pak Hendra": "#a78bfa",
};

export const S3_EP03_EMPHASIS_WORDS: Record<string, string> = {
  malam: "#f87171",
  gagal: "#ef4444",
  evaluasi: "#ef4444",
  giliran: "#fbbf24",
  ijal: "#facc15",
  keluarga: "#fbbf24",
  cuci: "#fde047",
  piring: "#fde047",
  doang: "#fde047",
  lubang: "#f87171",
  mentok: "#ef4444",
  resign: "#fbbf24",
  pusat: "#ef4444",
  parkiran: "#4ade80",
  takut: "#f87171",
  catat: "#4ade80",
  portofolio: "#2dd4bf",
  dipaksa: "#ef4444",
  belum: "#ef4444",
  tercapai: "#ef4444",
};

export const S3_EP03_EMPHASIS_PHRASES: readonly string[] = [
  "malam ini",
  "bagian cuci piring doang",
  "dua anak",
  "orang pusat",
  "takut keluar",
  "belum tercapai",
];

export const getS3Ep03SceneTiming = (id: S3Ep03SceneId): S3Ep03SceneTiming => {
  const found = S3_EP03_TIMING.scenes.find((s) => s.id === id);
  if (!found) {
    throw new Error(`Missing S3 Ep03 scene timing for '${id}'`);
  }
  return found;
};

export const getSceneMouthOpen = (
  scene: S3Ep03SceneTiming,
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
  scene: S3Ep03SceneTiming,
  speaker: string,
  frame: number,
): boolean => {
  return scene.speakerTurns.some(
    (t) => t.speaker === speaker && frame >= t.startFrame && frame <= t.endFrame,
  );
};

export const getSceneGlobalStartFrame = (id: S3Ep03SceneId): number => {
  let cursor = 0;
  for (const s of S3_EP03_TIMING.scenes) {
    if (s.id === id) return cursor;
    cursor += s.durationInFrames - s.transitionAfterFrames;
    if (s.id === "s1_lembur_kantor_lama") {
      cursor += S3_EP03_TIMESKIP_FRAMES;
    }
  }
  return cursor;
};
