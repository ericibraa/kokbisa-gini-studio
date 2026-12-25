import React from "react";
import { Audio } from "@remotion/media";
import { TransitionSeries } from "@remotion/transitions";
import { AbsoluteFill, interpolate, Sequence, staticFile, Track, useCurrentFrame } from "remotion";
import { TimeSkipCard } from "../../shared/components/Season2Overlays";
import {
  getS2WeekendEp01SceneTiming,
  getSceneGlobalStartFrame,
  S2_WEEKEND_EP01_TIMESKIP_FRAMES,
} from "./data";
import { Scene01HookKondisiAwal } from "./scenes/Scene01HookKondisiAwal";
import { Scene02UsulRotasi } from "./scenes/Scene02UsulRotasi";
import { Scene03EfekDomino } from "./scenes/Scene03EfekDomino";
import {
  S4_CENSOR_START_FRAME,
  Scene04BalikDanPunchline,
} from "./scenes/Scene04BalikDanPunchline";
import { Scene05ClosingCta } from "./scenes/Scene05ClosingCta";
import { WeekendSeriesBadge } from "./WeekendEp01Overlays";

const S1 = getS2WeekendEp01SceneTiming("s1_hook_kondisi_awal");
const S2 = getS2WeekendEp01SceneTiming("s2_usul_rotasi");
const S3 = getS2WeekendEp01SceneTiming("s3_efek_domino");
const S4 = getS2WeekendEp01SceneTiming("s4_ditarik_balik_dan_punchline");
const S5 = getS2WeekendEp01SceneTiming("s5_closing_cta");

const S1_START = getSceneGlobalStartFrame("s1_hook_kondisi_awal");
const S2_START = getSceneGlobalStartFrame("s2_usul_rotasi");
const TIMESKIP_START = S2_START + S2.durationInFrames;
const S3_START = getSceneGlobalStartFrame("s3_efek_domino");
const S4_START = getSceneGlobalStartFrame("s4_ditarik_balik_dan_punchline");
const S5_START = getSceneGlobalStartFrame("s5_closing_cta");

export const S2WeekendEp01Video: React.FC = () => {
  const frame = useCurrentFrame();
  const inTimeSkip =
    frame >= TIMESKIP_START && frame < TIMESKIP_START + S2_WEEKEND_EP01_TIMESKIP_FRAMES;

  return (
    <AbsoluteFill style={{ backgroundColor: "#05070c" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={S1.durationInFrames}>
          <Scene01HookKondisiAwal />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={S2.durationInFrames}>
          <Scene02UsulRotasi />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={S2_WEEKEND_EP01_TIMESKIP_FRAMES}>
          <TimeSkipCard
            title="MINGGU KE-1"
            subtitle="SETELAH ROTASI • SISTEM MULAI ERROR"
            accentColor="#f59e0b"
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={S3.durationInFrames}>
          <Scene03EfekDomino />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={S4.durationInFrames}>
          <Scene04BalikDanPunchline />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={S5.durationInFrames}>
          <Scene05ClosingCta />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <WeekendSeriesBadge opacity={inTimeSkip ? 0 : 1} />

      {/* Subtle office ambience across S1–S2 and S4 */}
      <Track name="SFX Office Ambience">
        <Sequence from={S1_START} durationInFrames={S1.durationInFrames + S2.durationInFrames}>
          <Audio
            loop
            src={staticFile("episodes/s2-weekend-ep01-rotasi-it/sfx/sfx_office_ambience.wav")}
            volume={0.14}
          />
        </Sequence>
      </Track>

      {/* TimeSkip card pop */}
      <Track name="SFX TimeSkip Pop">
        <Sequence from={TIMESKIP_START} durationInFrames={20}>
          <Audio
            src={staticFile("episodes/s2-weekend-ep01-rotasi-it/sfx/sfx_ui_pop.wav")}
            volume={0.44}
          />
        </Sequence>
      </Track>

      {/* Light morning BGM during S1 & S2 */}
      <Track name="BGM Story Light">
        <Sequence from={S1_START + 60} durationInFrames={S1.durationInFrames - 60 + S2.durationInFrames}>
          <Audio
            loop
            src={staticFile("episodes/s2-weekend-ep01-rotasi-it/sfx/bgm_morning_optimistic.wav")}
            volume={(f) =>
              interpolate(
                f,
                [0, 24, S1.durationInFrames - 60 + S2.durationInFrames - 20, S1.durationInFrames - 60 + S2.durationInFrames],
                [0, 0.1, 0.09, 0],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
              )
            }
          />
        </Sequence>
      </Track>

      {/* Tense room hum during S3 domino & blackout */}
      <Track name="SFX Room Tension">
        <Sequence from={S3_START} durationInFrames={S3.durationInFrames}>
          <Audio
            loop
            src={staticFile("episodes/s2-weekend-ep01-rotasi-it/sfx/sfx_room_tension.wav")}
            volume={0.14}
          />
        </Sequence>
      </Track>

      {/* Warm outro BGM in S4 (hard-cuts right before the censor beep!) & resumes in S5 */}
      <Track name="BGM Outro Warm">
        <Sequence from={S4_START + 250} durationInFrames={Math.max(30, S4_CENSOR_START_FRAME - 256)}>
          <Audio
            loop
            src={staticFile("episodes/s2-weekend-ep01-rotasi-it/sfx/bgm_outro_warm.wav")}
            volume={(f) => {
              const dur = Math.max(30, S4_CENSOR_START_FRAME - 256);
              return interpolate(f, [0, 18, dur - 4, dur], [0, 0.12, 0.1, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
            }}
          />
        </Sequence>
        <Sequence from={S5_START} durationInFrames={S5.durationInFrames}>
          <Audio
            loop
            src={staticFile("episodes/s2-weekend-ep01-rotasi-it/sfx/bgm_outro_warm.wav")}
            volume={(f) =>
              interpolate(
                f,
                [0, 18, S5.durationInFrames - 32, S5.durationInFrames],
                [0, 0.13, 0.13, 0],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
              )
            }
          />
        </Sequence>
      </Track>
    </AbsoluteFill>
  );
};
