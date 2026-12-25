import type { Caption } from "@remotion/captions";
import timingJson from "./timing.json";

export type PromoYTSceneId = "s1_selfie_open" | "s3_selfie_close";

export type SpeakerTurn = {
  readonly speaker: string;
  readonly startMs: number;
  readonly endMs: number;
  readonly startFrame: number;
  readonly endFrame: number;
};

export type PromoYTCaption = Caption & {
  readonly speaker?: string;
};

export type PromoYTSceneTiming = {
  readonly id: PromoYTSceneId;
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
  readonly captions: PromoYTCaption[];
};

export type PromoYTTimingData = {
  readonly fps: number;
  readonly totalDurationInFrames: number;
  readonly totalDurationSec: number;
  readonly scenes: readonly PromoYTSceneTiming[];
};

export type PromoYTFullStoryProps = {
  /** Path relatif aset klip di dalam folder `public/` (mudah diganti lewat props / konstanta). */
  readonly clipSrc?: string;
  /** Offset awal trim video klip dalam detik sebelum diputar di Segmen 2. */
  readonly clipTrimBeforeSec?: number;
  /** Durasi Segmen 2 dalam frame @ 30 FPS (default ~5.33s = 160 frames). */
  readonly clipDurationFrames?: number;
  /** Volume audio asli video klip pada Segmen 2. */
  readonly clipVolume?: number;
  /** Teks badge di bagian atas klip (default: FULL 7:46 DI YOUTUBE). */
  readonly clipTopBadgeText?: string;
};

export const PROMO_YT_FPS = 30;
export const PROMO_YT_TIMING = timingJson as unknown as PromoYTTimingData;

/**
 * Konstanta default Segmen 2 (mudah ditukar ke file `.mp4` lain maupun ubah titik trim/durasi).
 */
export const PROMO_CLIP_DEFAULTS = {
  clipSrc: "episodes/promo-yt-full-story/clips/kar_fullmovie_climax_16x9.mp4",
  clipTrimBeforeSec: 0,
  clipDurationFrames: 165, // ~5.50 detik (16:9 Full Movie): Pak Hendra panik naik gaji 25% -> potong pas sebelum Ijal selesai menolak
  clipVolume: 1.0,
  clipTopBadgeText: "FULL 7:46 DI YOUTUBE",
} as const;

export const PROMO_YT_DEFAULT_PROPS: Required<PromoYTFullStoryProps> = {
  ...PROMO_CLIP_DEFAULTS,
};

export const PROMO_YT_EMPHASIS_WORDS: Record<string, string> = {
  youtube: "#ef4444",
  "full-nya": "#facc15",
  full: "#facc15",
  rebahan: "#4ade80",
  subscribe: "#ef4444",
  link: "#38bdf8",
};

export const PROMO_YT_EMPHASIS_PHRASES: readonly string[] = [
  "Kutukan Anak Rajin",
  "full satu episodenya",
  "klik link di bawah",
  "jangan lupa subscribe",
];

export const getPromoYTSceneTiming = (id: PromoYTSceneId): PromoYTSceneTiming => {
  const found = PROMO_YT_TIMING.scenes.find((s) => s.id === id);
  if (!found) {
    throw new Error(`Missing PromoYTFullStory scene timing for '${id}'`);
  }
  return found;
};

export const getPromoYTTotalFrames = (
  clipDurationFrames: number = PROMO_CLIP_DEFAULTS.clipDurationFrames,
): number => {
  const s1 = getPromoYTSceneTiming("s1_selfie_open").durationInFrames;
  const s3 = getPromoYTSceneTiming("s3_selfie_close").durationInFrames;
  return s1 + Math.max(30, clipDurationFrames) + s3;
};

export const PROMO_YT_TOTAL_FRAMES = getPromoYTTotalFrames();

export const getPromoMouthOpen = (scene: PromoYTSceneTiming, frame: number): number => {
  const track = scene.mouthEnvelopeBySpeaker.Ijal;
  if (!track || frame < 0 || frame >= track.length) {
    return 0;
  }
  return track[frame] ?? 0;
};

export const isPromoTalking = (scene: PromoYTSceneTiming, frame: number): boolean => {
  return scene.speakerTurns.some((t) => frame >= t.startFrame && frame <= t.endFrame);
};
