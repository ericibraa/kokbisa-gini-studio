import type { Caption } from "@remotion/captions";
import timingJson from "./timing.json";

export type Kar03SceneId =
  | "s1_realization"
  | "s2_batas_jam"
  | "s3_sindiran"
  | "s4_bukti"
  | "s5_sistem"
  | "s6_ending";

export type SpeakerTurn = {
  readonly speaker: string;
  readonly startMs: number;
  readonly endMs: number;
  readonly startFrame: number;
  readonly endFrame: number;
};

export type Kar03Caption = Caption & {
  readonly speaker?: string;
};

export type Kar03SceneTiming = {
  readonly id: Kar03SceneId;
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
  readonly captions: Kar03Caption[];
};

export type Kar03TimingData = {
  readonly fps: number;
  readonly totalDurationInFrames: number;
  readonly totalDurationSec: number;
  readonly scenes: readonly Kar03SceneTiming[];
};

export const KAR03_FPS = 30;
export const KAR03_END_CARD_FRAMES = 45;
export const KAR03_TIMING = timingJson as unknown as Kar03TimingData;
export const KAR03_TOTAL_FRAMES = KAR03_TIMING.totalDurationInFrames + KAR03_END_CARD_FRAMES;

export const KAR03_SPEAKER_COLORS: Record<string, string> = {
  Narator: "#cbd5e1",
  Ijal: "#fbbf24",
  Lole: "#4ade80",
  "Pak Hendra": "#a78bfa",
  Raka: "#38bdf8",
  Direktur: "#f87171",
};

export const KAR03_EMPHASIS_WORDS: Record<string, string> = {
  rajin: "#fbbf24",
  pulang: "#38bdf8",
  wewenang: "#fbbf24",
  ngaco: "#f87171",
  rugi: "#f87171",
  keluarga: "#fbbf24",
  lembur: "#f87171",
  keadilan: "#fbbf24",
};

export const KAR03_EMPHASIS_PHRASES: readonly string[] = [
  "berhenti jadi anak rajin",
  "tugas Senior Lead",
  "pulang tepat waktu",
  "riwayat perubahannya",
  "satu keluarga",
  "sama Om kamu",
  "tempat yang salah",
];

export const getKar03SceneTiming = (id: Kar03SceneId): Kar03SceneTiming => {
  const found = KAR03_TIMING.scenes.find((s) => s.id === id);
  if (!found) {
    throw new Error(`Missing KAR03 scene timing for '${id}'`);
  }
  return found;
};

export const getSceneMouthOpen = (
  scene: Kar03SceneTiming,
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
  scene: Kar03SceneTiming,
  speaker: string,
  frame: number,
): boolean => {
  return scene.speakerTurns.some(
    (t) => t.speaker === speaker && frame >= t.startFrame && frame <= t.endFrame,
  );
};

export const getPhraseStartFrame = (
  scene: Kar03SceneTiming,
  searchToken: string,
  occurrence = 0,
): number | null => {
  const needle = searchToken.trim().toLowerCase();
  const matches = scene.captions.filter((cap) => cap.text.toLowerCase().includes(needle));
  const match = matches[occurrence];
  if (!match) {
    return null;
  }
  return scene.voDelayFrames + Math.floor((match.startMs / 1000) * KAR03_FPS);
};

export const getPhraseEndFrame = (
  scene: Kar03SceneTiming,
  searchToken: string,
  occurrence = 0,
): number | null => {
  const needle = searchToken.trim().toLowerCase();
  const matches = scene.captions.filter((cap) => cap.text.toLowerCase().includes(needle));
  const match = matches[occurrence];
  if (!match) {
    return null;
  }
  return scene.voDelayFrames + Math.ceil((match.endMs / 1000) * KAR03_FPS);
};

export const getSceneGlobalStartFrame = (id: Kar03SceneId): number => {
  let cursor = 0;
  for (const s of KAR03_TIMING.scenes) {
    if (s.id === id) {
      return cursor;
    }
    cursor += s.durationInFrames - s.transitionAfterFrames;
  }
  return cursor;
};
