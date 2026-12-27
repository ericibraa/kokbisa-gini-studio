import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { bodyFont, displayFont, monoFont } from "../../shared/lib/fonts";

const TEAL = "#14B8A6";
const RED = "#EF4444";
const AMBER = "#F59E0B";
const GREEN = "#22C55E";
const SLATE_BG = "rgba(15, 23, 42, 0.92)";
const TEXT_MAIN = "#F8FAFC";
const TEXT_MUTED = "#94A3B8";

/**
 * Top-left safe-zone permanent badge for Spesial Weekend #02.
 * Positioned at top: 185px, max-height 48px, teal accent.
 */
export const WeekendBadge: React.FC<{
  readonly opacity?: number;
}> = ({ opacity = 1 }) => {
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
          backdropFilter: "blur(6px)",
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
            fontSize: 18,
            fontWeight: 700,
            color: TEAL,
            letterSpacing: "0.05em",
            lineHeight: 1,
          }}
        >
          SPESIAL WEEKEND • #02
        </span>
        <span
          style={{
            color: "rgba(148, 163, 184, 0.55)",
            fontSize: 16,
            lineHeight: 1,
          }}
        >
          |
        </span>
        <span
          style={{
            fontFamily: monoFont,
            fontSize: 13,
            fontWeight: 700,
            color: TEXT_MAIN,
            letterSpacing: "0.06em",
            lineHeight: 1,
          }}
        >
          CURHAT ANONIM
        </span>
      </div>
    </div>
  );
};

/**
 * High-impact opening stamp pill: "GAJI 5,9 JT • DENDA 150 JT".
 */
export const HookPill: React.FC<{
  readonly enterFrame: number;
  readonly exitFrame: number;
  readonly topText: string;
  readonly bottomText: string;
}> = ({ enterFrame, exitFrame, topText, bottomText }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < enterFrame || frame > exitFrame) return null;

  const dt = frame - enterFrame;
  const slam = spring({
    frame: dt,
    fps,
    config: { damping: 12, stiffness: 360, mass: 0.6 },
  });
  const fadeOut = interpolate(frame, [exitFrame - 10, exitFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Frame 0 is immediately visible at high impact (no invisible fade-in frames)
  const scale = dt <= 0 ? 1.08 : interpolate(slam, [0, 1], [1.14, 1]);
  const rotate = dt <= 0 ? -2.4 : interpolate(slam, [0, 1], [-3.2, -1.6]);

  return (
    <div
      style={{
        position: "absolute",
        top: 256,
        left: 56,
        right: 148,
        display: "flex",
        justifyContent: "center",
        opacity: fadeOut,
        zIndex: 44,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          transform: `scale(${scale}) rotate(${rotate}deg)`,
          backgroundColor: SLATE_BG,
          border: `3px solid ${RED}`,
          borderRadius: 24,
          padding: "20px 30px",
          boxShadow: "0 18px 46px rgba(239, 68, 68, 0.34), 0 0 0 1px rgba(255,255,255,0.06)",
          textAlign: "center",
          width: "100%",
        }}
      >
        <div
          style={{
            fontFamily: monoFont,
            fontSize: 28,
            fontWeight: 700,
            color: TEXT_MAIN,
            letterSpacing: "0.04em",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {topText}
        </div>
        <div
          style={{
            fontFamily: displayFont,
            fontSize: 54,
            fontWeight: 700,
            color: RED,
            letterSpacing: "0.01em",
            lineHeight: 1.08,
            marginTop: 4,
            textShadow: "0 4px 20px rgba(239, 68, 68, 0.45)",
          }}
        >
          {bottomText}
        </div>
      </div>
    </div>
  );
};

/**
 * Clean anonymous sender lower-third pill ("FAJAR • SAMARAN").
 */
export const SenderTagPill: React.FC<{
  readonly enterFrame: number;
  readonly exitFrame: number;
  readonly label?: string;
  readonly sublabel?: string;
}> = ({
  enterFrame,
  exitFrame,
  label = "FAJAR • SAMARAN",
  sublabel = "SUMBER: DM ANONIM",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < enterFrame || frame > exitFrame) return null;
  const sp = spring({
    frame: frame - enterFrame,
    fps,
    config: { damping: 16, stiffness: 260, mass: 0.7 },
  });
  const fadeOut = interpolate(frame, [exitFrame - 10, exitFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 256,
        left: 56,
        opacity: sp * fadeOut,
        transform: `translateX(${interpolate(sp, [0, 1], [-24, 0])}px)`,
        zIndex: 43,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          backgroundColor: SLATE_BG,
          border: `1.5px solid ${TEAL}`,
          borderRadius: 18,
          padding: "12px 20px",
          boxShadow: "0 12px 28px rgba(0,0,0,0.42)",
        }}
      >
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 12,
            backgroundColor: "rgba(20, 184, 166, 0.16)",
            border: `1.5px solid ${TEAL}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 12c2.485 0 4.5-2.015 4.5-4.5S14.485 3 12 3 7.5 5.015 7.5 7.5 9.515 12 12 12Z"
              stroke={TEAL}
              strokeWidth="2"
            />
            <path
              d="M4.5 20.25c0-3.314 3.358-6 7.5-6s7.5 2.686 7.5 6"
              stroke={TEAL}
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <div>
          <div
            style={{
              fontFamily: displayFont,
              fontSize: 26,
              fontWeight: 700,
              color: TEXT_MAIN,
              lineHeight: 1.05,
            }}
          >
            {label}
          </div>
          <div
            style={{
              fontFamily: monoFont,
              fontSize: 13,
              fontWeight: 700,
              color: TEAL,
              letterSpacing: "0.06em",
              marginTop: 4,
            }}
          >
            {sublabel}
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Single big-number card for Scene 2 Stage 1 (ODP timeline & salary/penalty).
 */
export const ContractTimelineCard: React.FC<{
  readonly enterFrame: number;
  readonly exitFrame: number;
  readonly mode: "odp" | "total_lock";
  readonly headline: string;
  readonly bigValue: string;
  readonly subtext: string;
  readonly segments?: readonly { readonly label: string; readonly color: string; readonly weight: number }[];
}> = ({ enterFrame, exitFrame, mode, headline, bigValue, subtext, segments }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < enterFrame || frame > exitFrame) return null;

  const dt = frame - enterFrame;
  const sp = spring({ frame: dt, fps, config: { damping: 14, stiffness: 230, mass: 0.7 } });
  const fadeOut = interpolate(frame, [exitFrame - 10, exitFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const borderColor = mode === "total_lock" ? RED : TEAL;

  return (
    <div
      style={{
        position: "absolute",
        top: 256,
        left: 56,
        right: 148,
        opacity: sp * fadeOut,
        transform: `translateY(${interpolate(sp, [0, 1], [18, 0])}px)`,
        zIndex: 43,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: SLATE_BG,
          border: `1.5px solid ${borderColor}`,
          borderRadius: 24,
          padding: "24px 28px",
          boxShadow: "0 18px 42px rgba(0, 0, 0, 0.45)",
          backdropFilter: "blur(8px)",
        }}
      >
        <div
          style={{
            fontFamily: monoFont,
            fontSize: 23,
            fontWeight: 700,
            color: borderColor,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
        >
          {headline}
        </div>
        <div
          style={{
            fontFamily: displayFont,
            fontSize: 64,
            fontWeight: 700,
            color: TEXT_MAIN,
            lineHeight: 1.04,
            marginTop: 10,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {bigValue}
        </div>
        <div
          style={{
            fontFamily: bodyFont,
            fontSize: 22,
            fontWeight: 600,
            color: TEXT_MUTED,
            marginTop: 8,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {subtext}
        </div>
        {segments && segments.length > 0 && (
          <div style={{ marginTop: 20 }}>
            <div
              style={{
                display: "flex",
                height: 18,
                borderRadius: 999,
                overflow: "hidden",
                gap: 4,
              }}
            >
              {segments.map((seg, i) => {
                const prog = interpolate(dt, [i * 6, i * 6 + 18], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.out(Easing.cubic),
                });
                return (
                  <div
                    key={seg.label}
                    style={{
                      flex: seg.weight * Math.max(0.02, prog),
                      backgroundColor: seg.color,
                      borderRadius: 999,
                    }}
                  />
                );
              })}
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: 10,
                gap: 8,
              }}
            >
              {segments.map((seg) => (
                <span
                  key={seg.label}
                  style={{
                    fontFamily: monoFont,
                    fontSize: 13,
                    fontWeight: 700,
                    color: seg.color,
                  }}
                >
                  {seg.label}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * Animated two-bar comparison card: "+500 RB (+9,3%)" vs "+50 JT (+50%)".
 * Explicitly prints "100x kenaikan gaji sebulan".
 */
export const MathBarCompareCard: React.FC<{
  readonly enterFrame: number;
  readonly exitFrame: number;
  readonly raiseLabel: string;
  readonly raiseSub: string;
  readonly penaltyLabel: string;
  readonly penaltySub: string;
  readonly multiplierBadge: string;
}> = ({
  enterFrame,
  exitFrame,
  raiseLabel,
  raiseSub,
  penaltyLabel,
  penaltySub,
  multiplierBadge,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < enterFrame || frame > exitFrame) return null;

  const dt = frame - enterFrame;
  const sp = spring({ frame: dt, fps, config: { damping: 14, stiffness: 240, mass: 0.7 } });
  const fadeOut = interpolate(frame, [exitFrame - 10, exitFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const raisePct = interpolate(dt, [4, 24], [0, 12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const penPct = interpolate(dt, [10, 34], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 256,
        left: 56,
        right: 148,
        opacity: sp * fadeOut,
        transform: `translateY(${interpolate(sp, [0, 1], [16, 0])}px)`,
        zIndex: 43,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: SLATE_BG,
          border: `1.5px solid ${RED}`,
          borderRadius: 24,
          padding: "24px 28px",
          boxShadow: "0 18px 42px rgba(0, 0, 0, 0.48)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 18,
            gap: 12,
          }}
        >
          <span
            style={{
              fontFamily: monoFont,
              fontSize: 18,
              fontWeight: 700,
              color: AMBER,
              letterSpacing: "0.06em",
            }}
          >
            PERBANDINGAN NAIK
          </span>
          <span
            style={{
              fontFamily: monoFont,
              fontSize: 18,
              fontWeight: 700,
              color: "#fff",
              backgroundColor: RED,
              padding: "6px 14px",
              borderRadius: 999,
              whiteSpace: "nowrap",
            }}
          >
            {multiplierBadge}
          </span>
        </div>

        {/* Raise bar */}
        <div style={{ marginBottom: 18 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 6 }}>
            <span style={{ fontFamily: bodyFont, fontSize: 25, fontWeight: 700, color: "#E2E8F0" }}>
              {raiseSub}
            </span>
            <span
              style={{
                fontFamily: displayFont,
                fontSize: 34,
                fontWeight: 700,
                color: GREEN,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {raiseLabel}
            </span>
          </div>
          <div style={{ height: 22, backgroundColor: "rgba(148,163,184,0.16)", borderRadius: 999, overflow: "hidden" }}>
            <div style={{ width: `${raisePct}%`, height: "100%", backgroundColor: GREEN, borderRadius: 999 }} />
          </div>
        </div>

        {/* Penalty bar */}
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 6 }}>
            <span style={{ fontFamily: bodyFont, fontSize: 25, fontWeight: 700, color: "#E2E8F0" }}>
              {penaltySub}
            </span>
            <span
              style={{
                fontFamily: displayFont,
                fontSize: 40,
                fontWeight: 700,
                color: RED,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {penaltyLabel}
            </span>
          </div>
          <div style={{ height: 26, backgroundColor: "rgba(148,163,184,0.16)", borderRadius: 999, overflow: "hidden" }}>
            <div
              style={{
                width: `${penPct}%`,
                height: "100%",
                background: `linear-gradient(90deg, ${AMBER} 0%, ${RED} 100%)`,
                borderRadius: 999,
                boxShadow: "0 0 18px rgba(239, 68, 68, 0.5)",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Clean digital + SVG clock HUD spinning from 16:30 to 19:00 for Scene 3.
 */
export const ClockSpinHUD: React.FC<{
  readonly enterFrame: number;
  readonly exitFrame: number;
}> = ({ enterFrame, exitFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < enterFrame || frame > exitFrame) return null;

  const dt = frame - enterFrame;
  const sp = spring({ frame: dt, fps, config: { damping: 14, stiffness: 250, mass: 0.7 } });
  const fadeOut = interpolate(frame, [exitFrame - 8, exitFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const totalMin = Math.round(
    interpolate(dt, [6, 54], [16 * 60 + 30, 19 * 60], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    }),
  );
  const hh = String(Math.floor(totalMin / 60)).padStart(2, "0");
  const mm = String(totalMin % 60).padStart(2, "0");
  const isLate = totalMin >= 18 * 60;

  return (
    <div
      style={{
        position: "absolute",
        top: 256,
        left: 56,
        right: 148,
        display: "flex",
        justifyContent: "flex-start",
        opacity: sp * fadeOut,
        zIndex: 44,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 18,
          backgroundColor: SLATE_BG,
          border: `2px solid ${isLate ? RED : AMBER}`,
          borderRadius: 22,
          padding: "16px 26px",
          boxShadow: "0 14px 34px rgba(0,0,0,0.42)",
        }}
      >
        <svg width="46" height="46" viewBox="0 0 48 48" fill="none">
          <circle cx="24" cy="24" r="20" stroke={isLate ? RED : AMBER} strokeWidth="3.5" />
          <line
            x1="24"
            y1="24"
            x2={24 + 10 * Math.cos(((totalMin / 60) % 12) * (Math.PI / 6) - Math.PI / 2)}
            y2={24 + 10 * Math.sin(((totalMin / 60) % 12) * (Math.PI / 6) - Math.PI / 2)}
            stroke={TEXT_MAIN}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <line
            x1="24"
            y1="24"
            x2={24 + 14 * Math.cos((totalMin % 60) * (Math.PI / 30) - Math.PI / 2)}
            y2={24 + 14 * Math.sin((totalMin % 60) * (Math.PI / 30) - Math.PI / 2)}
            stroke={isLate ? RED : AMBER}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
        <div>
          <div style={{ fontFamily: monoFont, fontSize: 13, fontWeight: 700, color: TEXT_MUTED }}>
            JAM PULANG REALITAS
          </div>
          <div
            style={{
              fontFamily: monoFont,
              fontSize: 48,
              fontWeight: 700,
              color: isLate ? RED : TEXT_MAIN,
              lineHeight: 1.05,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {hh}:{mm}
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Scene 3 Overtime & Locked Diploma Vault card (replaces Blender hrd_vault).
 */
export const OvertimeVaultCard: React.FC<{
  readonly enterFrame: number;
  readonly exitFrame: number;
  readonly showVaultLock?: boolean;
}> = ({ enterFrame, exitFrame, showVaultLock = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < enterFrame || frame > exitFrame) return null;

  const dt = frame - enterFrame;
  const sp = spring({ frame: dt, fps, config: { damping: 14, stiffness: 240, mass: 0.7 } });
  const fadeOut = interpolate(frame, [exitFrame - 10, exitFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 256,
        left: 56,
        right: 148,
        opacity: sp * fadeOut,
        transform: `translateY(${interpolate(sp, [0, 1], [16, 0])}px)`,
        zIndex: 43,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: SLATE_BG,
          border: `2px solid ${AMBER}`,
          borderRadius: 24,
          padding: "24px 28px",
          boxShadow: "0 18px 42px rgba(0,0,0,0.48)",
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            alignSelf: "flex-start",
            backgroundColor: "rgba(245, 158, 11, 0.16)",
            border: `1.5px solid ${AMBER}`,
            borderRadius: 12,
            padding: "8px 16px",
            fontFamily: monoFont,
            fontSize: 22,
            fontWeight: 700,
            color: "#FDE68A",
            letterSpacing: "0.02em",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          Rp150 JT ÷ Rp25 RB/JAM = 6.000 JAM
        </div>
        <div
          style={{
            fontFamily: displayFont,
            fontSize: 60,
            fontWeight: 700,
            color: TEXT_MAIN,
            lineHeight: 1.04,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          6.000 JAM
        </div>
        <div style={{ fontFamily: bodyFont, fontSize: 24, fontWeight: 700, color: "#E2E8F0", lineHeight: 1.25 }}>
          Setara ~2.000 hari kerja (~8 thn) • maks 3 jam/hari
        </div>

        {showVaultLock && (
          <div
            style={{
              marginTop: 6,
              display: "flex",
              alignItems: "center",
              gap: 14,
              backgroundColor: "rgba(239, 68, 68, 0.14)",
              border: `1.5px solid ${RED}`,
              borderRadius: 16,
              padding: "12px 18px",
            }}
          >
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
              <rect x="4" y="10" width="16" height="11" rx="2" stroke={RED} strokeWidth="2.2" />
              <path d="M8 10V7a4 4 0 0 1 8 0v3" stroke={RED} strokeWidth="2.2" strokeLinecap="round" />
              <circle cx="12" cy="15.5" r="1.5" fill={RED} />
            </svg>
            <div>
              <div style={{ fontFamily: displayFont, fontSize: 26, fontWeight: 700, color: RED, lineHeight: 1.08 }}>
                IJAZAH ASLI DITAHAN
              </div>
              <div style={{ fontFamily: monoFont, fontSize: 16, fontWeight: 700, color: "#E2E8F0", marginTop: 4 }}>
                STATUS: TERKUNCI DI BRANKAS HRD
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * Scene 5 fictitious censored invoice envelope ("PT [DISAMARKAN]", "Rp 150.000.000", "000-XXX-XXXX").
 * Held for 3.5-4 seconds with gentle slow push-in.
 */
export const InvoiceEnvelopeOverlay: React.FC<{
  readonly enterFrame: number;
  readonly exitFrame: number;
}> = ({ enterFrame, exitFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < enterFrame || frame > exitFrame) return null;

  const dt = frame - enterFrame;
  const sp = spring({ frame: dt, fps, config: { damping: 14, stiffness: 220, mass: 0.75 } });
  const pushIn = interpolate(frame, [enterFrame, exitFrame], [1, 1.055], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(frame, [exitFrame - 10, exitFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 245,
        left: 64,
        right: 144,
        opacity: sp * fadeOut,
        transform: `scale(${interpolate(sp, [0, 1], [0.88, 1]) * pushIn}) translateY(${interpolate(sp, [0, 1], [40, 0])}px)`,
        zIndex: 46,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: "#FAF8F5",
          border: `3px solid ${RED}`,
          borderRadius: 20,
          padding: "28px 30px",
          boxShadow: "0 26px 64px rgba(0, 0, 0, 0.65)",
          position: "relative",
          color: "#0F172A",
        }}
      >
        {/* Stamp top-right */}
        <div
          style={{
            position: "absolute",
            top: 18,
            right: 20,
            border: `2.5px solid ${RED}`,
            color: RED,
            fontFamily: monoFont,
            fontSize: 13,
            fontWeight: 700,
            padding: "4px 10px",
            borderRadius: 6,
            transform: "rotate(6deg)",
            letterSpacing: "0.08em",
          }}
        >
          SURAT TAGIHAN
        </div>

        <div style={{ fontFamily: monoFont, fontSize: 18, fontWeight: 700, color: "#334155", letterSpacing: "0.06em" }}>
          DARI:
        </div>
        <div
          style={{
            display: "inline-block",
            backgroundColor: "#0F172A",
            color: "#F8FAFC",
            fontFamily: monoFont,
            fontSize: 24,
            fontWeight: 700,
            padding: "6px 14px",
            borderRadius: 6,
            marginTop: 6,
            letterSpacing: "0.04em",
          }}
        >
          PT [DISAMARKAN]
        </div>

        <div
          style={{
            height: 2,
            backgroundColor: "#CBD5E1",
            margin: "20px 0",
          }}
        />

        <div style={{ fontFamily: monoFont, fontSize: 19, fontWeight: 700, color: "#334155" }}>
          TOTAL DENDA IKATAN DINAS
        </div>
        <div
          style={{
            fontFamily: displayFont,
            fontSize: 64,
            fontWeight: 700,
            color: RED,
            lineHeight: 1.06,
            marginTop: 4,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          Rp 150.000.000
        </div>

        <div
          style={{
            marginTop: 22,
            backgroundColor: "#FEE2E2",
            border: "2px dashed #EF4444",
            borderRadius: 12,
            padding: "14px 18px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <div style={{ fontFamily: monoFont, fontSize: 16, fontWeight: 700, color: "#991B1B" }}>
              TRANSFER KE REKENING
            </div>
            <div
              style={{
                fontFamily: monoFont,
                fontSize: 30,
                fontWeight: 700,
                color: "#0F172A",
                letterSpacing: "0.06em",
                marginTop: 4,
              }}
            >
              000-XXX-XXXX
            </div>
          </div>
          <span
            style={{
              backgroundColor: "#0F172A",
              color: "#94A3B8",
              fontFamily: monoFont,
              fontSize: 12,
              fontWeight: 700,
              padding: "4px 8px",
              borderRadius: 4,
            }}
          >
            [SENSOR]
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * Scene 6 animated SVG Streisand Effect diagram.
 * "TAGIH AGRESIF" button radiates animated dashed lines to 3 exploding pills.
 */
export const StreisandDiagramCard: React.FC<{
  readonly enterFrame: number;
  readonly exitFrame: number;
}> = ({ enterFrame, exitFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < enterFrame || frame > exitFrame) return null;

  const dt = frame - enterFrame;
  const sp = spring({ frame: dt, fps, config: { damping: 14, stiffness: 220, mass: 0.7 } });
  const fadeOut = interpolate(frame, [exitFrame - 10, exitFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dashOffset = interpolate(dt, [4, 24], [300, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const pills = [
    { label: "KONTRAK\nBERLAPIS", delay: 10, color: AMBER },
    { label: "LEMBUR\n25 RB", delay: 16, color: TEAL },
    { label: "TAHAN\nIJAZAH", delay: 22, color: RED },
  ];

  return (
    <div
      style={{
        position: "absolute",
        top: 240,
        left: 52,
        right: 144,
        opacity: sp * fadeOut,
        zIndex: 44,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: SLATE_BG,
          border: `1.5px solid ${TEAL}`,
          borderRadius: 24,
          padding: "22px 24px",
          boxShadow: "0 18px 46px rgba(0,0,0,0.52)",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: monoFont,
            fontSize: 15,
            fontWeight: 700,
            color: TEAL,
            letterSpacing: "0.08em",
            marginBottom: 14,
          }}
        >
          STREISAND EFFECT
        </div>

        {/* Red Trigger Button */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            backgroundColor: RED,
            color: "#FFF",
            fontFamily: displayFont,
            fontSize: 28,
            fontWeight: 700,
            padding: "12px 26px",
            borderRadius: 999,
            boxShadow: "0 0 26px rgba(239, 68, 68, 0.55)",
          }}
        >
          TAGIH AGRESIF
        </div>

        {/* Animated SVG Connector Lines */}
        <svg
          width="100%"
          height="58"
          viewBox="0 0 600 58"
          style={{ display: "block", margin: "2px auto 0" }}
        >
          <path
            d="M300 0 C300 28, 100 18, 100 58"
            fill="none"
            stroke={AMBER}
            strokeWidth="3.5"
            strokeDasharray="300"
            strokeDashoffset={dashOffset}
          />
          <path
            d="M300 0 L300 58"
            fill="none"
            stroke={TEAL}
            strokeWidth="3.5"
            strokeDasharray="300"
            strokeDashoffset={dashOffset}
          />
          <path
            d="M300 0 C300 28, 500 18, 500 58"
            fill="none"
            stroke={RED}
            strokeWidth="3.5"
            strokeDasharray="300"
            strokeDashoffset={dashOffset}
          />
        </svg>

        {/* 3 Exploding Outcome Pills */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: 10,
          }}
        >
          {pills.map((pill) => {
            const psp = spring({
              frame: Math.max(0, dt - pill.delay),
              fps,
              config: { damping: 12, stiffness: 280, mass: 0.65 },
            });
            return (
              <div
                key={pill.label}
                style={{
                  flex: 1,
                  opacity: dt >= pill.delay ? psp : 0,
                  transform: `scale(${interpolate(psp, [0, 1], [0.7, 1])})`,
                  backgroundColor: "rgba(15, 23, 42, 0.96)",
                  border: `2.5px solid ${pill.color}`,
                  borderRadius: 16,
                  padding: "16px 10px",
                  fontFamily: displayFont,
                  fontSize: 24,
                  fontWeight: 700,
                  color: pill.color,
                  lineHeight: 1.15,
                  whiteSpace: "pre-line",
                  letterSpacing: "0.02em",
                }}
              >
                {pill.label}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/**
 * Scene 7 verdict card: "DIAM = AMAN" vs "RIBUT = RUGI REPUTASI".
 */
export const ComparisonVerdictCard: React.FC<{
  readonly enterFrame: number;
  readonly exitFrame: number;
}> = ({ enterFrame, exitFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < enterFrame || frame > exitFrame) return null;

  const dt = frame - enterFrame;
  const sp = spring({ frame: dt, fps, config: { damping: 14, stiffness: 240, mass: 0.7 } });
  const fadeOut = interpolate(frame, [exitFrame - 10, exitFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 256,
        left: 56,
        right: 148,
        display: "flex",
        gap: 14,
        opacity: sp * fadeOut,
        zIndex: 43,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          flex: 1,
          backgroundColor: SLATE_BG,
          border: `2px solid ${GREEN}`,
          borderRadius: 20,
          padding: "20px 18px",
          textAlign: "center",
        }}
      >
        <div style={{ fontFamily: monoFont, fontSize: 14, fontWeight: 700, color: GREEN }}>
          PILIHAN 1
        </div>
        <div style={{ fontFamily: displayFont, fontSize: 32, fontWeight: 700, color: TEXT_MAIN, marginTop: 6 }}>
          DIAM = AMAN
        </div>
      </div>
      <div
        style={{
          flex: 1,
          backgroundColor: SLATE_BG,
          border: `2px solid ${RED}`,
          borderRadius: 20,
          padding: "20px 18px",
          textAlign: "center",
        }}
      >
        <div style={{ fontFamily: monoFont, fontSize: 14, fontWeight: 700, color: RED }}>
          PILIHAN 2
        </div>
        <div style={{ fontFamily: displayFont, fontSize: 30, fontWeight: 700, color: TEXT_MAIN, marginTop: 6 }}>
          RIBUT = RUGI
        </div>
        <div style={{ fontFamily: monoFont, fontSize: 13, fontWeight: 700, color: RED, marginTop: 2 }}>
          REPUTASI
        </div>
      </div>
    </div>
  );
};

/**
 * Scene 7 closing CTA card (2.5s / 75f).
 */
export const ClosingCtaCard: React.FC<{
  readonly enterFrame: number;
}> = ({ enterFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < enterFrame) return null;

  const sp = spring({
    frame: frame - enterFrame,
    fps,
    config: { damping: 14, stiffness: 250, mass: 0.7 },
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 266,
        left: 56,
        right: 148,
        opacity: sp,
        transform: `translateY(${interpolate(sp, [0, 1], [18, 0])}px)`,
        zIndex: 45,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: SLATE_BG,
          border: `2px solid ${TEAL}`,
          borderRadius: 24,
          padding: "24px 28px",
          boxShadow: "0 18px 46px rgba(20, 184, 166, 0.28)",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: monoFont,
            fontSize: 15,
            fontWeight: 700,
            color: TEAL,
            letterSpacing: "0.08em",
          }}
        >
          CERITA KANTOR LAIN?
        </div>
        <div
          style={{
            fontFamily: displayFont,
            fontSize: 38,
            fontWeight: 700,
            color: TEXT_MAIN,
            lineHeight: 1.12,
            marginTop: 8,
          }}
        >
          DM ANONIM @kokbisa.gini
        </div>
        <div
          style={{
            fontFamily: bodyFont,
            fontSize: 18,
            fontWeight: 600,
            color: TEXT_MUTED,
            marginTop: 8,
          }}
        >
          Identitas &amp; instansi selalu disamarkan
        </div>
      </div>
    </div>
  );
};
