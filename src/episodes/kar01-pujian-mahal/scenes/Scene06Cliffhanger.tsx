import React from "react";
import { Audio } from "@remotion/media";
import {
  Interactive,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FloatingCaptions } from "../../../shared/components/FloatingCaptions";
import { IjalCharacter3D } from "../../../shared/three/IjalCharacter3D";
import { LoleCharacter3D } from "../../../shared/three/OfficeCharacters3D";
import {
  CinematicCameraRig,
  StudioCanvas3D,
  ThreePointLighting3D,
} from "../../../shared/three/StudioBase3D";
import { OfficeDeskSet } from "../../../shared/three/sets/OfficeDeskSet3D";
import { OfficeClockHud } from "../OfficeClockHud";
import {
  getKar01SceneTiming,
  getSceneMouthOpen,
  KAR01_SPEAKER_COLORS,
} from "../data";

const SCENE = getKar01SceneTiming("s6_cliffhanger");
// Hard cut to close-up of Ijal's shocked eyes right as Lole finishes his chilling question
const SHOCK_CUT_FRAME = 166;

const Scene06World3D: React.FC<{ readonly tenseMix: number }> = ({ tenseMix }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const loleMouth = getSceneMouthOpen(SCENE, "Lole", frame);
  const isShockCut = frame >= SHOCK_CUT_FRAME;

  // Dramatic micro-shake right when shock cut strikes
  const punchShake =
    isShockCut && frame < SHOCK_CUT_FRAME + 10
      ? Math.sin((frame - SHOCK_CUT_FRAME) * 1.9) * 0.014
      : 0;

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      camera={{ position: [0.12, 1.36, 2.52], fov: 44 }}
    >
      {isShockCut ? (
        <CinematicCameraRig
          fromPosition={[0.16 + punchShake, 1.36 + punchShake * 0.5, 1.72]}
          toPosition={[0.18, 1.36, 1.56]}
          fromTarget={[0.62, 1.2, 0.12]}
          toTarget={[0.62, 1.2, 0.12]}
          startFrame={SHOCK_CUT_FRAME}
          endFrame={SCENE.durationInFrames}
          easing="easeOut"
        />
      ) : (
        <CinematicCameraRig
          fromPosition={[0.12, 1.36, 2.55]}
          toPosition={[-0.1, 1.34, 1.96]}
          fromTarget={[0.12, 1.04, 0.1]}
          toTarget={[-0.26, 1.15, 0.14]}
          startFrame={0}
          endFrame={SHOCK_CUT_FRAME - 1}
          easing="easeInOut"
        />
      )}

      <ThreePointLighting3D
        mood="day_neutral"
        tenseMix={tenseMix}
        keyPosition={[2.4, 4.4, 3.4]}
        rimPosition={[-1.0, 3.1, -1.6]}
      />

      <OfficeDeskSet
        tenseMix={tenseMix}
        loleChairPosition={[-0.3, 0, 0.14]}
        loleChairRotationY={0.62}
        ijalChairPosition={[0.66, 0, 0.12]}
        ijalChairRotationY={-0.6}
      />

      {/* Lole leaning closer with whisper hand gesture */}
      <LoleCharacter3D
        position={[-0.3, 0.08, 0.14]}
        rotation={[0, 0.62, 0]}
        torsoPitch={0.08}
        expression="whisper"
        pose="whisper_lean"
        mouthPreset="open_talk"
        mouthOpen={loleMouth}
      />

      {/* Ijal reacting: smile fading into wide-eyed shock_o */}
      <IjalCharacter3D
        position={[0.66, 0.08, 0.12]}
        rotation={[0, -0.6, 0]}
        expression={frame >= 105 ? "shocked" : "curious"}
        pose="sitting_idle"
        mouthPreset={frame >= 105 ? "shock_o" : "neutral"}
        mouthOpen={frame >= 105 ? 0.85 : 0}
        showLanyard
      />
    </StudioCanvas3D>
  );
};

const Scene06CliffhangerInner: React.FC<{ readonly includeBoomSfx?: boolean }> = ({
  includeBoomSfx = true,
}) => {
  const frame = useCurrentFrame();

  // Smoothly drain daylight brightness into tense dark blue vignette
  const tenseMix = interpolate(frame, [0, 95], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const hudFadeOut = interpolate(frame, [0, 36], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const vignetteAlpha = interpolate(frame, [0, 110], [0.05, 0.68], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bgHex = frame > 55 ? "#162038" : "#dce6f2";

  return (
    <>
      <div style={{ position: "absolute", inset: 0, backgroundColor: bgHex }}>
        <Scene06World3D tenseMix={tenseMix} />
      </div>

      {/* Subtle darkening vignette as tension builds */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(circle at 50% 45%, rgba(0,0,0,0) 38%, rgba(3,7,18,${vignetteAlpha.toFixed(2)}) 100%)`,
          pointerEvents: "none",
          zIndex: 25,
        }}
      />

      <OfficeClockHud timeText="10:15 AM" enterFrame={0} opacity={hudFadeOut} />

      <FloatingCaptions
        name="KAR01 Scene 6 Captions"
        captions={SCENE.captions}
        from={SCENE.voDelayFrames}
        highlightColor="#38bdf8"
        spokenColor="#bae6fd"
        showSpeakerLabel
        speakerColors={KAR01_SPEAKER_COLORS}
      />

      {/* Tension low drone swells cleanly under hushed whisper */}
      <Audio
        name="S6 Low Tension Drone"
        from={0}
        src={staticFile("episodes/kar01-pujian-mahal/sfx/sfx-low-drone.wav")}
        volume={(f) =>
          interpolate(f, [0, 45, 190, 208], [0.1, 0.48, 0.55, 0.15], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        }
      />

      {/* Lole Whisper Dialogue (BGM completely stopped) */}
      <Audio
        name="S6 Lole Whisper"
        from={SCENE.voDelayFrames}
        src={staticFile(SCENE.audioFile)}
      />

      {/* Heartbeat + Boom (played locally only in standalone Scene06 preview; Video.tsx handles full tail into EndCard) */}
      {includeBoomSfx && (
        <Audio
          name="S6 Heartbeat & Cliffhanger Boom"
          from={152}
          src={staticFile("episodes/kar01-pujian-mahal/sfx/sfx-boom-heartbeat.wav")}
          volume={0.85}
        />
      )}
    </>
  );
};

export const Scene06Cliffhanger = Interactive.create({
  Component: Scene06CliffhangerInner,
  layout: "absolute-fill",
  schema: {
    includeBoomSfx: {
      type: "boolean",
      default: true,
      description: "Play boom SFX locally vs global Video track tail",
    },
  },
});
