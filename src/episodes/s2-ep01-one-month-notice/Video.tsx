import React from "react";
import { Audio } from "@remotion/media";
import { TransitionSeries } from "@remotion/transitions";
import { AbsoluteFill, interpolate, Sequence, staticFile, Track } from "remotion";
import { TimeSkipCard } from "../../shared/components/Season2Overlays";
import {
  getS2Ep01SceneTiming,
  getSceneGlobalStartFrame,
  S2_EP01_TIMESKIP_FRAMES,
} from "./data";
import { S0_WA_TING_FRAME, Scene00ColdOpen } from "./scenes/Scene00ColdOpen";
import { Scene01KantorPagi } from "./scenes/Scene01KantorPagi";
import { Scene02RuangPakHendra } from "./scenes/Scene02RuangPakHendra";
import { S3_BASS_DROP_FRAME, Scene03KantorSiang } from "./scenes/Scene03KantorSiang";

const S0 = getS2Ep01SceneTiming("s0_cold_open");
const S1 = getS2Ep01SceneTiming("s1_kantor_pagi");
const S2 = getS2Ep01SceneTiming("s2_ruang_hendra");
const S3 = getS2Ep01SceneTiming("s3_kantor_siang");

const TIMESKIP_START = S0.durationInFrames;
const S1_START = getSceneGlobalStartFrame("s1_kantor_pagi");
const S2_START = getSceneGlobalStartFrame("s2_ruang_hendra");
const S3_START = getSceneGlobalStartFrame("s3_kantor_siang");

export const S2Ep01Video: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#05070c" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={S0.durationInFrames}>
          <Scene00ColdOpen />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={S2_EP01_TIMESKIP_FRAMES}>
          <TimeSkipCard title="DAY 1 / 30" subtitle="KANTOR LAMA • PAGI" />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={S1.durationInFrames}>
          <Scene01KantorPagi />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={S2.durationInFrames}>
          <Scene02RuangPakHendra />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={S3.durationInFrames}>
          <Scene03KantorSiang />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* Light cheerful lo-fi morning bed in Cold Open -> abruptly DROPS DEAD on HRD WA TING! */}
      <Track name="BGM Cold Open (Audio Drop)">
        <Sequence durationInFrames={S0_WA_TING_FRAME}>
          <Audio
            loop
            src={staticFile("episodes/s2-ep01-one-month-notice/sfx/bgm_morning_optimistic.wav")}
            volume={(f) =>
              interpolate(f, [0, 14, S0_WA_TING_FRAME - 2, S0_WA_TING_FRAME], [0, 0.14, 0.14, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            }
          />
        </Sequence>
      </Track>

      {/* Subtle transition pop entering DAY 1 / 30 TimeSkipCard */}
      <Track name="SFX TimeSkip Pop">
        <Sequence from={TIMESKIP_START} durationInFrames={24}>
          <Audio src={staticFile("episodes/s2-ep01-one-month-notice/sfx/sfx_ui_pop.wav")} volume={0.44} />
        </Sequence>
      </Track>

      {/* Optimistic warm lo-fi bed across Scene 1 morning office banter */}
      <Track name="BGM Morning Office">
        <Sequence from={S1_START} durationInFrames={S1.durationInFrames}>
          <Audio
            loop
            src={staticFile("episodes/s2-ep01-one-month-notice/sfx/bgm_morning_optimistic.wav")}
            volume={(f) =>
              interpolate(f, [0, 14, S1.durationInFrames - 24, S1.durationInFrames], [0, 0.13, 0.13, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            }
          />
        </Sequence>
      </Track>

      {/* Subtle tense conference room drone across Pak Hendra's office Scene 2 */}
      <Track name="SFX Boss Office Tension">
        <Sequence from={S2_START} durationInFrames={S2.durationInFrames}>
          <Audio
            loop
            src={staticFile("episodes/s2-ep01-one-month-notice/sfx/sfx_room_tension.wav")}
            volume={(f) =>
              interpolate(f, [0, 20, S2.durationInFrames - 24, S2.durationInFrames], [0, 0.11, 0.11, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            }
          />
        </Sequence>
      </Track>

      {/* Light hopeful office pulse briefly under Mas Dimas chat in early Scene 3 before cutting to closing silence */}
      <Track name="BGM Dimas Relief Bed">
        <Sequence from={S3_START} durationInFrames={230}>
          <Audio
            loop
            src={staticFile("episodes/s2-ep01-one-month-notice/sfx/bgm_morning_optimistic.wav")}
            volume={(f) =>
              interpolate(f, [0, 24, 190, 230], [0, 0.1, 0.1, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            }
          />
        </Sequence>
      </Track>
      {/* Subtle manipulative tension bed across Raka handover & Pak Hendra entrance -> HARD CUT on Bass Drop */}
      <Track name="BGM Cliffhanger Tension Bed">
        <Sequence from={S3_START + 230} durationInFrames={S3_BASS_DROP_FRAME - 230}>
          <Audio
            loop
            src={staticFile("episodes/s2-ep01-one-month-notice/sfx/sfx_room_tension.wav")}
            volume={(f) =>
              interpolate(
                f,
                [0, 36, Math.max(38, S3_BASS_DROP_FRAME - 232), S3_BASS_DROP_FRAME - 230],
                [0, 0.07, 0.12, 0],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                },
              )
            }
          />
        </Sequence>
      </Track>
    </AbsoluteFill>
  );
};
