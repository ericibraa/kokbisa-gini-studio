import type { Caption } from "@remotion/captions";
import timingJson from "./timing.json";

export type S3Ep01SceneId =
  | "s1_ketemu_mantan_bos"
  | "s2_lapor_coi"
  | "s3_slide_cliffhanger";

export type SpeakerTurn = {
  readonly speaker: string;
  readonly startMs: number;
  readonly endMs: number;
  readonly startFrame: number;
  readonly endFrame: number;
};

export type S3Ep01Caption = Caption & {
  readonly speaker?: string;
};

export type S3Ep01SceneTiming = {
  readonly id: S3Ep01SceneId;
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
  readonly captions: S3Ep01Caption[];
};

export type S3Ep01TimingData = {
  readonly fps: number;
  readonly totalDurationInFrames: number;
  readonly totalDurationSec: number;
  readonly scenes: readonly S3Ep01SceneTiming[];
};

export const S3_EP01_FPS = 30;
export const S3_EP01_TIMESKIP_FRAMES = 34; // ~1.13s crisp "10 MENIT KEMUDIAN" before Scene 2
export const S3_EP01_TIMING = timingJson as unknown as S3Ep01TimingData;
export const S3_EP01_TOTAL_FRAMES =
  S3_EP01_TIMING.totalDurationInFrames + S3_EP01_TIMESKIP_FRAMES;

export const S3_EP01_SPEAKER_COLORS: Record<string, string> = {
  Narator: "#cbd5e1",
  Ijal: "#facc15",
  Raka: "#38bdf8",
  Lole: "#4ade80",
  "Mas Dimas": "#2dd4bf",
  "Pak Hendra": "#a78bfa",
};

export const S3_EP01_EMPHASIS_WORDS: Record<string, string> = {
  jal: "#ef4444",
  jall: "#ef4444",
  duduk: "#2dd4bf",
  sempit: "#fbbf24",
  alumni: "#2dd4bf",
  evaluasi: "#fbbf24",
  holding: "#38bdf8",
  kewalahan: "#f87171",
  proposal: "#38bdf8",
  target: "#ef4444",
  kuartal: "#ef4444",
  resign: "#fbbf24",
  konflik: "#ef4444",
  kepentingan: "#ef4444",
  bersih: "#4ade80",
  ganjil: "#f87171",
  efisiensi: "#38bdf8",
  solid: "#4ade80",
  template: "#ef4444",
  lama: "#ef4444",
  staf: "#facc15",
};

export const S3_EP01_EMPHASIS_PHRASES: readonly string[] = [
  "dunia sempit",
  "meja evaluasi",
  "target kuartal",
  "grup holdingnya",
  "konflik kepentingan",
  "keputusan akhir",
  "kuartal tiganya",
  "template kantor lama",
  "staf saya",
];

export const getS3Ep01SceneTiming = (id: S3Ep01SceneId): S3Ep01SceneTiming => {
  const found = S3_EP01_TIMING.scenes.find((s) => s.id === id);
  if (!found) {
    throw new Error(`Missing S3 Ep01 scene timing for '${id}'`);
  }
  return found;
};

export const getSceneMouthOpen = (
  scene: S3Ep01SceneTiming,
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
  scene: S3Ep01SceneTiming,
  speaker: string,
  frame: number,
): boolean => {
  return scene.speakerTurns.some(
    (t) => t.speaker === speaker && frame >= t.startFrame && frame <= t.endFrame,
  );
};

export const getSceneGlobalStartFrame = (id: S3Ep01SceneId): number => {
  let cursor = 0;
  for (const s of S3_EP01_TIMING.scenes) {
    if (s.id === id) return cursor;
    cursor += s.durationInFrames - s.transitionAfterFrames;
    if (s.id === "s1_ketemu_mantan_bos") {
      cursor += S3_EP01_TIMESKIP_FRAMES;
    }
  }
  return cursor;
};
