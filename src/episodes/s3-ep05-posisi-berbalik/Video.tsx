import React from "react";
import { Audio } from "@remotion/media";
import { TransitionSeries } from "@remotion/transitions";
import { AbsoluteFill, Sequence, staticFile, Track } from "remotion";
import { getS3Ep05SceneTiming } from "./data";
import { Scene01KeputusanObjektif } from "./scenes/Scene01KeputusanObjektif";
import { Scene02NusantaraPagi } from "./scenes/Scene02NusantaraPagi";
import { Scene03SoreBersamaLole } from "./scenes/Scene03SoreBersamaLole";
import { Scene05PostCredit } from "./scenes/Scene05PostCredit";

const S1 = getS3Ep05SceneTiming("s1_keputusan_objektif");
const S2 = getS3Ep05SceneTiming("s2_nusantara_pagi");
const S3 = getS3Ep05SceneTiming("s3_sore_bersama_lole");
const S5 = getS3Ep05SceneTiming("s5_post_credit");

export const S3Ep05Video: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={S1.durationInFrames}>
          <Scene01KeputusanObjektif />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={S2.durationInFrames}>
          <Scene02NusantaraPagi />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={S3.durationInFrames}>
          <Scene03SoreBersamaLole />
        </TransitionSeries.Sequence>

        {/* Straight from QuoteCard fade-to-black into Post-Credit Twist 2 */}
        <TransitionSeries.Sequence durationInFrames={S5.durationInFrames}>
          <Scene05PostCredit />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <Track name="SFX Office Ambience">
        <Sequence durationInFrames={S1.durationInFrames + S2.durationInFrames}>
          <Audio
            loop
            src={staticFile("episodes/s3-ep05-posisi-berbalik/sfx/sfx_office_ambience.wav")}
            volume={0.05}
          />
        </Sequence>
      </Track>

      <Track name="BGM Tension S1">
        <Sequence durationInFrames={Math.max(60, S1.speakerTurns[2]?.endFrame ?? 540)}>
          <Audio
            loop
            src={staticFile("episodes/s3-ep05-posisi-berbalik/sfx/sfx_room_tension.wav")}
            volume={0.12}
          />
        </Sequence>
      </Track>
    </AbsoluteFill>
  );
};
