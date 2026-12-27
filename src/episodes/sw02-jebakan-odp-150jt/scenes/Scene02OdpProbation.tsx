import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FloatingCaptions } from "../../../shared/components/FloatingCaptions";
import { PakHendraCharacter3D, RakaCharacter3D } from "../../../shared/three/OfficeCharacters3D";
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import { MeetingRoomSet } from "../../../shared/three/sets/MeetingRoomSet3D";
import { OfficeDeskSet } from "../../../shared/three/sets/OfficeDeskSet3D";
import {
  getKeywordStartFrame,
  getSw02SceneTiming,
  SW02_EMPHASIS_PHRASES,
  SW02_EMPHASIS_WORDS,
  SW02_METRICS,
  SW02_SPEAKER_COLORS,
} from "../data";
import { ContractTimelineCard, MathBarCompareCard } from "../Sw02Overlays";

const SCENE = getSw02SceneTiming("s2_odp_probation");
const PROBATION_FRAME = getKeywordStartFrame(SCENE, "probation", Math.round(SCENE.durationInFrames * 0.42));
const TOTAL_LOCK_FRAME = getKeywordStartFrame(SCENE, "total", Math.round(SCENE.durationInFrames * 0.74));

const Scene02World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const inMeeting = frame >= PROBATION_FRAME;
  const dtMeet = Math.max(0, frame - PROBATION_FRAME);
  const fajarYaw = Math.sin(dtMeet * 0.045) * 0.1;
  const fajarShockPeak = dtMeet < 42 || (dtMeet >= 120 && dtMeet < 170);

  if (!inMeeting) {
    return (
      <StudioCanvas3D
        width={width}
        height={height}
        cinematicToneMapping
        toneMappingExposure={1.06}
        camera={{ position: [-0.24, 1.46, 2.95], fov: 46 }}
      >
        <CinematicCameraRig
          fromPosition={[-0.24, 1.46, 3.0]}
          toPosition={[-0.32, 1.42, 2.7]}
          fromTarget={[-0.65, 1.24, 0.16]}
          toTarget={[-0.65, 1.24, 0.16]}
          startFrame={0}
          endFrame={Math.max(1, PROBATION_FRAME)}
          easing="easeOut"
        />
        <ThreePointLighting3D
          mood="tense_dim"
          tenseMix={0.3}
          keyPosition={[2.4, 4.8, 3.2]}
          rimPosition={[-1.8, 3.6, -2.2]}
        />
        <pointLight position={[-0.8, 1.85, 1.4]} intensity={1.05} distance={3.8} decay={1.1} color="#14b8a6" />
        <OfficeDeskSet
          mood="tense_dim"
          officeVariant="legacy"
          overtimeLevel={1}
          loleChairPosition={[-1.42, 0, 0.16]}
          loleChairRotationY={Math.PI - 0.15}
          ijalChairPosition={[0.75, 0, 0.14]}
          ijalChairRotationY={-0.36}
        />
        <RakaCharacter3D
          position={[-0.68, 0, 0.24]}
          rotation={[0, 0.32, 0]}
          pose="idle"
          expression="neutral"
          headset={false}
          season3Quality
        />
      </StudioCanvas3D>
    );
  }

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={1.06}
      camera={{ position: [0.02, 1.54, 4.1], fov: 46 }}
    >
      <CinematicCameraRig
        fromPosition={[0.02, 1.54, 4.15]}
        toPosition={[-0.1, 1.48, 3.75]}
        fromTarget={[0.0, 1.28, 0.0]}
        toTarget={[-0.08, 1.28, 0.08]}
        startFrame={PROBATION_FRAME}
        endFrame={SCENE.durationInFrames}
        easing="easeOut"
      />
      <ThreePointLighting3D
        mood="tense_dim"
        tenseMix={0.5}
        keyPosition={[2.4, 4.8, 3.2]}
        rimPosition={[-2.2, 3.5, -2.4]}
      />
      <pointLight position={[0.9, 1.7, 1.3]} intensity={1.2} distance={3.8} decay={1.2} color="#ef4444" />
      <MeetingRoomSet preset="hrd_formal" season3Quality showResignationLetter={false} />
      <RakaCharacter3D
        position={[-0.72, 0, 0.28]}
        rotation={[0, 0.38, 0]}
        pose={dtMeet > 110 && dtMeet < 210 ? "scratching_head" : "idle"}
        expression={fajarShockPeak ? "shocked" : "awkward"}
        mouthPreset={fajarShockPeak ? "shock_o" : "neutral"}
        headYaw={fajarYaw}
        headset={false}
        season3Quality
      />
      <PakHendraCharacter3D
        position={[0.74, 0, 0.16]}
        rotation={[0, -0.4, 0]}
        carryingPapers
        expression="neutral"
        season3Quality
      />
    </StudioCanvas3D>
  );
};

export const Scene02OdpProbation: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }}>
      <Scene02World3D />

      {SCENE.audioFile ? (
        <Audio from={SCENE.voDelayFrames} src={staticFile(SCENE.audioFile)} volume={1.0} />
      ) : null}

      <Sequence from={6} durationInFrames={20}>
        <Audio src={staticFile("episodes/sw02-jebakan-odp-150jt/sfx/sfx_ui_pop.wav")} volume={0.4} />
      </Sequence>
      <Sequence from={PROBATION_FRAME} durationInFrames={30}>
        <Audio src={staticFile("episodes/sw02-jebakan-odp-150jt/sfx/sfx_hook_tension_sting.wav")} volume={0.46} />
      </Sequence>
      <Sequence from={TOTAL_LOCK_FRAME} durationInFrames={20}>
        <Audio src={staticFile("episodes/sw02-jebakan-odp-150jt/sfx/sfx_ui_pop.wav")} volume={0.42} />
      </Sequence>

      {/* Stage 1: ODP duration & salary vs penalty */}
      <ContractTimelineCard
        enterFrame={4}
        exitFrame={PROBATION_FRAME - 4}
        mode="odp"
        headline={`AWAL 2021 • ${SW02_METRICS.odpMonthsPlanned} BLN → ${SW02_METRICS.odpMonthsActual} BLN`}
        bigValue={`DENDA ${SW02_METRICS.odpPenaltyJt} JT`}
        subtext={`Gaji ${String(SW02_METRICS.odpSalaryJt).replace(".", ",")} jt/bln (~${String(SW02_METRICS.odpPenaltyInMonths).replace(".", ",")} bulan gaji)`}
        segments={[
          { label: "RENCANA 6 BLN", color: "#14B8A6", weight: 6 },
          { label: "MOLOR +1 BLN", color: "#F59E0B", weight: 1.5 },
        ]}
      />

      {/* Stage 2: +500 rb vs +50 jt (100x kenaikan gaji sebulan) */}
      <MathBarCompareCard
        enterFrame={PROBATION_FRAME}
        exitFrame={TOTAL_LOCK_FRAME - 4}
        raiseSub="Gaji Probation (+9,3%)"
        raiseLabel="+500 RB"
        penaltySub="Denda Resign (+50%)"
        penaltyLabel="+50 JT"
        multiplierBadge={`${SW02_METRICS.jumpMultiplierMonthly}× kenaikan gaji sebulan`}
      />

      {/* Stage 3: Total lock duration 50-55 months */}
      <ContractTimelineCard
        enterFrame={TOTAL_LOCK_FRAME}
        exitFrame={SCENE.durationInFrames - 4}
        mode="total_lock"
        headline="TOTAL MASA TERKUNCI"
        bigValue={`${SW02_METRICS.lockMonthsMin}–${SW02_METRICS.lockMonthsMax} BLN`}
        subtext={`~${String(SW02_METRICS.lockYearsMin).replace(".", ",")}–${String(SW02_METRICS.lockYearsMax).replace(".", ",")} thn • Setara ${String(SW02_METRICS.penaltyInMonthsProbation).replace(".", ",")} bulan gaji`}
        segments={[
          { label: "7 BLN ODP", color: "#14B8A6", weight: 7 },
          { label: "7–12 PROB", color: "#F59E0B", weight: 10 },
          { label: "36 BLN IKATAN", color: "#EF4444", weight: 36 },
        ]}
      />

      <FloatingCaptions
        captions={SCENE.captions}
        from={SCENE.voDelayFrames}
        showSpeakerLabel
        speakerColors={SW02_SPEAKER_COLORS}
        emphasisWords={SW02_EMPHASIS_WORDS}
        emphasisPhrases={SW02_EMPHASIS_PHRASES}
        style={{ bottom: 440, left: 64, right: 148 }}
      />
    </AbsoluteFill>
  );
};
