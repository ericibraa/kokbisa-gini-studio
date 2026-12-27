import React from "react";
import { Audio } from "@remotion/media";
import { TransitionSeries } from "@remotion/transitions";
import { AbsoluteFill, interpolate, Sequence, staticFile, Track } from "remotion";
import { getSceneGlobalStartFrame, getSw02SceneTiming } from "./data";
import { Scene01HookIntro } from "./scenes/Scene01HookIntro";
import { Scene02OdpProbation } from "./scenes/Scene02OdpProbation";
import { Scene03LemburIjazah } from "./scenes/Scene03LemburIjazah";
import { Scene04ResignPulang } from "./scenes/Scene04ResignPulang";
import { S5_INVOICE_DROP_FRAME, Scene05PlotTwistHrd } from "./scenes/Scene05PlotTwistHrd";
import { Scene06DeadpanStreisand } from "./scenes/Scene06DeadpanStreisand";
import { Scene07EndingCta } from "./scenes/Scene07EndingCta";
import { WeekendBadge } from "./Sw02Overlays";

const S1 = getSw02SceneTiming("s1_hook_intro");
const S2 = getSw02SceneTiming("s2_odp_probation");
const S3 = getSw02SceneTiming("s3_lembur_ijazah");
const S4 = getSw02SceneTiming("s4_resign_pulang");
const S5 = getSw02SceneTiming("s5_plot_twist_hrd");
const S6 = getSw02SceneTiming("s6_deadpan_streisand");
const S7 = getSw02SceneTiming("s7_ending_cta");

const S1_START = getSceneGlobalStartFrame("s1_hook_intro");
const S3_START = getSceneGlobalStartFrame("s3_lembur_ijazah");
const S5_START = getSceneGlobalStartFrame("s5_plot_twist_hrd");
const S7_START = getSceneGlobalStartFrame("s7_ending_cta");

export const Sw02JebakanOdpVideo: React.FC = () => {
  // Light BGM runs from S1+40 up to 15f (0.5s dead-drop silence!) before invoice drop in S5
  const lightBgmDuration = Math.max(60, S5_START + S5_INVOICE_DROP_FRAME - 15 - (S1_START + 40));

  return (
    <AbsoluteFill style={{ backgroundColor: "#05070c" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={S1.durationInFrames}>
          <Scene01HookIntro />
        </TransitionSeries.Sequence>
        <TransitionSeries.Sequence durationInFrames={S2.durationInFrames}>
          <Scene02OdpProbation />
        </TransitionSeries.Sequence>
        <TransitionSeries.Sequence durationInFrames={S3.durationInFrames}>
          <Scene03LemburIjazah />
        </TransitionSeries.Sequence>
        <TransitionSeries.Sequence durationInFrames={S4.durationInFrames}>
          <Scene04ResignPulang />
        </TransitionSeries.Sequence>
        <TransitionSeries.Sequence durationInFrames={S5.durationInFrames}>
          <Scene05PlotTwistHrd />
        </TransitionSeries.Sequence>
        <TransitionSeries.Sequence durationInFrames={S6.durationInFrames}>
          <Scene06DeadpanStreisand />
        </TransitionSeries.Sequence>
        <TransitionSeries.Sequence durationInFrames={S7.durationInFrames}>
          <Scene07EndingCta />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <WeekendBadge />

      {/* Subtle office ambience across indoor scenes */}
      <Track name="SFX Office Ambience">
        <Sequence from={S1_START} durationInFrames={S1.durationInFrames + S2.durationInFrames + S3.durationInFrames}>
          <Audio
            loop
            src={staticFile("episodes/sw02-jebakan-odp-150jt/sfx/sfx_office_ambience.wav")}
            volume={0.12}
          />
        </Sequence>
      </Track>

      {/* Satirical low BGM with exact 0.5s hard-cut dead drop before the Rp 150 jt invoice */}
      <Track name="BGM Story Satire">
        <Sequence from={S1_START + 40} durationInFrames={lightBgmDuration}>
          <Audio
            loop
            src={staticFile("episodes/sw02-jebakan-odp-150jt/sfx/bgm_morning_optimistic.wav")}
            volume={(f) =>
              interpolate(f, [0, 20, lightBgmDuration - 3, lightBgmDuration], [0, 0.085, 0.085, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            }
          />
        </Sequence>
      </Track>

      {/* Subtle tense hum during S3 overtime & S5 HRD twist */}
      <Track name="SFX Room Tension">
        <Sequence from={S3_START} durationInFrames={S3.durationInFrames}>
          <Audio
            loop
            src={staticFile("episodes/sw02-jebakan-odp-150jt/sfx/sfx_room_tension.wav")}
            volume={0.12}
          />
        </Sequence>
        <Sequence from={S5_START} durationInFrames={S5.durationInFrames}>
          <Audio
            loop
            src={staticFile("episodes/sw02-jebakan-odp-150jt/sfx/sfx_room_tension.wav")}
            volume={0.15}
          />
        </Sequence>
      </Track>

      {/* Warm outro BGM for S7 ending + closing card */}
      <Track name="BGM Outro Warm">
        <Sequence from={S7_START} durationInFrames={S7.durationInFrames}>
          <Audio
            loop
            src={staticFile("episodes/sw02-jebakan-odp-150jt/sfx/bgm_outro_warm.wav")}
            volume={(f) =>
              interpolate(f, [0, 20, S7.durationInFrames - 30, S7.durationInFrames], [0, 0.13, 0.13, 0], {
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
