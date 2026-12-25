import type { Caption } from "@remotion/captions";
import timingJson from "./timing.json";

export type Kar05SceneId =
  | "s1_izin_bicara"
  | "s2_membongkar_sistem"
  | "s3_counter_offer"
  | "s4_mic_drop_resign"
  | "s5_melangkah_keluar";

export type SpeakerTurn = {
  readonly speaker: string;
  readonly startMs: number;
  readonly endMs: number;
  readonly startFrame: number;
  readonly endFrame: number;
};

export type Kar05Caption = Caption & {
  readonly speaker?: string;
};

export type Kar05SceneTiming = {
  readonly id: Kar05SceneId;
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
  readonly captions: Kar05Caption[];
};

export type Kar05TimingData = {
  readonly fps: number;
  readonly totalDurationInFrames: number;
  readonly totalDurationSec: number;
  readonly scenes: readonly Kar05SceneTiming[];
};

export const KAR05_FPS = 30;
export const KAR05_QUOTE_CARD_FRAMES = 105; // 3.5s
export const KAR05_POST_CREDIT_FRAMES = 210; // 7.0s (exit lobby -> walk to bench -> sit & look skyward relieved)
export const KAR05_TIMING = timingJson as unknown as Kar05TimingData;
export const KAR05_TOTAL_FRAMES =
  KAR05_TIMING.totalDurationInFrames + KAR05_QUOTE_CARD_FRAMES + KAR05_POST_CREDIT_FRAMES;

export const KAR05_SPEAKER_COLORS: Record<string, string> = {
  Ijal: "#facc15",
  Lole: "#4ade80",
  "Pak Hendra": "#a78bfa",
  Raka: "#38bdf8",
  Direktur: "#ef4444",
};

export const KAR05_EMPHASIS_WORDS: Record<string, string> = {
  lembur: "#facc15",
  dinasti: "#ef4444",
  evaluasi: "#facc15",
  kebakaran: "#ef4444",
  gokil: "#4ade80",
};

export const KAR05_EMPHASIS_PHRASES: readonly string[] = [
  "PT Nusantara",
  "satu keluarga",
  "hubungan keluarga",
  "tanggung jawab",
  "kita evaluasi sekarang",
  "25%",
  "gak akan pernah berubah",
];

export const getKar05SceneTiming = (id: Kar05SceneId): Kar05SceneTiming => {
  const found = KAR05_TIMING.scenes.find((s) => s.id === id);
  if (!found) {
    throw new Error(`Missing KAR05 scene timing for '${id}'`);
  }
  return found;
};

export const getSceneMouthOpen = (
  scene: Kar05SceneTiming,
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
  scene: Kar05SceneTiming,
  speaker: string,
  frame: number,
): boolean => {
  return scene.speakerTurns.some(
    (t) => t.speaker === speaker && frame >= t.startFrame && frame <= t.endFrame,
  );
};

export const getSceneGlobalStartFrame = (id: Kar05SceneId): number => {
  let cursor = 0;
  for (const s of KAR05_TIMING.scenes) {
    if (s.id === id) {
      return cursor;
    }
    cursor += s.durationInFrames - s.transitionAfterFrames;
  }
  return cursor;
};

/** Exact frame inside Scene 3 when Pak Hendra delivers the ironic "evaluasi" callback. */
export const getS3EvaluasiCueFrame = (): number => {
  const s3 = getKar05SceneTiming("s3_counter_offer");
  const tok = s3.captions.find((c) => c.text.toLowerCase().includes("evaluasi"));
  if (!tok) {
    return 465;
  }
  return s3.voDelayFrames + Math.round((tok.startMs / 1000) * KAR05_FPS);
};
