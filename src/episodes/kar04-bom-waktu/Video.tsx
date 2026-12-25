import React from "react";
import { Audio } from "@remotion/media";
import { TransitionSeries } from "@remotion/transitions";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  staticFile,
  Track,
} from "remotion";
import { Scene01Hook } from "./scenes/Scene01Hook";
import { Scene02BomBerjalan } from "./scenes/Scene02BomBerjalan";
import { Scene03ZoomMeledak } from "./scenes/Scene03ZoomMeledak";
import { Scene04PanikLembur } from "./scenes/Scene04PanikLembur";
import { S5_BASS_DROP_FRAME, Scene05JebakanMeeting } from "./scenes/Scene05JebakanMeeting";
import { EndCardPart4 } from "./EndCard";
import {
  getKar04SceneTiming,
  getSceneGlobalStartFrame,
  KAR04_END_CARD_FRAMES,
  KAR04_TIMING,
} from "./data";

const S1 = getKar04SceneTiming("s1_hook");
const S2 = getKar04SceneTiming("s2_bom_berjalan");
const S3 = getKar04SceneTiming("s3_zoom_meledak");
const S4 = getKar04SceneTiming("s4_panik_lembur");
const S5 = getKar04SceneTiming("s5_jebakan_meeting");

const S1_START = getSceneGlobalStartFrame("s1_hook");
const S3_START = getSceneGlobalStartFrame("s3_zoom_meledak");
const S5_START = getSceneGlobalStartFrame("s5_jebakan_meeting");

// Hard BGM cut cold right as Ijal finishes "barusan hancur?" before the bass drop & hard cut to #000000
const TENSION_DROP_GLOBAL = S5_START + S5_BASS_DROP_FRAME;

export const Kar04Video: React.FC<{ readonly includeEndCard?: boolean }> = ({
  includeEndCard = true,
}) => {
  const chillDur = S3_START - S1_START;
  const tensionDur = Math.max(60, TENSION_DROP_GLOBAL - S3_START);

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={S1.durationInFrames}>
          <Scene01Hook />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={S2.durationInFrames}>
          <Scene02BomBerjalan />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={S3.durationInFrames}>
          <Scene03ZoomMeledak />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={S4.durationInFrames}>
          <Scene04PanikLembur />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={S5.durationInFrames}>
          <Scene05JebakanMeeting />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* BGM 1: Office Chill (Scene 1 & Scene 2) */}
      <Track name="BGM Office Chill">
        <Sequence from={S1_START} durationInFrames={chillDur}>
          <Audio
            src={staticFile("episodes/kar04-bom-waktu/sfx/bgm_office_chill.wav")}
            loop
            volume={(f) =>
              interpolate(f, [0, 14, chillDur - 14, chillDur], [0, 0.15, 0.15, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            }
          />
        </Sequence>
      </Track>

      {/* BGM 2: Tension Build (Scene 3..5) -> cuts dead right on Ijal cliffhanger + bass drop */}
      <Track name="BGM Tension Build">
        <Sequence from={S3_START} durationInFrames={tensionDur}>
          <Audio
            src={staticFile("episodes/kar04-bom-waktu/sfx/bgm_tension_build.wav")}
            loop
            volume={(f) =>
              interpolate(f, [0, 16, tensionDur - 8, tensionDur], [0, 0.16, 0.16, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            }
          />
        </Sequence>
      </Track>

      {/* Pure silent Cut to Black End Card */}
      {includeEndCard && (
        <Sequence
          from={KAR04_TIMING.totalDurationInFrames}
          durationInFrames={KAR04_END_CARD_FRAMES}
        >
          <EndCardPart4 />
        </Sequence>
      )}
    </AbsoluteFill>
  );
};
