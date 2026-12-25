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
import { ExcelErrorOverlay } from "../../../shared/components/Season2Overlays";
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import { RakaCharacter3D } from "../../../shared/three/OfficeCharacters3D";
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import { ClayLaptop3D } from "../../../shared/three/sets/MeetingRoomSet3D";
import { OfficeDeskSet } from "../../../shared/three/sets/OfficeDeskSet3D";
import {
  getS2Ep02SceneTiming,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  S2_EP02_EMPHASIS_PHRASES,
  S2_EP02_EMPHASIS_WORDS,
  S2_EP02_SPEAKER_COLORS,
} from "../data";

const SCENE = getS2Ep02SceneTiming("s1_meja_kerja_vlookup");
const R1_START = SCENE.speakerTurns[0]?.startFrame ?? 16;
const I2_START = SCENE.speakerTurns[3]?.startFrame ?? 200;
const R3_START = SCENE.speakerTurns[4]?.startFrame ?? 240;
const I3_START = SCENE.speakerTurns[5]?.startFrame ?? 290;
const R4_START = SCENE.speakerTurns[6]?.startFrame ?? 420;
const R5_START = SCENE.speakerTurns[8]?.startFrame ?? 650;
const I5_START = SCENE.speakerTurns[9]?.startFrame ?? 760;
const R6_START = SCENE.speakerTurns[10]?.startFrame ?? 900;

const Scene01World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const rakaMouth = getSceneMouthOpen(SCENE, "Raka", frame);
  const ijalMouth = getSceneMouthOpen(SCENE, "Ijal", frame);
  const rakaTalking = isSpeakerTurnActive(SCENE, "Raka", frame);
  const ijalTalking = isSpeakerTurnActive(SCENE, "Ijal", frame);

  const shot = (() => {
    if (frame < I2_START - 2) {
      // Medium 2-Shot: Raka leaning beside Ijal's desk with laptop
      return {
        fromPos: [0.28, 1.42, 3.58] as [number, number, number],
        toPos: [0.26, 1.4, 3.38] as [number, number, number],
        fromTgt: [0.28, 1.15, 0.16] as [number, number, number],
        toTgt: [0.28, 1.15, 0.16] as [number, number, number],
        s: 0,
        e: Math.max(1, I2_START - 3),
      };
    }
    if (frame < I3_START - 2) {
      // Close-up Raka ("Makanya gua nanya.")
      return {
        fromPos: [0.06, 1.4, 1.98] as [number, number, number],
        toPos: [0.02, 1.38, 1.84] as [number, number, number],
        fromTgt: [-0.16, 1.24, 0.24] as [number, number, number],
        toTgt: [-0.16, 1.24, 0.24] as [number, number, number],
        s: I2_START - 2,
        e: Math.max(I2_START, I3_START - 3),
      };
    }
    if (frame < R4_START - 2) {
      // Close-up Ijal explaining VLOOKUP
      return {
        fromPos: [0.48, 1.36, 1.96] as [number, number, number],
        toPos: [0.52, 1.34, 1.82] as [number, number, number],
        fromTgt: [0.74, 1.18, 0.14] as [number, number, number],
        toTgt: [0.74, 1.18, 0.14] as [number, number, number],
        s: I3_START - 2,
        e: Math.max(I3_START, R4_START - 3),
      };
    }
    if (frame < I5_START - 2) {
      // Medium 2-shot back & forth
      return {
        fromPos: [0.26, 1.4, 3.44] as [number, number, number],
        toPos: [0.24, 1.38, 3.24] as [number, number, number],
        fromTgt: [0.28, 1.16, 0.16] as [number, number, number],
        toTgt: [0.28, 1.16, 0.16] as [number, number, number],
        s: R4_START - 2,
        e: Math.max(R4_START, I5_START - 3),
      };
    }
    if (frame < R6_START - 2) {
      // Punchline Close-up Ijal ("Jadi selama ini yang ngerjain gua, yang presentasi lu?")
      return {
        fromPos: [0.46, 1.35, 1.92] as [number, number, number],
        toPos: [0.5, 1.34, 1.78] as [number, number, number],
        fromTgt: [0.74, 1.18, 0.14] as [number, number, number],
        toTgt: [0.74, 1.18, 0.14] as [number, number, number],
        s: I5_START - 2,
        e: Math.max(I5_START, R6_START - 3),
      };
    }
    // Closing Reaction Raka ("Ya jangan dibahas lah, Jal.")
    return {
      fromPos: [0.1, 1.39, 2.02] as [number, number, number],
      toPos: [0.06, 1.38, 1.88] as [number, number, number],
      fromTgt: [-0.14, 1.22, 0.22] as [number, number, number],
      toTgt: [-0.14, 1.22, 0.22] as [number, number, number],
      s: R6_START - 2,
      e: Math.max(R6_START, SCENE.durationInFrames),
    };
  })();

  const rakaAwkward = frame >= R5_START;

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={1.06}
      camera={{ position: [0.28, 1.42, 3.58], fov: 46 }}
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
        mood="office_day"
        keyPosition={[2.6, 5.0, 3.6]}
        rimPosition={[-1.8, 3.6, -2.0]}
      />
      <directionalLight position={[1.4, 3.4, 3.0]} intensity={0.45} color="#fff7ed" />

      <OfficeDeskSet
        mood="office_day"
        overtimeLevel={0}
        loleChairPosition={[-1.48, 0, 0.12]}
        loleChairRotationY={Math.PI - 0.18}
        ijalChairPosition={[0.76, 0, 0.14]}
        ijalChairRotationY={-0.52}
      />

      {/* Raka's Open Laptop on Edge of Ijal's Desk */}
      <group position={[0.26, 0.785, 0.1]} rotation={[0, 0.42, 0]} scale={0.56}>
        <ClayLaptop3D variant="spreadsheet" glowIntensity={0.65} />
      </group>

      {/* Raka Standing Beside Desk */}
      <RakaCharacter3D
        position={[-0.18, 0, 0.24]}
        rotation={[0, 0.54, 0]}
        pose={rakaTalking ? "talking" : "leaning_desk"}
        expression={rakaAwkward ? "neutral" : "polite"}
        isTalking={rakaTalking}
        mouthPreset={rakaTalking ? "open_talk" : "neutral"}
        mouthOpen={rakaMouth}
        headPitch={rakaAwkward ? 0.12 : 0.04}
        headYaw={rakaAwkward ? -0.1 : 0.06}
      />

      {/* Ijal Seated Calmly Explaining VLOOKUP */}
      <IjalCharacter3D
        position={[0.76, 0.08, 0.14]}
        rotation={[0, -0.52, 0]}
        pose={frame >= I3_START && frame < R4_START ? "sitting_typing" : "sitting_idle"}
        expression={
          frame >= I5_START
            ? "curious"
            : frame >= I3_START && frame < R4_START
              ? "aha"
              : frame >= I2_START && frame < R3_START
                ? "curious"
                : "neutral"
        }
        isTalking={ijalTalking}
        mouthPreset={ijalTalking ? "open_talk" : "neutral"}
        mouthOpen={ijalMouth}
        browLift={frame >= I5_START || (frame >= R1_START && frame < I2_START) ? 0.012 : 0.004}
        eyeGaze={[-0.3, 0.04]}
        showLanyard
        season2Quality
      />
    </StudioCanvas3D>
  );
};

export const Scene01MejaKerjaVlookup: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#e2e8f0" }}>
      <Scene01World3D />

      {SCENE.audioFile ? (
        <Audio from={SCENE.voDelayFrames} src={staticFile(SCENE.audioFile)} volume={1.0} />
      ) : null}

      <Sequence from={Math.max(1, R1_START - 4)} durationInFrames={24}>
        <Audio src={staticFile("episodes/s2-ep02-cuti-rasa-kerja/sfx/sfx_error_beep.wav")} volume={0.48} />
      </Sequence>

      <ExcelErrorOverlay
        mode="vlookup"
        enterFrame={Math.max(1, R1_START - 6)}
        exitFrame={Math.max(R1_START + 60, R4_START - 6)}
      />

      <FloatingCaptions
        captions={SCENE.captions}
        from={SCENE.voDelayFrames}
        showSpeakerLabel
        speakerColors={S2_EP02_SPEAKER_COLORS}
        emphasisWords={S2_EP02_EMPHASIS_WORDS}
        emphasisPhrases={S2_EP02_EMPHASIS_PHRASES}
        style={{ bottom: 440, left: 80, right: 140 }}
      />
    </AbsoluteFill>
  );
};
