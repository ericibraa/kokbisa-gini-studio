import React from "react";
import { Audio } from "@remotion/media";
import { TransitionSeries } from "@remotion/transitions";
import { AbsoluteFill, Sequence, staticFile, Track } from "remotion";
import { TimeSkipCard } from "../../shared/components/Season2Overlays";
import {
  getS3Ep03SceneTiming,
  getSceneGlobalStartFrame,
  S3_EP03_TIMESKIP_FRAMES,
} from "./data";
import { Scene01LemburKantorLama } from "./scenes/Scene01LemburKantorLama";
import { Scene02LoleCurhatIjal } from "./scenes/Scene02LoleCurhatIjal";
import {
  S3_EP03_WA3_ENTER,
  Scene03ChatRakaCliffhanger,
} from "./scenes/Scene03ChatRakaCliffhanger";

const S1 = getS3Ep03SceneTiming("s1_lembur_kantor_lama");
const S2 = getS3Ep03SceneTiming("s2_lole_curhat_ijal");
const S3 = getS3Ep03SceneTiming("s3_chat_raka_cliffhanger");

const TS_START = S1.durationInFrames;
const S3_START = getSceneGlobalStartFrame("s3_chat_raka_cliffhanger");
const BGM_CUT_FRAME = S3_START + S3_EP03_WA3_ENTER + 4;

export const S3Ep03Video: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={S1.durationInFrames}>
          <Scene01LemburKantorLama />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={S3_EP03_TIMESKIP_FRAMES}>
          <TimeSkipCard
            title="22:10"
            subtitle="DI LUAR JAM KANTOR • VIDEO CALL"
            accentColor="#4ade80"
            subtitleFontSize={26}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={S2.durationInFrames}>
          <Scene02LoleCurhatIjal />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={S3.durationInFrames}>
          <Scene03ChatRakaCliffhanger />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <Track name="SFX Office Ambience">
        <Sequence durationInFrames={S1.durationInFrames}>
          <Audio
            loop
            src={staticFile("episodes/s3-ep03-giliran-lole-pengakuan-raka/sfx/sfx_office_ambience.wav")}
            volume={0.07}
          />
        </Sequence>
      </Track>

      <Track name="BGM Tension HardCut">
        {/* Tense dark drone across Ep 3 — cuts dead right on Raka's final confession WA! */}
        <Sequence durationInFrames={BGM_CUT_FRAME}>
          <Audio
            loop
            src={staticFile("episodes/s3-ep03-giliran-lole-pengakuan-raka/sfx/sfx_room_tension.wav")}
            volume={0.14}
          />
        </Sequence>
      </Track>

      <Track name="SFX TimeSkip Pop">
        <Sequence from={TS_START} durationInFrames={20}>
          <Audio src={staticFile("episodes/s3-ep03-giliran-lole-pengakuan-raka/sfx/sfx_ui_pop.wav")} volume={0.44} />
        </Sequence>
      </Track>
    </AbsoluteFill>
  );
};
