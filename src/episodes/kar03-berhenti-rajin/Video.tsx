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
import { Scene01Realization } from "./scenes/Scene01Realization";
import { Scene02BatasJam } from "./scenes/Scene02BatasJam";
import { Scene03Sindiran } from "./scenes/Scene03Sindiran";
import { Scene04Bukti } from "./scenes/Scene04Bukti";
import { S5_OM_KAMU_DROP_FRAME, Scene05Sistem } from "./scenes/Scene05Sistem";
import { Scene06Ending } from "./scenes/Scene06Ending";
import { EndCardPart3 } from "./EndCard";
import {
  getKar03SceneTiming,
  getSceneGlobalStartFrame,
  KAR03_END_CARD_FRAMES,
  KAR03_TIMING,
} from "./data";

const S1 = getKar03SceneTiming("s1_realization");
const S2 = getKar03SceneTiming("s2_batas_jam");
const S3 = getKar03SceneTiming("s3_sindiran");
const S4 = getKar03SceneTiming("s4_bukti");
const S5 = getKar03SceneTiming("s5_sistem");
const S6 = getKar03SceneTiming("s6_ending");

const S1_START = getSceneGlobalStartFrame("s1_realization");
const S2_START = getSceneGlobalStartFrame("s2_batas_jam");
const S3_START = getSceneGlobalStartFrame("s3_sindiran");
const S4_START = getSceneGlobalStartFrame("s4_bukti");
const S5_START = getSceneGlobalStartFrame("s5_sistem");

// Scene 5 hard BGM drop to pure silence immediately after "sama Om kamu."
const BGM4_DROP_GLOBAL = S5_START + S5_OM_KAMU_DROP_FRAME;

export const Kar03Video: React.FC<{ readonly includeEndCard?: boolean }> = ({
  includeEndCard = true,
}) => {
  const bgm1Dur = S2_START - S1_START;
  const bgm2Dur = S3_START - S2_START;
  const bgm3Dur = S4_START - S3_START;
  const bgm4Dur = Math.max(30, BGM4_DROP_GLOBAL - S4_START);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0e1a" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={S1.durationInFrames}>
          <Scene01Realization />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: S1.transitionAfterFrames })}
        />

        <TransitionSeries.Sequence durationInFrames={S2.durationInFrames}>
          <Scene02BatasJam />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: S2.transitionAfterFrames })}
        />

        <TransitionSeries.Sequence durationInFrames={S3.durationInFrames}>
          <Scene03Sindiran />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: S3.transitionAfterFrames })}
        />

        <TransitionSeries.Sequence durationInFrames={S4.durationInFrames}>
          <Scene04Bukti />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: S4.transitionAfterFrames })}
        />

        <TransitionSeries.Sequence durationInFrames={S5.durationInFrames}>
          <Scene05Sistem />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: S5.transitionAfterFrames })}
        />

        <TransitionSeries.Sequence durationInFrames={S6.durationInFrames}>
          <Scene06Ending />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* BGM 1: Calm cold tension (Hook + Scene 1) */}
      <Track name="BGM 1 Cold Tension">
        <Sequence durationInFrames={bgm1Dur}>
          <Audio
            src={staticFile("episodes/kar03-berhenti-rajin/sfx/bgm1-cold-tension.wav")}
            volume={(f) =>
              interpolate(f, [0, 12, bgm1Dur - 18, bgm1Dur], [0, 0.14, 0.14, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            }
          />
        </Sequence>
      </Track>

      {/* BGM 2: Light liberating breeze (Scene 2: 17:00 clock-out + DND) */}
      <Track name="BGM 2 Liberating Groove">
        <Sequence from={S2_START} durationInFrames={bgm2Dur}>
          <Audio
            src={staticFile("episodes/kar03-berhenti-rajin/sfx/bgm2-liberating-groove.wav")}
            volume={(f) =>
              interpolate(f, [0, 14, bgm2Dur - 18, bgm2Dur], [0, 0.16, 0.16, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            }
          />
        </Sequence>
      </Track>

      {/* BGM 3: Light comedy wit (Scene 3: deadpan Senior Lead jab) */}
      <Track name="BGM 3 Office Wit">
        <Sequence from={S3_START} durationInFrames={bgm3Dur}>
          <Audio
            src={staticFile("episodes/kar03-berhenti-rajin/sfx/bgm3-office-wit.wav")}
            volume={(f) =>
              interpolate(f, [0, 12, bgm3Dur - 18, bgm3Dur], [0, 0.16, 0.16, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            }
          />
        </Sequence>
      </Track>

      {/* BGM 4: Rising meeting suspense -> HARD DROP TO SILENCE right on "sama Om kamu." */}
      <Track name="BGM 4 Meeting Suspense Hard Drop">
        <Sequence from={S4_START} durationInFrames={bgm4Dur}>
          <Audio
            src={staticFile("episodes/kar03-berhenti-rajin/sfx/bgm4-meeting-suspense.wav")}
            volume={(f) =>
              interpolate(f, [0, 16], [0, 0.17], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            }
          />
        </Sequence>
      </Track>

      {/* Pure silent Cut to Black End Card */}
      {includeEndCard && (
        <Sequence
          from={KAR03_TIMING.totalDurationInFrames}
          durationInFrames={KAR03_END_CARD_FRAMES}
        >
          <EndCardPart3 />
        </Sequence>
      )}
    </AbsoluteFill>
  );
};
