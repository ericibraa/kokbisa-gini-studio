import type { Caption } from "@remotion/captions";
import timingJson from "./timing.json";
import type { QnaStickerBeat } from "./QnaOverlays";

export type ReelsQnaSpeakerTurn = {
  readonly speaker: string;
  readonly startMs: number;
  readonly endMs: number;
  readonly startFrame: number;
  readonly endFrame: number;
};

export type ReelsQnaCaption = Caption & {
  readonly speaker?: string;
};

export type ReelsQnaSceneTiming = {
  readonly id: string;
  readonly name: string;
  readonly audioFile: string;
  readonly durationSec: number;
  readonly spokenSec: number;
  readonly voDelayFrames: number;
  readonly voDurationFrames: number;
  readonly tailPaddingFrames: number;
  readonly durationInFrames: number;
  readonly speakerTurns: readonly ReelsQnaSpeakerTurn[];
  readonly mouthEnvelopeBySpeaker: Readonly<Record<string, readonly number[]>>;
  readonly captions: ReelsQnaCaption[];
};

const raw = timingJson as unknown as {
  readonly fps: number;
  readonly scenes: readonly ReelsQnaSceneTiming[];
};

export const REELS_QNA_FPS = 30;
export const REELS_QNA_SCENE = raw.scenes[0];
export const REELS_QNA_TOTAL_FRAMES = REELS_QNA_SCENE.durationInFrames;

/** Exact turn indices mapping cleanly to PRD Q&A beats + Lole surprise cameo turns. */
export const QNA_TURNS = {
  hook: REELS_QNA_SCENE.speakerTurns[0],
  q1Pujian: REELS_QNA_SCENE.speakerTurns[1],
  q2Toyor: REELS_QNA_SCENE.speakerTurns[2],
  loleEnter: REELS_QNA_SCENE.speakerTurns[3],
  q3Gaji: REELS_QNA_SCENE.speakerTurns[4],
  loleQ3Punch: REELS_QNA_SCENE.speakerTurns[5],
  q4Dimas: REELS_QNA_SCENE.speakerTurns[6],
  loleQ4Tea: REELS_QNA_SCENE.speakerTurns[7],
  q5Resign: REELS_QNA_SCENE.speakerTurns[8],
  closing: REELS_QNA_SCENE.speakerTurns[9],
} as const;

export const REELS_QNA_USE_PNG_STICKERS = false;

export const REELS_QNA_STICKER_BEATS: readonly QnaStickerBeat[] = [
  {
    id: "q1-pujian",
    enterFrame: QNA_TURNS.q1Pujian.startFrame,
    exitFrame: QNA_TURNS.q1Pujian.endFrame,
    stickers: [
      {
        id: "st-q1",
        username: "@herlambangadikus...",
        question: "lu sehari harinya makan pujian yah makanya betah di kantor toxic wkwkwkw",
        imagePath: "assets/qna/q1.png",
        accentGradient: "linear-gradient(135deg, #0d9488 0%, #2563eb 100%)",
        tiltDeg: -1.2,
      },
    ],
  },
  {
    id: "q2-toyor",
    enterFrame: QNA_TURNS.q2Toyor.startFrame,
    exitFrame: QNA_TURNS.q2Toyor.endFrame,
    stickers: [
      {
        id: "st-q2",
        username: "@ditasoegiri",
        question: "Km gk mau noyor siraka sm pak hendra tah jal?",
        imagePath: "assets/qna/q2.png",
        accentGradient: "linear-gradient(135deg, #ea580c 0%, #db2777 100%)",
        tiltDeg: 1.1,
      },
    ],
  },
  {
    id: "q3-gaji",
    enterFrame: QNA_TURNS.q3Gaji.startFrame,
    exitFrame: QNA_TURNS.loleQ3Punch.endFrame,
    stickers: [
      {
        id: "st-q3",
        username: "@ifan_nor_setyawan",
        question: "Jal lu digaji berapa ?",
        imagePath: "assets/qna/q3.png",
        accentGradient: "linear-gradient(135deg, #4f46e5 0%, #9333ea 100%)",
        tiltDeg: -1.0,
      },
    ],
  },
  {
    id: "q4-dimas",
    enterFrame: QNA_TURNS.q4Dimas.startFrame,
    exitFrame: QNA_TURNS.loleQ4Tea.endFrame,
    stickers: [
      {
        id: "st-q4",
        username: "@egiramadani_",
        question: "Mas dimas sengaja dibuat resign ya?",
        imagePath: "assets/qna/q4.png",
        accentGradient: "linear-gradient(135deg, #0284c7 0%, #0f766e 100%)",
        tiltDeg: 1.2,
      },
    ],
  },
  {
    id: "q5-resign-nurul",
    enterFrame: QNA_TURNS.q5Resign.startFrame,
    exitFrame: QNA_TURNS.q5Resign.endFrame,
    stickers: [
      {
        id: "st-q5a",
        username: "@sekarayukir",
        question: "endingnya mas ijal resign nggaaa",
        imagePath: "assets/qna/q5.png",
        accentGradient: "linear-gradient(135deg, #7c3aed 0%, #ec4899 100%)",
        tiltDeg: -0.9,
      },
      {
        id: "st-q5b",
        username: "@nurulkartika30",
        question:
          "AQ skrg ada diposisi seperti itu, kalo mau pindah kerja belum tentu dapat gaji seperti sekarang.",
        accentGradient: "linear-gradient(135deg, #0d9488 0%, #0284c7 100%)",
        tiltDeg: 0.9,
      },
    ],
  },
];

export const REELS_QNA_EMPHASIS_WORDS: Record<string, string> = {
  evaluasi: "#facc15",
  transferan: "#facc15",
  sp: "#f87171",
  sekoci: "#4ade80",
  qna: "#facc15",
};

export const REELS_QNA_EMPHASIS_PHRASES: readonly string[] = [
  "kamu andalan tim",
  "paket komplit tiga divisi",
  "keluarga baru",
  "siapin sekoci dulu",
];

export const getReelsQnaMouthOpen = (frame: number, speaker: "Ijal" | "Lole" = "Ijal"): number => {
  const env = REELS_QNA_SCENE.mouthEnvelopeBySpeaker[speaker];
  if (!env || frame < 0 || frame >= env.length) {
    return 0;
  }
  return env[frame] ?? 0;
};

export const isReelsQnaTalking = (frame: number, speaker?: "Ijal" | "Lole"): boolean =>
  REELS_QNA_SCENE.speakerTurns.some(
    (t) => (speaker === undefined || t.speaker === speaker) && frame >= t.startFrame && frame <= t.endFrame,
  );

/** Exact global frame where Ijal says "evaluasi" in [QNA_04]. */
export const getEvaluasiCueFrame = (): number => {
  const cap = REELS_QNA_SCENE.captions.find((c) => c.text.toLowerCase().includes("evaluasi"));
  if (!cap) {
    return QNA_TURNS.q3Gaji.endFrame - 20;
  }
  return REELS_QNA_SCENE.voDelayFrames + Math.round((cap.startMs / 1000) * REELS_QNA_FPS);
};

/** Exact global frame where Ijal says "transferan." in [QNA_02]. */
export const getTransferanCueFrame = (): number => {
  const cap = REELS_QNA_SCENE.captions.find((c) => c.text.toLowerCase().includes("transferan"));
  if (!cap) {
    return QNA_TURNS.q1Pujian.endFrame - 22;
  }
  return REELS_QNA_SCENE.voDelayFrames + Math.round((cap.startMs / 1000) * REELS_QNA_FPS);
};

export const REELS_QNA_SOCIAL_META = {
  title: 'Ijal Menjawab Q&A! ("Gaji berapa?", "Ibu kos tetep minta transferan")',
  caption: `Akhirnya Ijal menghirup udara bebas setelah drama PT Nusantara tamat! 🌿☀️

Kali ini Ijal nongkrong di luar sambil jawab 5 pertanyaan paling seru & relatable dari kalian di Story kemarin:
- Emang bener tiap hari kenyang makan pujian? 😅
- Kenapa gak noyor Raka & Pak Hendra?
- Bocoran gaji 1 divisi rasa 3 divisi + bonus "evaluasi"...
- Rahasia kenapa Mas Dimas dibikin cabut...
- Tips buat Kak Nurul & temen-temen yang pengen resign tapi takut zonk!

Next Story & Season 2 enaknya bahas masalah apa lagi nih? Tulis curhatan atau ide kalian di kolom komen ya! 👇`,
  hashtags: [
    "#KutukanAnakRajin",
    "#IjalMenjawab",
    "#KerjaDiIndonesia",
    "#QnA",
    "#DramaKantor",
    "#Animasi3D",
    "#KokBisaGini",
  ],
} as const;
