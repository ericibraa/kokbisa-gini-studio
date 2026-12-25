import type { Caption } from "@remotion/captions";
import timingJson from "./timing.json";

export type S2Ep04SceneId =
  | "s1_ruang_hrd"
  | "s2_koridor_kantor"
  | "s3_h_min_1";

export type SpeakerTurn = {
  readonly speaker: string;
  readonly startMs: number;
  readonly endMs: number;
  readonly startFrame: number;
  readonly endFrame: number;
};

export type S2Ep04Caption = Caption & {
  readonly speaker?: string;
};

export type S2Ep04SceneTiming = {
  readonly id: S2Ep04SceneId;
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
  readonly captions: S2Ep04Caption[];
};

export type S2Ep04TimingData = {
  readonly fps: number;
  readonly totalDurationInFrames: number;
  readonly totalDurationSec: number;
  readonly scenes: readonly S2Ep04SceneTiming[];
};

export const S2_EP04_FPS = 30;
export const S2_EP04_TIMESKIP_FRAMES = 45; // 1.5s "DAY 28 / 30" TimeSkipCard between Scene 1 and Scene 2
export const S2_EP04_TIMING = timingJson as unknown as S2Ep04TimingData;
export const S2_EP04_TOTAL_FRAMES =
  S2_EP04_TIMING.totalDurationInFrames + S2_EP04_TIMESKIP_FRAMES;

export const S2_EP04_SPEAKER_COLORS: Record<string, string> = {
  Narator: "#cbd5e1",
  Ijal: "#facc15",
  Lole: "#4ade80",
  "Pak Hendra": "#a78bfa",
  "Bu Sinta": "#f472b6",
  Raka: "#38bdf8",
};

export const S2_EP04_EMPHASIS_WORDS: Record<string, string> = {
  gaji: "#ef4444",
  cuti: "#fbbf24",
  resign: "#fbbf24",
  standby: "#ef4444",
  ditahan: "#ef4444",
  tertulis: "#38bdf8",
  handover: "#4ade80",
  dokumentasi: "#4ade80",
  kontrak: "#38bdf8",
  lengkap: "#4ade80",
  bebas: "#4ade80",
  jujur: "#ef4444",
};

export const S2_EP04_EMPHASIS_PHRASES: readonly string[] = [
  "gaji terakhir",
  "sisa cuti",
  "tiga bulan",
  "dasar kebijakan",
  "secara tertulis",
  "satu orang",
  "sesuai kontrak",
  "hak karyawan",
  "tanggung jawab",
  "sesuai jadwal",
  "dua hari lagi",
  "babak baru",
  "hari terakhir",
];

export const getS2Ep04SceneTiming = (id: S2Ep04SceneId): S2Ep04SceneTiming => {
  const found = S2_EP04_TIMING.scenes.find((s) => s.id === id);
  if (!found) {
    throw new Error(`Missing S2 Ep04 scene timing for '${id}'`);
  }
  return found;
};

export const getSceneMouthOpen = (
  scene: S2Ep04SceneTiming,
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
  scene: S2Ep04SceneTiming,
  speaker: string,
  frame: number,
): boolean => {
  return scene.speakerTurns.some(
    (t) => t.speaker === speaker && frame >= t.startFrame && frame <= t.endFrame,
  );
};

export const getSceneGlobalStartFrame = (id: S2Ep04SceneId): number => {
  let cursor = 0;
  for (const s of S2_EP04_TIMING.scenes) {
    if (s.id === id) {
      return cursor;
    }
    cursor += s.durationInFrames - s.transitionAfterFrames;
    if (s.id === "s1_ruang_hrd") {
      cursor += S2_EP04_TIMESKIP_FRAMES;
    }
  }
  return cursor;
};

export const getKeywordStartFrame = (
  scene: S2Ep04SceneTiming,
  keyword: string,
  fallbackFrame: number,
): number => {
  const tok = scene.captions.find((c) => c.text.toLowerCase().includes(keyword.toLowerCase()));
  if (!tok) {
    return fallbackFrame;
  }
  return scene.voDelayFrames + Math.round((tok.startMs / 1000) * S2_EP04_FPS);
};
