import React from "react";
import { Audio } from "@remotion/media";
import { TransitionSeries } from "@remotion/transitions";
import { AbsoluteFill, interpolate, Sequence, staticFile, Track } from "remotion";
import { TimeSkipCard } from "../../shared/components/Season2Overlays";
import {
  getS2Ep04SceneTiming,
  getSceneGlobalStartFrame,
  S2_EP04_TIMESKIP_FRAMES,
} from "./data";
import { Scene01RuangHRD } from "./scenes/Scene01RuangHRD";
import { Scene02KoridorKantor } from "./scenes/Scene02KoridorKantor";
import { S3_BASS_DROP_FRAME, Scene03HMin1 } from "./scenes/Scene03HMin1";

const S1 = getS2Ep04SceneTiming("s1_ruang_hrd");
const S2 = getS2Ep04SceneTiming("s2_koridor_kantor");
const S3 = getS2Ep04SceneTiming("s3_h_min_1");

const TIMESKIP_START = S1.durationInFrames;
const S2_START = getSceneGlobalStartFrame("s2_koridor_kantor");
const S3_START = getSceneGlobalStartFrame("s3_h_min_1");

export const S2Ep04Video: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#05070c" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={S1.durationInFrames}>
          <Scene01RuangHRD />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={S2_EP04_TIMESKIP_FRAMES}>
          <TimeSkipCard title="DAY 28 / 30" subtitle="H-2 • KORIDOR KANTOR" />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={S2.durationInFrames}>
          <Scene02KoridorKantor />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={S3.durationInFrames}>
          <Scene03HMin1 />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* Formal room tension drone across Scene 1 HRD Exit Interview */}
      <Track name="SFX HRD Room Tension">
        <Sequence durationInFrames={S1.durationInFrames}>
          <Audio
            loop
            src={staticFile("episodes/s2-ep04-drama-paklaring/sfx/sfx_room_tension.wav")}
            volume={(f) =>
              interpolate(f, [0, 18, S1.durationInFrames - 20, S1.durationInFrames], [0, 0.1, 0.1, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            }
          />
        </Sequence>
      </Track>

      {/* Subtle transition pop entering DAY 28 / 30 TimeSkipCard */}
      <Track name="SFX TimeSkip Pop">
        <Sequence from={TIMESKIP_START} durationInFrames={24}>
          <Audio src={staticFile("episodes/s2-ep04-drama-paklaring/sfx/sfx_ui_pop.wav")} volume={0.44} />
        </Sequence>
      </Track>

      {/* Warm hopeful office bed across Scene 2 Corridor + Mas Dimas chat -> fades out in Scene 3 before Raka */}
      <Track name="BGM Corridor Relief">
        <Sequence from={S2_START} durationInFrames={S2.durationInFrames + S3_BASS_DROP_FRAME}>
          <Audio
            loop
            src={staticFile("episodes/s2-ep04-drama-paklaring/sfx/bgm_morning_optimistic.wav")}
            volume={(f) =>
              interpolate(
                f,
                [
                  0,
                  18,
                  S2.durationInFrames - 10,
                  S2.durationInFrames + 18,
                  S2.durationInFrames + S3_BASS_DROP_FRAME - 2,
                  S2.durationInFrames + S3_BASS_DROP_FRAME,
                ],
                [0, 0.12, 0.12, 0.04, 0.0, 0],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                },
              )
            }
          />
        </Sequence>
      </Track>

      {/* Subtle tense bed in Scene 3 before Bass Drop */}
      <Track name="BGM H-1 Cliffhanger">
        <Sequence from={S3_START} durationInFrames={S3_BASS_DROP_FRAME}>
          <Audio
            loop
            src={staticFile("episodes/s2-ep04-drama-paklaring/sfx/sfx_room_tension.wav")}
            volume={(f) =>
              interpolate(f, [0, 24, Math.max(26, S3_BASS_DROP_FRAME - 2), S3_BASS_DROP_FRAME], [0, 0.07, 0.12, 0], {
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
