import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  Sequence,
  staticFile,
  Track,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FloatingCaptions } from "../../shared/components/FloatingCaptions";
import { type ArmJointConfig } from "../../shared/three/ClayCharacterPrimitives";
import { IjalCharacter3D, type IjalExpression } from "../../shared/three/IjalCharacter3D";
import { SelfiePovCamera } from "../../shared/three/SelfiePovCamera";
import { StudioCanvas3D, ThreePointLighting3D } from "../../shared/three/StudioBase3D";
import { OfficeDeskSet } from "../../shared/three/sets/OfficeDeskSet3D";
import {
  getStoryWeekendBeat,
  getStoryWeekendMouthOpen,
  getStoryWeekendWordStartFrame,
  isStoryWeekendTalking,
  S2_STORY_CURHAT_AUDIO_MANIFEST,
  S2_STORY_CURHAT_EMPHASIS_PHRASES,
  S2_STORY_CURHAT_EMPHASIS_WORDS,
  S2_STORY_CURHAT_TIMING,
  S2_STORY_CURHAT_TOTAL_FRAMES,
} from "./data";
import { StoryWeekendOverlays } from "./StoryWeekendOverlays";

const B1 = getStoryWeekendBeat("beat1_hook");
const B2 = getStoryWeekendBeat("beat2_ide_weekend");
const B3 = getStoryWeekendBeat("beat3_dm_anonim");
const B4 = getStoryWeekendBeat("beat4_penutup_cta");

const KOMEN_POP_FRAME = getStoryWeekendWordStartFrame("kolom", B1.startFrame + 40);
const DISAMARKAN_FRAME = getStoryWeekendWordStartFrame("disamarkan", B3.endFrame - 18);
const VO_END_FRAME = B4.endFrame;

const BGM_BASE_VOLUME = 0.22;
const BGM_HOLD_VOLUME = 0.3;

const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

const lerpArm = (a: ArmJointConfig, b: ArmJointConfig, t: number): ArmJointConfig => ({
  shoulder: [
    lerp(a.shoulder[0], b.shoulder[0], t),
    lerp(a.shoulder[1], b.shoulder[1], t),
    lerp(a.shoulder[2], b.shoulder[2], t),
  ],
  elbowPitch: lerp(a.elbowPitch, b.elbowPitch, t),
});

const StoryCurhatWorld3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const ijalMouth = getStoryWeekendMouthOpen(frame);
  const talking = isStoryWeekendTalking(frame);

  const pushInMix = interpolate(frame, [B2.startFrame - 4, B2.startFrame + 22], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pullBackMix = interpolate(frame, [B3.startFrame - 4, B3.startFrame + 24], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Upper-middle third framing: camZ ~3.05 puts hair tuft at ~460px (below headline hook) and leaves bottom ~580px+ clear
  const camZ = 3.05 - pushInMix * 0.15 + pullBackMix * 0.2;
  const camY = 1.32 - pushInMix * 0.015 + pullBackMix * 0.025;
  const camX = 0.72 - pushInMix * 0.01 + pullBackMix * 0.015;

  // Expressive weekend story poses across Beats 1–4
  const b2Mix = interpolate(frame, [B2.startFrame - 2, B2.startFrame + 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const b3Mix = interpolate(frame, [B3.startFrame - 2, B3.startFrame + 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const b4Mix = interpolate(frame, [B4.startFrame - 4, B4.startFrame + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const talkWave = Math.sin(frame * 0.22) * (0.35 + ijalMouth * 0.65);

  // Right arm (with built-in coffee cup via holding_mug pose): holds cup up casually in Beat 1, relaxes gracefully in Beats 2–4
  const mugUpPose: ArmJointConfig = { shoulder: [-0.62, 0.14, 0.08], elbowPitch: -1.06 };
  const mugRelaxPose: ArmJointConfig = { shoulder: [-0.46, 0.08, 0.1], elbowPitch: -0.78 };
  const rightArm = lerpArm(mugUpPose, mugRelaxPose, b2Mix);

  // Left arm: relaxed in Beat 1 -> conversational gestures in Beats 2 & 3 -> gentle DM point-down in Beat 4/hold
  const leftBeat1: ArmJointConfig = { shoulder: [-0.42, 0.05, -0.1], elbowPitch: -0.58 };
  const leftBeat2: ArmJointConfig = {
    shoulder: [-0.64 - ijalMouth * 0.14, -0.1, -0.2 - talkWave * 0.06],
    elbowPitch: -0.92 + talkWave * 0.08,
  };
  const leftBeat3: ArmJointConfig = {
    shoulder: [-0.68 - ijalMouth * 0.12, -0.16, -0.26],
    elbowPitch: -0.82 - talkWave * 0.08,
  };
  const pointTap = Math.sin(frame * 0.28) * 0.045;
  const leftBeat4: ArmJointConfig = {
    shoulder: [-0.74, 0.08, -0.16],
    elbowPitch: -0.2 + pointTap,
  };

  let leftArm = leftBeat1;
  if (b2Mix > 0) {
    leftArm = lerpArm(leftArm, leftBeat2, b2Mix);
  }
  if (b3Mix > 0) {
    leftArm = lerpArm(leftArm, leftBeat3, b3Mix);
  }
  if (b4Mix > 0) {
    leftArm = lerpArm(leftArm, leftBeat4, b4Mix);
  }

  let expression: IjalExpression = "proud";
  if (frame >= B2.startFrame && frame < B3.startFrame) {
    expression = "aha";
  } else if (frame >= B3.startFrame && frame < DISAMARKAN_FRAME - 15) {
    expression = "curious";
  } else if (frame >= DISAMARKAN_FRAME - 15) {
    expression = "proud";
  }

  const endHoldNod =
    frame >= B4.startFrame + 6
      ? Math.sin(((frame - (B4.startFrame + 6)) / 14) * Math.PI) * 0.045 * (frame > VO_END_FRAME ? 1 : 0.45)
      : 0;
  const browLift = talking
    ? interpolate(ijalMouth, [0, 0.8], [0, 0.014], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      cinematicToneMapping
      toneMappingExposure={1.08}
      camera={{ position: [0.72, 1.32, 3.05], fov: 52 }}
    >
      <SelfiePovCamera
        basePosition={[camX, camY, camZ]}
        target={[0.75, 0.94, 0.12]}
        fov={52}
        swayRotAmplitude={0.007}
        swayPosAmplitude={0.009}
        seed={23}
      />

      <ThreePointLighting3D
        mood="sunset_orange"
        keyPosition={[2.4, 3.8, 2.8]}
        rimPosition={[-1.4, 3.2, -1.8]}
      />

      {/* Cozy late-afternoon pre-weekend golden sunlight streaming from window side */}
      <pointLight position={[1.55, 1.85, 0.95]} intensity={2.1} distance={4.8} decay={1.2} color="#fde68a" />
      <pointLight position={[0.45, 1.48, 1.35]} intensity={0.95} distance={3.2} decay={1.2} color="#fff7ed" />

      <OfficeDeskSet
        mood="sunset_orange"
        overtimeLevel={0}
        loleChairPosition={[-0.95, 0, 0.12]}
        loleChairRotationY={Math.PI - 0.15}
        ijalChairPosition={[0.75, 0, 0.12]}
        ijalChairRotationY={-0.04}
      />

      <IjalCharacter3D
        position={[0.75, 0.08, 0.12]}
        rotation={[0, -0.06, 0]}
        sitProgress={1}
        pose="holding_mug"
        expression={expression}
        mouthPreset={talking ? "open_talk" : "smile"}
        mouthOpen={ijalMouth}
        browLift={browLift}
        headPitch={-0.06 + endHoldNod}
        headYaw={frame < B2.startFrame ? 0.04 : 0.0}
        eyeGaze={[0, 0.1]}
        rightArmOverride={rightArm}
        leftArmOverride={leftArm}
        showLanyard
        season2Quality
      />
    </StudioCanvas3D>
  );
};

export const StoryCurhatWeekend: React.FC = () => {
  const total = S2_STORY_CURHAT_TOTAL_FRAMES;
  const scene = S2_STORY_CURHAT_TIMING;

  // Tag captions per beatId so FloatingCaptions never merges the end of one beat with the start of the next
  const beatSegmentedCaptions = React.useMemo(
    () =>
      scene.captions.map((c) => {
        const midMs = (c.startMs + c.endMs) / 2;
        const beat =
          scene.beatTurns.find((b) => midMs >= b.startMs - 40 && midMs <= b.endMs + 40)?.beatId ??
          "Ijal";
        return { ...c, speaker: beat };
      }),
    [scene],
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#141824", overflow: "hidden" }}>
      <StoryCurhatWorld3D />

      {/* IG Story Safe-Zone 2D Overlays (Top badge, Headline hook, Comment cards, Privacy badge, Bottom CTA) */}
      <StoryWeekendOverlays
        komenPopFrame={KOMEN_POP_FRAME}
        beat2StartFrame={B2.startFrame}
        beat2EndFrame={B2.endFrame}
        disamarkanFrame={DISAMARKAN_FRAME}
        beat4StartFrame={B4.startFrame}
      />

      {/* Voiceover Track (Gemini TTS) */}
      <Sequence from={scene.voDelayFrames} durationInFrames={total - scene.voDelayFrames}>
        <Audio name="VO Story Curhat Weekend" src={staticFile(scene.audioFile)} volume={1.0} />
      </Sequence>

      {/* Relaxed Pre-Weekend Chill Office BGM */}
      <Track name="BGM Office Chill Weekend">
        <Sequence durationInFrames={total}>
          <Audio
            loop
            src={staticFile(S2_STORY_CURHAT_AUDIO_MANIFEST.bgm)}
            volume={(f) =>
              interpolate(
                f,
                [0, 12, VO_END_FRAME, VO_END_FRAME + 12, total - 12, total],
                [0, BGM_BASE_VOLUME, BGM_BASE_VOLUME, BGM_HOLD_VOLUME, BGM_HOLD_VOLUME, 0],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
              )
            }
          />
        </Sequence>
      </Track>

      {/* Subtle UI Pop SFX for 2 Comment Bubbles & Privacy Badge */}
      <Sequence from={KOMEN_POP_FRAME} durationInFrames={14}>
        <Audio name="SFX Comment Card 1 Pop" src={staticFile(S2_STORY_CURHAT_AUDIO_MANIFEST.commentPopSfx)} volume={0.42} />
      </Sequence>
      <Sequence from={KOMEN_POP_FRAME + 16} durationInFrames={14}>
        <Audio name="SFX Comment Card 2 Pop" src={staticFile(S2_STORY_CURHAT_AUDIO_MANIFEST.commentPopSfx)} volume={0.42} />
      </Sequence>
      <Sequence from={DISAMARKAN_FRAME} durationInFrames={16}>
        <Audio name="SFX Privacy Badge Pop" src={staticFile(S2_STORY_CURHAT_AUDIO_MANIFEST.privacyPopSfx)} volume={0.45} />
      </Sequence>

      {/* Safe-Zone IG Story Subtitles below Ijal chin/chest (~548px+ above bottom DM bar & Question Sticker) */}
      <FloatingCaptions
        captions={beatSegmentedCaptions}
        from={scene.voDelayFrames}
        showSpeakerLabel={false}
        highlightColor="#facc15"
        spokenColor="#f8fafc"
        emphasisWords={S2_STORY_CURHAT_EMPHASIS_WORDS}
        emphasisPhrases={S2_STORY_CURHAT_EMPHASIS_PHRASES}
        emphasisPhraseColor="#facc15"
        style={{
          top: "auto",
          bottom: 580,
          left: 58,
          right: 58,
        }}
      />
    </AbsoluteFill>
  );
};
