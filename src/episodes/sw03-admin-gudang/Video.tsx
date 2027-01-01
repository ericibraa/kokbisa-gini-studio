import React from "react";
import { Audio } from "@remotion/media";
import { TransitionSeries } from "@remotion/transitions";
import { AbsoluteFill, interpolate, Sequence, staticFile, Track } from "remotion";
import { getSw03GlobalStartFrame, getSw03SceneTiming } from "./data";
import { Scene01Hook } from "./scenes/Scene01Hook";
import { Scene02HariAwal } from "./scenes/Scene02HariAwal";
import { Scene03PelanRapi } from "./scenes/Scene03PelanRapi";
import { Scene04BebanBertambah } from "./scenes/Scene04BebanBertambah";
import { Scene05PulangMalam } from "./scenes/Scene05PulangMalam";
import { Scene06PintuBaru } from "./scenes/Scene06PintuBaru";
import { Scene07TwistDuaOrang } from "./scenes/Scene07TwistDuaOrang";
import { Scene08PayoffClosing } from "./scenes/Scene08PayoffClosing";
import { WeekendBadgeSw03 } from "./Sw03Overlays";

const S1 = getSw03SceneTiming("s1_hook");
const S2 = getSw03SceneTiming("s2_hari_awal");
const S3 = getSw03SceneTiming("s3_pelan_rapi");
const S4 = getSw03SceneTiming("s4_beban_bertambah");
const S5 = getSw03SceneTiming("s5_pulang_malam");
const S6 = getSw03SceneTiming("s6_pintu_baru");
const S7 = getSw03SceneTiming("s7_twist_dua_orang");
const S8 = getSw03SceneTiming("s8_payoff_closing");

const S1_START = getSw03GlobalStartFrame("s1_hook");
const S3_START = getSw03GlobalStartFrame("s3_pelan_rapi");
const S5_START = getSw03GlobalStartFrame("s5_pulang_malam");
const S6_START = getSw03GlobalStartFrame("s6_pintu_baru");
const S8_START = getSw03GlobalStartFrame("s8_payoff_closing");

export const Sw03AdminGudangVideo: React.FC = () => {
  const warehouseAmbDur = S1.durationInFrames + S2.durationInFrames + S3.durationInFrames + S4.durationInFrames;
  const lightBgmDur = S3.durationInFrames;
  const warmOutroDur = S6.durationInFrames + S8.durationInFrames;

  return (
    <AbsoluteFill style={{ backgroundColor: "#05070c" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={S1.durationInFrames}>
          <Scene01Hook />
        </TransitionSeries.Sequence>
        <TransitionSeries.Sequence durationInFrames={S2.durationInFrames}>
          <Scene02HariAwal />
        </TransitionSeries.Sequence>
        <TransitionSeries.Sequence durationInFrames={S3.durationInFrames}>
          <Scene03PelanRapi />
        </TransitionSeries.Sequence>
        <TransitionSeries.Sequence durationInFrames={S4.durationInFrames}>
          <Scene04BebanBertambah />
        </TransitionSeries.Sequence>
        <TransitionSeries.Sequence durationInFrames={S5.durationInFrames}>
          <Scene05PulangMalam />
        </TransitionSeries.Sequence>
        <TransitionSeries.Sequence durationInFrames={S6.durationInFrames}>
          <Scene06PintuBaru />
        </TransitionSeries.Sequence>
        <TransitionSeries.Sequence durationInFrames={S7.durationInFrames}>
          <Scene07TwistDuaOrang />
        </TransitionSeries.Sequence>
        <TransitionSeries.Sequence durationInFrames={S8.durationInFrames}>
          <Scene08PayoffClosing />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <WeekendBadgeSw03 />

      {/* Subtle warehouse room ambience (kept well under VO) */}
      <Track name="SFX Warehouse Ambience">
        <Sequence from={S1_START} durationInFrames={warehouseAmbDur}>
          <Audio
            loop
            src={staticFile("episodes/sw02-jebakan-odp-150jt/sfx/sfx_office_ambience.wav")}
            volume={0.09}
          />
        </Sequence>
      </Track>

      {/* Light rhythmic underscore only during S3 tidying montage */}
      <Track name="BGM Progress Light">
        <Sequence from={S3_START + 12} durationInFrames={Math.max(30, lightBgmDur - 18)}>
          <Audio
            loop
            src={staticFile("episodes/sw02-jebakan-odp-150jt/sfx/bgm_morning_optimistic.wav")}
            volume={(f) =>
              interpolate(f, [0, 18, Math.max(24, lightBgmDur - 36), Math.max(30, lightBgmDur - 18)], [0, 0.08, 0.08, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            }
          />
        </Sequence>
      </Track>

      {/* Quiet night room hum during S5 overtime (emotional low) */}
      <Track name="SFX Night Tension">
        <Sequence from={S5_START} durationInFrames={S5.durationInFrames}>
          <Audio
            loop
            src={staticFile("episodes/sw02-jebakan-odp-150jt/sfx/sfx_room_tension.wav")}
            volume={0.1}
          />
        </Sequence>
      </Track>

      {/* Warm motif on S6 new job and S8 closing reflection */}
      <Track name="BGM Warm Closure">
        <Sequence from={S6_START + 120} durationInFrames={Math.max(30, S6.durationInFrames - 120)}>
          <Audio
            loop
            src={staticFile("episodes/sw02-jebakan-odp-150jt/sfx/bgm_outro_warm.wav")}
            volume={(f) =>
              interpolate(f, [0, 20, Math.max(24, S6.durationInFrames - 135), Math.max(30, S6.durationInFrames - 120)], [0, 0.09, 0.09, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            }
          />
        </Sequence>
        <Sequence from={S8_START + 10} durationInFrames={Math.max(30, S8.durationInFrames - 10)}>
          <Audio
            loop
            src={staticFile("episodes/sw02-jebakan-odp-150jt/sfx/bgm_outro_warm.wav")}
            volume={(f) =>
              interpolate(f, [0, 18, Math.max(24, warmOutroDur > 0 ? S8.durationInFrames - 30 : 30), Math.max(30, S8.durationInFrames - 10)], [0, 0.11, 0.11, 0], {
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
