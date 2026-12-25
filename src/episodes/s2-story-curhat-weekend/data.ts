import type { Caption } from "@remotion/captions";
import storyTimingJson from "./timing.json";

export type StoryWeekendBeatId =
  | "beat1_hook"
  | "beat2_ide_weekend"
  | "beat3_dm_anonim"
  | "beat4_penutup_cta";

export type StoryWeekendBeatTurn = {
  readonly beatId: StoryWeekendBeatId;
  readonly speaker: string;
  readonly startMs: number;
  readonly endMs: number;
  readonly startFrame: number;
  readonly endFrame: number;
  readonly heard?: string;
};

export type StoryWeekendSceneTiming = {
  readonly id: string;
  readonly name: string;
  readonly audioFile: string;
  readonly durationSec: number;
  readonly spokenSec: number;
  readonly voDelayFrames: number;
  readonly voDurationFrames: number;
  readonly tailPaddingFrames: number;
  readonly durationInFrames: number;
  readonly transitionAfterFrames: number;
  readonly speakerTurns: readonly {
    readonly speaker: string;
    readonly startMs: number;
    readonly endMs: number;
    readonly startFrame: number;
    readonly endFrame: number;
  }[];
  readonly beatTurns: readonly StoryWeekendBeatTurn[];
  readonly mouthEnvelopeBySpeaker: Readonly<Record<string, readonly number[]>>;
  readonly captions: (Caption & { readonly speaker?: string })[];
};

type StoryWeekendPayload = {
  readonly fps: number;
  readonly totalDurationInFrames: number;
  readonly totalDurationSec: number;
  readonly scenes: readonly StoryWeekendSceneTiming[];
};

const RAW_TIMING = storyTimingJson as unknown as StoryWeekendPayload;

export const S2_STORY_CURHAT_FPS = RAW_TIMING.fps;
export const S2_STORY_CURHAT_TIMING = RAW_TIMING.scenes[0];
export const S2_STORY_CURHAT_TOTAL_FRAMES = RAW_TIMING.totalDurationInFrames;

export const S2_STORY_CURHAT_EMPHASIS_WORDS: Record<string, string> = {
  komen: "#facc15",
  weekend: "#facc15",
  "3d": "#38bdf8",
  dm: "#facc15",
  ngakak: "#fb923c",
  disamarkan: "#4ade80",
  naik: "#facc15",
};

export const S2_STORY_CURHAT_EMPHASIS_PHRASES: readonly string[] = [
  "kolom komen",
  "plot twist",
  "edisi spesial weekend",
  "animasi 3D",
  "bos ajaib",
  "drama resign",
];

export const S2_STORY_CURHAT_AUDIO_MANIFEST = {
  vo: S2_STORY_CURHAT_TIMING.audioFile,
  bgm: "episodes/kar04-bom-waktu/sfx/bgm_office_chill.wav",
  commentPopSfx: "shared/sfx/sfx-pop.wav",
  privacyPopSfx: "episodes/reels-ijal-qna/sfx/sfx_ui_pop.wav",
} as const;

export const getStoryWeekendBeat = (id: StoryWeekendBeatId): StoryWeekendBeatTurn => {
  const found = S2_STORY_CURHAT_TIMING.beatTurns.find((b) => b.beatId === id);
  if (!found) {
    throw new Error(`Missing Story Weekend beat '${id}'`);
  }
  return found;
};

export const getStoryWeekendWordStartFrame = (
  keyword: string,
  fallbackFrame: number,
): number => {
  const tok = S2_STORY_CURHAT_TIMING.captions.find((c) =>
    c.text.toLowerCase().includes(keyword.toLowerCase()),
  );
  if (!tok) {
    return fallbackFrame;
  }
  return (
    S2_STORY_CURHAT_TIMING.voDelayFrames +
    Math.round((tok.startMs / 1000) * S2_STORY_CURHAT_FPS)
  );
};

export const getStoryWeekendMouthOpen = (frame: number): number => {
  const track = S2_STORY_CURHAT_TIMING.mouthEnvelopeBySpeaker.Ijal;
  if (!track || frame < 0 || frame >= track.length) {
    return 0;
  }
  return track[frame] ?? 0;
};

export const isStoryWeekendTalking = (frame: number): boolean => {
  return S2_STORY_CURHAT_TIMING.speakerTurns.some(
    (t) => frame >= t.startFrame && frame <= t.endFrame,
  );
};
