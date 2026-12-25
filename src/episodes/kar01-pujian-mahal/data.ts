import type { Caption } from "@remotion/captions";
import timingJson from "./timing.json";

export type SpeakerTurn = {
  readonly speaker: string;
  readonly startMs: number;
  readonly endMs: number;
  readonly startFrame: number;
  readonly endFrame: number;
};

export type KarCaptionToken = Caption & {
  readonly speaker?: string;
};

export type KarSceneTiming = {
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
  readonly speakerTurns: SpeakerTurn[];
  readonly mouthEnvelopeBySpeaker: Record<string, number[]>;
  readonly captions: KarCaptionToken[];
};

export type KarTimingPayload = {
  readonly fps: number;
  readonly totalDurationInFrames: number;
  readonly totalDurationSec: number;
  readonly scenes: KarSceneTiming[];
};

export const KAR01_TIMING = timingJson as unknown as KarTimingPayload;
export const KAR01_END_CARD_FRAMES = 60;
export const KAR01_TOTAL_FRAMES = KAR01_TIMING.totalDurationInFrames + KAR01_END_CARD_FRAMES;

export const KAR01_SPEAKER_COLORS: Record<string, string> = {
  Narator: "#fbbf24",
  Ijal: "#a78bfa",
  "Pak Hendra": "#60a5fa",
  Lole: "#f87171",
};

export function getKar01SceneTiming(id: string): KarSceneTiming {
  const found = KAR01_TIMING.scenes.find((s) => s.id === id);
  if (!found) {
    throw new Error(`Missing KAR01 scene timing for ${id}`);
  }
  return found;
}

export function getSceneMouthOpen(
  scene: KarSceneTiming,
  speaker: string,
  frame: number,
): number {
  const track = scene.mouthEnvelopeBySpeaker[speaker];
  if (!track || frame < 0 || frame >= track.length) {
    return 0;
  }
  return track[frame] ?? 0;
}

export function isSpeakerTurnActive(
  scene: KarSceneTiming,
  speaker: string,
  frame: number,
): boolean {
  return scene.speakerTurns.some(
    (t) => t.speaker === speaker && frame >= t.startFrame && frame <= t.endFrame,
  );
}

export function getKeywordStartFrame(
  scene: KarSceneTiming,
  keyword: string,
  fallbackFrame: number,
): number {
  const target = keyword.toLowerCase();
  const token = scene.captions.find((c) =>
    c.text.toLowerCase().replace(/[^a-z0-9]/g, "").includes(target),
  );
  if (!token) {
    return fallbackFrame;
  }
  return scene.voDelayFrames + Math.round((token.startMs / 1000) * KAR01_TIMING.fps);
}

export function getSceneGlobalStartFrame(sceneId: string): number {
  let cursor = 0;
  for (const s of KAR01_TIMING.scenes) {
    if (s.id === sceneId) {
      return cursor;
    }
    cursor += s.durationInFrames - s.transitionAfterFrames;
  }
  return cursor;
}
