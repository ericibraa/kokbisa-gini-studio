import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { bodyFont, displayFont, monoFont } from "../../shared/lib/fonts";

const TEAL = "#14B8A6";
const AMBER = "#F59E0B";
const RED = "#EF4444";
const GREEN = "#22C55E";
const TEXT_MAIN = "#F8FAFC";
const TEXT_MUTED = "#CBD5E1";

/**
 * Top-left safe-zone badge for Spesial Weekend Curhat Anonim.
 * Episode number intentionally omitted until order is approved.
 */
export const WeekendBadgeSw03: React.FC<{ readonly opacity?: number }> = ({ opacity = 1 }) => {
  if (opacity <= 0.01) return null;
  return (
    <div
      style={{
        position: "absolute",
        top: 185,
        left: 56,
        opacity,
        zIndex: 45,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          height: 44,
          backgroundColor: "rgba(15, 23, 42, 0.90)",
          border: `1.5px solid ${TEAL}`,
          borderRadius: 999,
          padding: "0 18px",
          boxShadow: "0 8px 24px rgba(0, 0, 0, 0.38)",
        }}
      >
        <span
          style={{
            width: 9,
            height: 9,
            borderRadius: 999,
            backgroundColor: TEAL,
            boxShadow: `0 0 10px ${TEAL}`,
          }}
        />
        <span
          style={{
            fontFamily: displayFont,
            fontSize: 17,
            fontWeight: 700,
            color: TEAL,
            letterSpacing: "0.05em",
            lineHeight: 1,
          }}
        >
          SPESIAL WEEKEND • CURHAT ANONIM
        </span>
      </div>
    </div>
  );
};

/**
 * Safe-zone center-top hook headline on Frame 0 (no twist spoiler).
 */
export const HookTitleCard: React.FC<{
  readonly enterFrame: number;
  readonly exitFrame: number;
}> = ({ enterFrame, exitFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < enterFrame || frame > exitFrame) return null;

  const dt = frame - enterFrame;
  const pop = spring({ frame: dt, fps, config: { damping: 14, stiffness: 320, mass: 0.7 } });
  const fadeOut = interpolate(frame, [exitFrame - 10, exitFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scale = dt <= 0 ? 1.04 : interpolate(pop, [0, 1], [1.08, 1]);

  return (
    <div
      style={{
        position: "absolute",
        top: 265,
        left: 60,
        right: 60,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        transform: `scale(${scale})`,
        opacity: fadeOut,
        zIndex: 42,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(15, 23, 42, 0.90)",
          border: `2px solid ${AMBER}`,
          borderRadius: 18,
          padding: "16px 26px",
          textAlign: "center",
          boxShadow: "0 14px 36px rgba(0, 0, 0, 0.45)",
        }}
      >
        <div
          style={{
            fontFamily: monoFont,
            fontSize: 22,
            fontWeight: 700,
            color: TEAL,
            letterSpacing: "0.08em",
            marginBottom: 4,
          }}
        >
          JABATAN ADMIN
        </div>
        <div
          style={{
            fontFamily: displayFont,
            fontSize: 38,
            fontWeight: 800,
            color: TEXT_MAIN,
            lineHeight: 1.12,
            letterSpacing: "0.02em",
          }}
        >
          TANGGUNG JAWAB SATU GUDANG
        </div>
      </div>
    </div>
  );
};

/**
 * Compact pill for dramatization notice or story beat chapter label.
 */
export const BeatLabelPill: React.FC<{
  readonly enterFrame: number;
  readonly exitFrame: number;
  readonly title: string;
  readonly subtitle?: string;
  readonly accent?: "teal" | "amber" | "red" | "green";
  readonly top?: number;
}> = ({ enterFrame, exitFrame, title, subtitle, accent = "teal", top = 250 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < enterFrame || frame > exitFrame) return null;

  const dt = frame - enterFrame;
  const enter = spring({ frame: dt, fps, config: { damping: 16, stiffness: 260 } });
  const fadeOut = interpolate(frame, [exitFrame - 10, exitFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const color =
    accent === "amber" ? AMBER : accent === "red" ? RED : accent === "green" ? GREEN : TEAL;

  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 56,
        opacity: Math.min(enter, fadeOut),
        transform: `translateY(${interpolate(enter, [0, 1], [-10, 0])}px)`,
        zIndex: 40,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "inline-flex",
          flexDirection: "column",
          gap: 3,
          backgroundColor: "rgba(15, 23, 42, 0.88)",
          borderLeft: `4px solid ${color}`,
          borderRadius: "6px 14px 14px 6px",
          padding: "10px 18px",
          boxShadow: "0 10px 26px rgba(0,0,0,0.35)",
        }}
      >
        <span
          style={{
            fontFamily: monoFont,
            fontSize: 16,
            fontWeight: 700,
            color,
            letterSpacing: "0.06em",
          }}
        >
          {title}
        </span>
        {subtitle ? (
          <span
            style={{
              fontFamily: bodyFont,
              fontSize: 15,
              fontWeight: 600,
              color: TEXT_MUTED,
            }}
          >
            {subtitle}
          </span>
        ) : null}
      </div>
    </div>
  );
};

/**
 * Clean non-HUD comparison strip for Scene 8 payoff (1 Admin vs 2 Orang).
 */
export const OneVsTwoStrip: React.FC<{
  readonly enterFrame: number;
  readonly exitFrame: number;
}> = ({ enterFrame, exitFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < enterFrame || frame > exitFrame) return null;

  const enter = spring({ frame: frame - enterFrame, fps, config: { damping: 16, stiffness: 240 } });
  const fadeOut = interpolate(frame, [exitFrame - 10, exitFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 255,
        left: 64,
        right: 64,
        display: "flex",
        justifyContent: "center",
        gap: 16,
        opacity: Math.min(enter, fadeOut),
        transform: `translateY(${interpolate(enter, [0, 1], [-12, 0])}px)`,
        zIndex: 42,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          flex: 1,
          backgroundColor: "rgba(15, 23, 42, 0.90)",
          border: "1.5px solid rgba(148, 163, 184, 0.55)",
          borderRadius: 14,
          padding: "12px 16px",
          textAlign: "center",
        }}
      >
        <div style={{ fontFamily: monoFont, fontSize: 14, color: TEXT_MUTED, fontWeight: 700 }}>
          DULU
        </div>
        <div style={{ fontFamily: displayFont, fontSize: 28, color: TEXT_MAIN, fontWeight: 800 }}>
          1 ADMIN
        </div>
      </div>
      <div
        style={{
          flex: 1,
          backgroundColor: "rgba(15, 23, 42, 0.92)",
          border: `2px solid ${AMBER}`,
          borderRadius: 14,
          padding: "12px 16px",
          textAlign: "center",
          boxShadow: "0 10px 28px rgba(245, 158, 11, 0.22)",
        }}
      >
        <div style={{ fontFamily: monoFont, fontSize: 14, color: AMBER, fontWeight: 700 }}>
          SEKARANG
        </div>
        <div style={{ fontFamily: displayFont, fontSize: 28, color: AMBER, fontWeight: 800 }}>
          2 ORANG
        </div>
      </div>
    </div>
  );
};

/**
 * Warm minimal closing card for Scene 8.
 */
export const ClosingCardSw03: React.FC<{ readonly enterFrame: number }> = ({ enterFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < enterFrame) return null;

  const enter = spring({ frame: frame - enterFrame, fps, config: { damping: 16, stiffness: 220 } });

  return (
    <div
      style={{
        position: "absolute",
        bottom: 240,
        left: 64,
        right: 64,
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [18, 0])}px)`,
        zIndex: 44,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(15, 23, 42, 0.92)",
          border: `1.5px solid ${TEAL}`,
          borderRadius: 18,
          padding: "18px 24px",
          textAlign: "center",
          boxShadow: "0 16px 40px rgba(0, 0, 0, 0.45)",
        }}
      >
        <div
          style={{
            fontFamily: monoFont,
            fontSize: 14,
            fontWeight: 700,
            color: TEAL,
            letterSpacing: "0.08em",
            marginBottom: 6,
          }}
        >
          SPESIAL WEEKEND • CURHAT ANONIM
        </div>
        <div
          style={{
            fontFamily: displayFont,
            fontSize: 24,
            fontWeight: 700,
            color: TEXT_MAIN,
            lineHeight: 1.25,
          }}
        >
          Punya cerita kerjaan setara dua orang?
        </div>
        <div
          style={{
            fontFamily: bodyFont,
            fontSize: 16,
            color: TEXT_MUTED,
            marginTop: 6,
          }}
        >
          Tulis di komentar atau DM anonim ke @kokbisa.gini
        </div>
      </div>
    </div>
  );
};
