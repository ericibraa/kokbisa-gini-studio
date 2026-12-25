import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { bodyFont, displayFont, monoFont } from "../lib/fonts";
import { useViewport } from "../lib/viewport";

export { PhoneChatOverlay, type PhoneChatMessage } from "../../episodes/kar03-berhenti-rajin/Part3Overlays";
export { HookBannerOverlay } from "../../episodes/kar02-lembur-janji/Part2Overlays";

/**
 * Top-left safe-zone series badge for Season 2 ("CERITA IJAL • S2"), positioned within y: 150-210px on 9:16.
 */
export const SeriesBadge: React.FC<{
  readonly episodeLabel?: string;
  readonly opacity?: number;
  readonly accentColor?: string;
}> = ({ episodeLabel, opacity = 1, accentColor = "#fbbf24" }) => {
  const { isLandscape, isFullMovie } = useViewport();
  if (isFullMovie || opacity <= 0.01) {
    return null;
  }

  return (
    <div
      style={{
        position: "absolute",
        top: isLandscape ? 36 : 156,
        left: isLandscape ? 48 : 64,
        opacity,
        zIndex: 42,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          backgroundColor: "rgba(15, 23, 42, 0.88)",
          border: `2.5px solid ${accentColor}`,
          borderRadius: 999,
          padding: "9px 20px",
          boxShadow: "0 10px 26px rgba(0, 0, 0, 0.34)",
          backdropFilter: "blur(6px)",
        }}
      >
        <span
          style={{
            width: 10,
            height: 10,
            borderRadius: 999,
            backgroundColor: accentColor,
            boxShadow: `0 0 10px ${accentColor}`,
          }}
        />
        <span
          style={{
            fontFamily: displayFont,
            fontSize: 20,
            fontWeight: 700,
            color: accentColor,
            letterSpacing: "0.06em",
          }}
        >
          CERITA IJAL • S2
        </span>
        {episodeLabel && (
          <span
            style={{
              fontFamily: monoFont,
              fontSize: 16,
              fontWeight: 700,
              color: "#e2e8f0",
              backgroundColor: "rgba(51, 65, 85, 0.72)",
              borderRadius: 999,
              padding: "3px 11px",
            }}
          >
            {episodeLabel}
          </span>
        )}
      </div>
    </div>
  );
};

/**
 * Dark episode closing title card counting down the 30-day one month notice period.
 */
export const DayCounterCard: React.FC<{
  readonly dayNumber: number;
  readonly totalDays?: number;
  readonly tagline: string;
  readonly seriesSubtitle?: string;
  readonly accentColor?: string;
}> = ({
  dayNumber,
  totalDays = 30,
  tagline,
  seriesSubtitle = "SUSAHNYA JADI MANTAN ANAK RAJIN",
  accentColor = "#fbbf24",
}) => {
  const frame = useCurrentFrame();
  const { isLandscape } = useViewport();

  const cardOpacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const textScale = interpolate(frame, [2, 16], [0.92, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const progressBar = interpolate(frame, [8, 34], [0, Math.min(1, dayNumber / Math.max(1, totalDays))], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#05070c",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: isLandscape ? "0 160px" : "0 76px",
        opacity: cardOpacity,
      }}
    >
      <div
        style={{
          transform: `scale(${textScale})`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          maxWidth: isLandscape ? 1120 : 880,
          gap: 24,
        }}
      >
        <div
          style={{
            fontFamily: bodyFont,
            fontSize: isLandscape ? 20 : 22,
            fontWeight: 700,
            letterSpacing: "0.18em",
            color: "#94a3b8",
            textTransform: "uppercase",
          }}
        >
          {seriesSubtitle}
        </div>

        <div
          style={{
            fontFamily: monoFont,
            fontSize: isLandscape ? 58 : 52,
            fontWeight: 800,
            color: "#f8fafc",
            letterSpacing: "0.03em",
            lineHeight: 1.24,
            textShadow: "0 8px 30px rgba(251, 191, 36, 0.16)",
          }}
        >
          <span style={{ color: accentColor }}>DAY {dayNumber}/{totalDays}</span>
          {" — "}
          <span>{tagline}</span>
        </div>

        {/* Minimal Notice Period Progress Bar */}
        <div
          style={{
            width: isLandscape ? 480 : 420,
            height: 10,
            borderRadius: 999,
            backgroundColor: "rgba(148, 163, 184, 0.2)",
            overflow: "hidden",
            marginTop: 6,
          }}
        >
          <div
            style={{
              width: `${progressBar * 100}%`,
              height: "100%",
              borderRadius: 999,
              backgroundColor: accentColor,
              boxShadow: `0 0 14px ${accentColor}`,
            }}
          />
        </div>

        <div
          style={{
            fontFamily: displayFont,
            fontSize: isLandscape ? 20 : 22,
            fontWeight: 600,
            color: "#64748b",
            letterSpacing: "0.08em",
            marginTop: 4,
          }}
        >
          CERITA IJAL • SEASON 2
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Crisp episode transition title card (e.g. `DAY 1 / 30` jumping from Cold Open to the next morning).
 */
export const TimeSkipCard: React.FC<{
  readonly title?: string;
  readonly subtitle?: string;
  readonly accentColor?: string;
  readonly subtitleFontSize?: number;
}> = ({
  title = "DAY 1 / 30",
  subtitle = "KANTOR LAMA • PAGI",
  accentColor = "#fbbf24",
  subtitleFontSize = 22,
}) => {
  const frame = useCurrentFrame();
  const { isLandscape } = useViewport();

  const revealScale = interpolate(frame, [0, 10], [0.9, 1], {
    easing: Easing.out(Easing.back(1.3)),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cardAlpha = interpolate(frame, [0, 3], [0.35, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const barWidth = interpolate(frame, [4, 24], [0, isLandscape ? 260 : 220], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#060911",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        opacity: cardAlpha,
      }}
    >
      <div
        style={{
          transform: `scale(${revealScale})`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 16,
        }}
      >
        <div
          style={{
            fontFamily: monoFont,
            fontSize: isLandscape ? 64 : 62,
            fontWeight: 800,
            color: accentColor,
            letterSpacing: "0.08em",
            textShadow: "0 0 28px rgba(251, 191, 36, 0.25)",
          }}
        >
          {title}
        </div>
        <div
          style={{
            width: barWidth,
            height: 4,
            borderRadius: 999,
            backgroundColor: accentColor,
          }}
        />
        <div
          style={{
            fontFamily: bodyFont,
            fontSize: isLandscape ? 20 : subtitleFontSize,
            fontWeight: 700,
            color: "#94a3b8",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
          }}
        >
          {subtitle}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Dramatic Season 2 episode ending screen ("BERSAMBUNG...") matching hard-cut bass drop cliffhangers.
 */
export const CliffhangerEndCard: React.FC<{
  readonly headline?: string;
  readonly dayTag?: string;
  readonly accentColor?: string;
  readonly transparentBackdrop?: boolean;
  readonly dayTagFontSize?: number;
}> = ({
  headline = "BERSAMBUNG...",
  dayTag,
  accentColor = "#ef4444",
  transparentBackdrop = false,
  dayTagFontSize = 20,
}) => {
  const frame = useCurrentFrame();
  const { isLandscape } = useViewport();

  const punchScale = interpolate(frame, [0, 9], [1.08, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const textOpacity = interpolate(frame, [2, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const subOpacity = interpolate(frame, [6, 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: transparentBackdrop ? "transparent" : "#04060b",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: isLandscape ? "0 160px" : "0 72px",
      }}
    >
      {transparentBackdrop && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: textOpacity,
            background:
              "radial-gradient(circle at 50% 48%, rgba(2,6,23,0.42) 0%, rgba(2,6,23,0.84) 100%)",
            pointerEvents: "none",
          }}
        />
      )}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          opacity: textOpacity,
          transform: `scale(${punchScale})`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 20,
        }}
      >
        <div
          style={{
            fontFamily: displayFont,
            fontSize: isLandscape ? 78 : 72,
            fontWeight: 800,
            color: "#ffffff",
            letterSpacing: "0.04em",
            textShadow: "0 10px 32px rgba(0, 0, 0, 0.9)",
          }}
        >
          {headline}
        </div>
        {dayTag ? (
          <div
            style={{
              opacity: subOpacity,
              fontFamily: monoFont,
              fontSize: isLandscape ? Math.max(19, dayTagFontSize - 2) : dayTagFontSize,
              fontWeight: 800,
              color: "#fca5a5",
              backgroundColor: `${accentColor}1a`,
              padding: "6px 18px",
              borderRadius: 8,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
            }}
          >
            {dayTag}
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};

/**
 * Top-right safe-zone digital office clock HUD (e.g. `17:55` -> `17:58` -> `18:00`) for Season 2 Ep 3.
 */
export const ClockHUD: React.FC<{
  readonly timeText: string;
  readonly subLabel?: string;
  readonly accentColor?: string;
  readonly opacity?: number;
}> = ({
  timeText,
  subLabel = "JAM KANTOR",
  accentColor = "#fbbf24",
  opacity = 1,
}) => {
  const { isLandscape } = useViewport();
  if (opacity <= 0.01) {
    return null;
  }

  return (
    <div
      style={{
        position: "absolute",
        top: isLandscape ? 36 : 156,
        right: isLandscape ? 48 : 64,
        opacity,
        zIndex: 42,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 12,
          backgroundColor: "rgba(15, 23, 42, 0.88)",
          border: `2.5px solid ${accentColor}`,
          borderRadius: 999,
          padding: "8px 20px",
          boxShadow: "0 10px 26px rgba(0, 0, 0, 0.34)",
          backdropFilter: "blur(6px)",
        }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9.5" stroke={accentColor} strokeWidth="2.4" />
          <path d="M12 7v5l3.5 2" stroke={accentColor} strokeWidth="2.4" strokeLinecap="round" />
        </svg>
        <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.08 }}>
          <span
            style={{
              fontFamily: bodyFont,
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.09em",
              color: "#94a3b8",
              textTransform: "uppercase",
            }}
          >
            {subLabel}
          </span>
          <span
            style={{
              fontFamily: monoFont,
              fontSize: 22,
              fontWeight: 800,
              color: "#f8fafc",
              letterSpacing: "0.04em",
            }}
          >
            {timeText}
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * Compact spreadsheet overlay showing Excel VLOOKUP formula or #REF! error panic state.
 */
export const ExcelErrorOverlay: React.FC<{
  readonly mode?: "vlookup" | "ref_error" | "version_history";
  readonly enterFrame: number;
  readonly exitFrame: number;
  readonly fileName?: string;
  /** Optional frame where `#REF!` view flips cleanly via cursor click into Version History (Ep 3 hook). */
  readonly clickTransitionFrame?: number;
}> = ({
  mode = "vlookup",
  enterFrame,
  exitFrame,
  fileName = "Master_Laporan_Q3.xlsx",
  clickTransitionFrame,
}) => {
  const frame = useCurrentFrame();
  const { isLandscape } = useViewport();

  if (frame < enterFrame || frame > exitFrame) {
    return null;
  }

  const enterT = interpolate(frame, [enterFrame, enterFrame + 10], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exitT = interpolate(frame, [exitFrame - 8, exitFrame], [1, 0], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = Math.min(enterT, exitT);
  const translateY = interpolate(enterT, [0, 1], [-18, 0]);

  const effectiveMode =
    clickTransitionFrame !== undefined
      ? frame >= clickTransitionFrame
        ? "version_history"
        : "ref_error"
      : mode;

  const isError = effectiveMode === "ref_error";
  const isHistory = effectiveMode === "version_history";
  const accent = isError ? "#ef4444" : isHistory ? "#38bdf8" : "#22c55e";

  const showClickCursor =
    clickTransitionFrame !== undefined && frame < clickTransitionFrame + 14;
  const cursorT =
    clickTransitionFrame !== undefined
      ? interpolate(
          frame,
          [enterFrame + 4, Math.max(enterFrame + 6, clickTransitionFrame - 3)],
          [0, 1],
          {
            easing: Easing.out(Easing.cubic),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          },
        )
      : 0;
  const clickPulse =
    clickTransitionFrame !== undefined &&
    frame >= clickTransitionFrame - 2 &&
    frame <= clickTransitionFrame + 5
      ? 0.84
      : 1;

  const rows = isError
    ? [
        { item: "Revenue Q3", val: "#REF!", err: true },
        { item: "Margin Net", val: "#REF!", err: true },
        { item: "Total Unit", val: "#REF!", err: true },
      ]
    : isHistory
      ? [
          { item: "15:10 • Ijal", val: "Saved (Valid)", err: false },
          { item: "15:42 • Raka", val: "Edited -> #REF!", err: true },
        ]
      : [
          { item: "Revenue Q3", val: "=VLOOKUP(B4,Data!A:D,3,0)", err: false },
          { item: "Margin Net", val: "#VALUE!", err: true },
          { item: "Total Unit", val: "Rp 42.500.000", err: false },
        ];

  return (
    <div
      style={{
        position: "absolute",
        top: isLandscape ? 48 : 226,
        left: isLandscape ? "auto" : 68,
        right: isLandscape ? 56 : 68,
        width: isLandscape ? 520 : "auto",
        opacity,
        transform: `translateY(${translateY}px)`,
        zIndex: 38,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(15, 23, 42, 0.94)",
          border: `2px solid ${accent}`,
          borderRadius: 20,
          overflow: "hidden",
          boxShadow: isError
            ? "0 18px 46px rgba(239, 68, 68, 0.34)"
            : "0 18px 44px rgba(2, 6, 23, 0.52)",
          backdropFilter: "blur(8px)",
        }}
      >
        {/* Title Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "12px 18px",
            backgroundColor: isError ? "rgba(127, 29, 29, 0.72)" : "rgba(30, 41, 59, 0.9)",
            borderBottom: "1px solid rgba(148, 163, 184, 0.2)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span
              style={{
                backgroundColor: accent,
                color: "#0f172a",
                fontFamily: monoFont,
                fontWeight: 800,
                fontSize: 15,
                padding: "3px 9px",
                borderRadius: 6,
              }}
            >
              XLS
            </span>
            <span
              style={{
                fontFamily: monoFont,
                fontSize: 17,
                fontWeight: 700,
                color: "#f8fafc",
              }}
            >
              {fileName}
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {clickTransitionFrame !== undefined && (
              <span
                style={{
                  fontFamily: monoFont,
                  fontSize: 13,
                  fontWeight: 700,
                  color: isHistory ? "#0f172a" : "#38bdf8",
                  backgroundColor: isHistory ? "#38bdf8" : "rgba(56, 189, 248, 0.16)",
                  border: "1px solid rgba(56, 189, 248, 0.55)",
                  padding: "3px 9px",
                  borderRadius: 6,
                }}
              >
                Version History
              </span>
            )}
            <span
              style={{
                fontFamily: monoFont,
                fontSize: 14,
                fontWeight: 800,
                color: isError ? "#fecaca" : "#cbd5e1",
                letterSpacing: "0.06em",
              }}
            >
              {isError ? "ERROR #REF!" : isHistory ? "LAST EDITED: RAKA" : "VLOOKUP CHECK"}
            </span>
          </div>
        </div>

        {/* Animated Mouse Cursor Clicking Version History Button */}
        {showClickCursor && (
          <div
            style={{
              position: "absolute",
              top: interpolate(cursorT, [0, 1], [150, 26]),
              right: interpolate(cursorT, [0, 1], [280, 165]),
              transform: `scale(${clickPulse})`,
              zIndex: 45,
              pointerEvents: "none",
              filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.55))",
            }}
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 3L19 12L12.5 13.8L15.2 20L12.6 21.1L9.9 14.9L5 18.5V3Z"
                fill="#ffffff"
                stroke="#0f172a"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        )}

        {/* Formula Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "10px 18px",
            backgroundColor: "rgba(2, 6, 23, 0.55)",
            borderBottom: "1px solid rgba(148, 163, 184, 0.16)",
          }}
        >
          <span
            style={{
              fontFamily: monoFont,
              fontSize: 16,
              fontStyle: "italic",
              fontWeight: 700,
              color: "#94a3b8",
            }}
          >
            fx
          </span>
          <span
            style={{
              fontFamily: monoFont,
              fontSize: 17,
              fontWeight: 600,
              color: isError ? "#fca5a5" : "#86efac",
            }}
          >
            {isError
              ? "=VLOOKUP(#REF!, Master_Q3!A:F, 4, FALSE)"
              : isHistory
                ? "AutoSave Snapshot • Sebelum Cuti"
                : "=VLOOKUP(B4, Master_Q3!A:F, 4, FALSE)"}
          </span>
        </div>

        {/* Mini Spreadsheet Rows */}
        <div style={{ padding: "10px 18px 14px", display: "flex", flexDirection: "column", gap: 6 }}>
          {rows.map((r, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "8px 12px",
                borderRadius: 8,
                backgroundColor: r.err
                  ? "rgba(239, 68, 68, 0.18)"
                  : "rgba(51, 65, 85, 0.45)",
                border: r.err ? "1px solid rgba(248, 113, 113, 0.45)" : "1px solid transparent",
              }}
            >
              <span
                style={{
                  fontFamily: bodyFont,
                  fontSize: 18,
                  fontWeight: 600,
                  color: "#e2e8f0",
                }}
              >
                {r.item}
              </span>
              <span
                style={{
                  fontFamily: monoFont,
                  fontSize: 18,
                  fontWeight: 800,
                  color: r.err ? "#f87171" : "#86efac",
                }}
              >
                {r.val}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/**
 * Full-screen reflective quote card before end credits in Ep 5 Finale.
 */
export const QuoteCard: React.FC<{
  readonly quote: string;
  readonly subtext?: string;
  readonly teaserText?: string;
  readonly durationFrames?: number;
}> = ({ quote, subtext = "CERITA IJAL — SEASON 2 • THE END.", teaserText, durationFrames = 105 }) => {
  const frame = useCurrentFrame();
  const { isLandscape } = useViewport();

  const enterOp = interpolate(frame, [0, 14], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exitOp = interpolate(frame, [durationFrames - 10, durationFrames], [1, 0], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Keep solid dark backdrop opaque to the end so underlying 3D scene never flashes before next sequence
  const contentOpacity = Math.min(enterOp, exitOp);
  const teaserEnterOp = interpolate(frame, [14, 24], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const teaserPulse = 0.8 + Math.abs(Math.sin(frame * 0.24)) * 0.2;

  const scale = interpolate(frame, [0, 18], [0.96, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: "#000000",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: isLandscape ? "0 180px" : "0 86px",
        opacity: enterOp,
        zIndex: 62,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          transform: `scale(${scale})`,
          opacity: contentOpacity,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 28,
        }}
      >
        <div
          style={{
            width: 72,
            height: 5,
            borderRadius: 99,
            backgroundColor: "#fbbf24",
          }}
        />
        <div
          style={{
            fontFamily: displayFont,
            fontSize: isLandscape ? 46 : 44,
            fontWeight: 700,
            color: "#f8fafc",
            lineHeight: 1.42,
            letterSpacing: "-0.01em",
            textShadow: "0 8px 28px rgba(0,0,0,0.65)",
          }}
        >
          “{quote}”
        </div>
        {subtext ? (
          <div
            style={{
              marginTop: 8,
              fontFamily: bodyFont,
              fontSize: 22,
              fontWeight: 800,
              color: "#fbbf24",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
            }}
          >
            {subtext}
          </div>
        ) : null}
        {teaserText ? (
          <div
            style={{
              marginTop: 18,
              opacity: teaserEnterOp * teaserPulse,
              padding: "13px 28px",
              borderRadius: 999,
              border: "3px solid #facc15",
              backgroundColor: "rgba(250, 204, 21, 0.24)",
              boxShadow: "0 0 26px rgba(250, 204, 21, 0.36)",
              fontFamily: bodyFont,
              fontSize: 27,
              fontWeight: 800,
              color: "#fef08a",
              letterSpacing: "0.02em",
            }}
          >
            {teaserText}
          </div>
        ) : null}
      </div>
    </div>
  );
};

/**
 * Dense static End Credits card (60f hold + 15f dark transition = 75f) with anti-swipe hint above y: 1480px.
 */
export const EndCreditsCard: React.FC<{
  readonly durationFrames?: number;
  readonly seriesLabel?: string;
  readonly voiceCast?: string;
}> = ({
  durationFrames = 75,
  seriesLabel = "Cerita Ijal • Season 2: Susahnya Jadi Mantan Anak Rajin",
  voiceCast = "Ijal • Raka • Lole • Pak Hendra • Bu Sinta • Mas Dimas",
}) => {
  const frame = useCurrentFrame();
  const { isLandscape } = useViewport();

  const visibleHoldFrames = Math.max(20, durationFrames - 6);
  const contentOpacity = interpolate(frame, [visibleHoldFrames - 6, visibleHoldFrames], [1, 0], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const hintPulse = 0.8 + Math.abs(Math.sin(frame * 0.24)) * 0.2;

  const credits = [
    { role: "CREATED & DIRECTED BY", name: "@kokbisa.gini" },
    { role: "STORY & SCREENPLAY", name: "Tim Kreatif Kokbisa Gini" },
    { role: "3D CLAY ANIMATION & SET", name: "Remotion + Three.js Studio" },
    { role: "VOICE CAST", name: voiceCast },
    { role: "SERIES", name: seriesLabel },
  ];

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: "#000000",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        paddingTop: isLandscape ? 110 : 310,
        paddingLeft: 80,
        paddingRight: 80,
        zIndex: 66,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 780,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 32,
          opacity: contentOpacity,
        }}
      >
        <div
          style={{
            fontFamily: displayFont,
            fontSize: 40,
            fontWeight: 900,
            color: "#fbbf24",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            borderBottom: "2px solid rgba(251, 191, 36, 0.35)",
            paddingBottom: 18,
            width: "100%",
            textAlign: "center",
          }}
        >
          CREDITS
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
            textAlign: "center",
          }}
        >
          {credits.map((item) => (
            <div key={item.role} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <div
                style={{
                  fontFamily: monoFont,
                  fontSize: 19,
                  fontWeight: 800,
                  color: "#cbd5e1",
                  letterSpacing: "0.16em",
                }}
              >
                {item.role}
              </div>
              <div
                style={{
                  fontFamily: bodyFont,
                  fontSize: 26,
                  fontWeight: 700,
                  color: "#ffffff",
                  lineHeight: 1.35,
                }}
              >
                {item.name}
              </div>
            </div>
          ))}
        </div>

        {/* High-contrast anti-swipe retention badge strictly positioned above y: 1480px */}
        <div
          style={{
            marginTop: 40,
            padding: "14px 30px",
            borderRadius: 999,
            border: "2.5px solid #fbbf24",
            backgroundColor: "rgba(251, 191, 36, 0.22)",
            boxShadow: "0 0 24px rgba(251, 191, 36, 0.28)",
            fontFamily: monoFont,
            fontSize: 26,
            fontWeight: 900,
            color: "#fbbf24",
            letterSpacing: "0.06em",
            opacity: hintPulse,
          }}
        >
          [ Jangan di-skip dulu... ]
        </div>
      </div>
    </div>
  );
};

/**
 * Instant hard-cut black teaser screen shown right after Raka's final word in Post-Credit.
 */
export const Season3TeaserCard: React.FC<{
  readonly title?: string;
  readonly subtext?: string;
}> = ({ title = "SEASON 3 — COMING SOON", subtext }) => {
  const { isLandscape } = useViewport();

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: "#000000",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: isLandscape ? "0 140px" : "0 76px",
        zIndex: 75,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          fontFamily: displayFont,
          fontSize: isLandscape ? 62 : 52,
          fontWeight: 900,
          color: "#ffffff",
          letterSpacing: "0.14em",
          textAlign: "center",
          textTransform: "uppercase",
          textShadow: "0 0 28px rgba(251, 191, 36, 0.25)",
        }}
      >
        {title}
      </div>
      {subtext ? (
        <div
          style={{
            marginTop: 18,
            fontFamily: bodyFont,
            fontSize: 22,
            fontWeight: 700,
            color: "#fbbf24",
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            textAlign: "center",
          }}
          >
            {subtext}
          </div>
        ) : null}
    </div>
  );
};

export type HandoverChecklistItem = {
  readonly label: string;
  readonly checkFrame: number;
};

/**
 * Lightweight 2D project-style checklist overlay showing handover readiness items (Ep 4 Monolog Ijal).
 */
export const HandoverChecklistOverlay: React.FC<{
  readonly items: readonly HandoverChecklistItem[];
  readonly enterFrame: number;
  readonly exitFrame: number;
  readonly title?: string;
}> = ({ items, enterFrame, exitFrame, title = "HANDOVER TRANSISI" }) => {
  const frame = useCurrentFrame();
  const { isLandscape } = useViewport();

  if (frame < enterFrame || frame > exitFrame) {
    return null;
  }

  const enterT = interpolate(frame, [enterFrame, enterFrame + 10], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exitT = interpolate(frame, [exitFrame - 8, exitFrame], [1, 0], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = Math.min(enterT, exitT);
  const slideX = interpolate(enterT, [0, 1], [-18, 0]);

  return (
    <div
      style={{
        position: "absolute",
        top: isLandscape ? 54 : 168,
        left: isLandscape ? 56 : 44,
        width: isLandscape ? 420 : 326,
        opacity,
        transform: `translateX(${slideX}px)`,
        zIndex: 38,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(15, 23, 42, 0.9)",
          border: "2px solid rgba(74, 222, 128, 0.55)",
          borderRadius: 18,
          overflow: "hidden",
          boxShadow: "0 16px 40px rgba(2, 6, 23, 0.52)",
          backdropFilter: "blur(8px)",
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(30, 41, 59, 0.92)",
            padding: "9px 16px",
            borderBottom: "1px solid rgba(148, 163, 184, 0.18)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              fontFamily: monoFont,
              fontSize: 15,
              fontWeight: 700,
              color: "#4ade80",
              letterSpacing: "0.09em",
            }}
          >
            {title}
          </span>
          <span
            style={{
              width: 9,
              height: 9,
              borderRadius: 99,
              backgroundColor: "#4ade80",
              boxShadow: "0 0 8px rgba(74, 222, 128, 0.8)",
            }}
          />
        </div>

        <div style={{ padding: "12px 14px", display: "flex", flexDirection: "column", gap: 9 }}>
          {items.map((it) => {
            const checked = frame >= it.checkFrame;
            const checkPop = checked
              ? interpolate(frame, [it.checkFrame, it.checkFrame + 6], [0.88, 1], {
                  easing: Easing.out(Easing.back(1.5)),
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })
              : 1;
            return (
              <div
                key={it.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 11,
                  padding: "8px 12px",
                  borderRadius: 10,
                  backgroundColor: checked ? "rgba(22, 163, 74, 0.2)" : "rgba(51, 65, 85, 0.42)",
                  border: checked ? "1px solid rgba(74, 222, 128, 0.55)" : "1px solid rgba(148, 163, 184, 0.15)",
                  transform: `scale(${checkPop})`,
                }}
              >
                <div
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: 8,
                    backgroundColor: checked ? "#22c55e" : "rgba(15, 23, 42, 0.65)",
                    border: checked ? "none" : "1.5px solid #64748b",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: bodyFont,
                    fontSize: 17,
                    fontWeight: 800,
                    color: checked ? "#052e16" : "#64748b",
                    flexShrink: 0,
                  }}
                >
                  {checked ? "✓" : "•"}
                </div>
                <span
                  style={{
                    fontFamily: bodyFont,
                    fontSize: 21,
                    fontWeight: 700,
                    color: checked ? "#f8fafc" : "#cbd5e1",
                  }}
                >
                  {it.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
