import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { bodyFont } from "../../shared/lib/fonts";
import {
  HARI_IBU_SUBTITLE_CUES,
  HARI_IBU_TOTAL_FRAMES,
  LINE1,
  LINE1_START_FRAME,
  LINE2,
  LINE2_START_FRAME,
  LINE3,
  LINE3_START_FRAME,
  TYPING_SFX_FRAMES,
} from "./data";
import {
  HariIbuWhatsAppOverlay,
  WA_ENTER_FRAME,
  WA_EXIT_END_FRAME,
  WA_EXIT_START_FRAME,
  WA_SEND_FRAME,
} from "./HariIbuWhatsAppOverlay";
import { QuietStorySubtitles } from "./QuietStorySubtitles";
import { RainyBedroomScene3D } from "./RainyBedroomScene3D";

const SOFT_VIBRATE_FRAME = 201; // 00:06.7 (1x very gentle)
const CLOSING_TEXT_START = 660; // 00:22.0

export const IGStoryHariIbuIjal: React.FC = () => {
  const frame = useCurrentFrame();

  // Smooth blur + dim focus-pull backdrop behind WA chat (Scenes 02 & 03), dissolving smoothly at Scene 04
  const blurIn = interpolate(frame, [WA_ENTER_FRAME - 10, WA_ENTER_FRAME + 12], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const blurOut = interpolate(frame, [WA_EXIT_START_FRAME, WA_EXIT_END_FRAME], [1, 0], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bgFocusPull = blurIn * blurOut;
  const bgBlurPx = bgFocusPull * 11;

  // Gentle dip across the camera swap at frame 615 so Scene 03 -> Scene 04 feels like a silky 0.5s crossfade
  const crossfadeDip =
    frame >= WA_EXIT_START_FRAME - 6 && frame <= WA_EXIT_END_FRAME + 2
      ? interpolate(
          frame,
          [WA_EXIT_START_FRAME - 6, WA_EXIT_START_FRAME + 1, WA_EXIT_END_FRAME + 2],
          [0, 0.42, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
        )
      : 0;

  // Date label: 22 DESEMBER • HARI IBU — crisp immediately at Frame 0 for Reels/TikTok/Shorts cold feed
  const dateLabelOpacity = interpolate(frame, [0, 174, 195], [0.92, 0.92, 0], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Cold-feed Reels hook title (00:00.0–00:03.5): crisp from Frame 0, gentle fade-out 00:03.0–00:03.5
  const introHookOpacity = interpolate(frame, [0, 88, 105], [1, 1, 0], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Closing Card top vignette & text (fade-in gently starting 00:22.0 / f660)
  const closingVignetteOpacity = interpolate(frame, [646, 682], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const closingTitleOpacity = interpolate(frame, [CLOSING_TEXT_START, CLOSING_TEXT_START + 24], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const closingTitleY = interpolate(frame, [CLOSING_TEXT_START, CLOSING_TEXT_START + 28], [14, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const closingSubOpacity = interpolate(frame, [CLOSING_TEXT_START + 16, CLOSING_TEXT_START + 42], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const closingSubY = interpolate(frame, [CLOSING_TEXT_START + 16, CLOSING_TEXT_START + 46], [10, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Gentle closing fade to slightly softer warm darkness in the final 0.8s (subtle filmic breath, keeps card legible)
  const finalTailFade = interpolate(frame, [826, 840], [0, 0.14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Very subtle atmospheric edge vignette across entire story
  const ambientDim = 0.08 + bgFocusPull * 0.56 + crossfadeDip;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0f1c", overflow: "hidden" }}>
      {/* Continuous 3D Bedroom Layer (blurred softly behind WA overlay during Scenes 02–03) */}
      <AbsoluteFill
        style={{
          filter: bgBlurPx > 0.1 ? `blur(${bgBlurPx.toFixed(1)}px)` : undefined,
          transform: bgFocusPull > 0.01 ? `scale(${1 + bgFocusPull * 0.04})` : undefined,
        }}
      >
        <RainyBedroomScene3D />
      </AbsoluteFill>

      {/* Soft Ambient Warm-Night Scrim + WA Focus-Pull Dimmer */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 52% 46%, rgba(12, 16, 28, 0.05) 0%, rgba(6, 9, 18, 0.44) 100%)",
          pointerEvents: "none",
          zIndex: 10,
        }}
      />
      <AbsoluteFill
        style={{
          backgroundColor: `rgba(7, 11, 20, ${Math.min(0.84, ambientDim)})`,
          pointerEvents: "none",
          zIndex: 12,
        }}
      />

      {/* Subtle Bottom Readability Gradient for Subtitles (especially gentle over light pajama fabric) */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 680,
          background:
            "linear-gradient(to top, rgba(5, 8, 15, 0.72) 0%, rgba(5, 8, 15, 0.36) 48%, rgba(5, 8, 15, 0) 100%)",
          pointerEvents: "none",
          zIndex: 14,
        }}
      />

      {/* Subtle Top Readability Scrim for Frame-0 Hook Title (fades away with hook) */}
      {introHookOpacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 540,
            opacity: introHookOpacity * 0.85,
            background:
              "linear-gradient(to bottom, rgba(5, 8, 16, 0.72) 0%, rgba(5, 8, 16, 0.42) 55%, rgba(5, 8, 16, 0) 100%)",
            pointerEvents: "none",
            zIndex: 14,
          }}
        />
      )}

      {/* Scene 01 Top Date Label + Cold-Feed Intro Title (visible immediately from Frame 0, inside safe zone Y >= 250px) */}
      {dateLabelOpacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            top: 250,
            left: 72,
            right: 72,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 14,
            zIndex: 35,
            pointerEvents: "none",
          }}
        >
          <span
            style={{
              fontFamily: bodyFont,
              fontSize: 21,
              fontWeight: 600,
              color: "#fff7ea",
              letterSpacing: "0.22em",
              opacity: dateLabelOpacity,
              textShadow: "0 2px 10px rgba(0, 0, 0, 0.72)",
            }}
          >
            22 DESEMBER • HARI IBU
          </span>
          {introHookOpacity > 0.01 && (
            <div
              style={{
                fontFamily: `"Noto Serif", Georgia, serif`,
                fontSize: 38,
                fontWeight: 600,
                lineHeight: 1.26,
                letterSpacing: "0.005em",
                color: "#fff7ea",
                maxWidth: 820,
                opacity: introHookOpacity,
                textShadow: "0 4px 18px rgba(0, 0, 0, 0.82), 0 1px 4px rgba(0, 0, 0, 0.92)",
              }}
            >
              Kenapa anak rantau selalu
              <br />
              bilang &ldquo;aman kok, Bu&rdquo;?
            </div>
          )}
        </div>
      )}

      {/* Scene 02 & Scene 03 Elegant Dark-Mode WhatsApp Overlay */}
      <HariIbuWhatsAppOverlay />

      {/* Scene 04 Top Soft Vignette & Closing Card Text (raised +54px to top:258, well clear of Ijal's hair tuft) */}
      {closingVignetteOpacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 860,
            opacity: closingVignetteOpacity,
            background:
              "radial-gradient(ellipse at 50% 20%, rgba(6, 9, 17, 0.76) 0%, rgba(6, 9, 17, 0.44) 52%, rgba(6, 9, 17, 0) 100%)",
            pointerEvents: "none",
            zIndex: 36,
          }}
        />
      )}

      {closingTitleOpacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            top: 258,
            left: 72,
            right: 72,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 18,
            zIndex: 42,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              fontFamily: `"Noto Serif", Georgia, serif`,
              fontSize: 70,
              fontWeight: 600,
              lineHeight: 1.12,
              letterSpacing: "0.015em",
              color: "#fff7e8",
              opacity: closingTitleOpacity,
              transform: `translateY(${closingTitleY}px)`,
              textShadow: "0 4px 20px rgba(0, 0, 0, 0.72), 0 1px 4px rgba(0, 0, 0, 0.85)",
            }}
          >
            Selamat Hari Ibu
          </div>
          <div
            style={{
              fontFamily: bodyFont,
              fontSize: 31,
              fontWeight: 500,
              lineHeight: 1.48,
              color: "rgba(255, 247, 234, 0.9)",
              maxWidth: 820,
              opacity: closingSubOpacity,
              transform: `translateY(${closingSubY}px)`,
              textShadow: "0 2px 14px rgba(0, 0, 0, 0.82), 0 1px 3px rgba(0, 0, 0, 0.92)",
            }}
          >
            Buat semua ibu yang doanya nggak pernah telat,
            <br />
            meski anaknya cuma bisa bilang &ldquo;aman&rdquo;.
          </div>
        </div>
      )}

      {/* Quiet, Readable Word-Aligned Subtitles (Line 1, Line 2, Line 3) */}
      <QuietStorySubtitles cues={HARI_IBU_SUBTITLE_CUES} />

      {/* Subtle end-tail dim breath */}
      {finalTailFade > 0.005 && (
        <AbsoluteFill
          style={{
            backgroundColor: `rgba(5, 7, 13, ${finalTailFade})`,
            pointerEvents: "none",
            zIndex: 60,
          }}
        />
      )}

      {/* ========== AUDIO LAYERS (NO BAKED BGM) ========== */}

      {/* Soft Bedroom Night Rain Ambience (00:00.0 -> 00:28.0, fade-out 00:27.0 -> 00:28.0) */}
      <Audio
        src={staticFile("episodes/igstory-hari-ibu-ijal/sfx/amb_night_rain.wav")}
        volume={(f) =>
          interpolate(f, [0, 32, 810, HARI_IBU_TOTAL_FRAMES], [0, 0.2, 0.2, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        }
      />

      {/* VO Line 1 (00:00.8 - ~00:06.3) */}
      <Sequence from={LINE1_START_FRAME} durationInFrames={LINE1.durationFrames + 6}>
        <Audio src={staticFile(LINE1.audioFile)} volume={0.96} />
      </Sequence>

      {/* Soft phone vibrate (1x only at 00:06.7 / f201, super gentle) */}
      <Sequence from={SOFT_VIBRATE_FRAME} durationInFrames={22}>
        <Audio
          src={staticFile("episodes/igstory-hari-ibu-ijal/sfx/sfx_phone_vibrate.wav")}
          volume={0.18}
        />
      </Sequence>

      {/* VO Line 2 (~00:12.1 - ~00:18.6, synced to backspace & 'aman kok, Bu') */}
      <Sequence from={LINE2_START_FRAME} durationInFrames={LINE2.durationFrames + 6}>
        <Audio src={staticFile(LINE2.audioFile)} volume={0.96} />
      </Sequence>

      {/* Super quiet smartphone typing & backspace ticks (never drowning VO) */}
      {TYPING_SFX_FRAMES.map((t) => (
        <Sequence key={`tap-${t.frame}`} from={t.frame} durationInFrames={4}>
          <Audio
            src={staticFile(
              t.kind === "back"
                ? "episodes/igstory-hari-ibu-ijal/sfx/sfx_soft_backspace.wav"
                : "episodes/igstory-hari-ibu-ijal/sfx/sfx_soft_tap.wav",
            )}
            volume={t.kind === "back" ? 0.14 : 0.11}
          />
        </Sequence>
      ))}

      {/* Soft WA send pop exactly at 00:18.6 (f558) */}
      <Sequence from={WA_SEND_FRAME} durationInFrames={10}>
        <Audio
          src={staticFile("episodes/igstory-hari-ibu-ijal/sfx/sfx_soft_send_pop.wav")}
          volume={0.34}
        />
      </Sequence>

      {/* VO Line 3 (00:21.2 - ~00:24.3) */}
      <Sequence from={LINE3_START_FRAME} durationInFrames={LINE3.durationFrames + 6}>
        <Audio src={staticFile(LINE3.audioFile)} volume={0.96} />
      </Sequence>
    </AbsoluteFill>
  );
};
