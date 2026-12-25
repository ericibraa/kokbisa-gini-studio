import type { Caption } from "@remotion/captions";
import timingJson from "./timing.json";

export type S2Ep05SceneId =
  | "s1_momen_jujur_raka"
  | "s2_pamit_lole"
  | "s3_keluar_kantor"
  | "s5_post_credit";

export type SpeakerTurn = {
  readonly speaker: string;
  readonly startMs: number;
  readonly endMs: number;
  readonly startFrame: number;
  readonly endFrame: number;
};

export type S2Ep05Caption = Caption & {
  readonly speaker?: string;
};

export type S2Ep05SceneTiming = {
  readonly id: S2Ep05SceneId;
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
  readonly captions: S2Ep05Caption[];
};

export type S2Ep05TimingData = {
  readonly fps: number;
  readonly totalDurationInFrames: number;
  readonly totalDurationSec: number;
  readonly scenes: readonly S2Ep05SceneTiming[];
};

export const S2_EP05_FPS = 30;
export const S2_EP05_TIMESKIP_FRAMES = 45; // 1.5s "2 MINGGU KEMUDIAN..." TimeSkipCard before Post-Credit
export const S2_EP05_TIMING = timingJson as unknown as S2Ep05TimingData;
export const S2_EP05_TOTAL_FRAMES =
  S2_EP05_TIMING.totalDurationInFrames + S2_EP05_TIMESKIP_FRAMES;

export const S2_EP05_SPEAKER_COLORS: Record<string, string> = {
  Narator: "#cbd5e1",
  Ijal: "#facc15",
  Raka: "#38bdf8",
  Lole: "#4ade80",
  "Mas Dimas": "#2dd4bf",
  "Pak Hendra": "#a78bfa",
};

export const S2_EP05_EMPHASIS_WORDS: Record<string, string> = {
  makasih: "#4ade80",
  bantuin: "#38bdf8",
  sendiri: "#4ade80",
  belajar: "#fbbf24",
  terakhir: "#fbbf24",
  kecil: "#f87171",
  berani: "#4ade80",
  doain: "#4ade80",
  berubah: "#fbbf24",
  baik: "#4ade80",
  mengorbankan: "#ef4444",
  batas: "#fbbf24",
  menghargai: "#4ade80",
  vendor: "#38bdf8",
  handle: "#4ade80",
  presentasinya: "#2dd4bf",
  jal: "#ef4444",
};

export const S2_EP05_EMPHASIS_PHRASES: readonly string[] = [
  "hari terakhir",
  "ngerjain sendiri",
  "orang-orang kecil",
  "berani keluar",
  "keadaan berubah",
  "bertanggung jawab",
  "mengorbankan diri sendiri",
  "punya batas",
  "menghargai batas",
  "orang baik",
  "pihak vendor",
  "handle presentasinya",
];

export const getS2Ep05SceneTiming = (id: S2Ep05SceneId): S2Ep05SceneTiming => {
  const found = S2_EP05_TIMING.scenes.find((s) => s.id === id);
  if (!found) {
    throw new Error(`Missing S2 Ep05 scene timing for '${id}'`);
  }
  return found;
};

export const getSceneMouthOpen = (
  scene: S2Ep05SceneTiming,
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
  scene: S2Ep05SceneTiming,
  speaker: string,
  frame: number,
): boolean => {
  return scene.speakerTurns.some(
    (t) => t.speaker === speaker && frame >= t.startFrame && frame <= t.endFrame,
  );
};

export const getSceneGlobalStartFrame = (id: S2Ep05SceneId): number => {
  let cursor = 0;
  for (const s of S2_EP05_TIMING.scenes) {
    if (s.id === id) {
      return cursor;
    }
    cursor += s.durationInFrames - s.transitionAfterFrames;
    if (s.id === "s3_keluar_kantor") {
      cursor += S2_EP05_TIMESKIP_FRAMES;
    }
  }
  return cursor;
};

export const getKeywordStartFrame = (
  scene: S2Ep05SceneTiming,
  keyword: string,
  fallbackFrame: number,
): number => {
  const tok = scene.captions.find((c) => c.text.toLowerCase().includes(keyword.toLowerCase()));
  if (!tok) {
    return fallbackFrame;
  }
  return scene.voDelayFrames + Math.round((tok.startMs / 1000) * S2_EP05_FPS);
};
