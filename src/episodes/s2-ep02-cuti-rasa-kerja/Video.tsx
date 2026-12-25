import React from "react";
import { Audio } from "@remotion/media";
import { TransitionSeries } from "@remotion/transitions";
import { AbsoluteFill, interpolate, Sequence, staticFile, Track } from "remotion";
import { TimeSkipCard } from "../../shared/components/Season2Overlays";
import {
  getS2Ep02SceneTiming,
  getSceneGlobalStartFrame,
  S2_EP02_TIMESKIP_FRAMES,
} from "./data";
import { Scene01MejaKerjaVlookup } from "./scenes/Scene01MejaKerjaVlookup";
import { Scene02MintaCuti } from "./scenes/Scene02MintaCuti";
import { S3_BASS_DROP_FRAME, Scene03CutiKasur } from "./scenes/Scene03CutiKasur";

const S1 = getS2Ep02SceneTiming("s1_meja_kerja_vlookup");
const S2 = getS2Ep02SceneTiming("s2_minta_cuti");
const S3 = getS2Ep02SceneTiming("s3_cuti_kasur");

const S1_START = getSceneGlobalStartFrame("s1_meja_kerja_vlookup");
const S2_START = getSceneGlobalStartFrame("s2_minta_cuti");
const TIMESKIP_START = S2_START + S2.durationInFrames;
const S3_START = getSceneGlobalStartFrame("s3_cuti_kasur");

export const S2Ep02Video: React.FC = () => {
  const s3MorningFrames = Math.min(635, S3_BASS_DROP_FRAME);
  const s3TensionFrames = Math.max(24, S3_BASS_DROP_FRAME - s3MorningFrames);

  return (
    <AbsoluteFill style={{ backgroundColor: "#05070c" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={S1.durationInFrames}>
          <Scene01MejaKerjaVlookup />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={S2.durationInFrames}>
          <Scene02MintaCuti />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={S2_EP02_TIMESKIP_FRAMES}>
          <TimeSkipCard title="DAY 5 / 30" subtitle="HARI CUTI • KAMAR IJAL" />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={S3.durationInFrames}>
          <Scene03CutiKasur />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* Subtle office ambience across Scene 1 & Scene 2 */}
      <Track name="SFX Office Ambience">
        <Sequence from={S1_START} durationInFrames={S1.durationInFrames + S2.durationInFrames}>
          <Audio
            loop
            src={staticFile("episodes/s2-ep02-cuti-rasa-kerja/sfx/sfx_office_ambience.wav")}
            volume={0.22}
          />
        </Sequence>
      </Track>

      {/* Light comedic office lo-fi bed across Scene 1 & Scene 2 */}
      <Track name="BGM Office Comedy">
        <Sequence durationInFrames={S1.durationInFrames + S2.durationInFrames}>
          <Audio
            loop
            src={staticFile("episodes/s2-ep02-cuti-rasa-kerja/sfx/bgm_morning_optimistic.wav")}
            volume={(f) =>
              interpolate(
                f,
                [
                  0,
                  16,
                  S1.durationInFrames + S2.durationInFrames - 20,
                  S1.durationInFrames + S2.durationInFrames,
                ],
                [0, 0.11, 0.11, 0],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                },
              )
            }
          />
        </Sequence>
      </Track>

      {/* Transition pop entering DAY 5 / 30 TimeSkipCard */}
      <Track name="SFX TimeSkip Pop">
        <Sequence from={TIMESKIP_START} durationInFrames={24}>
          <Audio src={staticFile("episodes/s2-ep02-cuti-rasa-kerja/sfx/sfx_ui_pop.wav")} volume={0.44} />
        </Sequence>
      </Track>

      {/* Cozy leave-day music bed in Bedroom -> fades out before Raka panic */}
      <Track name="BGM Bedroom Leave">
        <Sequence from={S3_START} durationInFrames={s3MorningFrames}>
          <Audio
            loop
            src={staticFile("episodes/s2-ep02-cuti-rasa-kerja/sfx/bgm_morning_optimistic.wav")}
            volume={(f) =>
              interpolate(f, [0, 18, s3MorningFrames - 30, s3MorningFrames], [0, 0.12, 0.08, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            }
          />
        </Sequence>
      </Track>

      {/* Rising tension bed across Raka #REF! panic & evening WA accusation -> HARD CUT on Bass Drop */}
      <Track name="BGM Cliffhanger Tension Bed">
        <Sequence from={S3_START + s3MorningFrames} durationInFrames={s3TensionFrames}>
          <Audio
            loop
            src={staticFile("episodes/s2-ep02-cuti-rasa-kerja/sfx/sfx_room_tension.wav")}
            volume={(f) =>
              interpolate(
                f,
                [0, 24, Math.max(26, s3TensionFrames - 2), s3TensionFrames],
                [0, 0.08, 0.13, 0],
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
