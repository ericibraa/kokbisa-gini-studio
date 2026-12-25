import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { bodyFont, displayFont, monoFont } from "../../shared/lib/fonts";
import { useViewport } from "../../shared/lib/viewport";

export { Part2ClockHud as Part4ClockHud, PartBadgeHud } from "../kar02-lembur-janji/Part2Overlays";
export { PhoneChatOverlay, type PhoneChatMessage } from "../kar03-berhenti-rajin/Part3Overlays";

/** High-contrast dark/red top HookBanner compliant with 9:16 safe zone (y: 160-340px). */
export const Part4HookBanner: React.FC<{
  readonly text?: string;
  readonly endFrame?: number;
}> = ({
  text = 'KETIKA "ORANG DALAM" DISURUH KERJA BENERAN',
  endFrame = 105,
}) => {
  const frame = useCurrentFrame();
  const { isLandscape, isFullMovie } = useViewport();
  if (isFullMovie || frame > endFrame) {
    return null;
  }

  const popScale = interpolate(frame, [0, 4], [0.9, 1.0], {
    easing: Easing.out(Easing.back(1.4)),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(frame, [endFrame - 6, endFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: isLandscape ? 32 : 175,
        left: isLandscape ? 160 : 56,
        right: isLandscape ? 160 : 56,
        display: "flex",
        justifyContent: "center",
        opacity: fadeOut,
        transform: `scale(${popScale})`,
        zIndex: 52,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: "#111827",
          border: "4px solid #ef4444",
          borderRadius: 20,
          padding: isLandscape ? "10px 24px" : "14px 28px",
          boxShadow: "0 8px 0 #991b1b, 0 20px 38px rgba(0, 0, 0, 0.75)",
          textAlign: "center",
          maxWidth: isLandscape ? 780 : 920,
        }}
      >
        {!isFullMovie && (
          <div
            style={{
              display: "inline-block",
              backgroundColor: "#dc2626",
              color: "#ffffff",
              fontFamily: monoFont,
              fontSize: isLandscape ? 14 : 16,
              fontWeight: 700,
              letterSpacing: "0.1em",
              padding: "3px 14px",
              borderRadius: 999,
              marginBottom: isLandscape ? 6 : 8,
            }}
          >
            PART 4 • BOM WAKTU
          </div>
        )}
        <span
          style={{
            display: "block",
            fontFamily: displayFont,
            fontSize: isLandscape ? 30 : 40,
            fontWeight: 800,
            color: "#ffffff",
            lineHeight: 1.08,
            letterSpacing: "0.015em",
          }}
        >
          {text}
        </span>
      </div>
    </div>
  );
};

/** Full-frame punchy TimeSkip transition card ("3 MINGGU KEMUDIAN", "HARI H — PRESENTASI KLIEN"). */
export const TimeSkipCard: React.FC<{
  readonly label: string;
  readonly subLabel?: string;
  readonly enterFrame: number;
  readonly exitFrame: number;
  readonly accentColor?: string;
}> = ({ label, subLabel, enterFrame, exitFrame, accentColor = "#fbbf24" }) => {
  const frame = useCurrentFrame();
  if (frame < enterFrame || frame >= exitFrame) {
    return null;
  }

  const localF = frame - enterFrame;
  const pop = interpolate(localF, [0, 5], [1.14, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(frame, [exitFrame - 4, exitFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: "#090d16",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 14,
        opacity: fadeOut,
        zIndex: 60,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          transform: `scale(${pop})`,
          padding: "20px 44px",
          borderTop: `4px solid ${accentColor}`,
          borderBottom: `4px solid ${accentColor}`,
          textAlign: "center",
        }}
      >
        {subLabel && (
          <div
            style={{
              fontFamily: monoFont,
              fontSize: 20,
              fontWeight: 700,
              color: "#94a3b8",
              letterSpacing: "0.14em",
              marginBottom: 8,
            }}
          >
            {subLabel}
          </div>
        )}
        <div
          style={{
            fontFamily: displayFont,
            fontSize: 54,
            fontWeight: 800,
            color: accentColor,
            letterSpacing: "0.05em",
            lineHeight: 1.08,
          }}
        >
          {label}
        </div>
      </div>
    </div>
  );
};

/** Lightweight Zoom client crisis HUD with live green speaker ring & leave-meeting toast. */
export const ZoomMeetingOverlay: React.FC<{
  readonly enterFrame: number;
  readonly leaveFrame: number;
  readonly exitFrame: number;
  readonly klienAmplitude: number;
}> = ({ enterFrame, leaveFrame, exitFrame, klienAmplitude }) => {
  const frame = useCurrentFrame();
  const { isLandscape } = useViewport();
  if (frame < enterFrame || frame > exitFrame + 6) {
    return null;
  }

  const localF = frame - enterFrame;
  const fadeIn = interpolate(localF, [0, 7], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(frame, [exitFrame - 6, exitFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pop = interpolate(localF, [0, 8], [0.92, 1], {
    easing: Easing.out(Easing.back(1.25)),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const hasLeft = frame >= leaveFrame;
  const speakingActive = !hasLeft && klienAmplitude > 0.08;
  const ringPulse = speakingActive ? 2.5 + klienAmplitude * 4.5 : 0;
  const recBlink = Math.floor(frame / 14) % 2 === 0;

  return (
    <div
      style={{
        position: "absolute",
        ...(isLandscape
          ? { top: 118, left: "auto", right: 48, width: 640 }
          : { top: 175, left: 56, right: 112 }),
        display: "flex",
        justifyContent: "center",
        opacity: fadeIn * fadeOut,
        transform: `scale(${isLandscape ? pop * 0.86 : pop})`,
        transformOrigin: isLandscape ? "top right" : "center center",
        zIndex: 49,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 880,
          backgroundColor: "rgba(15, 23, 42, 0.96)",
          border: "3px solid #334155",
          borderRadius: 24,
          overflow: "hidden",
          boxShadow: "0 24px 58px rgba(0, 0, 0, 0.78)",
        }}
      >
        {/* Top Zoom Header Bar */}
        <div
          style={{
            backgroundColor: "#0f172a",
            padding: "12px 20px",
            borderBottom: "2px solid rgba(148, 163, 184, 0.18)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: 999,
                backgroundColor: "#ef4444",
                opacity: recBlink ? 1 : 0.25,
                boxShadow: recBlink ? "0 0 10px #ef4444" : undefined,
              }}
            />
            <span style={{ fontFamily: monoFont, fontSize: 15, fontWeight: 700, color: "#fca5a5" }}>
              REC
            </span>
            <span style={{ fontFamily: bodyFont, fontSize: 19, fontWeight: 700, color: "#f8fafc", marginLeft: 8 }}>
              Zoom Meeting • Presentasi Final PT Nusantara
            </span>
          </div>
        </div>

        {/* Main Stage: Awful Neon Screen Share by Raka */}
        <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 12 }}>
          <div
            style={{
              backgroundColor: "#3b0764",
              border: "3px dashed #ff00ff",
              borderRadius: 16,
              padding: "16px 20px",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                backgroundColor: "#ff00ff",
                color: "#00ff00",
                fontFamily: displayFont,
                fontSize: 23,
                fontWeight: 800,
                padding: "4px 12px",
                borderRadius: 8,
                display: "inline-block",
                transform: "rotate(-1deg)",
              }}
            >
              STRATEGI PT NUSANTARA Q4
            </div>

            <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginTop: 14, gap: 14 }}>
              <div
                style={{
                  backgroundColor: "#00ff00",
                  color: "#111827",
                  fontFamily: monoFont,
                  fontSize: 19,
                  fontWeight: 700,
                  padding: "10px 14px",
                  borderRadius: 8,
                  transform: "rotate(1.8deg)",
                  border: "2px solid #facc15",
                }}
              >
                [ISI DATA DI SINI]
              </div>

              {/* Crooked garish bars */}
              <div style={{ display: "flex", alignItems: "flex-end", gap: 10, height: 74 }}>
                {[
                  { h: 66, c: "#ff00ff", r: "-4deg" },
                  { h: 28, c: "#facc15", r: "6deg" },
                  { h: 72, c: "#00ff00", r: "-5deg" },
                  { h: 20, c: "#22d3ee", r: "4deg" },
                ].map((bar, idx) => (
                  <div
                    key={idx}
                    style={{
                      width: 28,
                      height: bar.h,
                      backgroundColor: bar.c,
                      transform: `rotate(${bar.r})`,
                      borderRadius: 4,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Participant Strip */}
          {!hasLeft ? (
            <div style={{ display: "flex", gap: 12 }}>
              {/* Tile A: Klien PT Nusantara (Active Green Ring driven by audio amplitude) */}
              <div
                style={{
                  flex: 1,
                  backgroundColor: "#1e293b",
                  borderRadius: 14,
                  padding: "12px 14px",
                  border: speakingActive ? "3.5px solid #22c55e" : "2px solid #475569",
                  boxShadow: speakingActive ? `0 0 ${12 + ringPulse * 3}px rgba(34, 197, 94, 0.72)` : undefined,
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 999,
                    backgroundColor: "#b91c1c",
                    border: "2px solid #fecaca",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: displayFont,
                    fontSize: 20,
                    fontWeight: 700,
                    color: "#ffffff",
                  }}
                >
                  PN
                </div>
                <div>
                  <div style={{ fontFamily: bodyFont, fontSize: 18, fontWeight: 800, color: "#f8fafc" }}>
                    Klien - PT Nusantara
                  </div>
                  <div style={{ fontFamily: monoFont, fontSize: 13, color: speakingActive ? "#4ade80" : "#94a3b8" }}>
                    {speakingActive ? "SPEAKING..." : "CONNECTED"}
                  </div>
                </div>
              </div>

              {/* Tile B: Pak Hendra & Raka */}
              <div
                style={{
                  flex: 1,
                  backgroundColor: "#1e293b",
                  borderRadius: 14,
                  padding: "12px 14px",
                  border: "2px solid #334155",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <div style={{ display: "flex", alignItems: "center" }}>
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: 999,
                      backgroundColor: "#334155",
                      border: "2px solid #94a3b8",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: bodyFont,
                      fontSize: 14,
                      fontWeight: 800,
                      color: "#e2e8f0",
                    }}
                  >
                    PH
                  </div>
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: 999,
                      backgroundColor: "#0284c7",
                      border: "2px solid #bae6fd",
                      marginLeft: -10,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: bodyFont,
                      fontSize: 14,
                      fontWeight: 800,
                      color: "#ffffff",
                    }}
                  >
                    RK
                  </div>
                </div>
                <div>
                  <div style={{ fontFamily: bodyFont, fontSize: 18, fontWeight: 800, color: "#e2e8f0" }}>
                    Pak Hendra &amp; Raka
                  </div>
                  <div style={{ fontFamily: monoFont, fontSize: 13, color: "#94a3b8" }}>
                    MUTED • SHARING
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Leave State Toast Notice */
            <div
              style={{
                backgroundColor: "rgba(127, 29, 29, 0.92)",
                border: "2px solid #ef4444",
                borderRadius: 14,
                padding: "14px 20px",
                textAlign: "center",
              }}
            >
              <span style={{ fontFamily: bodyFont, fontSize: 20, fontWeight: 800, color: "#fef2f2" }}>
                Klien - PT Nusantara telah meninggalkan rapat
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
