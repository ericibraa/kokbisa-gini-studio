import React from "react";
import { Audio } from "@remotion/media";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { Interactive, interpolate, staticFile, Track } from "remotion";
import { EndCard } from "./EndCard";
import {
  getKar01SceneTiming,
  getSceneGlobalStartFrame,
  KAR01_END_CARD_FRAMES,
} from "./data";
import { Scene01Hook } from "./scenes/Scene01Hook";
import { Scene02Pujian } from "./scenes/Scene02Pujian";
import { Scene03Janji } from "./scenes/Scene03Janji";
import { Scene04Meja } from "./scenes/Scene04Meja";
import { Scene05Lole } from "./scenes/Scene05Lole";
import { Scene06Cliffhanger } from "./scenes/Scene06Cliffhanger";

const S1 = getKar01SceneTiming("s1_hook");
const S2 = getKar01SceneTiming("s2_pujian");
const S3 = getKar01SceneTiming("s3_janji");
const S4 = getKar01SceneTiming("s4_meja");
const S5 = getKar01SceneTiming("s5_lole");
const S6 = getKar01SceneTiming("s6_cliffhanger");

const S5_START = getSceneGlobalStartFrame("s5_lole");
const S6_START = getSceneGlobalStartFrame("s6_cliffhanger");
// Hard-stop upbeat lo-fi BGM BEFORE Scene 6 starts so whisper lands in stark silence
const BGM_DURATION = Math.max(1, S6_START - 6);
const BOOM_GLOBAL_START = S6_START + 152;
const BOOM_DURATION = S6.durationInFrames - 152 + KAR01_END_CARD_FRAMES;

export const Kar01VideoBase: React.FC<{ readonly includeEndCard?: boolean }> = ({
  includeEndCard = true,
}) => {
  const boomDuration = includeEndCard ? BOOM_DURATION : Math.max(30, S6.durationInFrames - 152);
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
          <Scene02Pujian />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: S2.transitionAfterFrames })}
        />

        <TransitionSeries.Sequence durationInFrames={S3.durationInFrames}>
          <Scene03Janji />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: S3.transitionAfterFrames })}
        />

        <TransitionSeries.Sequence durationInFrames={S4.durationInFrames}>
          <Scene04Meja />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: S4.transitionAfterFrames })}
        />

        <TransitionSeries.Sequence durationInFrames={S5.durationInFrames}>
          <Scene05Lole />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={S6.durationInFrames}>
          <Scene06Cliffhanger includeBoomSfx={false} />
        </TransitionSeries.Sequence>

        {includeEndCard && (
          <TransitionSeries.Sequence durationInFrames={KAR01_END_CARD_FRAMES}>
            <EndCard />
          </TransitionSeries.Sequence>
        )}
      </TransitionSeries>

      {/* Separate Tracks so Remotion Studio timelines never report overlapping audio items */}
      <Track name="Background Music">
        <Audio
          name="Lo-Fi Upbeat Office BGM"
          from={0}
          trimAfter={BGM_DURATION}
          loop
          src={staticFile("episodes/kar01-pujian-mahal/sfx/bgm-lofi-upbeat.wav")}
          volume={(f) => {
            const fadeIn = interpolate(f, [0, 18], [0, 0.12], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const s5Duck = interpolate(
              f,
              [S5_START, BGM_DURATION - 48, BGM_DURATION],
              [1, 0.85, 0],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
            );
            return fadeIn * s5Duck;
          }}
        />
      </Track>

      <Track name="Cliffhanger Boom Tail">
        <Audio
          name="Cliffhanger Boom Reverb Tail"
          from={BOOM_GLOBAL_START}
          trimAfter={Math.max(30, boomDuration)}
          src={staticFile("episodes/kar01-pujian-mahal/sfx/sfx-boom-heartbeat.wav")}
          volume={0.85}
        />
      </Track>
    </>
  );
};

const Kar01VideoInner: React.FC = () => <Kar01VideoBase includeEndCard />;

export const Kar01Video = Interactive.create({
  Component: Kar01VideoInner,
  layout: "absolute-fill",
});
