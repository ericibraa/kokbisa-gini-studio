import React from "react";
import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  staticFile,
  Track,
} from "remotion";
import { Scene01Rekap } from "./scenes/Scene01Rekap";
import { Scene02Montase } from "./scenes/Scene02Montase";
import { Scene03Hendra } from "./scenes/Scene03Hendra";
import { Scene04Harapan } from "./scenes/Scene04Harapan";
import { S5_SENIOR_CUT_FRAME, Scene05Raka } from "./scenes/Scene05Raka";
import { Scene06ARakaLaptop } from "./scenes/Scene06ARakaLaptop";
import { Scene06BShockCut } from "./scenes/Scene06BShockCut";
import { EndCardPart2 } from "./EndCard";
import {
  getKar02SceneTiming,
  getSceneGlobalStartFrame,
  KAR02_END_CARD_FRAMES,
  KAR02_TIMING,
} from "./data";

const S1 = getKar02SceneTiming("s1_rekap");
const S2 = getKar02SceneTiming("s2_montase");
const S3 = getKar02SceneTiming("s3_hendra");
const S4 = getKar02SceneTiming("s4_harapan");
const S5 = getKar02SceneTiming("s5_raka");
const S6A = getKar02SceneTiming("s6a_raka_laptop");
const S6B = getKar02SceneTiming("s6b_shock_cut");

const S1_START = getSceneGlobalStartFrame("s1_rekap");
const S2_START = getSceneGlobalStartFrame("s2_montase");
const S4_START = getSceneGlobalStartFrame("s4_harapan");
const S5_START = getSceneGlobalStartFrame("s5_raka");
const BGM3_HARD_STOP_GLOBAL = S5_START + S5_SENIOR_CUT_FRAME;

export const Kar02Video: React.FC<{ readonly includeEndCard?: boolean }> = ({
  includeEndCard = true,
}) => {
  const bgm1Dur = S2_START - S1_START;
  const bgm2Dur = S4_START - S2_START;
  const bgm3Dur = Math.max(30, BGM3_HARD_STOP_GLOBAL - S4_START);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0e1a" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={S1.durationInFrames}>
          <Scene01Rekap />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: S1.transitionAfterFrames })}
        />

        <TransitionSeries.Sequence durationInFrames={S2.durationInFrames}>
          <Scene02Montase />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: S2.transitionAfterFrames })}
        />

        <TransitionSeries.Sequence durationInFrames={S3.durationInFrames}>
          <Scene03Hendra />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: S3.transitionAfterFrames })}
        />

        <TransitionSeries.Sequence durationInFrames={S4.durationInFrames}>
          <Scene04Harapan />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: S4.transitionAfterFrames })}
        />

        <TransitionSeries.Sequence durationInFrames={S5.durationInFrames}>
          <Scene05Raka />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: S5.transitionAfterFrames })}
        />

        <TransitionSeries.Sequence durationInFrames={S6A.durationInFrames}>
          <Scene06ARakaLaptop />
        </TransitionSeries.Sequence>

        {/* Zero transition frames -> abrupt hard cut straight into Scene 6B Shock Cut */}
        <TransitionSeries.Sequence durationInFrames={S6B.durationInFrames}>
          <Scene06BShockCut />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* BGM 1: Subtle Lo-Fi Tension (Scene 1) */}
      <Track name="BGM 1 Tension Lo-Fi">
        <Sequence from={S1_START} durationInFrames={bgm1Dur}>
          <Audio
            src={staticFile("episodes/kar02-lembur-janji/sfx/bgm1-tension-lofi.wav")}
            volume={(f) =>
              interpolate(f, [0, 12, bgm1Dur - 24, bgm1Dur], [0, 0.14, 0.14, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            }
          />
        </Sequence>
      </Track>

      {/* BGM 2: Melancholic Night Overtime Synth/Piano (Scene 2 - Scene 3) */}
      <Track name="BGM 2 Night Melancholy">
        <Sequence from={S2_START} durationInFrames={bgm2Dur}>
          <Audio
            src={staticFile("episodes/kar02-lembur-janji/sfx/bgm2-night-melancholy.wav")}
            volume={(f) =>
              interpolate(f, [0, 20, bgm2Dur - 24, bgm2Dur], [0, 0.16, 0.16, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            }
          />
        </Sequence>
      </Track>

      {/* BGM 3: Upbeat Optimistic Morning -> HARD STOP (no fade out!) on "Senior Lead baru" */}
      <Track name="BGM 3 Morning Hard-Stop">
        <Sequence from={S4_START} durationInFrames={bgm3Dur}>
          <Audio
            src={staticFile("episodes/kar02-lembur-janji/sfx/bgm3-morning-optimistic.wav")}
            volume={(f) =>
              interpolate(f, [0, 12], [0, 0.17], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            }
          />
        </Sequence>
      </Track>

      {/* Hard Cut to Pitch-Black End Card */}
      {includeEndCard && (
        <Sequence
          from={KAR02_TIMING.totalDurationInFrames}
          durationInFrames={KAR02_END_CARD_FRAMES}
        >
          <EndCardPart2 />
        </Sequence>
      )}
    </AbsoluteFill>
  );
};
