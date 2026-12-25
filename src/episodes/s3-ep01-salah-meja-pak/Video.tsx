import React from "react";
import { Audio } from "@remotion/media";
import { TransitionSeries } from "@remotion/transitions";
import { AbsoluteFill, interpolate, Sequence, staticFile, Track } from "remotion";
import { TimeSkipCard } from "../../shared/components/Season2Overlays";
import {
  getS3Ep01SceneTiming,
  getSceneGlobalStartFrame,
  S3_EP01_TIMESKIP_FRAMES,
} from "./data";
import { Scene01KetemuMantanBos } from "./scenes/Scene01KetemuMantanBos";
import { Scene02LaporCoi } from "./scenes/Scene02LaporCoi";
import {
  S3_EP01_SHOCK_CUT_FRAME,
  Scene03SlideCliffhanger,
} from "./scenes/Scene03SlideCliffhanger";

const S1 = getS3Ep01SceneTiming("s1_ketemu_mantan_bos");
const S2 = getS3Ep01SceneTiming("s2_lapor_coi");
const S3 = getS3Ep01SceneTiming("s3_slide_cliffhanger");

const TIMESKIP_START = S1.durationInFrames;
const S2_START = getSceneGlobalStartFrame("s2_lapor_coi");
const S3_START = getSceneGlobalStartFrame("s3_slide_cliffhanger");
const BGM_CUT_FRAME = S3_START + S3_EP01_SHOCK_CUT_FRAME;

export const S3Ep01Video: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={S1.durationInFrames}>
          <Scene01KetemuMantanBos />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={S3_EP01_TIMESKIP_FRAMES}>
          <TimeSkipCard
            title="10 MENIT KEMUDIAN"
            subtitle="KORIDOR • PT NUSANTARA"
            accentColor="#2dd4bf"
            subtitleFontSize={28}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={S2.durationInFrames}>
          <Scene02LaporCoi />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={S3.durationInFrames}>
          <Scene03SlideCliffhanger />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* Subtle office ambience across entire dialogue */}
      <Track name="SFX Office Ambience">
        <Sequence durationInFrames={BGM_CUT_FRAME}>
          <Audio
            loop
            src={staticFile("episodes/s3-ep01-salah-meja-pak/sfx/sfx_office_ambience.wav")}
            volume={(f) =>
              interpolate(f, [0, 18, Math.max(20, BGM_CUT_FRAME - 16), BGM_CUT_FRAME], [0, 0.08, 0.08, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            }
          />
        </Sequence>
      </Track>

      {/* Mild tension bed for Scene 1 & Scene 3 — hard cuts dead on Cliffhanger reveal! */}
      <Track name="BGM Tension HardCut">
        <Sequence durationInFrames={S1.durationInFrames}>
          <Audio
            loop
            src={staticFile("episodes/s3-ep01-salah-meja-pak/sfx/sfx_room_tension.wav")}
            volume={(f) =>
              interpolate(f, [0, 16, Math.max(18, S1.durationInFrames - 18), S1.durationInFrames], [0, 0.14, 0.14, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            }
          />
        </Sequence>
        <Sequence from={S2_START} durationInFrames={S2.durationInFrames}>
          <Audio
            loop
            src={staticFile("episodes/s3-ep01-salah-meja-pak/sfx/bgm_morning_optimistic.wav")}
            volume={(f) =>
              interpolate(f, [0, 20, Math.max(22, S2.durationInFrames - 18), S2.durationInFrames], [0, 0.08, 0.08, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            }
          />
        </Sequence>
        <Sequence from={S3_START} durationInFrames={S3_EP01_SHOCK_CUT_FRAME}>
          <Audio
            loop
            src={staticFile("episodes/s3-ep01-salah-meja-pak/sfx/sfx_room_tension.wav")}
            volume={0.16}
          />
        </Sequence>
      </Track>

      {/* UI transition pop entering "10 MENIT KEMUDIAN" TimeSkipCard */}
      <Track name="SFX TimeSkip Pop">
        <Sequence from={TIMESKIP_START} durationInFrames={22}>
          <Audio src={staticFile("episodes/s3-ep01-salah-meja-pak/sfx/sfx_ui_pop.wav")} volume={0.44} />
        </Sequence>
      </Track>
    </AbsoluteFill>
  );
};
