import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  staticFile,
  Track,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FloatingCaptions } from "../../shared/components/FloatingCaptions";
import { IjalCharacter3D } from "../../shared/three/IjalCharacter3D";
import { SelfiePovCamera } from "../../shared/three/SelfiePovCamera";
import { StudioCanvas3D, ThreePointLighting3D } from "../../shared/three/StudioBase3D";
import { OfficeDeskSet } from "../../shared/three/sets/OfficeDeskSet3D";
import {
  getStoryMouthOpen,
  isStoryTalking,
  STORY_QNA_EMPHASIS_PHRASES,
  STORY_QNA_EMPHASIS_WORDS,
  STORY_QNA_TIMING,
} from "../../data/storyQna";

// Gentle audible midnight lo-fi bed (~-11 dB below -19 dBFS VO, normalized wav)
const NIGHT_LOFI_LEVEL = 0.24;
const VO_END_FRAME = STORY_QNA_TIMING.speakerTurns[0]?.endFrame ?? 402;

const StorySelfieWorld3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const ijalMouth = getStoryMouthOpen(frame);
  const talking = isStoryTalking(frame);
  const inEndSmileHold = frame > VO_END_FRAME;

  // Natural eyebrow lift when stressing open vocal peaks + gentle agreeable nod in final 30f loop hold
  const browLift = talking
    ? interpolate(ijalMouth, [0, 0.75], [0, 0.015], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;
  const endHoldNod = inEndSmileHold
    ? Math.sin(((frame - VO_END_FRAME) / 15) * Math.PI) * 0.045
    : 0;

  return (
    <StudioCanvas3D
      width={width}
      height={height}
      camera={{ position: [0.58, 1.8, 2.06], fov: 55 }}
    >
      <SelfiePovCamera
        basePosition={[0.58, 1.8, 2.06]}
        target={[1.02, 1.48, 0.12]}
        fov={55}
        swayRotAmplitude={0.012}
        swayPosAmplitude={0.015}
      />

      <ThreePointLighting3D
        mood="night_overtime"
        tenseMix={0.18}
        keyPosition={[2.0, 3.8, 2.8]}
        rimPosition={[-1.4, 3.2, -1.8]}
      />

      {/* Soft front-left phone screen glow illuminating Ijal's selfie face gently */}
      <pointLight
        position={[0.58, 1.48, 1.08]}
        intensity={0.95}
        distance={2.8}
        decay={1.2}
        color="#e0f2fe"
      />

      {/* Warm golden desk lamp close to Ijal for cozy late-night selfie warmth */}
      <pointLight
        position={[1.18, 1.48, 0.62]}
        intensity={2.4}
        distance={4.2}
        decay={1.2}
        color="#fde68a"
      />

      <OfficeDeskSet
        mood="night_overtime"
        overtimeLevel={1}
        tenseMix={0.18}
        loleChairPosition={[-0.95, 0, 0.12]}
        loleChairRotationY={Math.PI - 0.15}
        ijalChairPosition={[0.75, 0, 0.12]}
        ijalChairRotationY={-0.04}
      />

      <IjalCharacter3D
        position={[0.75, 0.08, 0.12]}
        rotation={[0, -0.04, 0]}
        expression={inEndSmileHold ? "proud" : "neutral"}
        pose="sitting_selfie_pov"
        mouthPreset={talking ? "open_talk" : "smile"}
        mouthOpen={ijalMouth}
        browLift={browLift}
        headPitch={-0.16 + endHoldNod}
        headYaw={0}
        showLanyard
      />
    </StudioCanvas3D>
  );
};

export const StoryIjalQna: React.FC = () => {
  const total = STORY_QNA_TIMING.durationInFrames;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0e1a" }}>
      <StorySelfieWorld3D />

      <Sequence from={STORY_QNA_TIMING.voDelayFrames} durationInFrames={total - STORY_QNA_TIMING.voDelayFrames}>
        <Audio
          name="VO Story Ijal Open QnA"
          src={staticFile(STORY_QNA_TIMING.audioFile)}
          volume={1.0}
        />
      </Sequence>

      <Track name="BGM Night Lo-Fi">
        <Sequence durationInFrames={total}>
          <Audio
            loop
            src={staticFile("episodes/story-ijal-qna/sfx/bgm_night_lofi.wav")}
            volume={(f) =>
              interpolate(
                f,
                [0, 10, VO_END_FRAME, VO_END_FRAME + 12, total - 12, total],
                [0, NIGHT_LOFI_LEVEL, NIGHT_LOFI_LEVEL, NIGHT_LOFI_LEVEL * 1.25, NIGHT_LOFI_LEVEL * 1.25, 0],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                },
              )
            }
          />
        </Sequence>
      </Track>

      {/* Safe Zone IG Story Subtitles positioned at y: 1380px above Reply Bar, clean without UI badge */}
      <FloatingCaptions
        captions={STORY_QNA_TIMING.captions}
        from={STORY_QNA_TIMING.voDelayFrames}
        showSpeakerLabel={false}
        highlightColor="#facc15"
        spokenColor="#f8fafc"
        emphasisWords={STORY_QNA_EMPHASIS_WORDS}
        emphasisPhrases={STORY_QNA_EMPHASIS_PHRASES}
        emphasisPhraseColor="#facc15"
        style={{
          top: 1380,
          bottom: "auto",
          left: 60,
          right: 60,
        }}
      />
    </AbsoluteFill>
  );
};
