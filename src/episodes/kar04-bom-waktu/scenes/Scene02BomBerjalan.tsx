import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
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
import {
  LoleCharacter3D,
  RakaCharacter3D,
} from "../../../shared/three/OfficeCharacters3D";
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

const SCENE = getKar04SceneTiming("s2_bom_berjalan");
const LOLE1_END = SCENE.speakerTurns[0]?.endFrame ?? 179;
const IJAL_START = SCENE.speakerTurns[1]?.startFrame ?? 193;
const IJAL_END = SCENE.speakerTurns[1]?.endFrame ?? 346;
const LOLE2_START = SCENE.speakerTurns[2]?.startFrame ?? 415;

// Raka cutaway sits squarely inside the 2.3s silent gap after Ijal finishes speaking
const RAKA_CUT_START = IJAL_END + 6;
const RAKA_CUT_END = LOLE2_START - 5;

const Scene02World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const loleMouth = getSceneMouthOpen(SCENE, "Lole", frame);
  const ijalMouth = getSceneMouthOpen(SCENE, "Ijal", frame);

  const loleTalking = isSpeakerTurnActive(SCENE, "Lole", frame);
  const ijalTalking = isSpeakerTurnActive(SCENE, "Ijal", frame);

  const inRakaCut = frame >= RAKA_CUT_START && frame < RAKA_CUT_END;
  const inLoleClose = frame >= RAKA_CUT_END;

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      camera={{ position: [0.3, 1.48, 3.05], fov: 46 }}
    >
      {!inRakaCut && !inLoleClose && (
        <CinematicCameraRig
          fromPosition={[0.28, 1.5, 3.12]}
          toPosition={[0.34, 1.46, 2.94]}
          fromTarget={[0.3, 1.18, 0.2]}
          toTarget={[0.34, 1.18, 0.18]}
          startFrame={0}
          endFrame={RAKA_CUT_START - 1}
          easing="easeOut"
        />
      )}

      {inRakaCut && (
        <CinematicCameraRig
          fromPosition={[-1.58, 1.48, 2.22]}
          toPosition={[-1.52, 1.46, 2.08]}
          fromTarget={[-1.08, 1.12, -0.22]}
          toTarget={[-1.08, 1.12, -0.22]}
          startFrame={RAKA_CUT_START}
          endFrame={RAKA_CUT_END - 1}
          easing="easeOut"
        />
      )}

      {inLoleClose && (
        <CinematicCameraRig
          fromPosition={[-0.22, 1.38, 1.82]}
          toPosition={[-0.24, 1.36, 1.66]}
          fromTarget={[-0.12, 1.22, 0.32]}
          toTarget={[-0.12, 1.22, 0.32]}
          startFrame={RAKA_CUT_END}
          endFrame={SCENE.durationInFrames}
          easing="easeOut"
        />
      )}

      <ThreePointLighting3D
        mood="office_day"
        keyPosition={[2.4, 4.8, 3.6]}
        rimPosition={[-1.4, 3.4, -2.0]}
      />
      <directionalLight position={[1.0, 3.2, 3.2]} intensity={0.38} color="#fef3c7" />

      <OfficeDeskSet
        mood="office_day"
        overtimeLevel={0}
        leftMonitorVariant="messy_neon"
        loleChairPosition={[-0.95, 0, 0.12]}
        loleChairRotationY={0.28}
        ijalChairPosition={[0.75, 0, 0.12]}
        ijalChairRotationY={-0.36}
      />

      {!inRakaCut && (
        <LoleCharacter3D
          position={[-0.12, 0, 0.34]}
          rotation={[0, inLoleClose ? -0.08 : 0.46, 0]}
          expression={inLoleClose ? "relaxed" : "serious"}
          pose="holding_coffee"
          headYaw={
            inLoleClose
              ? 0.02
              : frame < LOLE1_END
                ? 0.18
                : frame >= IJAL_START
                  ? 0.24
                  : 0.12
          }
          mouthPreset={loleTalking ? "open_talk" : inLoleClose ? "smile" : "neutral"}
          mouthOpen={loleMouth}
        />
      )}

      {inRakaCut && (
        <RakaCharacter3D
          position={[-0.95, 0.08, 0.12]}
          rotation={[0, 0.28, 0]}
          expression="friendly"
          pose="sitting_phone"
          headset
          torsoPitch={0.08}
          headYaw={-0.06}
        />
      )}

      <IjalCharacter3D
        position={[0.75, 0.08, 0.12]}
        rotation={[0, -0.36, 0]}
        expression={frame >= IJAL_START ? "proud" : "neutral"}
        pose={frame < IJAL_START ? "sitting_typing" : "sitting_idle"}
        headYaw={frame >= IJAL_START ? -0.18 : 0.08}
        mouthPreset={ijalTalking ? "open_talk" : "smile"}
        mouthOpen={ijalMouth}
        showLanyard
      />
    </StudioCanvas3D>
  );
};

export const Scene02BomBerjalan: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#dce4ef" }}>
      <Scene02World3D />
      <Part4ClockHud mainText="13:40" subLabel="KANTOR • SIANG" accentColor="#facc15" />

      <Audio
        name="VO Scene 2 Bom Berjalan"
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
