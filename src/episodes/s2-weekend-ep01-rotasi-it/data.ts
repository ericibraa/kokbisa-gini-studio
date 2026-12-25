import type { Caption } from "@remotion/captions";
import timingJson from "./timing.json";

export type S2WeekendEp01SceneId =
  | "s1_hook_kondisi_awal"
  | "s2_usul_rotasi"
  | "s3_efek_domino"
  | "s4_ditarik_balik_dan_punchline"
  | "s5_closing_cta";

export type SpeakerTurn = {
  readonly speaker: string;
  readonly startMs: number;
  readonly endMs: number;
  readonly startFrame: number;
  readonly endFrame: number;
};

export type BeatTurn = SpeakerTurn & {
  readonly beatId: string;
  readonly heard: string;
};

export type CensorEvent = {
  readonly startMs: number;
  readonly endMs: number;
  readonly startFrame: number;
  readonly endFrame: number;
};

export type S2WeekendEp01Caption = Caption & {
  readonly speaker?: string;
};

export type S2WeekendEp01SceneTiming = {
  readonly id: S2WeekendEp01SceneId;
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
  readonly beatTurns: readonly BeatTurn[];
  readonly censorEvents: readonly CensorEvent[];
  readonly mouthEnvelopeBySpeaker: Readonly<Record<string, readonly number[]>>;
  readonly captions: S2WeekendEp01Caption[];
};

export type S2WeekendEp01TimingData = {
  readonly fps: number;
  readonly totalDurationInFrames: number;
  readonly totalDurationSec: number;
  readonly scenes: readonly S2WeekendEp01SceneTiming[];
};

export const S2_WEEKEND_EP01_FPS = 30;
export const S2_WEEKEND_EP01_TIMESKIP_FRAMES = 38; // ~1.27s "MINGGU KE-1" transition card entering Scene 3
export const S2_WEEKEND_EP01_TIMING = timingJson as unknown as S2WeekendEp01TimingData;
export const S2_WEEKEND_EP01_TOTAL_FRAMES =
  S2_WEEKEND_EP01_TIMING.totalDurationInFrames + S2_WEEKEND_EP01_TIMESKIP_FRAMES;

export const S2_WEEKEND_EP01_SPEAKER_COLORS: Record<string, string> = {
  Ijal: "#facc15",
  Bayu: "#2dd4bf",
  Doni: "#38bdf8",
  "Pak Bima": "#a78bfa",
};

export const S2_WEEKEND_EP01_EMPHASIS_WORDS: Record<string, string> = {
  rotasi: "#f97316",
  mati: "#ef4444",
  total: "#ef4444",
  ancur: "#ef4444",
  lancar: "#4ade80",
  aman: "#4ade80",
  spesialisasi: "#38bdf8",
  homelab: "#fbbf24",
  error: "#ef4444",
  ngadat: "#f97316",
  macet: "#f97316",
  cctv: "#ef4444",
  wifi: "#38bdf8",
  production: "#4ade80",
  "duitnya—": "#fbbf24",
  dm: "#fbbf24",
};

export const S2_WEEKEND_EP01_EMPHASIS_PHRASES: readonly string[] = [
  "mati total",
  "ancur lebur",
  "jaringan lancar",
  "wifi aman",
  "butuh spesialisasi",
  "punya homelab",
  "bulan ketiga",
  "tanpa kendala",
  "tulang punggung",
  "spesial weekend",
];

export const getS2WeekendEp01SceneTiming = (
  id: S2WeekendEp01SceneId,
): S2WeekendEp01SceneTiming => {
  const found = S2_WEEKEND_EP01_TIMING.scenes.find((s) => s.id === id);
  if (!found) {
    throw new Error(`Missing S2 Weekend Ep01 scene timing for '${id}'`);
  }
  return found;
};

export const getSceneMouthOpen = (
  scene: S2WeekendEp01SceneTiming,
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
  scene: S2WeekendEp01SceneTiming,
  speaker: string,
  frame: number,
): boolean => {
  return scene.speakerTurns.some(
    (t) => t.speaker === speaker && frame >= t.startFrame && frame <= t.endFrame,
  );
};

export const getSceneGlobalStartFrame = (id: S2WeekendEp01SceneId): number => {
  let cursor = 0;
  for (const s of S2_WEEKEND_EP01_TIMING.scenes) {
    if (s.id === id) {
      return cursor;
    }
    cursor += s.durationInFrames - s.transitionAfterFrames;
    if (s.id === "s2_usul_rotasi") {
      cursor += S2_WEEKEND_EP01_TIMESKIP_FRAMES;
    }
  }
  return cursor;
};

export const getKeywordStartFrame = (
  scene: S2WeekendEp01SceneTiming,
  keyword: string,
  fallbackFrame: number,
): number => {
  const tok = scene.captions.find((c) => c.text.toLowerCase().includes(keyword.toLowerCase()));
  if (!tok) {
    return fallbackFrame;
  }
  return scene.voDelayFrames + Math.round((tok.startMs / 1000) * S2_WEEKEND_EP01_FPS);
};
