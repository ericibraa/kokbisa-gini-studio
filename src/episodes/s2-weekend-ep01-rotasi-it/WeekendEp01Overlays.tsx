import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { bodyFont, displayFont, monoFont } from "../../shared/lib/fonts";
import { useViewport } from "../../shared/lib/viewport";

/**
 * Top-left safe-zone badge for Spesial Weekend episodes ("SPESIAL WEEKEND • #01").
 */
export const WeekendSeriesBadge: React.FC<{
  readonly episodeTag?: string;
  readonly opacity?: number;
}> = ({ episodeTag = "CURHAT ANONIM", opacity = 1 }) => {
  const { isLandscape } = useViewport();
  if (opacity <= 0.01) {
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
          backgroundColor: "rgba(15, 23, 42, 0.9)",
          border: "2.5px solid #fbbf24",
          borderRadius: 999,
          padding: "9px 20px",
          boxShadow: "0 10px 26px rgba(0, 0, 0, 0.36)",
          backdropFilter: "blur(6px)",
        }}
      >
        <span
          style={{
            width: 10,
            height: 10,
            borderRadius: 999,
            backgroundColor: "#fbbf24",
            boxShadow: "0 0 10px #fbbf24",
          }}
        />
        <span
          style={{
            fontFamily: displayFont,
            fontSize: 20,
            fontWeight: 700,
            color: "#fbbf24",
            letterSpacing: "0.05em",
          }}
        >
          SPESIAL WEEKEND • #01
        </span>
        <span
          style={{
            fontFamily: monoFont,
            fontSize: 15,
            fontWeight: 700,
            color: "#e2e8f0",
            backgroundColor: "rgba(109, 74, 255, 0.52)",
            borderRadius: 999,
            padding: "3px 11px",
          }}
        >
          {episodeTag}
        </span>
      </div>
    </div>
  );
};

export type ItSystemStatusRow = {
  readonly label: string;
  readonly stateText: string;
  readonly level: "ok" | "warn" | "down";
  readonly unlockFrame?: number;
};

/**
 * Compact dark status card showing live office IT infrastructure (Network, WiFi, Web, CCTV).
 */
export const ItSystemStatusHud: React.FC<{
  readonly title: string;
  readonly rows: readonly ItSystemStatusRow[];
  readonly enterFrame: number;
  readonly exitFrame: number;
  readonly accent?: "red" | "amber" | "green";
  readonly top?: number;
}> = ({ title, rows, enterFrame, exitFrame, accent = "red", top = 238 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { isLandscape } = useViewport();

  if (frame < enterFrame || frame > exitFrame) {
    return null;
  }

  const dt = frame - enterFrame;
  const sp = spring({
    frame: dt,
    fps,
    config: { damping: 14, stiffness: 250, mass: 0.65 },
  });
  const fadeOut = interpolate(frame, [exitFrame - 8, exitFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const borderColor =
    accent === "green"
      ? "rgba(74, 222, 128, 0.72)"
      : accent === "amber"
        ? "rgba(251, 191, 36, 0.72)"
        : "rgba(248, 113, 113, 0.78)";
  const headColor =
    accent === "green" ? "#4ade80" : accent === "amber" ? "#fbbf24" : "#f87171";

  return (
    <div
      style={{
        position: "absolute",
        top: isLandscape ? 54 : top,
        left: isLandscape ? 54 : 56,
        width: isLandscape ? 460 : 418,
        opacity: sp * fadeOut,
        transform: `scale(${interpolate(sp, [0, 1], [0.9, 1])})`,
        transformOrigin: "top left",
        zIndex: 41,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(15, 23, 42, 0.92)",
          border: `2.5px solid ${borderColor}`,
          borderRadius: 20,
          overflow: "hidden",
          boxShadow: "0 18px 40px rgba(2, 6, 23, 0.6)",
          backdropFilter: "blur(8px)",
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(30, 41, 59, 0.95)",
            padding: "12px 18px",
            borderBottom: "1px solid rgba(148, 163, 184, 0.2)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              fontFamily: monoFont,
              fontSize: 22,
              fontWeight: 800,
              color: headColor,
              letterSpacing: "0.06em",
            }}
          >
            {title}
          </span>
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: 99,
              backgroundColor: headColor,
              boxShadow: `0 0 10px ${headColor}`,
              opacity: accent === "red" ? 0.5 + 0.5 * Math.abs(Math.sin(frame * 0.35)) : 1,
            }}
          />
        </div>

        <div style={{ padding: "12px 14px", display: "flex", flexDirection: "column", gap: 8 }}>
          {rows.map((r) => {
            const active = r.unlockFrame === undefined || frame >= r.unlockFrame;
            const effLevel = active ? r.level : "warn";
            const effState = active ? r.stateText : "PROSES...";
            const bg =
              effLevel === "ok"
                ? "rgba(22, 163, 74, 0.2)"
                : effLevel === "warn"
                  ? "rgba(217, 119, 6, 0.22)"
                  : "rgba(220, 38, 38, 0.24)";
            const bd =
              effLevel === "ok"
                ? "rgba(74, 222, 128, 0.45)"
                : effLevel === "warn"
                  ? "rgba(251, 191, 36, 0.48)"
                  : "rgba(248, 113, 113, 0.52)";
            const valCol =
              effLevel === "ok" ? "#4ade80" : effLevel === "warn" ? "#fbbf24" : "#f87171";

            return (
              <div
                key={r.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "8px 12px",
                  borderRadius: 10,
                  backgroundColor: bg,
                  border: `1px solid ${bd}`,
                }}
              >
                <span style={{ fontFamily: bodyFont, fontSize: 21, fontWeight: 700, color: "#f1f5f9" }}>
                  {r.label}
                </span>
                <span style={{ fontFamily: monoFont, fontSize: 18, fontWeight: 800, color: valCol }}>
                  {effState}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/**
 * Dramatic Month-3 total office blackout badge at top-center.
 */
export const Month3BlackoutBanner: React.FC<{
  readonly enterFrame: number;
  readonly exitFrame: number;
}> = ({ enterFrame, exitFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < enterFrame || frame > exitFrame) {
    return null;
  }

  const sp = spring({
    frame: frame - enterFrame,
    fps,
    config: { damping: 12, stiffness: 280, mass: 0.6 },
  });
  const fadeOut = interpolate(frame, [exitFrame - 6, exitFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const flash = 0.72 + 0.28 * Math.abs(Math.sin((frame - enterFrame) * 0.4));

  return (
    <div
      style={{
        position: "absolute",
        top: 238,
        left: 64,
        right: 64,
        display: "flex",
        justifyContent: "center",
        opacity: sp * fadeOut,
        transform: `scale(${interpolate(sp, [0, 1], [0.85, 1])})`,
        zIndex: 47,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(127, 29, 29, 0.96)",
          border: "4px solid #f87171",
          borderRadius: 20,
          padding: "14px 28px",
          boxShadow: `0 8px 0 #7f1d1d, 0 0 36px rgba(239, 68, 68, ${flash * 0.6})`,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: monoFont,
            fontSize: 20,
            fontWeight: 800,
            color: "#fecaca",
            letterSpacing: "0.14em",
          }}
        >
          BULAN KE-3
        </div>
        <div
          style={{
            fontFamily: displayFont,
            fontSize: 40,
            fontWeight: 800,
            color: "#ffffff",
            lineHeight: 1.08,
            marginTop: 4,
          }}
        >
          WIFI • WEB • CCTV MATI TOTAL!
        </div>
      </div>
    </div>
  );
};

/**
 * Floating Homelab skill pill card when Ijal explains Bayu's hobby & expertise.
 */
export const HomelabSkillCard: React.FC<{
  readonly enterFrame: number;
  readonly exitFrame: number;
}> = ({ enterFrame, exitFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < enterFrame || frame > exitFrame) {
    return null;
  }
  const sp = spring({
    frame: frame - enterFrame,
    fps,
    config: { damping: 13, stiffness: 250, mass: 0.65 },
  });
  const fadeOut = interpolate(frame, [exitFrame - 8, exitFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const tags = ["JARINGAN", "WEB APP", "SERVER", "HOMELAB"];
  return (
    <div
      style={{
        position: "absolute",
        top: 248,
        left: 64,
        right: 64,
        display: "flex",
        justifyContent: "center",
        opacity: sp * fadeOut,
        transform: `scale(${interpolate(sp, [0, 1], [0.9, 1])})`,
        zIndex: 43,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: "#faf3e0",
          border: "4.5px solid #1c1917",
          borderRadius: 24,
          padding: "16px 26px",
          boxShadow: "0 8px 0 #b45309, 0 18px 36px rgba(0,0,0,0.45)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
        }}
      >
        <div
          style={{
            fontFamily: displayFont,
            fontSize: 28,
            fontWeight: 700,
            color: "#1c1917",
          }}
        >
          SPESIALISASI BAYU (HOBI HOMELAB)
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center" }}>
          {tags.map((t) => (
            <span
              key={t}
              style={{
                fontFamily: monoFont,
                fontSize: 18,
                fontWeight: 800,
                color: "#1e293b",
                backgroundColor: "#fbbf24",
                border: "2.5px solid #1c1917",
                borderRadius: 999,
                padding: "5px 14px",
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

/**
 * Bright production deploy success badge in Scene 4.
 */
export const DeploySuccessBadge: React.FC<{
  readonly enterFrame: number;
  readonly exitFrame: number;
}> = ({ enterFrame, exitFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < enterFrame || frame > exitFrame) {
    return null;
  }

  const sp = spring({
    frame: frame - enterFrame,
    fps,
    config: { damping: 12, stiffness: 270, mass: 0.6 },
  });
  const fadeOut = interpolate(frame, [exitFrame - 6, exitFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 252,
        left: 64,
        right: 64,
        display: "flex",
        justifyContent: "center",
        opacity: sp * fadeOut,
        transform: `scale(${interpolate(sp, [0, 1], [0.88, 1])}) rotate(-1deg)`,
        zIndex: 45,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: "#14532d",
          border: "4px solid #4ade80",
          borderRadius: 20,
          padding: "14px 28px",
          boxShadow: "0 8px 0 #052e16, 0 18px 34px rgba(0, 0, 0, 0.48)",
          display: "flex",
          alignItems: "center",
          gap: 14,
        }}
      >
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" fill="#22c55e" />
          <path d="M7.5 12.5l3 3 6-6.5" stroke="#052e16" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div>
          <div style={{ fontFamily: monoFont, fontSize: 18, fontWeight: 800, color: "#86efac", letterSpacing: "0.08em" }}>
            APLIKASI BARU • TEST LANGSUNG
          </div>
          <div style={{ fontFamily: displayFont, fontSize: 34, fontWeight: 800, color: "#ffffff", lineHeight: 1.05 }}>
            DEPLOY PROD: 0 ERROR
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Punchy [SENSOR] censor bar snapped over Ijal's mouth during the Opsi-1 bleep span.
 */
export const CensorBarOverlay: React.FC<{
  readonly startFrame: number;
  readonly endFrame: number;
}> = ({ startFrame, endFrame }) => {
  const frame = useCurrentFrame();
  if (frame < startFrame || frame > endFrame + 4) {
    return null;
  }

  const dt = frame - startFrame;
  const shakeX = Math.sin(dt * 1.9) * 5;
  const shakeY = Math.cos(dt * 2.3) * 3;
  const pop = interpolate(dt, [0, 2], [0.85, 1.06], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 55 }}>
      {/* Centered cleanly over Ijal's mouth in CloseUp */}
      <div
        style={{
          position: "absolute",
          top: 982,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            transform: `translate(${shakeX}px, ${shakeY}px) scale(${pop}) rotate(-3deg)`,
            backgroundColor: "#dc2626",
            border: "5px solid #1c1917",
            borderRadius: 16,
            padding: "14px 36px",
            boxShadow: "0 8px 0 #7f1d1d, 0 18px 40px rgba(0, 0, 0, 0.72)",
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <span
            style={{
              fontFamily: monoFont,
              fontSize: 42,
              fontWeight: 900,
              color: "#ffffff",
              letterSpacing: "0.14em",
            }}
          >
            [SENSOR]
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Clean closing CTA card inviting viewer DMs for next Spesial Weekend episode.
 */
export const WeekendNextCtaCard: React.FC<{
  readonly enterFrame?: number;
}> = ({ enterFrame = 4 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < enterFrame) {
    return null;
  }

  const sp = spring({
    frame: frame - enterFrame,
    fps,
    config: { damping: 13, stiffness: 260, mass: 0.6 },
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 236,
        left: 64,
        right: 64,
        display: "flex",
        justifyContent: "center",
        opacity: sp,
        transform: `scale(${interpolate(sp, [0, 1], [0.88, 1])}) rotate(-1deg)`,
        zIndex: 45,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: "#fbbf24",
          border: "4.5px solid #1c1917",
          borderRadius: 22,
          padding: "14px 30px",
          boxShadow: "0 8px 0 #b45309, 0 18px 36px rgba(0, 0, 0, 0.45)",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: displayFont,
            fontSize: 38,
            fontWeight: 800,
            color: "#1c1917",
            lineHeight: 1.08,
          }}
        >
          NEXT CERITA SIAPA?
        </div>
        <div
          style={{
            fontFamily: bodyFont,
            fontSize: 22,
            fontWeight: 800,
            color: "#451a03",
            marginTop: 4,
          }}
        >
          Kirim curhatan kantormu via DM @kokbisa.gini
        </div>
      </div>
    </div>
  );
};
