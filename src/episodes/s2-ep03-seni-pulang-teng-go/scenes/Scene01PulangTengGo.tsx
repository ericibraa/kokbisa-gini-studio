import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FloatingCaptions } from "../../../shared/components/FloatingCaptions";
import { ClockHUD } from "../../../shared/components/Season2Overlays";
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import {
  LoleCharacter3D,
  PakHendraCharacter3D,
} from "../../../shared/three/OfficeCharacters3D";
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import { ClayLaptop3D } from "../../../shared/three/sets/MeetingRoomSet3D";
import { OfficeDeskSet } from "../../../shared/three/sets/OfficeDeskSet3D";
import {
  getS2Ep03SceneTiming,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  S2_EP03_EMPHASIS_PHRASES,
  S2_EP03_EMPHASIS_WORDS,
  S2_EP03_SPEAKER_COLORS,
} from "../data";

const SCENE = getS2Ep03SceneTiming("s1_pulang_teng_go");
const VO_END = SCENE.speakerTurns[0]?.endFrame ?? 379;
const P1_START = SCENE.speakerTurns[1]?.startFrame ?? 399;
const I1_START = SCENE.speakerTurns[2]?.startFrame ?? 550;
const P2_START = SCENE.speakerTurns[3]?.startFrame ?? 742;
const I2_START = SCENE.speakerTurns[4]?.startFrame ?? 971;
const I2_END = SCENE.speakerTurns[4]?.endFrame ?? 1386;

const CLOCK_1758_FRAME = Math.max(VO_END - 8, 372);
const IJAL_STAND_START = I1_START - 12;
const IJAL_STAND_END = I1_START + 14;
const WALKOUT_START = I2_END - 4;

const Scene01World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const ijalMouth = getSceneMouthOpen(SCENE, "Ijal", frame);
  const hendraMouth = getSceneMouthOpen(SCENE, "Pak Hendra", frame);
  const ijalTalking = isSpeakerTurnActive(SCENE, "Ijal", frame);
  const hendraTalking = isSpeakerTurnActive(SCENE, "Pak Hendra", frame);

  // Laptop closes gently at 17:55 while Ijal prepares to leave
  const laptopClose = interpolate(frame, [45, 95], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Pak Hendra walks in right as clock hits 17:58
  const hendraEnterT = interpolate(frame, [CLOCK_1758_FRAME - 14, P1_START + 4], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const hendraVisible = frame >= CLOCK_1758_FRAME - 16;
  const hendraWalking = frame >= CLOCK_1758_FRAME - 14 && frame < P1_START + 2;
  const hendraX = interpolate(hendraEnterT, [0, 1], [-1.18, -0.18]);
  const hendraZ = interpolate(hendraEnterT, [0, 1], [0.64, 0.34]);
  const hendraRotY = interpolate(hendraEnterT, [0, 1], [0.95, 0.56]);

  // Ijal stands up smoothly from desk chair with backpack, then walks out right at 18:00
  const standT = interpolate(frame, [IJAL_STAND_START, IJAL_STAND_END], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const walkoutT = interpolate(frame, [WALKOUT_START, SCENE.durationInFrames], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const isWalkingOut = frame >= WALKOUT_START;
  const ijalSitProgress = 1 - standT;
  const ijalBaseX = interpolate(standT, [0, 1], [0.76, 0.54]);
  const ijalBaseY = interpolate(standT, [0, 1], [0.08, 0.0]);
  const ijalBaseZ = interpolate(standT, [0, 1], [0.14, 0.42]);
  const ijalBaseRotY = interpolate(standT, [0, 1], [-0.52, -0.72]);

  const ijalX = isWalkingOut ? interpolate(walkoutT, [0, 1], [0.54, 1.38]) : ijalBaseX;
  const ijalZ = isWalkingOut ? interpolate(walkoutT, [0, 1], [0.42, 0.68]) : ijalBaseZ;
  const ijalRotY = isWalkingOut ? interpolate(walkoutT, [0, 0.25, 1], [-0.72, 1.38, 1.48]) : ijalBaseRotY;
  const walkPhase = isWalkingOut ? Math.sin((frame - WALKOUT_START) * 0.24) : 0;
  const walkVel = isWalkingOut ? Math.cos((frame - WALKOUT_START) * 0.24) : 0;

  const loleLookYaw = frame >= CLOCK_1758_FRAME ? 0.36 : 0.22;

  const shot = (() => {
    if (frame < CLOCK_1758_FRAME) {
      // Beat 1 (VO 17:55): Warm sunset wide/medium shot as Ijal closes laptop and tidies desk
      return {
        fromPos: [0.35, 1.48, 3.68] as [number, number, number],
        toPos: [0.3, 1.44, 3.4] as [number, number, number],
        fromTgt: [0.22, 1.14, 0.16] as [number, number, number],
        toTgt: [0.32, 1.16, 0.16] as [number, number, number],
        s: 0,
        e: CLOCK_1758_FRAME - 1,
      };
    }
    if (frame < I1_START - 4) {
      // Beat 2: Pak Hendra enters at 17:58 dropping last-minute recap work
      return {
        fromPos: [0.22, 1.44, 3.55] as [number, number, number],
        toPos: [0.18, 1.42, 3.32] as [number, number, number],
        fromTgt: [0.2, 1.16, 0.28] as [number, number, number],
        toTgt: [0.2, 1.16, 0.28] as [number, number, number],
        s: CLOCK_1758_FRAME,
        e: I1_START - 5,
      };
    }
    if (frame < P2_START - 4) {
      // Beat 3: Close-up Ijal politely setting boundary ("Kerjaan hari ini sudah beres semua, Pak")
      return {
        fromPos: [0.24, 1.44, 2.24] as [number, number, number],
        toPos: [0.28, 1.42, 2.08] as [number, number, number],
        fromTgt: [0.54, 1.24, 0.42] as [number, number, number],
        toTgt: [0.54, 1.24, 0.42] as [number, number, number],
        s: I1_START - 4,
        e: P2_START - 5,
      };
    }
    if (frame < I2_START - 4) {
      // Beat 4: Close-up Pak Hendra gaslighting ("Baru mau resign aja udah berubah, nggak loyal")
      return {
        fromPos: [0.06, 1.46, 2.1] as [number, number, number],
        toPos: [0.02, 1.44, 1.94] as [number, number, number],
        fromTgt: [-0.18, 1.28, 0.34] as [number, number, number],
        toTgt: [-0.18, 1.28, 0.34] as [number, number, number],
        s: P2_START - 4,
        e: I2_START - 5,
      };
    }
    if (frame < WALKOUT_START) {
      // Beat 5: Close-up Ijal firm & polite ("Bukan nggak loyal, Pak... boleh diinformasikan form lemburnya?")
      return {
        fromPos: [0.24, 1.44, 2.16] as [number, number, number],
        toPos: [0.28, 1.42, 1.98] as [number, number, number],
        fromTgt: [0.54, 1.24, 0.42] as [number, number, number],
        toTgt: [0.54, 1.24, 0.42] as [number, number, number],
        s: I2_START - 4,
        e: WALKOUT_START - 1,
      };
    }
    // Beat 6 (18:00): Medium 2-Shot showing Ijal walking off cleanly while Pak Hendra fumes
    return {
      fromPos: [0.22, 1.46, 3.48] as [number, number, number],
      toPos: [0.28, 1.46, 3.65] as [number, number, number],
      fromTgt: [0.28, 1.18, 0.34] as [number, number, number],
      toTgt: [0.32, 1.18, 0.36] as [number, number, number],
      s: WALKOUT_START,
      e: SCENE.durationInFrames,
    };
  })();

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={1.04}
      camera={{ position: [0.35, 1.48, 3.68], fov: 46 }}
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
        mood="sunset_orange"
        keyPosition={[2.8, 4.8, 3.4]}
        rimPosition={[-2.0, 3.6, -2.0]}
      />
      <directionalLight position={[1.4, 3.2, 2.8]} intensity={0.42} color="#fed7aa" />

      <OfficeDeskSet
        mood="sunset_orange"
        overtimeLevel={0}
        loleChairPosition={[-1.48, 0, 0.12]}
        loleChairRotationY={Math.PI - 0.18}
        ijalChairPosition={[0.76, 0, 0.14]}
        ijalChairRotationY={-0.52}
      />

      {/* Ijal's Laptop closing cleanly at 17:55 */}
      <group position={[0.26, 0.785, 0.1]} rotation={[0, 0.42, 0]} scale={0.56}>
        <ClayLaptop3D variant="spreadsheet" glowIntensity={0.55} lidCloseProgress={laptopClose} />
      </group>

      {/* Lole watching from left cubicle */}
      <LoleCharacter3D
        position={[-1.48, 0.08, 0.12]}
        rotation={[0, Math.PI - 0.18, 0]}
        pose="sitting_coffee"
        expression="flat"
        headYaw={loleLookYaw}
      />

      {/* Pak Hendra walking in at 17:58 carrying a stack of recap papers */}
      {hendraVisible && (
        <PakHendraCharacter3D
          position={[hendraX, 0, hendraZ]}
          rotation={[0, hendraRotY, 0]}
          expression={frame >= P2_START ? "neutral" : "persuasive"}
          pose={
            hendraWalking
              ? "walking"
              : hendraTalking
                ? "pointing"
                : "hands_hips"
          }
          carryingPapers
          isTalking={hendraTalking}
          mouthPreset={hendraTalking ? "open_talk" : "neutral"}
          mouthOpen={hendraMouth}
          headPitch={isWalkingOut ? 0.06 : 0.02}
        />
      )}

      {/* Ijal standing calmly with backpack, then walking out at 18:00 */}
      <IjalCharacter3D
        position={[ijalX, ijalBaseY, ijalZ]}
        rotation={[0, ijalRotY, 0]}
        pose={
          isWalkingOut
            ? "walking"
            : standT > 0.5
              ? ijalTalking
                ? "talking"
                : "idle"
              : "sitting_idle"
        }
        sitProgress={ijalSitProgress}
        walkPhaseOverride={isWalkingOut ? walkPhase : undefined}
        walkVelocityOverride={isWalkingOut ? walkVel : undefined}
        expression={frame >= I2_START && frame < I2_START + 60 ? "curious" : "neutral"}
        isTalking={ijalTalking}
        mouthPreset={ijalTalking ? "open_talk" : "neutral"}
        mouthOpen={ijalMouth}
        carryBackpack={frame >= 180}
        showLanyard
        season2Quality
      />
    </StudioCanvas3D>
  );
};

export const Scene01PulangTengGo: React.FC = () => {
  const frame = useCurrentFrame();
  const timeText =
    frame >= WALKOUT_START
      ? "18:00"
      : frame >= CLOCK_1758_FRAME
        ? "17:58"
        : "17:55";
  const subLabel =
    frame >= WALKOUT_START
      ? "WAKTU PULANG"
      : frame >= CLOCK_1758_FRAME
        ? "LEMBUR DADAKAN?"
        : "SIAP PULANG";
  const accentColor =
    frame >= WALKOUT_START
      ? "#4ade80"
      : frame >= CLOCK_1758_FRAME
        ? "#f97316"
        : "#fbbf24";

  return (
    <AbsoluteFill style={{ backgroundColor: "#1e1b2e" }}>
      <Scene01World3D />

      <ClockHUD timeText={timeText} subLabel={subLabel} accentColor={accentColor} />

      {SCENE.audioFile ? (
        <Audio from={SCENE.voDelayFrames} src={staticFile(SCENE.audioFile)} volume={1.0} />
      ) : null}

      {/* Clock ticks at 17:55 intro, 17:58 shift, and 18:00 exit */}
      <Sequence from={6} durationInFrames={120}>
        <Audio src={staticFile("episodes/s2-ep03-seni-pulang-teng-go/sfx/sfx_clock_tick.wav")} volume={0.32} />
      </Sequence>
      <Sequence from={CLOCK_1758_FRAME} durationInFrames={36}>
        <Audio src={staticFile("episodes/s2-ep03-seni-pulang-teng-go/sfx/sfx_clock_tick.wav")} volume={0.44} />
      </Sequence>
      <Sequence from={WALKOUT_START} durationInFrames={45}>
        <Audio src={staticFile("episodes/s2-ep03-seni-pulang-teng-go/sfx/sfx_clock_tick.wav")} volume={0.46} />
      </Sequence>

      <FloatingCaptions
        captions={SCENE.captions}
        from={SCENE.voDelayFrames}
        showSpeakerLabel
        speakerColors={S2_EP03_SPEAKER_COLORS}
        emphasisWords={S2_EP03_EMPHASIS_WORDS}
        emphasisPhrases={S2_EP03_EMPHASIS_PHRASES}
        style={{ bottom: 440, left: 80, right: 140 }}
      />
    </AbsoluteFill>
  );
};
