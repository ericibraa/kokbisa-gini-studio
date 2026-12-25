import React from "react";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { AbsoluteFill, Sequence } from "remotion";
import { FullMovieContext } from "../../shared/lib/viewport";
import { KAR01_TIMING } from "../kar01-pujian-mahal/data";
import { Kar01VideoBase } from "../kar01-pujian-mahal/Video";
import { KAR02_TIMING } from "../kar02-lembur-janji/data";
import { Scene06BWorld3D } from "../kar02-lembur-janji/scenes/Scene06BShockCut";
import { Kar02Video } from "../kar02-lembur-janji/Video";
import { KAR03_TIMING } from "../kar03-berhenti-rajin/data";
import { Kar03Video } from "../kar03-berhenti-rajin/Video";
import { KAR04_TIMING } from "../kar04-bom-waktu/data";
import { Kar04Video } from "../kar04-bom-waktu/Video";
import { KAR05_TOTAL_FRAMES } from "../kar05-ijal-bersuara/data";
import { Kar05Video } from "../kar05-ijal-bersuara/Video";

export const FULL_MOVIE_FPS = 30;

const P1_DUR = KAR01_TIMING.totalDurationInFrames;
const P2_DUR = KAR02_TIMING.totalDurationInFrames;
const P3_DUR = KAR03_TIMING.totalDurationInFrames;
const P4_DUR = KAR04_TIMING.totalDurationInFrames;
const P5_DUR = KAR05_TOTAL_FRAMES;

// Brief visual freeze after Part 2 shock cut ("itu juga...") so VO finishes cleanly before night->day dissolve
const P2_SHOCK_HOLD_FRAMES = 18;

// Animated transitions tuned strictly inside silent/tail padding windows so 0 speech overlaps
const T_P1_P2 = 12; // slide/cross into bright office cubicles
const T_P2_P3 = 16; // night freeze -> daytime Ijal dissolve at exact same desk
const T_P3_P4 = 18; // sunset phone -> morning phone time-lapse match-cut dissolve
const T_P4_P5 = 16; // post-client freeze -> furious Direktur in same meeting room

export const KAR_FULL_MOVIE_TOTAL_FRAMES =
  P1_DUR +
  P2_DUR +
  P2_SHOCK_HOLD_FRAMES +
  P3_DUR +
  P4_DUR +
  P5_DUR -
  (T_P1_P2 + T_P2_P3 + T_P3_P4 + T_P4_P5);

/** Matches Scene06BShockCut final frame & dark vignette so Part 2 -> Part 3 dissolves smoothly without cutting VO. */
const Part2ShockFreezeBridge: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#040814" }}>
    <Scene06BWorld3D freezeFinal />
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "radial-gradient(circle at 52% 45%, rgba(2,6,23,0) 24%, rgba(2,6,23,0.92) 96%)",
        pointerEvents: "none",
      }}
    />
  </AbsoluteFill>
);

export const KarFullMovie16x9Video: React.FC = () => {
  return (
    <FullMovieContext.Provider value={true}>
      <AbsoluteFill style={{ backgroundColor: "#070b14" }}>
        <TransitionSeries>
          {/* Part 1 -> Part 2 (dark cliffhanger slides cleanly into bright morning office cubicles) */}
          <TransitionSeries.Sequence durationInFrames={P1_DUR}>
            <AbsoluteFill style={{ backgroundColor: "#070b14" }}>
              <Kar01VideoBase includeEndCard={false} />
            </AbsoluteFill>
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={slide({ direction: "from-right" })}
            timing={linearTiming({ durationInFrames: T_P1_P2 })}
          />

          {/* Part 2 + crisp frozen shock beat combined inside one sequence for smooth TransitionSeries dissolve */}
          <TransitionSeries.Sequence durationInFrames={P2_DUR + P2_SHOCK_HOLD_FRAMES}>
            <AbsoluteFill style={{ backgroundColor: "#040814" }}>
              <Sequence durationInFrames={P2_DUR}>
                <Kar02Video includeEndCard={false} />
              </Sequence>
              <Sequence from={P2_DUR} durationInFrames={P2_SHOCK_HOLD_FRAMES}>
                <Part2ShockFreezeBridge />
              </Sequence>
            </AbsoluteFill>
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={fade()}
            timing={linearTiming({ durationInFrames: T_P2_P3 })}
          />

          {/* Part 3 (night shock dissolves smoothly straight into calm morning Ijal at same desk) */}
          <TransitionSeries.Sequence durationInFrames={P3_DUR}>
            <Kar03Video includeEndCard={false} />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={fade()}
            timing={linearTiming({ durationInFrames: T_P3_P4 })}
          />

          {/* Part 4 (sunset phone match-cuts directly into morning Mas Dimas reply) */}
          <TransitionSeries.Sequence durationInFrames={P4_DUR}>
            <Kar04Video includeEndCard={false} />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={fade()}
            timing={linearTiming({ durationInFrames: T_P4_P5 })}
          />

          {/* Part 5 Finale + Quote + Post-Credit Exit */}
          <TransitionSeries.Sequence durationInFrames={P5_DUR}>
            <Kar05Video />
          </TransitionSeries.Sequence>
        </TransitionSeries>
      </AbsoluteFill>
    </FullMovieContext.Provider>
  );
};
