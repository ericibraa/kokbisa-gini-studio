import type { Caption } from "@remotion/captions";
import rawTiming from "./timing.json";

export type SceneTiming = {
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
  readonly captions: Caption[];
};

export type EpisodeTiming = {
  readonly fps: number;
  readonly totalDurationInFrames: number;
  readonly totalDurationSec: number;
  readonly scenes: readonly SceneTiming[];
};

export const EP02_TIMING = rawTiming as EpisodeTiming;

export function getEp02SceneTiming(id: string): SceneTiming {
  const found = EP02_TIMING.scenes.find((s) => s.id === id);
  if (!found) {
    throw new Error(`Missing ep02 scene timing for id=${id}`);
  }
  return {
    ...found,
    captions: found.captions.map((c, idx) =>
      idx === 0 && c.text.length > 0
        ? { ...c, text: c.text[0].toUpperCase() + c.text.slice(1) }
        : c,
    ),
  };
}
