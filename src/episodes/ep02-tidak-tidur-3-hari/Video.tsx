import React from "react";
import { Audio } from "@remotion/media";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { Interactive, interpolate, staticFile, Track } from "remotion";
import { EP02_TIMING, getEp02SceneTiming } from "./data";
import { Scene01Hook } from "./scenes/Scene01Hook";
import { Scene02Day1 } from "./scenes/Scene02Day1";
import { Scene03Day2 } from "./scenes/Scene03Day2";
import { Scene04KokBisa } from "./scenes/Scene04KokBisa";
import { Scene05Day3 } from "./scenes/Scene05Day3";
import { Scene06Closing } from "./scenes/Scene06Closing";

const S1 = getEp02SceneTiming("scene1");
const S2 = getEp02SceneTiming("scene2");
const S3 = getEp02SceneTiming("scene3");
const S4 = getEp02SceneTiming("scene4");
const S5 = getEp02SceneTiming("scene5");
const S6 = getEp02SceneTiming("scene6");

const Ep02VideoInner: React.FC = () => {
  const totalFrames = EP02_TIMING.totalDurationInFrames;
  // Scene 5 starts around global frame 1425 (428+344+347+354 - 4*12)
  const s5Start = 1425;
  const s6Start = s5Start + S5.durationInFrames - S5.transitionAfterFrames;

  return (
    <>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={S1.durationInFrames}>
          <Scene01Hook />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: S1.transitionAfterFrames })}
        />

        <TransitionSeries.Sequence durationInFrames={S2.durationInFrames}>
          <Scene02Day1 />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: S2.transitionAfterFrames })}
        />

        <TransitionSeries.Sequence durationInFrames={S3.durationInFrames}>
          <Scene03Day2 />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: S3.transitionAfterFrames })}
        />

        <TransitionSeries.Sequence durationInFrames={S4.durationInFrames}>
          <Scene04KokBisa />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: S4.transitionAfterFrames })}
        />

        <TransitionSeries.Sequence durationInFrames={S5.durationInFrames}>
          <Scene05Day3 />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: S5.transitionAfterFrames })}
        />

        <TransitionSeries.Sequence durationInFrames={S6.durationInFrames}>
          <Scene06Closing />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <Track name="Background Music">
        <Audio
          name="Cozy Marimba BGM"
          from={0}
          durationInFrames={totalFrames}
          loop
          src={staticFile("shared/sfx/bgm-cozy-marimba.wav")}
          volume={(f) => {
            const moodyDip = interpolate(
              f,
              [0, s5Start - 20, s5Start + 20, s6Start - 15, s6Start + 20],
              [0.11, 0.11, 0.04, 0.04, 0.12],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
            );
            const outroFade = interpolate(f, [totalFrames - 48, totalFrames], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            return moodyDip * outroFade;
          }}
        />
      </Track>
    </>
  );
};

export const Ep02Video = Interactive.create({
  Component: Ep02VideoInner,
  layout: "absolute-fill",
});
