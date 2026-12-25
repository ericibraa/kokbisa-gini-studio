import React from "react";
import { Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { bodyFont, displayFont, monoFont } from "../../shared/lib/fonts";

export type QnaStickerItem = {
  readonly id: string;
  readonly username: string;
  readonly question: string;
  readonly imagePath?: string;
  readonly accentGradient?: string;
  readonly tiltDeg?: number;
};

export type QnaStickerBeat = {
  readonly id: string;
  readonly stickers: readonly QnaStickerItem[];
  readonly enterFrame: number;
  readonly exitFrame: number;
};

/**
 * Instagram Question Sticker overlay staying strictly inside top-center safe space
 * (y: 260..760px, right margin >= 140px). Automatically displays cropped PNG if provided,
 * otherwise renders authentic Instagram-styled Q&A placeholder cards.
 */
export const QnaStickerOverlay: React.FC<{
  readonly beats: readonly QnaStickerBeat[];
  readonly useStickerImages?: boolean;
}> = ({ beats, useStickerImages = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const active = beats.find((b) => frame >= b.enterFrame && frame <= b.exitFrame + 8);
  if (!active) {
    return null;
  }

  const localF = frame - active.enterFrame;
  const pop = spring({
    frame: localF,
    fps,
    config: { damping: 14, stiffness: 240, mass: 0.65 },
  });
  const scaleIn = interpolate(pop, [0, 1], [0.88, 1.0]);
  const fadeOut = interpolate(frame, [active.exitFrame - 6, active.exitFrame + 4], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeIn = interpolate(localF, [0, 5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const isDual = active.stickers.length > 1;

  return (
    <div
      style={{
        position: "absolute",
        top: isDual ? 265 : 310,
        left: 70,
        right: 140,
        maxHeight: 495,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 16,
        opacity: fadeIn * fadeOut,
        transform: `scale(${scaleIn})`,
        zIndex: 48,
        pointerEvents: "none",
      }}
    >
      {active.stickers.map((st, idx) => {
        if (useStickerImages && st.imagePath) {
          return (
            <Img
              key={st.id}
              src={staticFile(st.imagePath)}
              style={{
                maxWidth: "100%",
                maxHeight: isDual ? 225 : 400,
                borderRadius: 22,
                boxShadow: "0 20px 44px rgba(15, 23, 42, 0.34)",
                transform: `rotate(${st.tiltDeg ?? (idx % 2 === 0 ? -1.1 : 1.0)}deg)`,
              }}
            />
          );
        }

        const headerGrad =
          st.accentGradient ??
          (idx % 2 === 0
            ? "linear-gradient(135deg, #0d9488 0%, #6d4aff 100%)"
            : "linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)");

        return (
          <div
            key={st.id}
            style={{
              width: "100%",
              maxWidth: isDual ? 820 : 840,
              backgroundColor: "rgba(255, 255, 255, 0.97)",
              borderRadius: 24,
              border: "3px solid rgba(28, 25, 23, 0.92)",
              boxShadow: "0 8px 0 rgba(15, 23, 42, 0.16), 0 22px 44px rgba(15, 23, 42, 0.32)",
              overflow: "hidden",
              transform: `rotate(${st.tiltDeg ?? (idx % 2 === 0 ? -1.1 : 1.2)}deg)`,
            }}
          >
            {/* Authentic IG Question Sticker Gradient Header */}
            <div
              style={{
                background: headerGrad,
                padding: isDual ? "10px 22px" : "13px 26px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 999,
                    backgroundColor: "rgba(255, 255, 255, 0.25)",
                    border: "2px solid rgba(255, 255, 255, 0.85)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: displayFont,
                    fontSize: 15,
                    fontWeight: 700,
                    color: "#ffffff",
                  }}
                >
                  ?
                </div>
                <span
                  style={{
                    fontFamily: bodyFont,
                    fontSize: isDual ? 19 : 21,
                    fontWeight: 800,
                    color: "#ffffff",
                    letterSpacing: "0.01em",
                  }}
                >
                  {st.username}
                </span>
              </div>
              <span
                style={{
                  fontFamily: monoFont,
                  fontSize: 13,
                  fontWeight: 700,
                  color: "rgba(255, 255, 255, 0.9)",
                  backgroundColor: "rgba(15, 23, 42, 0.26)",
                  padding: "3px 10px",
                  borderRadius: 999,
                }}
              >
                Q&amp;A STORY
              </span>
            </div>

            {/* Clean Dark-Ink Question Text Body */}
            <div
              style={{
                padding: isDual ? "16px 24px 18px" : "22px 28px 24px",
                fontFamily: bodyFont,
                fontSize: isDual ? 25 : 30,
                fontWeight: 700,
                color: "#111827",
                lineHeight: 1.34,
                textAlign: "center",
              }}
            >
              &ldquo;{st.question}&rdquo;
            </div>
          </div>
        );
      })}
    </div>
  );
};

/** Subtle comedic/irony micro pop badge below active Q&A sticker on punchline moments. */
export const QnaPunchlineBadge: React.FC<{
  readonly text: string;
  readonly startFrame: number;
  readonly endFrame: number;
  readonly bg?: string;
  readonly color?: string;
}> = ({ text, startFrame, endFrame, bg = "#facc15", color = "#111827" }) => {
  const frame = useCurrentFrame();
  if (frame < startFrame || frame > endFrame + 6) {
    return null;
  }
  const localF = frame - startFrame;
  const pop = interpolate(localF, [0, 5], [0.75, 1.0], {
    easing: Easing.out(Easing.back(1.8)),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(frame, [endFrame - 4, endFrame + 4], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 525,
        left: 70,
        right: 140,
        display: "flex",
        justifyContent: "center",
        opacity: fadeOut,
        transform: `scale(${pop}) rotate(-1.5deg)`,
        zIndex: 49,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: bg,
          color,
          border: "3.5px solid #1c1917",
          boxShadow: "0 6px 0 #b45309, 0 14px 28px rgba(0,0,0,0.3)",
          borderRadius: 16,
          padding: "8px 24px",
          fontFamily: displayFont,
          fontSize: 27,
          fontWeight: 800,
          letterSpacing: "0.03em",
        }}
      >
        {text}
      </div>
    </div>
  );
};

/** Clean high-contrast top-center CTA prompt for Closing segment [QNA_07] with SVG arrow icon. */
export const QnaClosingCtaBanner: React.FC<{
  readonly enterFrame: number;
  readonly exitFrame: number;
}> = ({ enterFrame, exitFrame }) => {
  const frame = useCurrentFrame();
  if (frame < enterFrame || frame > exitFrame) {
    return null;
  }
  const localF = frame - enterFrame;
  const scaleIn = interpolate(localF, [0, 7], [0.88, 1], {
    easing: Easing.out(Easing.back(1.5)),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(frame, [exitFrame - 6, exitFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 390,
        left: 70,
        right: 140,
        display: "flex",
        justifyContent: "center",
        opacity: fadeOut,
        transform: `scale(${scaleIn})`,
        zIndex: 48,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: "#faf3e0",
          border: "4.5px solid #1c1917",
          boxShadow: "0 8px 0 #b45309, 0 22px 44px rgba(15, 23, 42, 0.36)",
          borderRadius: 24,
          padding: "20px 30px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
          textAlign: "center",
        }}
      >
        <div
          style={{
            backgroundColor: "#fbbf24",
            border: "2.5px solid #1c1917",
            borderRadius: 999,
            padding: "4px 16px",
            fontFamily: monoFont,
            fontSize: 16,
            fontWeight: 800,
            color: "#111827",
            letterSpacing: "0.08em",
          }}
        >
          IDE CERITA SELANJUTNYA
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontFamily: displayFont,
            fontSize: 36,
            fontWeight: 800,
            color: "#111827",
            lineHeight: 1.15,
          }}
        >
          <span>NEXT STORY? KOMEN DI BAWAH</span>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="11" fill="#6d4aff" stroke="#1c1917" strokeWidth="2" />
            <path
              d="M12 7v10m0 0-4-4m4 4 4-4"
              stroke="#ffffff"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

/** Subtle smartphone tripod recording HUD (corner viewfinder brackets, tap ripple, & REC timer). */
export const TripodViewfinderOverlay: React.FC<{
  readonly recStartFrame?: number;
  readonly recStopFrame: number;
  readonly blackCutFrame: number;
}> = ({ recStartFrame = 20, recStopFrame, blackCutFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isRec = frame >= recStartFrame && frame < recStopFrame;
  const elapsedSec = Math.max(0, Math.floor((frame - recStartFrame) / fps));
  const mm = String(Math.floor(elapsedSec / 60)).padStart(2, "0");
  const ss = String(elapsedSec % 60).padStart(2, "0");
  const dotOpacity = isRec ? (Math.floor(frame / 15) % 2 === 0 ? 1 : 0.35) : 0;

  const renderTapRipple = (tapF: number) => {
    const dt = frame - tapF;
    if (dt < 0 || dt > 12) {
      return null;
    }
    const rScale = interpolate(dt, [0, 12], [0.4, 2.2], {
      easing: Easing.out(Easing.cubic),
      extrapolateRight: "clamp",
    });
    const rOpacity = interpolate(dt, [0, 3, 12], [0.95, 0.85, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return (
      <div
        style={{
          position: "absolute",
          left: "56%",
          top: "64%",
          width: 74,
          height: 74,
          marginLeft: -37,
          marginTop: -37,
          borderRadius: 999,
          border: "4px solid #ffffff",
          backgroundColor: "rgba(255, 255, 255, 0.22)",
          transform: `scale(${rScale})`,
          opacity: rOpacity,
          zIndex: 55,
          pointerEvents: "none",
        }}
      />
    );
  };

  if (frame >= blackCutFrame) {
    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "#05070c",
          zIndex: 60,
          pointerEvents: "none",
        }}
      />
    );
  }

  return (
    <>
      {/* Subtle 4-corner tripod camera brackets inside UI safe margin */}
      <div
        style={{
          position: "absolute",
          top: 96,
          left: 44,
          right: 44,
          bottom: 112,
          pointerEvents: "none",
          zIndex: 40,
        }}
      >
        {[
          { top: 0, left: 0, bt: 3, bl: 3, br: 0, bb: 0 },
          { top: 0, right: 0, bt: 3, br: 3, bl: 0, bb: 0 },
          { bottom: 0, left: 0, bb: 3, bl: 3, bt: 0, br: 0 },
          { bottom: 0, right: 0, bb: 3, br: 3, bt: 0, bl: 0 },
        ].map((c, idx) => (
          <div
            key={idx}
            style={{
              position: "absolute",
              width: 34,
              height: 34,
              top: c.top,
              left: c.left,
              right: c.right,
              bottom: c.bottom,
              borderTop: c.bt ? `${c.bt}px solid rgba(255,255,255,0.45)` : undefined,
              borderLeft: c.bl ? `${c.bl}px solid rgba(255,255,255,0.45)` : undefined,
              borderRight: c.br ? `${c.br}px solid rgba(255,255,255,0.45)` : undefined,
              borderBottom: c.bb ? `${c.bb}px solid rgba(255,255,255,0.45)` : undefined,
            }}
          />
        ))}
      </div>

      {/* Top-Left Minimal REC Pill Indicator */}
      {frame < recStopFrame + 4 && (
        <div
          style={{
            position: "absolute",
            top: 120,
            left: 68,
            display: "flex",
            alignItems: "center",
            gap: 10,
            backgroundColor: "rgba(15, 23, 42, 0.56)",
            backdropFilter: "blur(4px)",
            padding: "6px 14px",
            borderRadius: 999,
            zIndex: 42,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              width: 11,
              height: 11,
              borderRadius: 999,
              backgroundColor: isRec ? "#ef4444" : "#94a3b8",
              opacity: isRec ? dotOpacity : 0.85,
            }}
          />
          <span
            style={{
              fontFamily: monoFont,
              fontSize: 16,
              fontWeight: 700,
              color: "#f8fafc",
              letterSpacing: "0.08em",
            }}
          >
            {isRec ? `REC ${mm}:${ss}` : frame < recStartFrame ? "STANDBY" : "STOP"}
          </span>
        </div>
      )}

      {renderTapRipple(recStartFrame)}
      {renderTapRipple(recStopFrame)}
    </>
  );
};
