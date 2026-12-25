import React from "react";
import { Audio } from "@remotion/media";
import { TransitionSeries } from "@remotion/transitions";
import { AbsoluteFill, interpolate, Sequence, staticFile, Track } from "remotion";
import { TimeSkipCard } from "../../shared/components/Season2Overlays";
import {
  getS2Ep03SceneTiming,
  getSceneGlobalStartFrame,
  S2_EP03_TIMESKIP_FRAMES,
} from "./data";
import { Scene00KlarifikasiSabotase } from "./scenes/Scene00KlarifikasiSabotase";
import { Scene01PulangTengGo } from "./scenes/Scene01PulangTengGo";
import { Scene02RuangPakHendra } from "./scenes/Scene02RuangPakHendra";
import { S3_BASS_DROP_FRAME, Scene03ParkiranMotor } from "./scenes/Scene03ParkiranMotor";

const S0 = getS2Ep03SceneTiming("s0_klarifikasi_sabotase");
const S1 = getS2Ep03SceneTiming("s1_pulang_teng_go");
const S2 = getS2Ep03SceneTiming("s2_ruang_hendra");
const S3 = getS2Ep03SceneTiming("s3_parkiran_motor");

const S0_START = getSceneGlobalStartFrame("s0_klarifikasi_sabotase");
const TIMESKIP_START = S0_START + S0.durationInFrames;
const S1_START = getSceneGlobalStartFrame("s1_pulang_teng_go");
const S2_START = getSceneGlobalStartFrame("s2_ruang_hendra");
const S3_START = getSceneGlobalStartFrame("s3_parkiran_motor");

export const S2Ep03Video: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#05070c" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={S0.durationInFrames}>
          <Scene00KlarifikasiSabotase />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={S2_EP03_TIMESKIP_FRAMES}>
          <TimeSkipCard title="DAY 15 / 30" subtitle="SENI PULANG TENG-GO • KANTOR SORE" />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={S1.durationInFrames}>
          <Scene01PulangTengGo />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={S2.durationInFrames}>
          <Scene02RuangPakHendra />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={S3.durationInFrames}>
          <Scene03ParkiranMotor />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* Subtle office ambience across Pembuka & Scene 1 */}
      <Track name="SFX Office Ambience">
        <Sequence from={S0_START} durationInFrames={S0.durationInFrames}>
          <Audio
            loop
            src={staticFile("episodes/s2-ep03-seni-pulang-teng-go/sfx/sfx_office_ambience.wav")}
            volume={0.2}
          />
        </Sequence>
        <Sequence from={S1_START} durationInFrames={S1.durationInFrames}>
          <Audio
            loop
            src={staticFile("episodes/s2-ep03-seni-pulang-teng-go/sfx/sfx_office_ambience.wav")}
            volume={0.18}
          />
        </Sequence>
      </Track>

      {/* Transition pop entering DAY 15 / 30 TimeSkipCard */}
      <Track name="SFX TimeSkip Pop">
        <Sequence from={TIMESKIP_START} durationInFrames={24}>
          <Audio src={staticFile("episodes/s2-ep03-seni-pulang-teng-go/sfx/sfx_ui_pop.wav")} volume={0.44} />
        </Sequence>
      </Track>

      {/* Reflective sunset Rhodes bed across Scene 1 & Scene 3 (hard-cuts on cliffhanger bass drop) */}
      <Track name="BGM Reflective Sunset">
        <Sequence from={S1_START} durationInFrames={S1.durationInFrames}>
          <Audio
            loop
            src={staticFile("episodes/s2-ep03-seni-pulang-teng-go/sfx/bgm_reflective_sunset.wav")}
            volume={(f) =>
              interpolate(
                f,
                [0, 20, S1.durationInFrames - 20, S1.durationInFrames],
                [0, 0.13, 0.12, 0],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
              )
            }
          />
        </Sequence>
        <Sequence from={S3_START} durationInFrames={S3_BASS_DROP_FRAME}>
          <Audio
            loop
            src={staticFile("episodes/s2-ep03-seni-pulang-teng-go/sfx/bgm_reflective_sunset.wav")}
            volume={(f) =>
              interpolate(
                f,
                [0, 18, S3_BASS_DROP_FRAME - 4, S3_BASS_DROP_FRAME],
                [0, 0.14, 0.1, 0],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
              )
            }
          />
        </Sequence>
      </Track>

      {/* Tense room hum in Pak Hendra's office (Scene 2) */}
      <Track name="SFX Room Tension">
        <Sequence from={S2_START} durationInFrames={S2.durationInFrames}>
          <Audio
            loop
            src={staticFile("episodes/s2-ep03-seni-pulang-teng-go/sfx/sfx_room_tension.wav")}
            volume={(f) =>
              interpolate(
                f,
                [0, 24, S2.durationInFrames - 20, S2.durationInFrames],
                [0, 0.15, 0.15, 0],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
              )
            }
          />
        </Sequence>
      </Track>

      {/* Evening breeze in parking lot (cuts cleanly on cliffhanger bass drop) */}
      <Track name="SFX Outdoor Evening Breeze">
        <Sequence from={S3_START} durationInFrames={S3_BASS_DROP_FRAME}>
          <Audio
            loop
            src={staticFile("episodes/s2-ep03-seni-pulang-teng-go/sfx/sfx_outdoor_breeze_evening.wav")}
            volume={0.22}
          />
        </Sequence>
      </Track>
    </AbsoluteFill>
  );
};
