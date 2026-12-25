import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FloatingCaptions } from "../../../shared/components/FloatingCaptions";
import { RakaCharacter3D } from "../../../shared/three/OfficeCharacters3D";
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import { OfficeDeskSet } from "../../../shared/three/sets/OfficeDeskSet3D";
import {
  getKeywordStartFrame,
  getS2WeekendEp01SceneTiming,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  S2_WEEKEND_EP01_EMPHASIS_PHRASES,
  S2_WEEKEND_EP01_EMPHASIS_WORDS,
  S2_WEEKEND_EP01_SPEAKER_COLORS,
} from "../data";
import { ItSystemStatusHud, Month3BlackoutBanner } from "../WeekendEp01Overlays";

const SCENE = getS2WeekendEp01SceneTiming("s3_efek_domino");
const B2_START = SCENE.beatTurns[1]?.startFrame ?? 378;
const ERROR_FRAME = getKeywordStartFrame(SCENE, "error", 93);
const BULAN_3_FRAME = getKeywordStartFrame(SCENE, "bulan", 213);

const Scene03World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const doniMouth = getSceneMouthOpen(SCENE, "Doni", frame);
  const doniTalking = isSpeakerTurnActive(SCENE, "Doni", frame);

  const blackoutMix = interpolate(frame, [BULAN_3_FRAME, BULAN_3_FRAME + 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const isBlackout = frame >= BULAN_3_FRAME + 6;
  const redPulse = isBlackout ? 0.5 + 0.5 * Math.abs(Math.sin(frame * 0.35)) : 0;

  const shot = (() => {
    if (frame < BULAN_3_FRAME) {
      // Week 1 degradation: medium shot over cubicle monitors flashing errors
      return {
        fromPos: [0.22, 1.48, 3.28] as [number, number, number],
        toPos: [0.06, 1.44, 2.95] as [number, number, number],
        fromTgt: [-0.24, 1.16, 0.16] as [number, number, number],
        toTgt: [-0.32, 1.16, 0.24] as [number, number, number],
        s: 0,
        e: BULAN_3_FRAME - 1,
      };
    }
    if (frame < B2_START) {
      // Month 3 blackout plunge
      return {
        fromPos: [0.06, 1.46, 2.95] as [number, number, number],
        toPos: [-0.04, 1.46, 2.66] as [number, number, number],
        fromTgt: [-0.32, 1.24, 0.24] as [number, number, number],
        toTgt: [-0.36, 1.32, 0.34] as [number, number, number],
        s: BULAN_3_FRAME,
        e: B2_START - 1,
      };
    }
    // Close-up panicked Doni with clear headroom below Month3BlackoutBanner
    return {
      fromPos: [-0.04, 1.46, 2.62] as [number, number, number],
      toPos: [-0.1, 1.44, 2.44] as [number, number, number],
      fromTgt: [-0.36, 1.35, 0.34] as [number, number, number],
      toTgt: [-0.36, 1.35, 0.34] as [number, number, number],
      s: B2_START,
      e: SCENE.durationInFrames,
    };
  })();

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={isBlackout ? 0.88 : 1.0}
      camera={{ position: [0.22, 1.48, 3.28], fov: 46 }}
    >
      <CinematicCameraRig
        fromPosition={shot.fromPos}
        toPosition={shot.toPos}
        fromTarget={shot.fromTgt}
        toTarget={shot.toTgt}
        startFrame={shot.s}
        endFrame={shot.e}
        easing="easeOut"
      />

      <ThreePointLighting3D
        mood="tense_dim"
        blendToMood="night_overtime"
        blendMix={blackoutMix}
        tenseMix={0.65}
        keyPosition={[2.2, 4.4, 3.0]}
        rimPosition={[-1.8, 3.4, -2.0]}
      />
      <pointLight
        position={[-0.4, 1.8, 1.2]}
        intensity={isBlackout ? 0.7 + redPulse * 0.9 : 0.4}
        distance={4.0}
        decay={1.2}
        color="#ef4444"
      />

      <OfficeDeskSet
        mood="tense_dim"
        blendToMood="night_overtime"
        blendMix={blackoutMix}
        overtimeLevel={2}
        leftMonitorVariant="messy_neon"
        loleChairPosition={[-1.46, 0, 0.14]}
        loleChairRotationY={Math.PI - 0.15}
        ijalChairPosition={[0.76, 0, 0.14]}
        ijalChairRotationY={-0.32}
      />

      {/* Doni panicked in the middle of the dark office */}
      <RakaCharacter3D
        position={[-0.36, 0, 0.34]}
        rotation={[0, 0.24, 0]}
        pose={doniTalking ? "talking" : "scratching_head"}
        expression="shocked"
        isTalking={doniTalking}
        mouthPreset={doniTalking ? "open_talk" : "shock_o"}
        mouthOpen={doniMouth}
        headYaw={frame >= B2_START ? 0.12 : -0.1}
      />
    </StudioCanvas3D>
  );
};

export const Scene03EfekDomino: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#05070c" }}>
      <Scene03World3D />

      {SCENE.audioFile ? (
        <Audio from={SCENE.voDelayFrames} src={staticFile(SCENE.audioFile)} volume={1.0} />
      ) : null}

      <Sequence from={ERROR_FRAME} durationInFrames={24}>
        <Audio src={staticFile("episodes/s2-weekend-ep01-rotasi-it/sfx/sfx_error_beep.wav")} volume={0.44} />
      </Sequence>
      <Sequence from={ERROR_FRAME + 12} durationInFrames={72}>
        <Audio src={staticFile("episodes/s2-weekend-ep01-rotasi-it/sfx/sfx_keyboard_panic.wav")} volume={0.34} />
      </Sequence>

      <Sequence from={BULAN_3_FRAME} durationInFrames={36}>
        <Audio src={staticFile("episodes/s2-weekend-ep01-rotasi-it/sfx/sfx_blackout_down.wav")} volume={0.62} />
      </Sequence>

      {/* Week 1 Amber Degradation Card -> flips to Month 3 Blackout Banner */}
      <ItSystemStatusHud
        title="MINGGU KE-1"
        accent="amber"
        enterFrame={10}
        exitFrame={BULAN_3_FRAME - 4}
        rows={[
          { label: "Sistem", stateText: "ERROR", level: "warn" },
          { label: "WiFi Kantor", stateText: "NGADAT", level: "warn" },
          { label: "Web Kantor", stateText: "MACET", level: "down" },
        ]}
      />

      <Month3BlackoutBanner
        enterFrame={BULAN_3_FRAME + 4}
        exitFrame={SCENE.durationInFrames - 2}
      />

      <FloatingCaptions
        captions={SCENE.captions}
        from={SCENE.voDelayFrames}
        showSpeakerLabel
        speakerColors={S2_WEEKEND_EP01_SPEAKER_COLORS}
        emphasisWords={S2_WEEKEND_EP01_EMPHASIS_WORDS}
        emphasisPhrases={S2_WEEKEND_EP01_EMPHASIS_PHRASES}
        style={{ bottom: 440, left: 80, right: 140 }}
      />
    </AbsoluteFill>
  );
};
