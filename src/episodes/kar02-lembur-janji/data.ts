import type { Caption } from "@remotion/captions";
import timingJson from "./timing.json";

export type Kar02SceneId =
  | "s1_rekap"
  | "s2_montase"
  | "s3_hendra"
  | "s4_harapan"
  | "s5_raka"
  | "s6a_raka_laptop"
  | "s6b_shock_cut";

export type SpeakerTurn = {
  readonly speaker: string;
  readonly startMs: number;
  readonly endMs: number;
  readonly startFrame: number;
  readonly endFrame: number;
};

export type Kar02Caption = Caption & {
  readonly speaker?: string;
};

export type Kar02SceneTiming = {
  readonly id: Kar02SceneId;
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
  readonly captions: Kar02Caption[];
};

export type Kar02TimingData = {
  readonly fps: number;
  readonly totalDurationInFrames: number;
  readonly totalDurationSec: number;
  readonly scenes: readonly Kar02SceneTiming[];
};

export const KAR02_FPS = 30;
export const KAR02_END_CARD_FRAMES = 75;
export const KAR02_TIMING = timingJson as unknown as Kar02TimingData;
export const KAR02_TOTAL_FRAMES = KAR02_TIMING.totalDurationInFrames + KAR02_END_CARD_FRAMES;

export const KAR02_SPEAKER_COLORS: Record<string, string> = {
  Narator: "#cbd5e1",
  Ijal: "#fbbf24",
  Lole: "#4ade80",
  "Pak Hendra": "#a78bfa",
  Raka: "#38bdf8",
};

export const KAR02_EMPHASIS_WORDS: Record<string, string> = {
  rajin: "#fbbf24",
  evaluasi: "#fbbf24",
  malem: "#f59e0b",
  kuartal: "#38bdf8",
  sistemnya: "#f87171",
  detik: "#f87171",
};

export const KAR02_EMPHASIS_PHRASES: readonly string[] = [
  "cuma diperas",
  "kabar baik",
  "Senior Lead baru",
  "ajarin Raka dari nol",
  "detik itu juga",
];

export const getKar02SceneTiming = (id: Kar02SceneId): Kar02SceneTiming => {
  const found = KAR02_TIMING.scenes.find((s) => s.id === id);
  if (!found) {
    throw new Error(`Missing KAR02 scene timing for '${id}'`);
  }
  return found;
};

export const getSceneMouthOpen = (
  scene: Kar02SceneTiming,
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
  scene: Kar02SceneTiming,
  speaker: string,
  frame: number,
): boolean => {
  return scene.speakerTurns.some(
    (t) => t.speaker === speaker && frame >= t.startFrame && frame <= t.endFrame,
  );
};

export const getPhraseStartFrame = (
  scene: Kar02SceneTiming,
  searchToken: string,
): number | null => {
  const needle = searchToken.trim().toLowerCase();
  const match = scene.captions.find((cap) => cap.text.toLowerCase().includes(needle));
  if (!match) {
    return null;
  }
  return scene.voDelayFrames + Math.floor((match.startMs / 1000) * KAR02_FPS);
};

export const getSceneGlobalStartFrame = (id: Kar02SceneId): number => {
  let cursor = 0;
  for (const s of KAR02_TIMING.scenes) {
    if (s.id === id) {
      return cursor;
    }
    cursor += s.durationInFrames - s.transitionAfterFrames;
  }
  return cursor;
};
