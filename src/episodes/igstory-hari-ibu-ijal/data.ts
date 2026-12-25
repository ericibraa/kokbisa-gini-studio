import timingJson from "./timing.json";
import type { SubtitleCue, SubtitleWord } from "./QuietStorySubtitles";

export type StoryLineTiming = {
  readonly id: "line1_kamar" | "line2_hapus" | "line3_penutup";
  readonly speaker: string;
  readonly audioFile: string;
  readonly text: string;
  readonly heard: string;
  readonly targetStartSec: number;
  readonly targetEndSec: number;
  readonly durationSec: number;
  readonly durationFrames: number;
  readonly appliedTempo: number;
  readonly words: readonly SubtitleWord[];
};

export type HariIbuTimingData = {
  readonly fps: number;
  readonly totalDurationFrames: number;
  readonly totalDurationSec: number;
  readonly lines: readonly StoryLineTiming[];
};

export const HARI_IBU_FPS = 30;
export const HARI_IBU_TOTAL_FRAMES = 840; // Exactly 28.0 seconds @ 30fps
export const HARI_IBU_TIMING = timingJson as unknown as HariIbuTimingData;

const getLine = (id: StoryLineTiming["id"]): StoryLineTiming => {
  const found = HARI_IBU_TIMING.lines.find((l) => l.id === id);
  if (!found) {
    throw new Error(`Missing Hari Ibu timing for '${id}'`);
  }
  return found;
};

export const LINE1 = getLine("line1_kamar");
export const LINE2 = getLine("line2_hapus");
export const LINE3 = getLine("line3_penutup");

// Precise placement aligning VO emotional beats with typing/backspace/send:
// Line 1: 00:00.8 (f24) -> ~00:06.3 (f189)
export const LINE1_START_FRAME = 24;
// Line 2: 00:12.1 (f363) -> "hapus kalimat jujur" lands @ 00:15.8..16.5 (backspace 00:15.5..16.7),
// "'aman kok, Bu'" lands @ 00:17.9..18.5 right before soft send pop @ 00:18.6 (f558)
export const LINE2_START_FRAME = 363;
// Line 3: 00:21.2 (f636) -> ~00:24.3 (f730), followed by warm quiet rain hold until 00:28.0 (f840)
export const LINE3_START_FRAME = 636;

export const HARI_IBU_SUBTITLE_CUES: readonly SubtitleCue[] = [
  {
    id: LINE1.id,
    startFrame: LINE1_START_FRAME,
    endFrame: LINE1_START_FRAME + LINE1.durationFrames,
    words: LINE1.words,
    topPx: 1418,
    fontSize: 33,
    // Chunk 1: "Aneh ya... pas kerjaan akhirnya"
    // Chunk 2: "nggak seberisik dulu,"
    // Chunk 3: "yang paling kenceng kedengeran di kepala malah suara rumah."
    chunks: [
      [0, 4],
      [5, 7],
      [8, 16],
    ],
  },
  {
    id: LINE2.id,
    startFrame: LINE2_START_FRAME,
    endFrame: LINE2_START_FRAME + LINE2.durationFrames,
    words: LINE2.words,
    // Placed cleanly BELOW the WA card (card bottom <= ~1220px) & safely inside Y: 250-1600px
    topPx: 1365,
    fontSize: 32,
    // Chunk 1: "Padahal dulu pas lagi berat-beratnya,"
    // Chunk 2: "tangan ini selalu otomatis hapus kalimat jujur..."
    // Chunk 3: "terus ganti jadi 'aman kok, Bu'."
    chunks: [
      [0, 4],
      [5, 11],
      [12, 17],
    ],
  },
  {
    id: LINE3.id,
    startFrame: LINE3_START_FRAME,
    endFrame: LINE3_START_FRAME + LINE3.durationFrames,
    words: LINE3.words,
    // Placed cleanly above @kokbisa.gini micro watermark (at Y: 1565px)
    topPx: 1405,
    fontSize: 36,
    chunks: [
      [0, 3],
      [4, 6],
    ],
  },
];

// Subtle typing/backspace tick frame triggers matching WA_TYPE1, backspace, and WA_TYPE2
export const TYPING_SFX_FRAMES: readonly { frame: number; kind: "tap" | "back" }[] = (() => {
  const out: { frame: number; kind: "tap" | "back" }[] = [];
  // Soft sporadic taps during Draft 1 typing (366..430)
  for (let f = 368; f <= 428; f += 5) {
    out.push({ frame: f, kind: "tap" });
  }
  // Soft faster taps during backspace (466..498)
  for (let f = 466; f <= 498; f += 4) {
    out.push({ frame: f, kind: "back" });
  }
  // Soft sporadic taps during Draft 2 typing (503..554)
  for (let f = 503; f <= 553; f += 5) {
    out.push({ frame: f, kind: "tap" });
  }
  return out;
})();
