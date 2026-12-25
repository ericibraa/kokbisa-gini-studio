import type { Caption } from "@remotion/captions";
import timingJson from "./timing.json";

export type S2Ep03SceneId =
  | "s0_klarifikasi_sabotase"
  | "s1_pulang_teng_go"
  | "s2_ruang_hendra"
  | "s3_parkiran_motor";

export type SpeakerTurn = {
  readonly speaker: string;
  readonly startMs: number;
  readonly endMs: number;
  readonly startFrame: number;
  readonly endFrame: number;
};

export type S2Ep03Caption = Caption & {
  readonly speaker?: string;
};

export type S2Ep03SceneTiming = {
  readonly id: S2Ep03SceneId;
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
  readonly captions: S2Ep03Caption[];
};

export type S2Ep03TimingData = {
  readonly fps: number;
  readonly totalDurationInFrames: number;
  readonly totalDurationSec: number;
  readonly scenes: readonly S2Ep03SceneTiming[];
};

export const S2_EP03_FPS = 30;
export const S2_EP03_TIMESKIP_FRAMES = 45; // 1.5s "DAY 15 / 30" TimeSkipCard between Pembuka and Scene 1
export const S2_EP03_TIMING = timingJson as unknown as S2Ep03TimingData;
export const S2_EP03_TOTAL_FRAMES =
  S2_EP03_TIMING.totalDurationInFrames + S2_EP03_TIMESKIP_FRAMES;

export const S2_EP03_SPEAKER_COLORS: Record<string, string> = {
  Narator: "#cbd5e1",
  Ijal: "#facc15",
  Lole: "#4ade80",
  "Pak Hendra": "#a78bfa",
  Raka: "#38bdf8",
};

export const S2_EP03_EMPHASIS_WORDS: Record<string, string> = {
  version: "#38bdf8",
  history: "#38bdf8",
  cuti: "#4ade80",
  batas: "#fbbf24",
  rekap: "#f97316",
  loyal: "#ef4444",
  resign: "#facc15",
  kontrak: "#4ade80",
  lembur: "#f97316",
  "teng-go": "#4ade80",
  gratis: "#ef4444",
  kiamat: "#38bdf8",
  takut: "#facc15",
};

export const S2_EP03_EMPHASIS_PHRASES: readonly string[] = [
  "version history",
  "tahu batas",
  "hitung-hitungan",
  "nggak loyal",
  "jam kontrak",
  "pulang teng-go",
  "lembur gratis",
  "lima tahun lagi",
];

export const getS2Ep03SceneTiming = (id: S2Ep03SceneId): S2Ep03SceneTiming => {
  const found = S2_EP03_TIMING.scenes.find((s) => s.id === id);
  if (!found) {
    throw new Error(`Missing S2 Ep03 scene timing for '${id}'`);
  }
  return found;
};

export const getSceneMouthOpen = (
  scene: S2Ep03SceneTiming,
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
  scene: S2Ep03SceneTiming,
  speaker: string,
  frame: number,
): boolean => {
  return scene.speakerTurns.some(
    (t) => t.speaker === speaker && frame >= t.startFrame && frame <= t.endFrame,
  );
};

export const getSceneGlobalStartFrame = (id: S2Ep03SceneId): number => {
  let cursor = 0;
  for (const s of S2_EP03_TIMING.scenes) {
    if (s.id === id) {
      return cursor;
    }
    cursor += s.durationInFrames - s.transitionAfterFrames;
    if (s.id === "s0_klarifikasi_sabotase") {
      cursor += S2_EP03_TIMESKIP_FRAMES;
    }
  }
  return cursor;
};

export const getKeywordStartFrame = (
  scene: S2Ep03SceneTiming,
  keyword: string,
  fallbackFrame: number,
): number => {
  const tok = scene.captions.find((c) => c.text.toLowerCase().includes(keyword.toLowerCase()));
  if (!tok) {
    return fallbackFrame;
  }
  return scene.voDelayFrames + Math.round((tok.startMs / 1000) * S2_EP03_FPS);
};
