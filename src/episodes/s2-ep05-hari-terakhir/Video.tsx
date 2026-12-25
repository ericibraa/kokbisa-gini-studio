import React from "react";
import { Audio } from "@remotion/media";
import { TransitionSeries } from "@remotion/transitions";
import { AbsoluteFill, interpolate, Sequence, staticFile, Track } from "remotion";
import { TimeSkipCard } from "../../shared/components/Season2Overlays";
import {
  getS2Ep05SceneTiming,
  getSceneGlobalStartFrame,
  S2_EP05_TIMESKIP_FRAMES,
} from "./data";
import { Scene01MomenRaka } from "./scenes/Scene01MomenRaka";
import { Scene02PamitLole } from "./scenes/Scene02PamitLole";
import { Scene03KeluarKantor } from "./scenes/Scene03KeluarKantor";
import { S5_HARD_CUT_FRAME, Scene05PostCredit } from "./scenes/Scene05PostCredit";

const S1 = getS2Ep05SceneTiming("s1_momen_jujur_raka");
const S2 = getS2Ep05SceneTiming("s2_pamit_lole");
const S3 = getS2Ep05SceneTiming("s3_keluar_kantor");
const S5 = getS2Ep05SceneTiming("s5_post_credit");

const S2_START = getSceneGlobalStartFrame("s2_pamit_lole");
const S3_START = getSceneGlobalStartFrame("s3_keluar_kantor");
const TIMESKIP_START = S3_START + S3.durationInFrames;
const S5_START = getSceneGlobalStartFrame("s5_post_credit");

export const S2Ep05Video: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={S1.durationInFrames}>
          <Scene01MomenRaka />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={S2.durationInFrames}>
          <Scene02PamitLole />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={S3.durationInFrames}>
          <Scene03KeluarKantor />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={S2_EP05_TIMESKIP_FRAMES}>
          <TimeSkipCard title="2 MINGGU KEMUDIAN..." subtitle="HARI BARU • MEETING CLIENT" />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={S5.durationInFrames}>
          <Scene05PostCredit />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* Light optimistic morning office bed across Scene 1 & Scene 2 */}
      <Track name="BGM Morning Farewell">
        <Sequence durationInFrames={S1.durationInFrames + S2.durationInFrames}>
          <Audio
            loop
            src={staticFile("episodes/s2-ep05-hari-terakhir/sfx/bgm_morning_optimistic.wav")}
            volume={(f) =>
              interpolate(
                f,
                [
                  0,
                  20,
                  S2_START,
                  S2_START + S2.durationInFrames - 22,
                  S2_START + S2.durationInFrames,
                ],
                [0, 0.08, 0.1, 0.1, 0],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
              )
            }
          />
        </Sequence>
      </Track>

      {/* Subtle office ambience in Scene 1 & Scene 2 */}
      <Track name="SFX Office Ambience">
        <Sequence durationInFrames={S1.durationInFrames + S2.durationInFrames}>
          <Audio
            loop
            src={staticFile("episodes/s2-ep05-hari-terakhir/sfx/sfx_office_ambience.wav")}
            volume={(f) =>
              interpolate(
                f,
                [0, 18, S1.durationInFrames + S2.durationInFrames - 18, S1.durationInFrames + S2.durationInFrames],
                [0, 0.09, 0.09, 0],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
              )
            }
          />
        </Sequence>
      </Track>

      {/* Warm emotional outro BGM across Scene 3 ending at Quote Card fade */}
      <Track name="BGM Outro Warm">
        <Sequence from={S3_START} durationInFrames={S3.durationInFrames}>
          <Audio
            loop
            src={staticFile("episodes/s2-ep05-hari-terakhir/sfx/bgm_outro_warm.wav")}
            volume={(f) =>
              interpolate(
                f,
                [0, 30, Math.max(40, S3.durationInFrames - 28), S3.durationInFrames],
                [0, 0.15, 0.16, 0],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
              )
            }
          />
        </Sequence>
      </Track>

      {/* Subtle outdoor breeze during Scene 3 parking walk */}
      <Track name="SFX Outdoor Breeze">
        <Sequence from={S3_START + 180} durationInFrames={Math.max(30, S3.durationInFrames - 290)}>
          <Audio
            loop
            src={staticFile("episodes/s2-ep05-hari-terakhir/sfx/sfx_outdoor_breeze_city.wav")}
            volume={(f) => {
              const dur = Math.max(30, S3.durationInFrames - 290);
              return interpolate(f, [0, 24, Math.max(26, dur - 24), dur], [0, 0.12, 0.12, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
            }}
          />
        </Sequence>
      </Track>

      {/* UI transition pop entering "2 MINGGU KEMUDIAN..." TimeSkipCard */}
      <Track name="SFX TimeSkip Pop">
        <Sequence from={TIMESKIP_START} durationInFrames={24}>
          <Audio src={staticFile("episodes/s2-ep05-hari-terakhir/sfx/sfx_ui_pop.wav")} volume={0.46} />
        </Sequence>
      </Track>

      {/* Bright modern meeting BGM in Post-Credit — HARD CUT DEAD at S5_HARD_CUT_FRAME */}
      <Track name="BGM PostCredit HardCut">
        <Sequence from={S5_START} durationInFrames={S5_HARD_CUT_FRAME}>
          <Audio
            loop
            src={staticFile("episodes/s2-ep05-hari-terakhir/sfx/bgm_morning_optimistic.wav")}
            volume={(f) =>
              interpolate(f, [0, 14, Math.max(16, S5_HARD_CUT_FRAME - 45), S5_HARD_CUT_FRAME], [0, 0.1, 0.08, 0.08], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            }
          />
        </Sequence>
      </Track>
    </AbsoluteFill>
  );
};
