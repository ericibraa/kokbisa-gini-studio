import type { Caption } from "@remotion/captions";
import timingJson from "./timing.json";

export type Kar04SceneId =
  | "s1_hook"
  | "s2_bom_berjalan"
  | "s3_zoom_meledak"
  | "s4_panik_lembur"
  | "s5_jebakan_meeting";

export type SpeakerTurn = {
  readonly speaker: string;
  readonly startMs: number;
  readonly endMs: number;
  readonly startFrame: number;
  readonly endFrame: number;
};

export type Kar04Caption = Caption & {
  readonly speaker?: string;
};

export type Kar04SceneTiming = {
  readonly id: Kar04SceneId;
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
  readonly captions: Kar04Caption[];
};

export type Kar04TimingData = {
  readonly fps: number;
  readonly totalDurationInFrames: number;
  readonly totalDurationSec: number;
  readonly scenes: readonly Kar04SceneTiming[];
};

export const KAR04_FPS = 30;
export const KAR04_END_CARD_FRAMES = 54;
export const KAR04_TIMING = timingJson as unknown as Kar04TimingData;
export const KAR04_TOTAL_FRAMES = KAR04_TIMING.totalDurationInFrames + KAR04_END_CARD_FRAMES;

export const KAR04_SPEAKER_COLORS: Record<string, string> = {
  Ijal: "#facc15",
  Lole: "#4ade80",
  "Pak Hendra": "#a78bfa",
  Raka: "#38bdf8",
  Direktur: "#ef4444",
  Klien: "#ef4444",
};

export const KAR04_EMPHASIS_WORDS: Record<string, string> = {
  nusantara: "#facc15",
  kembang: "#fbbf24",
  batalin: "#ef4444",
  ngamuk: "#ef4444",
  wewenang: "#facc15",
  terbesar: "#ef4444",
  hitung: "#fbbf24",
  hancur: "#ef4444",
};

export const KAR04_EMPHASIS_PHRASES: readonly string[] = [
  "Senior Lead",
  "PT Nusantara",
  "BATALIN kontrak",
  "kembang api",
  "satu keluarga",
  "kerja hitung-hitungan",
  "kontrak Bapak barusan hancur",
];

export const getKar04SceneTiming = (id: Kar04SceneId): Kar04SceneTiming => {
  const found = KAR04_TIMING.scenes.find((s) => s.id === id);
  if (!found) {
    throw new Error(`Missing KAR04 scene timing for '${id}'`);
  }
  return found;
};

export const getSceneMouthOpen = (
  scene: Kar04SceneTiming,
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
  scene: Kar04SceneTiming,
  speaker: string,
  frame: number,
): boolean => {
  return scene.speakerTurns.some(
    (t) => t.speaker === speaker && frame >= t.startFrame && frame <= t.endFrame,
  );
};

export const getSceneGlobalStartFrame = (id: Kar04SceneId): number => {
  let cursor = 0;
  for (const s of KAR04_TIMING.scenes) {
    if (s.id === id) {
      return cursor;
    }
    cursor += s.durationInFrames - s.transitionAfterFrames;
  }
  return cursor;
};
