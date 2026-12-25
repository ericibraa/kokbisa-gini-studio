import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FloatingCaptions } from "../../../shared/components/FloatingCaptions";
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import { PakHendraCharacter3D } from "../../../shared/three/OfficeCharacters3D";
import { OfficeDeskSet } from "../../../shared/three/sets/OfficeDeskSet3D";
import { Part4ClockHud } from "../Part4Overlays";
import {
  getKar04SceneTiming,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  KAR04_EMPHASIS_PHRASES,
  KAR04_EMPHASIS_WORDS,
  KAR04_SPEAKER_COLORS,
} from "../data";

const SCENE = getKar04SceneTiming("s4_panik_lembur");
const HENDRA_START = SCENE.speakerTurns[0]?.startFrame ?? 22;
const HENDRA_END = SCENE.speakerTurns[0]?.endFrame ?? 346;
const IJAL_START = SCENE.speakerTurns[1]?.startFrame ?? 361;
const IJAL_END = SCENE.speakerTurns[1]?.endFrame ?? 571;

const Scene04World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const hendraMouth = getSceneMouthOpen(SCENE, "Pak Hendra", frame);
  const ijalMouth = getSceneMouthOpen(SCENE, "Ijal", frame);

  const hendraTalking = isSpeakerTurnActive(SCENE, "Pak Hendra", frame);
  const ijalTalking = isSpeakerTurnActive(SCENE, "Ijal", frame);

  const walkT = interpolate(frame, [0, HENDRA_START + 14], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const hendraX = interpolate(walkT, [0, 1], [-1.58, -0.34]);
  const hendraZ = interpolate(walkT, [0, 1], [0.58, 0.44]);

  const inHendraBeg = frame < IJAL_START - 6;
  const inIjalRefuse = frame >= IJAL_START - 6 && frame < IJAL_END + 6;
  const inHendraShock = frame >= IJAL_END + 6;

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      camera={{ position: [0.22, 1.5, 3.08], fov: 46 }}
    >
      {inHendraBeg && (
        <CinematicCameraRig
          fromPosition={[0.18, 1.5, 3.18]}
          toPosition={[0.12, 1.48, 2.86]}
          fromTarget={[0.18, 1.18, 0.24]}
          toTarget={[0.18, 1.18, 0.24]}
          startFrame={0}
          endFrame={IJAL_START - 7}
          easing="easeOut"
        />
      )}

      {inIjalRefuse && (
        <CinematicCameraRig
          fromPosition={[0.28, 1.38, 2.02]}
          toPosition={[0.32, 1.36, 1.84]}
          fromTarget={[0.75, 1.2, 0.12]}
          toTarget={[0.75, 1.2, 0.12]}
          startFrame={IJAL_START - 6}
          endFrame={IJAL_END + 5}
          easing="easeOut"
        />
      )}

      {inHendraShock && (
        <CinematicCameraRig
          fromPosition={[-0.44, 1.44, 2.16]}
          toPosition={[-0.42, 1.42, 1.98]}
          fromTarget={[-0.34, 1.24, 0.44]}
          toTarget={[-0.34, 1.24, 0.44]}
          startFrame={IJAL_END + 6}
          endFrame={SCENE.durationInFrames}
          easing="easeOut"
        />
      )}

      <ThreePointLighting3D
        mood="office_day"
        keyPosition={[2.5, 4.4, 3.6]}
        rimPosition={[-1.4, 3.4, -2.0]}
      />
      {/* Late afternoon golden light at 16:55 */}
      <directionalLight position={[2.2, 2.6, 2.4]} intensity={0.48} color="#fde68a" />

      <OfficeDeskSet
        mood="office_day"
        overtimeLevel={0}
        loleChairPosition={[-1.25, 0, 0.12]}
        loleChairRotationY={Math.PI - 0.15}
        ijalChairPosition={[0.75, 0, 0.12]}
        ijalChairRotationY={-0.36}
      />

      <PakHendraCharacter3D
        position={[hendraX, 0, hendraZ]}
        rotation={[0, inHendraShock ? 0.12 : 0.72, 0]}
        expression={inHendraShock ? "shocked" : "persuasive"}
        pose={
          frame < HENDRA_START + 14
            ? "walking"
            : frame > HENDRA_START + Math.floor((HENDRA_END - HENDRA_START) * 0.55) &&
                frame < IJAL_START
              ? "pointing"
              : inHendraShock
                ? "idle"
                : "persuasive"
        }
        torsoPitch={inHendraBeg && frame >= HENDRA_START + 14 ? 0.1 : 0}
        sweating
        mouthPreset={hendraTalking ? "open_talk" : inHendraShock ? "shock_o" : "neutral"}
        mouthOpen={hendraMouth}
      />

      <IjalCharacter3D
        position={[0.75, 0.08, 0.12]}
        rotation={[0, -0.36, 0]}
        expression="neutral"
        pose={frame < HENDRA_END - 24 ? "sitting_typing" : "sitting_idle"}
        headYaw={inIjalRefuse ? -0.22 : 0.12}
        mouthPreset={ijalTalking ? "open_talk" : "neutral"}
        mouthOpen={ijalMouth}
        showLanyard
      />
    </StudioCanvas3D>
  );
};

export const Scene04PanikLembur: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#dce4ef" }}>
      <Scene04World3D />
      <Part4ClockHud mainText="16:55" subLabel="MENIT PULANG" accentColor="#f59e0b" />

      <Audio
        name="VO Scene 4 Panik Lembur"
        from={SCENE.voDelayFrames}
        src={staticFile(SCENE.audioFile)}
        volume={1.0}
      />

      <FloatingCaptions
        captions={SCENE.captions}
        from={SCENE.voDelayFrames}
        showSpeakerLabel
        hiddenSpeakers={["Narator"]}
        speakerColors={KAR04_SPEAKER_COLORS}
        highlightColor="#facc15"
        spokenColor="#f8fafc"
        emphasisWords={KAR04_EMPHASIS_WORDS}
        emphasisPhrases={KAR04_EMPHASIS_PHRASES}
        emphasisPhraseColor="#facc15"
      />
    </AbsoluteFill>
  );
};
