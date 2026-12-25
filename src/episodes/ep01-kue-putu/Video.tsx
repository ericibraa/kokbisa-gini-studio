import React from "react";
import { Audio } from "@remotion/media";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { Interactive, interpolate, staticFile, Track } from "remotion";
import { EP01_TIMING, getEp01SceneTiming } from "./data";
import { Scene01Hook } from "./scenes/Scene01Hook";
import { Scene02Bahan } from "./scenes/Scene02Bahan";
import { Scene03TrikLapis } from "./scenes/Scene03TrikLapis";
import { Scene04KukusBunyi } from "./scenes/Scene04KukusBunyi";
import { Scene05Matang } from "./scenes/Scene05Matang";
import { Scene06Closing } from "./scenes/Scene06Closing";

const S1 = getEp01SceneTiming("scene1");
const S2 = getEp01SceneTiming("scene2");
const S3 = getEp01SceneTiming("scene3");
const S4 = getEp01SceneTiming("scene4");
const S5 = getEp01SceneTiming("scene5");
const S6 = getEp01SceneTiming("scene6");

const Ep01VideoInner: React.FC = () => {
  const totalFrames = EP01_TIMING.totalDurationInFrames;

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
          <Scene02Bahan />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: S2.transitionAfterFrames })}
        />

        <TransitionSeries.Sequence durationInFrames={S3.durationInFrames}>
          <Scene03TrikLapis />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: S3.transitionAfterFrames })}
        />

        <TransitionSeries.Sequence durationInFrames={S4.durationInFrames}>
          <Scene04KukusBunyi />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: S4.transitionAfterFrames })}
        />

        <TransitionSeries.Sequence durationInFrames={S5.durationInFrames}>
          <Scene05Matang />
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
            const introDuck = interpolate(f, [0, 72, 95], [0.05, 0.05, 0.12], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const outroFade = interpolate(f, [totalFrames - 48, totalFrames], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            return introDuck * outroFade;
          }}
        />
      </Track>
    </>
  );
};

export const Ep01Video = Interactive.create({
  Component: Ep01VideoInner,
  layout: "absolute-fill",
});
