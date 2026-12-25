import React from "react";
import { Audio, Video } from "@remotion/media";
import {
  AbsoluteFill,
  type CalculateMetadataFunction,
  Easing,
  interpolate,
  Sequence,
  staticFile,
  Track,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FloatingCaptions } from "../../shared/components/FloatingCaptions";
import { monoFont } from "../../shared/lib/fonts";
import { IjalCharacter3D, type SelfieGestureKind } from "../../shared/three/IjalCharacter3D";
import { SelfiePovCamera } from "../../shared/three/SelfiePovCamera";
import { StudioCanvas3D, ThreePointLighting3D } from "../../shared/three/StudioBase3D";
import { OfficeExteriorStreetSet } from "../../shared/three/sets/OfficeExteriorStreetSet3D";
import {
  getPromoMouthOpen,
  getPromoYTSceneTiming,
  getPromoYTTotalFrames,
  isPromoTalking,
  PROMO_CLIP_DEFAULTS,
  PROMO_YT_EMPHASIS_PHRASES,
  PROMO_YT_EMPHASIS_WORDS,
  PROMO_YT_FPS,
  type PromoYTFullStoryProps,
  type PromoYTSceneTiming,
} from "./data";

const S1 = getPromoYTSceneTiming("s1_selfie_open");
const S3 = getPromoYTSceneTiming("s3_selfie_close");

/**
 * Menghitung level BGM santai dengan auto-ducking mengikuti suara Ijal di Segmen 1 & Segmen 3.
 */
function getAutoDuckedBgmVolume(
  scene: PromoYTSceneTiming,
  localFrame: number,
  sceneDuration: number,
  idleVol = 0.24,
  duckedVol = 0.08,
): number {
  const edgeFade = interpolate(
    localFrame,
    [0, 10, Math.max(11, sceneDuration - 8), sceneDuration],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Smooth multi-frame lookahead around active speech turns & RMS mouth peaks
  let speechWeight = isPromoTalking(scene, localFrame) ? 0.85 : 0;
  for (let d = -4; d <= 4; d++) {
    const sample = getPromoMouthOpen(scene, localFrame + d);
    speechWeight = Math.max(speechWeight, Math.min(1, sample * 1.4));
  }

  const base = interpolate(speechWeight, [0, 1], [idleVol, duckedVol], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return base * edgeFade;
}

const PromoSelfieScene: React.FC<{
  readonly segment: "open" | "close";
}> = ({ segment }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const scene = segment === "open" ? S1 : S3;
  const mouthOpen = getPromoMouthOpen(scene, frame);
  const talking = isPromoTalking(scene, frame);

  // Resolve right-arm & face choreography per segment while left arm keeps holding selfie camera
  let selfieGesture: SelfieGestureKind = "idle";
  let selfieGestureMix = 0;
  let eyeGaze: readonly [number, number] = [0, 0.04];
  let headPitch = -0.05;
  let expression: "neutral" | "proud" | "aha" = "neutral";
  let mouthPreset: "neutral" | "smile" | "open_talk" = talking ? "open_talk" : "neutral";

  if (segment === "open") {
    // Segmen 1 (slower pacing, starts straight into "Info aja nih..."): light opening wave f 2..48, proud hint f 252+
    if (frame <= 48) {
      selfieGesture = "wave";
      const inT = interpolate(frame, [2, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      const outT = interpolate(frame, [36, 48], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      selfieGestureMix = Math.min(inT, outT);
    }
    if (frame >= 252) {
      expression = "proud";
      if (!talking) mouthPreset = "smile";
    }
  } else {
    // Segmen 3: point lightly toward bottom-center Link Sticker ("klik link di bawah", f 20..82), then friendly nod + wave on "Dadah." (f 252..end)
    if (frame >= 20 && frame <= 82) {
      selfieGesture = "point_down";
      const inT = interpolate(frame, [20, 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      const outT = interpolate(frame, [66, 82], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      selfieGestureMix = Math.min(inT, outT);
      const glanceT = Math.min(inT, outT);
      eyeGaze = [0, 0.04 - glanceT * 0.24];
      headPitch = -0.05 + glanceT * 0.09;
    } else if (frame >= 252) {
      selfieGesture = "wave";
      selfieGestureMix = interpolate(frame, [252, 262], [0, 1], {
        easing: Easing.out(Easing.cubic),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      // Soft friendly goodbye nod during "Dadah."
      const nodPulse =
        frame <= 286
          ? Math.sin(
              interpolate(frame, [258, 286], [0, Math.PI], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            ) * 0.14
          : 0;
      headPitch = -0.04 + nodPulse;
      expression = "proud";
      if (!talking) mouthPreset = "smile";
    }
  }

  const browLift = talking
    ? interpolate(mouthOpen, [0, 0.7], [0.002, 0.014], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : segment === "close" && frame >= 252
      ? 0.012
      : 0.004;

  // Slightly varied handheld phase between Segmen 1 and Segmen 3 so cut feels like a real second take
  const camSeed = segment === "open" ? 17 : 41;

  return (
    <AbsoluteFill style={{ backgroundColor: "#f3d5b5" }}>
      <StudioCanvas3D
        width={width}
        height={height}
        cinematicToneMapping
        toneMappingExposure={1.06}
        camera={{ position: [0.92, 1.44, 3.24], fov: 54 }}
      >
        {/* Eye-level selfie POV angled casually toward camera, natural handheld tilt + shake */}
        <SelfiePovCamera
          basePosition={segment === "open" ? [0.92, 1.44, 3.24] : [0.98, 1.44, 3.2]}
          target={segment === "open" ? [1.29, 1.14, 1.4] : [1.28, 1.14, 1.4]}
          fov={54}
          baseRollRad={segment === "open" ? -0.052 : 0.044}
          swayRotAmplitude={0.014}
          swayPosAmplitude={0.016}
          seed={camSeed}
        />

        {/* Warm golden late-afternoon outdoor vibe + gentle depth haze for background separation */}
        <ThreePointLighting3D
          mood="warm_bright"
          fogNear={2.8}
          fogFar={8.0}
          keyPosition={[4.2, 4.4, 3.0]}
          rimPosition={[-2.6, 3.8, -2.4]}
        />
        <directionalLight position={[4.5, 3.4, 2.8]} intensity={0.52} color="#fdba74" />
        {/* Soft front screen glow illuminating Ijal's selfie face evenly */}
        <pointLight position={[0.92, 1.44, 2.48]} intensity={0.82} distance={2.8} decay={1.2} color="#fff7ed" />

        <OfficeExteriorStreetSet enhancedLook doorOpenProgress={0.18} />

        <IjalCharacter3D
          position={[1.27, 0.155, 1.4]}
          rotation={[0, -0.18, 0]}
          expression={expression}
          pose="sitting_selfie_pov"
          selfieGesture={selfieGesture}
          selfieGestureMix={selfieGestureMix}
          isTalking={talking}
          mouthPreset={mouthPreset}
          mouthOpen={mouthOpen}
          browLift={browLift}
          headPitch={headPitch}
          headYaw={0.04}
          eyeGaze={eyeGaze}
          carryBackpack
          season2Quality
        />
      </StudioCanvas3D>

      {/* Soft optical portrait DOF edge-blur so distant background melts gently while Ijal stays sharp */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backdropFilter: "blur(4px)",
          WebkitBackdropFilter: "blur(4px)",
          maskImage:
            "radial-gradient(ellipse 46% 48% at 50% 45%, rgba(0,0,0,0) 56%, rgba(0,0,0,0.88) 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 46% 48% at 50% 45%, rgba(0,0,0,0) 56%, rgba(0,0,0,0.88) 100%)",
          pointerEvents: "none",
        }}
      />

      {scene.audioFile ? (
        <Audio from={scene.voDelayFrames} src={staticFile(scene.audioFile)} volume={1.0} />
      ) : null}

      {/* IG Story Safe-Zone Subtitles: positioned ~31% from bottom (above clean bottom 25% link-sticker area) */}
      <FloatingCaptions
        captions={scene.captions}
        from={scene.voDelayFrames}
        showSpeakerLabel={false}
        highlightColor="#facc15"
        spokenColor="#f8fafc"
        emphasisWords={PROMO_YT_EMPHASIS_WORDS}
        emphasisPhrases={PROMO_YT_EMPHASIS_PHRASES}
        emphasisPhraseColor="#facc15"
        style={{
          bottom: 596,
          left: 64,
          right: 64,
        }}
      />
    </AbsoluteFill>
  );
};

const PromoClimaxClipSegment: React.FC<{
  readonly clipSrc: string;
  readonly clipTrimBeforeFrames: number;
  readonly clipDurationFrames: number;
  readonly clipVolume: number;
  readonly badgeText: string;
}> = ({ clipSrc, clipTrimBeforeFrames, clipDurationFrames, clipVolume, badgeText }) => {
  const frame = useCurrentFrame();

  const punchScale = interpolate(frame, [0, 6], [1.03, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const badgeOpacity = interpolate(frame, [0, 5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const resolvedSrc = staticFile(clipSrc);

  return (
    <AbsoluteFill style={{ backgroundColor: "#060911", overflow: "hidden" }}>
      {/* Blurred Ambient Matching Video Layer Behind Card */}
      <Video
        muted
        objectFit="cover"
        src={resolvedSrc}
        trimBefore={clipTrimBeforeFrames}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          filter: "blur(28px) brightness(0.3) saturate(0.9)",
          transform: "scale(1.12)",
        }}
      />

      {/* Crisp 16:9 Landscape YouTube Climax Clip Positioned Above Clean 25%+ Bottom IG Safe Zone */}
      <div
        style={{
          position: "absolute",
          top: 520,
          left: "50%",
          width: 980,
          height: 552,
          transform: `translateX(-50%) scale(${punchScale})`,
          borderRadius: 24,
          overflow: "hidden",
          border: "2.5px solid rgba(250, 204, 21, 0.42)",
          boxShadow: "0 24px 64px rgba(0, 0, 0, 0.78)",
          backgroundColor: "#000000",
        }}
      >
        <Sequence durationInFrames={clipDurationFrames}>
          <Video
            objectFit="cover"
            src={resolvedSrc}
            trimBefore={clipTrimBeforeFrames}
            volume={clipVolume}
            style={{
              width: "100%",
              height: "100%",
            }}
          />
        </Sequence>
      </div>

      {/* Lightweight Clean Top Badge Above 16:9 Landscape Frame ("FULL 7:46 DI YOUTUBE"), Never Covering Faces */}
      <div
        style={{
          position: "absolute",
          top: 442,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          opacity: badgeOpacity,
          pointerEvents: "none",
          zIndex: 20,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            padding: "10px 24px",
            borderRadius: 999,
            backgroundColor: "rgba(15, 23, 42, 0.94)",
            border: "1.5px solid rgba(255, 255, 255, 0.24)",
            boxShadow: "0 8px 24px rgba(0, 0, 0, 0.55)",
          }}
        >
          <span
            style={{
              width: 24,
              height: 17,
              borderRadius: 5,
              backgroundColor: "#ef4444",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span
              style={{
                width: 0,
                height: 0,
                marginLeft: 2,
                borderTop: "4px solid transparent",
                borderBottom: "4px solid transparent",
                borderLeft: "7px solid #ffffff",
              }}
            />
          </span>
          <span
            style={{
              fontFamily: monoFont,
              fontSize: 22,
              fontWeight: 800,
              color: "#f8fafc",
              letterSpacing: "0.08em",
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {badgeText}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const calculatePromoYTFullMetadata: CalculateMetadataFunction<PromoYTFullStoryProps> = ({
  props,
}) => {
  const seg2Frames = props.clipDurationFrames ?? PROMO_CLIP_DEFAULTS.clipDurationFrames;
  return {
    durationInFrames: getPromoYTTotalFrames(seg2Frames),
    fps: PROMO_YT_FPS,
    width: 1080,
    height: 1920,
  };
};

export const PromoYTFullStory: React.FC<PromoYTFullStoryProps> = ({
  clipSrc = PROMO_CLIP_DEFAULTS.clipSrc,
  clipTrimBeforeSec = PROMO_CLIP_DEFAULTS.clipTrimBeforeSec,
  clipDurationFrames = PROMO_CLIP_DEFAULTS.clipDurationFrames,
  clipVolume = PROMO_CLIP_DEFAULTS.clipVolume,
  clipTopBadgeText = PROMO_CLIP_DEFAULTS.clipTopBadgeText,
}) => {
  const s1Duration = S1.durationInFrames;
  const seg2Frames = Math.max(30, clipDurationFrames);
  const seg2Start = s1Duration;
  const seg3Start = s1Duration + seg2Frames;
  const s3Duration = S3.durationInFrames;
  const clipTrimBeforeFrames = Math.max(0, Math.round(clipTrimBeforeSec * PROMO_YT_FPS));

  return (
    <AbsoluteFill style={{ backgroundColor: "#060911" }}>
      {/* Segmen 1: Selfie Opening Outdoor */}
      <Sequence durationInFrames={s1Duration}>
        <PromoSelfieScene segment="open" />
      </Sequence>

      {/* Segmen 2: Spill Video Klip Part 5 + Audio Asli Klip */}
      <Sequence from={seg2Start} durationInFrames={seg2Frames}>
        <PromoClimaxClipSegment
          clipSrc={clipSrc}
          clipTrimBeforeFrames={clipTrimBeforeFrames}
          clipDurationFrames={seg2Frames}
          clipVolume={clipVolume}
          badgeText={clipTopBadgeText}
        />
      </Sequence>

      {/* Segmen 3: Selfie Closing Outdoor */}
      <Sequence from={seg3Start} durationInFrames={s3Duration}>
        <PromoSelfieScene segment="close" />
      </Sequence>

      {/* Short Crisp Whoosh SFX Across Hard Cuts */}
      <Track name="SFX Hard-Cut Whooshes">
        <Sequence from={Math.max(0, seg2Start - 4)} durationInFrames={20}>
          <Audio src={staticFile("episodes/promo-yt-full-story/sfx/sfx_whoosh_cut.wav")} volume={0.46} />
        </Sequence>
        <Sequence from={Math.max(0, seg3Start - 4)} durationInFrames={20}>
          <Audio src={staticFile("episodes/promo-yt-full-story/sfx/sfx_whoosh_cut.wav")} volume={0.34} />
        </Sequence>
      </Track>

      {/* Relaxed Chill BGM Only in Segmen 1 & 3 (Auto-Ducked Behind Ijal's Voice) */}
      <Track name="BGM Relaxed Auto-Ducked">
        <Sequence durationInFrames={s1Duration}>
          <Audio
            loop
            src={staticFile("episodes/promo-yt-full-story/sfx/bgm_chill_afternoon.wav")}
            volume={(f) => getAutoDuckedBgmVolume(S1, f, s1Duration, 0.24, 0.08)}
          />
        </Sequence>
        <Sequence from={seg3Start} durationInFrames={s3Duration}>
          <Audio
            loop
            src={staticFile("episodes/promo-yt-full-story/sfx/bgm_chill_afternoon.wav")}
            volume={(f) => getAutoDuckedBgmVolume(S3, f, s3Duration, 0.24, 0.08)}
          />
        </Sequence>
      </Track>
    </AbsoluteFill>
  );
};
