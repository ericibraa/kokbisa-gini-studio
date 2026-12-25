import React from "react";
import { Audio } from "@remotion/media";
import { TransitionSeries } from "@remotion/transitions";
import { AbsoluteFill, Sequence, staticFile, Track } from "remotion";
import { getS3Ep04SceneTiming, getSceneGlobalStartFrame } from "./data";
import { Scene01PembukaanFinal } from "./scenes/Scene01PembukaanFinal";
import { Scene02TigaPertanyaan } from "./scenes/Scene02TigaPertanyaan";
import {
  S3_EP04_BGM_CUT_FRAME,
  Scene03RakaMeledakCliffhanger,
} from "./scenes/Scene03RakaMeledakCliffhanger";

const S1 = getS3Ep04SceneTiming("s1_pembukaan_final");
const S2 = getS3Ep04SceneTiming("s2_tiga_pertanyaan");
const S3 = getS3Ep04SceneTiming("s3_raka_meledak_cliffhanger");

const S2_START = getSceneGlobalStartFrame("s2_tiga_pertanyaan");
const S3_START = getSceneGlobalStartFrame("s3_raka_meledak_cliffhanger");
const BGM_CUT_GLOBAL = S3_START + S3_EP04_BGM_CUT_FRAME;

export const S3Ep04Video: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={S1.durationInFrames}>
          <Scene01PembukaanFinal />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={S2.durationInFrames}>
          <Scene02TigaPertanyaan />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={S3.durationInFrames}>
          <Scene03RakaMeledakCliffhanger />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <Track name="SFX Office Ambience">
        <Sequence durationInFrames={S1.durationInFrames + S2.durationInFrames + S3.durationInFrames}>
          <Audio
            loop
            src={staticFile("episodes/s3-ep04-hari-penentuan-tender/sfx/sfx_office_ambience.wav")}
            volume={0.05}
          />
        </Sequence>
      </Track>

      <Track name="BGM Tension HardCut">
        {/* Continuous meeting-room tension — cuts DEAD right before Raka's truth! */}
        <Sequence durationInFrames={BGM_CUT_GLOBAL}>
          <Audio
            loop
            src={staticFile("episodes/s3-ep04-hari-penentuan-tender/sfx/sfx_room_tension.wav")}
            volume={0.14}
          />
        </Sequence>
      </Track>

      <Track name="SFX Q1-Q3 Soft Ticks">
        <Sequence from={S2_START} durationInFrames={Math.min(S2.durationInFrames, 600)}>
          <Audio
            loop
            src={staticFile("episodes/s3-ep04-hari-penentuan-tender/sfx/sfx_clock_tick.wav")}
            volume={0.07}
          />
        </Sequence>
      </Track>
    </AbsoluteFill>
  );
};
