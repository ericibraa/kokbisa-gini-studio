import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { bodyFont, displayFont, monoFont } from "../../shared/lib/fonts";

const IG_SAFE_TOP = 266;
const IG_SAFE_CTA_BOTTOM = 418;

/**
 * Floating 2D UI overlays strictly obeying IG Story vertical safe zones
 * (top >= 260px clear of username bar, bottom >= 380–420px clear of DM bar & Question sticker)
 * and leaving Ijal's upper-middle face completely unobstructed.
 */
export const StoryWeekendOverlays: React.FC<{
  readonly komenPopFrame: number;
  readonly beat2StartFrame: number;
  readonly beat2EndFrame: number;
  readonly disamarkanFrame: number;
  readonly beat4StartFrame: number;
}> = ({
  komenPopFrame,
  beat2StartFrame,
  beat2EndFrame,
  disamarkanFrame,
  beat4StartFrame,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Headline hook (0:00–0:03.5): punchy pop-in, gently fades out around 3.5s
  const hookIn = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 260, mass: 0.65 },
  });
  const hookOut = interpolate(frame, [96, 112], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const hookScale = interpolate(hookIn, [0, 1], [0.88, 1]) * interpolate(hookOut, [0, 1], [0.94, 1]);

  // Pill highlight glow during Beat 2 ("EDISI SPESIAL WEEKEND")
  const pillActiveMix = interpolate(
    frame,
    [beat2StartFrame - 4, beat2StartFrame + 10, beat2EndFrame - 8, beat2EndFrame + 10],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const pillPulse = pillActiveMix > 0.05 ? 1 + Math.sin(frame * 0.25) * 0.03 * pillActiveMix : 1;

  // Generic comment bubbles pop-in at Beat 1 ("kolom komen") and fade cleanly entering Beat 2
  const commentFadeOut = interpolate(frame, [beat2StartFrame - 4, beat2StartFrame + 12], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const renderCommentBubble = (
    text: string,
    appearFrame: number,
    posStyle: React.CSSProperties,
    tiltDeg: number,
  ) => {
    const dt = frame - appearFrame;
    if (dt < 0 || commentFadeOut <= 0.02) {
      return null;
    }
    const sp = spring({
      frame: dt,
      fps,
      config: { damping: 12, stiffness: 280, mass: 0.55 },
    });
    const bob = Math.sin(frame * 0.11 + appearFrame) * 4;
    const sc = interpolate(sp, [0, 1], [0.4, 1]);
    return (
      <div
        style={{
          position: "absolute",
          ...posStyle,
          opacity: sp * commentFadeOut,
          transform: `translateY(${bob}px) scale(${sc}) rotate(${tiltDeg}deg)`,
          maxWidth: 268,
          backgroundColor: "rgba(255, 255, 255, 0.96)",
          border: "3px solid #1e293b",
          borderRadius: 18,
          padding: "10px 14px",
          boxShadow: "0 8px 0 rgba(15, 23, 42, 0.32), 0 14px 24px rgba(0, 0, 0, 0.28)",
          display: "flex",
          alignItems: "center",
          gap: 8,
          pointerEvents: "none",
          zIndex: 43,
        }}
      >
        {/* Anonymous generic speech bubble icon (no real user avatar/username) */}
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
          <path
            d="M4 5.5C4 4.12 5.12 3 6.5 3h11C18.88 3 20 4.12 20 5.5v8c0 1.38-1.12 2.5-2.5 2.5H10l-4.5 3.5V16H6.5C5.12 16 4 14.88 4 13.5v-8z"
            fill="#facc15"
            stroke="#1e293b"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="9" cy="9.5" r="1.2" fill="#1e293b" />
          <circle cx="12" cy="9.5" r="1.2" fill="#1e293b" />
          <circle cx="15" cy="9.5" r="1.2" fill="#1e293b" />
        </svg>
        <span
          style={{
            fontFamily: bodyFont,
            fontSize: 20,
            fontWeight: 700,
            lineHeight: 1.24,
            color: "#0f172a",
          }}
        >
          {text}
        </span>
      </div>
    );
  };

  // Privacy badge ("Nama & Kantor Disamarkan") popping in cleanly at "disamarkan" cue
  const privacyDt = frame - disamarkanFrame;
  const privacySpring =
    privacyDt >= 0
      ? spring({
          frame: privacyDt,
          fps,
          config: { damping: 13, stiffness: 270, mass: 0.6 },
        })
      : 0;
  const privacyFadeOut =
    frame > beat4StartFrame + 10
      ? interpolate(frame, [beat4StartFrame + 10, beat4StartFrame + 28], [1, 0.92], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;

  // Gentle pointing bounce for bottom CTA in Beat 4
  const ctaHighlight = interpolate(frame, [beat4StartFrame - 4, beat4StartFrame + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ctaHandY =
    ctaHighlight > 0.1
      ? Math.sin(frame * 0.32) * 5 * ctaHighlight
      : Math.sin(frame * 0.12) * 2;

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 44 }}>
      {/* Top Safe Zone: EDISI SPESIAL WEEKEND pill (>= 260px) */}
      <div
        style={{
          position: "absolute",
          top: IG_SAFE_TOP,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            transform: `scale(${pillPulse})`,
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            backgroundColor: pillActiveMix > 0.3 ? "#facc15" : "rgba(15, 23, 42, 0.86)",
            border: pillActiveMix > 0.3 ? "3px solid #1c1917" : "2.5px solid #facc15",
            borderRadius: 999,
            padding: "8px 22px",
            boxShadow:
              pillActiveMix > 0.3
                ? "0 6px 0 #b45309, 0 0 26px rgba(250, 204, 21, 0.55)"
                : "0 8px 20px rgba(0, 0, 0, 0.34)",
            backdropFilter: "blur(6px)",
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: 999,
              backgroundColor: pillActiveMix > 0.3 ? "#b45309" : "#facc15",
            }}
          />
          <span
            style={{
              fontFamily: monoFont,
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: "0.08em",
              color: pillActiveMix > 0.3 ? "#111827" : "#facc15",
            }}
          >
            EDISI SPESIAL WEEKEND
          </span>
        </div>
      </div>

      {/* Headline Hook (0:00–0:03.5) right below badge, clear above Ijal's head */}
      {hookOut > 0.01 && (
        <div
          style={{
            position: "absolute",
            top: IG_SAFE_TOP + 52,
            left: 52,
            right: 52,
            display: "flex",
            justifyContent: "center",
            opacity: hookIn * hookOut,
            transform: `scale(${hookScale})`,
          }}
        >
          <div
            style={{
              fontFamily: displayFont,
              fontSize: 44,
              fontWeight: 700,
              lineHeight: 1.16,
              textAlign: "center",
              letterSpacing: "0.015em",
              color: "#ffffff",
              WebkitTextStroke: "7px #1c1917",
              paintOrder: "stroke fill",
              textShadow: "0 8px 20px rgba(0, 0, 0, 0.72)",
            }}
          >
            <span>PUNYA DRAMA KANTOR? </span>
            <span style={{ color: "#facc15" }}>DM IJAL!</span>
          </div>
        </div>
      )}

      {/* Beat 1 Pop-Up Anonymous Comment Bubbles Flanking Shoulders */}
      {renderCommentBubble(
        '"Bos gw nahan gaji!"',
        komenPopFrame,
        { top: 760, left: 32 },
        -3.5,
      )}
      {renderCommentBubble(
        '"Cuti tetep disuruh meeting..."',
        komenPopFrame + 16,
        { top: 835, right: 32 },
        3.0,
      )}

      {/* Beat 3 Privacy Assurance Pill ("Nama & Kantor Disamarkan") cleanly in upper open space below weekend badge */}
      {privacyDt >= 0 && (
        <div
          style={{
            position: "absolute",
            top: IG_SAFE_TOP + 56,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            opacity: privacySpring * privacyFadeOut,
            transform: `scale(${interpolate(privacySpring, [0, 1], [0.75, 1])}) translateY(${interpolate(privacySpring, [0, 1], [16, 0], { easing: Easing.out(Easing.cubic) })}px)`,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              backgroundColor: "rgba(15, 23, 42, 0.9)",
              border: "2.5px solid #4ade80",
              borderRadius: 999,
              padding: "9px 22px",
              boxShadow: "0 8px 22px rgba(0, 0, 0, 0.36)",
            }}
          >
            {/* Vector Padlock SVG (clean Linux Chromium rendering) */}
            <svg width="20" height="22" viewBox="0 0 20 22" fill="none">
              <rect x="3" y="9" width="14" height="10" rx="2.5" fill="#4ade80" stroke="#0f172a" strokeWidth="1.5" />
              <path
                d="M6 9V6.5C6 4.29 7.79 2.5 10 2.5C12.21 2.5 14 4.29 14 6.5V9"
                stroke="#4ade80"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <circle cx="10" cy="14" r="1.4" fill="#0f172a" />
            </svg>
            <span
              style={{
                fontFamily: bodyFont,
                fontSize: 22,
                fontWeight: 700,
                color: "#f8fafc",
                letterSpacing: "0.02em",
              }}
            >
              Nama &amp; Kantor Disamarkan
            </span>
          </div>
        </div>
      )}

      {/* Bottom Safe Zone CTA Banner (400–460px from bottom, safely above native DM / Question Sticker) */}
      <div
        style={{
          position: "absolute",
          bottom: IG_SAFE_CTA_BOTTOM,
          left: 48,
          right: 48,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            backgroundColor: ctaHighlight > 0.3 ? "rgba(15, 23, 42, 0.94)" : "rgba(15, 23, 42, 0.84)",
            border: ctaHighlight > 0.3 ? "3px solid #facc15" : "2px solid rgba(250, 204, 21, 0.72)",
            borderRadius: 999,
            padding: "12px 26px",
            boxShadow:
              ctaHighlight > 0.3
                ? "0 8px 28px rgba(250, 204, 21, 0.28), 0 10px 24px rgba(0, 0, 0, 0.45)"
                : "0 8px 22px rgba(0, 0, 0, 0.38)",
            transform: `scale(${1 + ctaHighlight * 0.04})`,
          }}
        >
          <span
            style={{
              fontFamily: bodyFont,
              fontSize: 26,
              fontWeight: 700,
              color: "#f8fafc",
              letterSpacing: "0.015em",
            }}
          >
            Langsung DM cerita lo ke <span style={{ color: "#facc15" }}>@kokbisa.gini</span>
          </span>
          {/* Crisp Vector Pointing-Down Hand Icon */}
          <svg
            width="28"
            height="30"
            viewBox="0 0 28 30"
            fill="none"
            style={{ transform: `translateY(${ctaHandY}px)`, flexShrink: 0 }}
          >
            <path
              d="M11 3.5C11 2.4 11.9 1.5 13 1.5H15C16.1 1.5 17 2.4 17 3.5V11H20.2C21.8 11 22.8 12.8 22 14.2L15.6 26.2C14.9 27.5 13.1 27.5 12.4 26.2L6 14.2C5.2 12.8 6.2 11 7.8 11H11V3.5Z"
              fill="#facc15"
              stroke="#1c1917"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};
