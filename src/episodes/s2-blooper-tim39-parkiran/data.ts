import type { Caption } from "@remotion/captions";
import timingJson from "./timing.json";

export type S2BlooperSceneId =
  | "s1_setup_tripod"
  | "s2_kuda_kuda_sop"
  | "s3_awan_debu_tripod"
  | "s4_terciduk_bu_sinta"
  | "s5_outro_rec";

export type SpeakerTurn = {
  readonly speaker: string;
  readonly startMs: number;
  readonly endMs: number;
  readonly startFrame: number;
  readonly endFrame: number;
};

export type S2BlooperCaption = Caption & {
  readonly speaker?: string;
};

export type S2BlooperOverlapAudio = {
  readonly ijal: string;
  readonly hendra: string;
  readonly overlapStartFrame: number;
  readonly hendraOffsetFrames: number;
};

export type S2BlooperSceneTiming = {
  readonly id: S2BlooperSceneId;
  readonly name: string;
  readonly audioFile: string;
  readonly overlapAudioFiles?: S2BlooperOverlapAudio;
  readonly durationSec: number;
  readonly spokenSec: number;
  readonly voDelayFrames: number;
  readonly voDurationFrames: number;
  readonly tailPaddingFrames: number;
  readonly durationInFrames: number;
  readonly transitionAfterFrames: number;
  readonly speakerTurns: readonly SpeakerTurn[];
  readonly mouthEnvelopeBySpeaker: Readonly<Record<string, readonly number[]>>;
  readonly captions: S2BlooperCaption[];
};

export type S2BlooperTimingData = {
  readonly fps: number;
  readonly totalDurationInFrames: number;
  readonly totalDurationSec: number;
  readonly scenes: readonly S2BlooperSceneTiming[];
};

export const S2_BLOOPER_FPS = 30;
export const S2_BLOOPER_TIMING = timingJson as unknown as S2BlooperTimingData;
export const S2_BLOOPER_TOTAL_FRAMES = S2_BLOOPER_TIMING.totalDurationInFrames;

export const S2_BLOOPER_SPEAKER_COLORS: Record<string, string> = {
  Ijal: "#facc15",
  Lole: "#4ade80",
  "Pak Hendra": "#a78bfa",
  "Bu Sinta": "#fb7185",
  "Ijal & Pak Hendra": "#facc15",
};

export const S2_BLOOPER_EMPHASIS_WORDS: Record<string, string> = {
  gelud: "#ef4444",
  lembur: "#f97316",
  helm: "#38bdf8",
  sop: "#4ade80",
  cuti: "#facc15",
  lanyard: "#f97316",
  transisi: "#fb7185",
  briefing: "#facc15",
};

export const S2_BLOOPER_EMPHASIS_PHRASES: readonly string[] = [
  "tim gelud",
  "form lembur",
  "sesuai sop",
  "empat hari",
  "briefing helm",
];

export const getS2BlooperSceneTiming = (id: S2BlooperSceneId): S2BlooperSceneTiming => {
  const found = S2_BLOOPER_TIMING.scenes.find((s) => s.id === id);
  if (!found) {
    throw new Error(`Missing S2 Blooper scene timing for '${id}'`);
  }
  return found;
};

export const getSceneGlobalStartFrame = (id: S2BlooperSceneId): number => {
  let cursor = 0;
  for (const s of S2_BLOOPER_TIMING.scenes) {
    if (s.id === id) {
      return cursor;
    }
    cursor += s.durationInFrames - s.transitionAfterFrames;
  }
  return cursor;
};

export const getSceneMouthOpen = (
  scene: S2BlooperSceneTiming,
  speaker: string,
  localFrame: number,
): number => {
  const track = scene.mouthEnvelopeBySpeaker[speaker];
  if (!track || localFrame < 0 || localFrame >= track.length) {
    return 0;
  }
  return track[localFrame] ?? 0;
};

export const isSpeakerTurnActive = (
  scene: S2BlooperSceneTiming,
  speaker: string,
  localFrame: number,
): boolean => {
  return scene.speakerTurns.some(
    (t) => t.speaker === speaker && localFrame >= t.startFrame && localFrame <= t.endFrame,
  );
};

export const getKeywordStartFrame = (
  scene: S2BlooperSceneTiming,
  keyword: string,
  fallbackFrame: number,
): number => {
  const tok = scene.captions.find((c) => c.text.toLowerCase().includes(keyword.toLowerCase()));
  if (!tok) {
    return fallbackFrame;
  }
  return scene.voDelayFrames + Math.round((tok.startMs / 1000) * S2_BLOOPER_FPS);
};

export const S2_BLOOPER_SFX_MANIFEST = {
  reused: {
    beepStart: "episodes/reels-ijal-qna/sfx/sfx_record_start.wav",
    beepStop: "episodes/reels-ijal-qna/sfx/sfx_record_stop.wav",
    outdoorAmbience: "episodes/s2-ep03-seni-pulang-teng-go/sfx/sfx_outdoor_breeze_evening.wav",
    footsteps: "episodes/s2-ep03-seni-pulang-teng-go/sfx/sfx_footsteps_paving.wav",
    helmetBuckle: "episodes/s2-ep03-seni-pulang-teng-go/sfx/sfx_helmet_buckle.wav",
    tableSlamLayer: "episodes/kar04-bom-waktu/sfx/sfx_table_slam.wav",
  },
  synthesized: {
    bonk: "episodes/s2-blooper-tim39-parkiran/sfx/sfx_bonk.wav",
    panClank: "episodes/s2-blooper-tim39-parkiran/sfx/sfx_pan_clank.wav",
    tripodThud: "episodes/s2-blooper-tim39-parkiran/sfx/sfx_tripod_thud.wav",
    recordScratch: "episodes/s2-blooper-tim39-parkiran/sfx/sfx_record_scratch.wav",
    cricket: "episodes/s2-blooper-tim39-parkiran/sfx/sfx_cricket.wav",
    bgmComedyAction: "episodes/s2-blooper-tim39-parkiran/sfx/bgm_comedy_action.wav",
  },
} as const;
