import type { Caption } from "@remotion/captions";
import timingJson from "./timing.json";

export type S3Ep02SceneId =
  | "s0_ngeles_pak_hendra"
  | "s1_kantor_sehat_jam_5"
  | "s2_hendra_malam"
  | "s3_wa_malam_cliffhanger";

export type SpeakerTurn = {
  readonly speaker: string;
  readonly startMs: number;
  readonly endMs: number;
  readonly startFrame: number;
  readonly endFrame: number;
};

export type S3Ep02Caption = Caption & {
  readonly speaker?: string;
};

export type S3Ep02SceneTiming = {
  readonly id: S3Ep02SceneId;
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
  readonly captions: S3Ep02Caption[];
};

export type S3Ep02TimingData = {
  readonly fps: number;
  readonly totalDurationInFrames: number;
  readonly totalDurationSec: number;
  readonly scenes: readonly S3Ep02SceneTiming[];
};

export const S3_EP02_FPS = 30;
export const S3_EP02_TIMESKIP1_FRAMES = 28; // ~0.93s crisp "SORE HARI • 17:00"
export const S3_EP02_TIMESKIP2_FRAMES = 28; // ~0.93s crisp "MALAM HARI • 20:15"
export const S3_EP02_TIMING = timingJson as unknown as S3Ep02TimingData;
export const S3_EP02_TOTAL_FRAMES =
  S3_EP02_TIMING.totalDurationInFrames + S3_EP02_TIMESKIP1_FRAMES + S3_EP02_TIMESKIP2_FRAMES;

export const S3_EP02_SPEAKER_COLORS: Record<string, string> = {
  Narator: "#cbd5e1",
  Ijal: "#facc15",
  Raka: "#38bdf8",
  "Mas Dimas": "#2dd4bf",
  "Pak Hendra": "#a78bfa",
};

export const S3_EP02_EMPHASIS_WORDS: Record<string, string> = {
  draft: "#ef4444",
  lama: "#ef4444",
  adaptasi: "#fbbf24",
  revisi: "#38bdf8",
  terverifikasi: "#4ade80",
  normal: "#4ade80",
  lima: "#fbbf24",
  standby: "#ef4444",
  istirahat: "#4ade80",
  aman: "#4ade80",
  rapi: "#2dd4bf",
  tapi: "#ef4444",
  aneh: "#fbbf24",
  raka: "#38bdf8",
  teledor: "#ef4444",
  lepas: "#ef4444",
  direksi: "#ef4444",
  sungkan: "#fbbf24",
  bocor: "#ef4444",
  tender: "#fbbf24",
  nggak: "#4ade80",
};

export const S3_EP02_EMPHASIS_PHRASES: readonly string[] = [
  "draft lama",
  "anak baru",
  "jam lima",
  "siap standby",
  "kata tapi",
  "file lama",
  "tender ini",
  "mantan bosnya",
  "kriteria tender",
];

export const getS3Ep02SceneTiming = (id: S3Ep02SceneId): S3Ep02SceneTiming => {
  const found = S3_EP02_TIMING.scenes.find((s) => s.id === id);
  if (!found) {
    throw new Error(`Missing S3 Ep02 scene timing for '${id}'`);
  }
  return found;
};

export const getSceneMouthOpen = (
  scene: S3Ep02SceneTiming,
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
  scene: S3Ep02SceneTiming,
  speaker: string,
  frame: number,
): boolean => {
  return scene.speakerTurns.some(
    (t) => t.speaker === speaker && frame >= t.startFrame && frame <= t.endFrame,
  );
};

export const getSceneGlobalStartFrame = (id: S3Ep02SceneId): number => {
  let cursor = 0;
  for (const s of S3_EP02_TIMING.scenes) {
    if (s.id === id) return cursor;
    cursor += s.durationInFrames - s.transitionAfterFrames;
    if (s.id === "s0_ngeles_pak_hendra") {
      cursor += S3_EP02_TIMESKIP1_FRAMES;
    }
    if (s.id === "s1_kantor_sehat_jam_5") {
      cursor += S3_EP02_TIMESKIP2_FRAMES;
    }
  }
  return cursor;
};
