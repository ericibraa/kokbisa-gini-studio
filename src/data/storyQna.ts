import type { Caption } from "@remotion/captions";
import storyTimingJson from "../episodes/story-ijal-qna/timing.json";

export type StoryQnaSceneTiming = {
  readonly id: string;
  readonly name: string;
  readonly audioFile: string;
  readonly durationSec: number;
  readonly spokenSec: number;
  readonly voDelayFrames: number;
  readonly voDurationFrames: number;
  readonly tailPaddingFrames: number;
  readonly durationInFrames: number;
  readonly speakerTurns: readonly {
    readonly speaker: string;
    readonly startMs: number;
    readonly endMs: number;
    readonly startFrame: number;
    readonly endFrame: number;
  }[];
  readonly mouthEnvelopeBySpeaker: Readonly<Record<string, readonly number[]>>;
  readonly captions: (Caption & { readonly speaker?: string })[];
};

type StoryTimingPayload = {
  readonly fps: number;
  readonly totalDurationInFrames: number;
  readonly totalDurationSec: number;
  readonly scenes: readonly StoryQnaSceneTiming[];
};

const RAW_TIMING = storyTimingJson as unknown as StoryTimingPayload;

export const STORY_QNA_FPS = RAW_TIMING.fps;
export const STORY_QNA_TIMING = RAW_TIMING.scenes[0];
export const STORY_QNA_END_HOLD_FRAMES = STORY_QNA_TIMING.tailPaddingFrames;

export const STORY_QNA_EMPHASIS_WORDS: Record<string, string> = {
  part: "#facc15",
  lole: "#4ade80",
  raka: "#38bdf8",
  reels: "#facc15",
};

export const STORY_QNA_EMPHASIS_PHRASES: readonly string[] = [
  "Part 4",
  "tanya apa aja",
  "jawabin langsung",
];

export const getStoryMouthOpen = (frame: number): number => {
  const track = STORY_QNA_TIMING.mouthEnvelopeBySpeaker.Ijal;
  if (!track || frame < 0 || frame >= track.length) {
    return 0;
  }
  return track[frame] ?? 0;
};

export const isStoryTalking = (frame: number): boolean => {
  return STORY_QNA_TIMING.speakerTurns.some(
    (t) => frame >= t.startFrame && frame <= t.endFrame,
  );
};
