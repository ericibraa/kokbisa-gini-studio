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
import { CinematicCameraRig, StudioCanvas3D, ThreePointLighting3D } from "../../../shared/three/StudioBase3D";
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import { PakHendraCharacter3D, RakaCharacter3D } from "../../../shared/three/OfficeCharacters3D";
import { OfficeDeskSet } from "../../../shared/three/sets/OfficeDeskSet3D";
import { Part2ClockHud } from "../Part2Overlays";
import {
  getKar02SceneTiming,
  getPhraseStartFrame,
  getSceneMouthOpen,
  isSpeakerTurnActive,
  KAR02_EMPHASIS_PHRASES,
  KAR02_EMPHASIS_WORDS,
  KAR02_SPEAKER_COLORS,
} from "../data";

const SCENE = getKar02SceneTiming("s5_raka");
export const S5_SENIOR_CUT_FRAME = getPhraseStartFrame(SCENE, "senior") ?? 130;

const Scene05World3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const hendraMouth = getSceneMouthOpen(SCENE, "Pak Hendra", frame);
  const hendraTalking = isSpeakerTurnActive(SCENE, "Pak Hendra", frame);

  const isFreezeCut = frame >= S5_SENIOR_CUT_FRAME;
  const punchShake =
    isFreezeCut && frame < S5_SENIOR_CUT_FRAME + 9
      ? Math.sin((frame - S5_SENIOR_CUT_FRAME) * 2.1) * 0.012
      : 0;

  const freezeTenseMix = isFreezeCut
    ? interpolate(frame, [S5_SENIOR_CUT_FRAME, S5_SENIOR_CUT_FRAME + 14], [0.1, 0.55], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      camera={{ position: [0.0, 1.54, 5.45], fov: 48 }}
    >
      {!isFreezeCut ? (
        <CinematicCameraRig
          fromPosition={[0.0, 1.54, 5.45]}
          toPosition={[0.0, 1.52, 5.15]}
          fromTarget={[0.0, 1.14, 0.16]}
          toTarget={[0.0, 1.14, 0.16]}
          startFrame={0}
          endFrame={S5_SENIOR_CUT_FRAME - 1}
          easing="easeInOut"
        />
      ) : (
        <CinematicCameraRig
          fromPosition={[0.24 + punchShake, 1.34 + punchShake * 0.5, 2.15]}
          toPosition={[0.30, 1.33, 1.98]}
          fromTarget={[0.74, 1.12, 0.14]}
          toTarget={[0.74, 1.14, 0.14]}
          startFrame={S5_SENIOR_CUT_FRAME}
          endFrame={SCENE.durationInFrames}
          easing="easeOut"
        />
      )}

      <ThreePointLighting3D
        mood="morning_bright"
        tenseMix={freezeTenseMix}
        keyPosition={[2.5, 5.0, 3.6]}
        rimPosition={[-1.4, 3.4, -2.0]}
      />

      <OfficeDeskSet
        mood="morning_bright"
        overtimeLevel={0}
        tenseMix={freezeTenseMix}
        loleChairPosition={[-1.45, 0, 0.12]}
        loleChairRotationY={Math.PI - 0.15}
        ijalChairPosition={[0.76, 0, 0.14]}
        ijalChairRotationY={-0.52}
      />

      {/* Pak Hendra introducing Raka warmly & clapping at morning briefing */}
      <PakHendraCharacter3D
        position={[-0.78, 0, 0.18]}
        rotation={[0, 0.30, 0]}
        expression="warm_smile"
        pose={frame < 50 ? "clapping_intro" : "persuasive"}
        mouthPreset={hendraTalking ? "open_talk" : "smile"}
        mouthOpen={hendraMouth}
      />

      {/* Raka standing politely with sky-blue shirt and ID lanyard */}
      <RakaCharacter3D
        position={[-0.04, 0, 0.12]}
        rotation={[0, -0.08, 0]}
        expression="friendly"
        pose={frame >= 48 && frame < 155 ? "wave" : "idle"}
      />

      {/* Ijal freezes mid-sip holding his paper coffee cup on "Senior Lead baru" */}
      <IjalCharacter3D
        position={[0.76, 0.08, 0.14]}
        rotation={[0, -0.52, 0]}
        expression={isFreezeCut ? "shocked" : "proud"}
        pose={isFreezeCut ? "holding_coffee_freeze" : "holding_mug"}
        mouthPreset={isFreezeCut ? "shock_o" : "smile"}
        mouthOpen={isFreezeCut ? 0.44 : 0}
        tiredEyes={false}
        showLanyard
      />
    </StudioCanvas3D>
  );
};

export const Scene05Raka: React.FC = () => {
  const frame = useCurrentFrame();
  const isFreezeCut = frame >= S5_SENIOR_CUT_FRAME;

  const vignetteOpacity = isFreezeCut
    ? interpolate(frame, [S5_SENIOR_CUT_FRAME, S5_SENIOR_CUT_FRAME + 16], [0, 0.5], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#e2e8f0" }}>
      <Scene05World3D />

      {/* Subtle psychological vignette closing in on frozen Ijal */}
      {vignetteOpacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 54% 46%, rgba(15,23,42,0) 30%, rgba(15,23,42,0.82) 100%)",
            opacity: vignetteOpacity,
            pointerEvents: "none",
          }}
        />
      )}

      {!isFreezeCut && (
        <Part2ClockHud mainText="09:05" subLabel="BRIEFING PAGI" accentColor="#38bdf8" />
      )}

      <Sequence from={4} durationInFrames={85}>
        <Audio
          name="SFX Applause Intro"
          src={staticFile("episodes/kar01-pujian-mahal/sfx/sfx-applause.wav")}
          volume={(f) =>
            interpolate(f, [0, 8, 52, 84], [0.1, 0.36, 0.25, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      </Sequence>

      <Audio
        name="VO Scene 5 Raka"
        from={SCENE.voDelayFrames}
        src={staticFile(SCENE.audioFile)}
        volume={1.0}
      />

      <FloatingCaptions
        captions={SCENE.captions}
        from={SCENE.voDelayFrames}
        showSpeakerLabel
        hiddenSpeakers={["Narator"]}
        speakerColors={KAR02_SPEAKER_COLORS}
        highlightColor="#a78bfa"
        spokenColor="#f8fafc"
        emphasisWords={KAR02_EMPHASIS_WORDS}
        emphasisPhrases={KAR02_EMPHASIS_PHRASES}
        emphasisPhraseColor="#fbbf24"
      />
    </AbsoluteFill>
  );
};
