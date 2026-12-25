import React from "react";
import { Audio } from "@remotion/media";
import { TransitionSeries } from "@remotion/transitions";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  staticFile,
  Track,
} from "remotion";
import { Scene01IzinBicara } from "./scenes/Scene01IzinBicara";
import { Scene02MembongkarSistem } from "./scenes/Scene02MembongkarSistem";
import { Scene03CounterOffer } from "./scenes/Scene03CounterOffer";
import { Scene04MicDropResign } from "./scenes/Scene04MicDropResign";
import { Scene05MelangkahKeluar } from "./scenes/Scene05MelangkahKeluar";
import { PostCreditExitScene } from "./scenes/PostCreditExitScene";
import { QuoteEndCard } from "./Part5Overlays";
import {
  getKar05SceneTiming,
  getSceneGlobalStartFrame,
  KAR05_POST_CREDIT_FRAMES,
  KAR05_QUOTE_CARD_FRAMES,
  KAR05_TIMING,
} from "./data";

const S1 = getKar05SceneTiming("s1_izin_bicara");
const S2 = getKar05SceneTiming("s2_membongkar_sistem");
const S3 = getKar05SceneTiming("s3_counter_offer");
const S4 = getKar05SceneTiming("s4_mic_drop_resign");
const S5 = getKar05SceneTiming("s5_melangkah_keluar");

const S1_START = getSceneGlobalStartFrame("s1_izin_bicara");
const S4_START = getSceneGlobalStartFrame("s4_mic_drop_resign");
const S5_START = getSceneGlobalStartFrame("s5_melangkah_keluar");
const QUOTE_START = KAR05_TIMING.totalDurationInFrames;
const POST_CREDIT_START = QUOTE_START + KAR05_QUOTE_CARD_FRAMES;

// Tension drone fades smoothly as Ijal calmly rejects the counter-offer in S4
const TENSION_DUR = S4_START + 95 - S1_START;

// Outro music plays softly through S5, swells across QuoteEndCard, then hard-cuts at PostCredit with 0.2s (6f) tail
const OUTRO_HARD_CUT_RELEASE = 6;
const OUTRO_TOTAL_DUR = POST_CREDIT_START - S5_START + OUTRO_HARD_CUT_RELEASE;

export const Kar05Video: React.FC = () => {
  const quoteOffset = QUOTE_START - S5_START;
  const hardCutFrame = POST_CREDIT_START - S5_START;

  return (
    <AbsoluteFill style={{ backgroundColor: "#090d16" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={S1.durationInFrames}>
          <Scene01IzinBicara />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={S2.durationInFrames}>
          <Scene02MembongkarSistem />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={S3.durationInFrames}>
          <Scene03CounterOffer />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={S4.durationInFrames}>
          <Scene04MicDropResign />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={S5.durationInFrames}>
          <Scene05MelangkahKeluar />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={KAR05_QUOTE_CARD_FRAMES}>
          <QuoteEndCard tamatAppearFrame={40} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={KAR05_POST_CREDIT_FRAMES}>
          <PostCreditExitScene />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* Low tense conference drone (S1–S3 -> fades as Ijal gently declines in S4) */}
      <Track name="SFX Room Tension">
        <Sequence from={S1_START} durationInFrames={TENSION_DUR}>
          <Audio
            loop
            src={staticFile("episodes/kar05-ijal-bersuara/sfx/sfx_room_tension.wav")}
            volume={(f) =>
              interpolate(f, [0, 18, TENSION_DUR - 48, TENSION_DUR], [0, 0.14, 0.14, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            }
          />
        </Sequence>
      </Track>

      {/* Elegant Outro Music: gentle in S5 (-18dB feel) -> crescendo in QuoteEndCard -> hard cut @ PostCredit w/ 0.2s tail */}
      <Track name="BGM Outro Elegant (Hard Cut)">
        <Sequence from={S5_START} durationInFrames={OUTRO_TOTAL_DUR}>
          <Audio
            loop
            src={staticFile("episodes/kar05-ijal-bersuara/sfx/bgm_outro_elegant.wav")}
            volume={(f) => {
              if (f < quoteOffset) {
                return interpolate(f, [0, 20], [0, 0.22], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                });
              }
              if (f <= hardCutFrame) {
                return interpolate(f, [quoteOffset, hardCutFrame - 8], [0.22, 0.48], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                });
              }
              // Crisp 0.2s (6f) natural tail release immediately on glass door push
              return interpolate(f, [hardCutFrame, OUTRO_TOTAL_DUR], [0.48, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
            }}
          />
        </Sequence>
      </Track>
    </AbsoluteFill>
  );
};
