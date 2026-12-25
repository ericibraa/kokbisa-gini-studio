import React from "react";
import { Audio } from "@remotion/media";
import { TransitionSeries } from "@remotion/transitions";
import { AbsoluteFill, interpolate, Sequence, staticFile, Track } from "remotion";
import { TimeSkipCard } from "../../shared/components/Season2Overlays";
import {
  getS3Ep02SceneTiming,
  getSceneGlobalStartFrame,
  S3_EP02_TIMESKIP1_FRAMES,
  S3_EP02_TIMESKIP2_FRAMES,
} from "./data";
import { Scene00NgelesHendra } from "./scenes/Scene00NgelesHendra";
import { Scene01KantorSehat } from "./scenes/Scene01KantorSehat";
import { Scene02HendraMalam } from "./scenes/Scene02HendraMalam";
import {
  S3_EP02_BASS_DROP_FRAME,
  Scene03WaMalamCliffhanger,
} from "./scenes/Scene03WaMalamCliffhanger";

const S0 = getS3Ep02SceneTiming("s0_ngeles_pak_hendra");
const S1 = getS3Ep02SceneTiming("s1_kantor_sehat_jam_5");
const S2 = getS3Ep02SceneTiming("s2_hendra_malam");
const S3 = getS3Ep02SceneTiming("s3_wa_malam_cliffhanger");

const TS1_START = S0.durationInFrames;
const S1_START = getSceneGlobalStartFrame("s1_kantor_sehat_jam_5");
const TS2_START = S1_START + S1.durationInFrames;
const S2_START = getSceneGlobalStartFrame("s2_hendra_malam");
const S3_START = getSceneGlobalStartFrame("s3_wa_malam_cliffhanger");
const BGM_CUT_FRAME = S3_START + S3_EP02_BASS_DROP_FRAME;

export const S3Ep02Video: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={S0.durationInFrames}>
          <Scene00NgelesHendra />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={S3_EP02_TIMESKIP1_FRAMES}>
          <TimeSkipCard
            title="SORE HARI • 17:00"
            subtitle="MEJA KERJA • PT NUSANTARA"
            accentColor="#2dd4bf"
            subtitleFontSize={26}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={S1.durationInFrames}>
          <Scene01KantorSehat />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={S3_EP02_TIMESKIP2_FRAMES}>
          <TimeSkipCard
            title="MALAM HARI • 20:15"
            subtitle="RUANG PAK HENDRA • KANTOR LAMA"
            accentColor="#f59e0b"
            subtitleFontSize={26}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={S2.durationInFrames}>
          <Scene02HendraMalam />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={S3.durationInFrames}>
          <Scene03WaMalamCliffhanger />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <Track name="SFX Office Ambience">
        <Sequence durationInFrames={S0.durationInFrames}>
          <Audio
            loop
            src={staticFile("episodes/s3-ep02-culture-shock-wa-malam/sfx/sfx_office_ambience.wav")}
            volume={0.08}
          />
        </Sequence>
        <Sequence from={S1_START} durationInFrames={S1.durationInFrames}>
          <Audio
            loop
            src={staticFile("episodes/s3-ep02-culture-shock-wa-malam/sfx/sfx_office_ambience.wav")}
            volume={(f) =>
              interpolate(f, [0, 18, Math.max(20, S1.durationInFrames - 18), S1.durationInFrames], [0, 0.08, 0.08, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            }
          />
        </Sequence>
      </Track>

      <Track name="BGM Mood Contrast">
        {/* Mild tension bed during Scene 0 meeting excuse payoff */}
        <Sequence durationInFrames={S0.durationInFrames}>
          <Audio
            loop
            src={staticFile("episodes/s3-ep02-culture-shock-wa-malam/sfx/sfx_room_tension.wav")}
            volume={(f) =>
              interpolate(f, [0, 14, Math.max(16, S0.durationInFrames - 16), S0.durationInFrames], [0, 0.14, 0.14, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            }
          />
        </Sequence>
        {/* Warm healthy office groove in Scene 1 */}
        <Sequence from={S1_START} durationInFrames={S1.durationInFrames}>
          <Audio
            loop
            src={staticFile("episodes/s3-ep02-culture-shock-wa-malam/sfx/bgm_morning_optimistic.wav")}
            volume={(f) =>
              interpolate(f, [0, 20, Math.max(22, S1.durationInFrames - 20), S1.durationInFrames], [0, 0.09, 0.09, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            }
          />
        </Sequence>
        {/* Dark tension bed for boss_office + late-night WA, hard cuts dead on bass drop! */}
        <Sequence from={S2_START} durationInFrames={Math.max(1, BGM_CUT_FRAME - S2_START)}>
          <Audio
            loop
            src={staticFile("episodes/s3-ep02-culture-shock-wa-malam/sfx/sfx_room_tension.wav")}
            volume={0.14}
          />
        </Sequence>
      </Track>

      <Track name="SFX TimeSkip Pop">
        <Sequence from={TS1_START} durationInFrames={22}>
          <Audio src={staticFile("episodes/s3-ep02-culture-shock-wa-malam/sfx/sfx_ui_pop.wav")} volume={0.44} />
        </Sequence>
        <Sequence from={TS2_START} durationInFrames={22}>
          <Audio src={staticFile("episodes/s3-ep02-culture-shock-wa-malam/sfx/sfx_ui_pop.wav")} volume={0.44} />
        </Sequence>
      </Track>
    </AbsoluteFill>
  );
};
