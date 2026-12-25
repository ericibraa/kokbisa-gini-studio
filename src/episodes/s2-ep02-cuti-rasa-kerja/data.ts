import type { Caption } from "@remotion/captions";
import timingJson from "./timing.json";

export type S2Ep02SceneId =
  | "s1_meja_kerja_vlookup"
  | "s2_minta_cuti"
  | "s3_cuti_kasur";

export type SpeakerTurn = {
  readonly speaker: string;
  readonly startMs: number;
  readonly endMs: number;
  readonly startFrame: number;
  readonly endFrame: number;
};

export type S2Ep02Caption = Caption & {
  readonly speaker?: string;
};

export type S2Ep02SceneTiming = {
  readonly id: S2Ep02SceneId;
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
  readonly captions: S2Ep02Caption[];
};

export type S2Ep02TimingData = {
  readonly fps: number;
  readonly totalDurationInFrames: number;
  readonly totalDurationSec: number;
  readonly scenes: readonly S2Ep02SceneTiming[];
};

export const S2_EP02_FPS = 30;
export const S2_EP02_TIMESKIP_FRAMES = 42; // 1.4s "DAY 5 / 30 — HARI CUTI" TimeSkipCard between Scene 2 and Scene 3
export const S2_EP02_TIMING = timingJson as unknown as S2Ep02TimingData;
export const S2_EP02_TOTAL_FRAMES =
  S2_EP02_TIMING.totalDurationInFrames + S2_EP02_TIMESKIP_FRAMES;

export const S2_EP02_SPEAKER_COLORS: Record<string, string> = {
  Narator: "#cbd5e1",
  Ijal: "#facc15",
  Lole: "#4ade80",
  "Pak Hendra": "#a78bfa",
  Raka: "#38bdf8",
};

export const S2_EP02_EMPHASIS_WORDS: Record<string, string> = {
  error: "#ef4444",
  vlookup: "#22c55e",
  ngerjain: "#facc15",
  presentasi: "#38bdf8",
  cuti: "#4ade80",
  notice: "#ef4444",
  handover: "#38bdf8",
  standby: "#f97316",
  excel: "#22c55e",
  kasur: "#facc15",
};

export const S2_EP02_EMPHASIS_PHRASES: readonly string[] = [
  "biasa lu pakai",
  "gua nanya",
  "tinggal pakai vlookup",
  "yang ngerjain gua",
  "sisa cuti",
  "one month notice",
  "pegang sendiri",
  "tetap aktif",
  "bukan cuti",
  "kerja dari kasur",
];

export const getS2Ep02SceneTiming = (id: S2Ep02SceneId): S2Ep02SceneTiming => {
  const found = S2_EP02_TIMING.scenes.find((s) => s.id === id);
  if (!found) {
    throw new Error(`Missing S2 Ep02 scene timing for '${id}'`);
  }
  return found;
};

export const getSceneMouthOpen = (
  scene: S2Ep02SceneTiming,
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
  scene: S2Ep02SceneTiming,
  speaker: string,
  frame: number,
): boolean => {
  return scene.speakerTurns.some(
    (t) => t.speaker === speaker && frame >= t.startFrame && frame <= t.endFrame,
  );
};

export const getSceneGlobalStartFrame = (id: S2Ep02SceneId): number => {
  let cursor = 0;
  for (const s of S2_EP02_TIMING.scenes) {
    if (s.id === id) {
      return cursor;
    }
    cursor += s.durationInFrames - s.transitionAfterFrames;
    if (s.id === "s2_minta_cuti") {
      cursor += S2_EP02_TIMESKIP_FRAMES;
    }
  }
  return cursor;
};

export const getKeywordStartFrame = (
  scene: S2Ep02SceneTiming,
  keyword: string,
  fallbackFrame: number,
): number => {
  const tok = scene.captions.find((c) => c.text.toLowerCase().includes(keyword.toLowerCase()));
  if (!tok) {
    return fallbackFrame;
  }
  return scene.voDelayFrames + Math.round((tok.startMs / 1000) * S2_EP02_FPS);
};
