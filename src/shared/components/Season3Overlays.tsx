import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { bodyFont, displayFont, monoFont } from "../lib/fonts";

/**
 * Top-left safe-zone series badge for Season 3 ("CERITA IJAL • S3"), y: 156px on 9:16.
 */
export const Season3Badge: React.FC<{
  readonly episodeLabel?: string;
  readonly opacity?: number;
  readonly accentColor?: string;
}> = ({ episodeLabel, opacity = 1, accentColor = "#2dd4bf" }) => {
  if (opacity <= 0.01) return null;
  return (
    <div
      style={{
        position: "absolute",
        top: 156,
        left: 56,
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
            borderRadius: "50%",
            backgroundColor: accentColor,
            display: "inline-block",
          }}
        />
        <span
          style={{
            fontFamily: monoFont,
            fontSize: 20,
            fontWeight: 800,
            color: "#f8fafc",
            letterSpacing: "0.08em",
          }}
        >
          CERITA IJAL • S3
        </span>
        {episodeLabel && (
          <span
            style={{
              fontFamily: monoFont,
              fontSize: 18,
              fontWeight: 800,
              color: "#0f172a",
              backgroundColor: accentColor,
              borderRadius: 999,
              padding: "3px 11px",
              letterSpacing: "0.04em",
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
 * Muted-first Frame-0 hook headline card seated below SeriesBadge inside 9:16 safe zone.
 */
export const S3HookHeadline: React.FC<{
  readonly text: string;
  readonly subtext?: string;
  readonly enterFrame?: number;
  readonly exitFrame?: number;
  readonly accentColor?: string;
  readonly top?: number;
  readonly centered?: boolean;
  readonly subtextColor?: string;
}> = ({
  text,
  subtext,
  enterFrame = 0,
  exitFrame = 95,
  accentColor = "#fbbf24",
  top = 236,
  centered = false,
  subtextColor = "#0b1120",
}) => {
  const frame = useCurrentFrame();
  if (frame < enterFrame || frame > exitFrame) return null;

  const fadeIn =
    enterFrame === 0
      ? 1
      : interpolate(frame, [enterFrame, enterFrame + 8], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  const fadeOut = interpolate(frame, [exitFrame - 12, exitFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = Math.min(fadeIn, fadeOut);
  const rise =
    enterFrame === 0
      ? 0
      : interpolate(frame, [enterFrame, enterFrame + 10], [14, 0], {
          easing: Easing.out(Easing.cubic),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  return (
    <div
      style={{
        position: "absolute",
        top,
        left: centered ? 68 : 56,
        right: centered ? 68 : 140,
        opacity,
        transform: `translateY(${rise}px)`,
        zIndex: 41,
        pointerEvents: "none",
        display: "flex",
        flexDirection: "column",
        alignItems: centered ? "center" : "flex-start",
        textAlign: centered ? "center" : "left",
        gap: 10,
      }}
    >
      <div
        style={{
          fontFamily: displayFont,
          fontSize: 50,
          fontWeight: 700,
          lineHeight: 1.06,
          color: "#ffffff",
          WebkitTextStroke: "10px #0f172a",
          paintOrder: "stroke fill",
          textShadow: "0 10px 26px rgba(0,0,0,0.82)",
          whiteSpace: "pre-line",
        }}
      >
        {text}
      </div>
      {subtext && (
        <div
          style={{
            backgroundColor: accentColor,
            color: subtextColor,
            border: "3px solid #0f172a",
            fontFamily: monoFont,
            fontSize: 26,
            fontWeight: 900,
            padding: "9px 22px",
            borderRadius: 10,
            boxShadow: "0 5px 0 #0f172a, 0 10px 22px rgba(0,0,0,0.52)",
            letterSpacing: "0.07em",
          }}
        >
          {subtext}
        </div>
      )}
    </div>
  );
};

/**
 * Corporate vendor slide overlay (`PT LAMA — PROJECT PROPOSAL`) for S3 Ep 1 & Ep 4.
 * Supports highlighted large metadata callout zoom (>=28-32px) so muted 9:16 viewers read instantly.
 */
export const ProposalSlideOverlay: React.FC<{
  readonly variant?: "ep1_old_template" | "ep4_rev_38";
  readonly enterFrame?: number;
  readonly highlightFrame?: number;
  readonly exitFrame?: number;
}> = ({
  variant = "ep1_old_template",
  enterFrame = 0,
  highlightFrame = 36,
  exitFrame = 9999,
}) => {
  const frame = useCurrentFrame();
  if (frame < enterFrame || frame > exitFrame) return null;

  const pop = interpolate(frame, [enterFrame, enterFrame + 12], [0.92, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeIn = interpolate(frame, [enterFrame, enterFrame + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(frame, [exitFrame - 10, exitFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const push = interpolate(frame, [enterFrame, highlightFrame + 75], [1, 1.045], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const hlT = interpolate(frame, [highlightFrame, highlightFrame + 12], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const isEp4 = variant === "ep4_rev_38";

  return (
    <AbsoluteFill
      style={{
        backgroundColor: `rgba(10, 15, 28, ${0.9 * Math.min(fadeIn, fadeOut)})`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 58px 220px 58px",
        zIndex: 38,
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 920,
          backgroundColor: "#faf8f4",
          borderRadius: 24,
          border: "5px solid #1c1917",
          boxShadow: "0 18px 0 rgba(15, 23, 42, 0.42), 0 28px 60px rgba(0, 0, 0, 0.45)",
          overflow: "hidden",
          transform: `scale(${pop * push})`,
          opacity: Math.min(fadeIn, fadeOut),
          fontFamily: bodyFont,
        }}
      >
        {/* Top corporate header bar */}
        <div
          style={{
            backgroundColor: "#1e293b",
            padding: "22px 30px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: `6px solid ${isEp4 ? "#f59e0b" : "#dc2626"}`,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: monoFont,
                fontSize: 22,
                fontWeight: 700,
                color: "#cbd5e1",
                letterSpacing: "0.08em",
              }}
            >
              VENDOR PROPOSAL • {isEp4 ? "FINAL REVIEW" : "PT LAMA"}
            </div>
            <div
              style={{
                fontFamily: displayFont,
                fontSize: 38,
                fontWeight: 700,
                color: "#f8fafc",
                marginTop: 2,
              }}
            >
              {isEp4 ? "REVISI EFISIENSI 2026" : "EFISIENSI OPERASIONAL"}
            </div>
          </div>
          <div
            style={{
              backgroundColor: isEp4 ? "#f59e0b" : "#334155",
              color: isEp4 ? "#0f172a" : "#e2e8f0",
              fontFamily: monoFont,
              fontSize: 21,
              fontWeight: 800,
              padding: "9px 18px",
              borderRadius: 10,
            }}
          >
            {isEp4 ? "REV FINAL" : "SLIDE 1 / 12"}
          </div>
        </div>

        {/* Metric Cards */}
        <div style={{ padding: "28px 30px 20px 30px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
            <div
              style={{
                backgroundColor: "#ffffff",
                border: "3px solid #cbd5e1",
                borderRadius: 16,
                padding: "20px 22px",
              }}
            >
              <div style={{ fontFamily: monoFont, fontSize: 21, fontWeight: 700, color: "#475569" }}>
                {isEp4 ? "KLAIM EFISIENSI" : "DATA KUARTAL"}
              </div>
              <div
                style={{
                  fontFamily: displayFont,
                  fontSize: 56,
                  fontWeight: 700,
                  color: isEp4 ? "#d97706" : "#0f172a",
                  lineHeight: 1.05,
                  marginTop: 6,
                }}
              >
                {isEp4 ? "+38%" : "Q3 LAMA"}
              </div>
              <div style={{ fontSize: 24, fontWeight: 700, color: "#475569", marginTop: 6 }}>
                {isEp4 ? "Belum ada lampiran log" : "Belum diperbarui ke Q4"}
              </div>
            </div>

            <div
              style={{
                backgroundColor: "#ffffff",
                border: "3px solid #cbd5e1",
                borderRadius: 16,
                padding: "20px 22px",
              }}
            >
              <div style={{ fontFamily: monoFont, fontSize: 21, fontWeight: 700, color: "#475569" }}>
                TARGET SLA
              </div>
              <div
                style={{
                  fontFamily: displayFont,
                  fontSize: 56,
                  fontWeight: 700,
                  color: "#0284c7",
                  lineHeight: 1.05,
                  marginTop: 6,
                }}
              >
                99%
              </div>
              <div style={{ fontSize: 24, fontWeight: 700, color: "#475569", marginTop: 6 }}>
                Dukungan teknis 24 jam
              </div>
            </div>
          </div>

          {/* Highlighted Zoom Callout Footer Metadata (readable on mobile 9:16 muted!) */}
          <div
            style={{
              marginTop: 22,
              backgroundColor: hlT > 0.05 ? "#fef08a" : "#e2e8f0",
              border: hlT > 0.05 ? "5px solid #dc2626" : "3px solid #cbd5e1",
              borderRadius: 16,
              padding: "18px 22px",
              transform: `scale(${1 + hlT * 0.04})`,
              boxShadow: hlT > 0.05 ? `0 10px 28px rgba(220, 38, 38, ${0.32 * hlT})` : "none",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 12,
                marginBottom: 6,
              }}
            >
              <span
                style={{
                  fontFamily: monoFont,
                  fontSize: 22,
                  fontWeight: 800,
                  color: hlT > 0.05 ? "#b91c1c" : "#475569",
                  letterSpacing: "0.06em",
                }}
              >
                {hlT > 0.05 ? "⚠ METADATA FILE DITEMUKAN" : "FILE PROPERTIES"}
              </span>
              {!isEp4 && (
                <span
                  style={{
                    fontFamily: monoFont,
                    fontSize: 18,
                    fontWeight: 800,
                    backgroundColor: "#dc2626",
                    color: "#ffffff",
                    padding: "4px 12px",
                    borderRadius: 999,
                    opacity: hlT,
                  }}
                >
                  2 BLN LALU
                </span>
              )}
            </div>
            <div
              style={{
                fontFamily: monoFont,
                fontSize: 32,
                fontWeight: 800,
                color: "#0f172a",
                lineHeight: 1.25,
              }}
            >
              {isEp4
                ? "Status: Lampiran Log Aktual Kosong"
                : "Author: Ijal | Q3_Master_FINAL_v2"}
            </div>
            {!isEp4 && (
              <div
                style={{
                  fontFamily: bodyFont,
                  fontSize: 28,
                  fontWeight: 800,
                  color: "#1e293b",
                  marginTop: 6,
                }}
              >
                Last Updated: 2 Bulan Lalu (Template Lama)
              </div>
            )}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Objective evaluation scorecard for S3 Ep 5 Scene 1.
 */
export const TenderScoreCard: React.FC<{
  readonly enterFrame?: number;
  readonly exitFrame?: number;
}> = ({ enterFrame = 0, exitFrame = 9999 }) => {
  const frame = useCurrentFrame();
  if (frame < enterFrame || frame > exitFrame) return null;

  const pop = interpolate(frame, [enterFrame, enterFrame + 12], [0.9, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fade = Math.min(
    interpolate(frame, [enterFrame, enterFrame + 8], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
    interpolate(frame, [exitFrame - 10, exitFrame], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  const rows = [
    { label: "INTEGRITAS DATA", status: "GAGAL", col: "#dc2626" },
    { label: "VERIFIKASI SLA", status: "TIDAK TERPENUHI", col: "#d97706" },
    { label: "CATATAN KOMUNIKASI", status: "PELANGGARAN", col: "#dc2626" },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: `rgba(10, 15, 28, ${0.72 * fade})`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "160px 76px 140px 76px",
        zIndex: 38,
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 810,
          backgroundColor: "#faf8f4",
          borderRadius: 24,
          border: "5px solid #1c1917",
          boxShadow: "0 18px 0 rgba(15, 23, 42, 0.42)",
          padding: "24px 28px",
          opacity: fade,
          transform: `scale(${pop})`,
          fontFamily: bodyFont,
        }}
      >
        <div
          style={{
            fontFamily: monoFont,
            fontSize: 20,
            fontWeight: 800,
            color: "#0f766e",
            letterSpacing: "0.08em",
          }}
        >
          TIM PENGADAAN • PT NUSANTARA
        </div>
        <div
          style={{
            fontFamily: displayFont,
            fontSize: 42,
            fontWeight: 700,
            color: "#0f172a",
            marginTop: 4,
            marginBottom: 22,
          }}
        >
          HASIL EVALUASI TENDER
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {rows.map((r) => (
            <div
              key={r.label}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                backgroundColor: "#ffffff",
                border: "3px solid #cbd5e1",
                borderRadius: 14,
                padding: "16px 20px",
              }}
            >
              <span style={{ fontFamily: monoFont, fontSize: 22, fontWeight: 800, color: "#1e293b" }}>
                {r.label}
              </span>
              <span
                style={{
                  fontFamily: monoFont,
                  fontSize: 20,
                  fontWeight: 800,
                  color: "#ffffff",
                  backgroundColor: r.col,
                  padding: "6px 14px",
                  borderRadius: 8,
                }}
              >
                {r.status}
              </span>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: 22,
            backgroundColor: "#7f1d1d",
            color: "#ffffff",
            borderRadius: 16,
            padding: "18px 24px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ fontFamily: monoFont, fontSize: 22, fontWeight: 800 }}>KEPUTUSAN AKHIR</span>
          <span style={{ fontFamily: displayFont, fontSize: 38, fontWeight: 700, color: "#fde047" }}>
            DITOLAK
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Official Direksi Pusat / Audit Internal email overlay for S3 Ep 5 Post-Credit.
 */
export const EmailOverlay: React.FC<{
  readonly enterFrame?: number;
  readonly exitFrame?: number;
}> = ({ enterFrame = 0, exitFrame = 9999 }) => {
  const frame = useCurrentFrame();
  if (frame < enterFrame || frame > exitFrame) return null;

  const pop = interpolate(frame, [enterFrame, enterFrame + 10], [0.93, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const push = interpolate(frame, [enterFrame, enterFrame + 135], [1, 1.045], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fade = Math.min(
    interpolate(frame, [enterFrame, enterFrame + 8], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
    interpolate(frame, [exitFrame - 8, exitFrame], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: `rgba(2, 6, 23, ${0.68 * fade})`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 58px 180px 58px",
        zIndex: 40,
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 900,
          backgroundColor: "#0f172a",
          border: "4px solid #ef4444",
          borderRadius: 22,
          boxShadow: "0 24px 70px rgba(0, 0, 0, 0.72)",
          overflow: "hidden",
          transform: `scale(${pop * push})`,
          opacity: fade,
          fontFamily: bodyFont,
        }}
      >
        <div
          style={{
            backgroundColor: "#991b1b",
            padding: "16px 26px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            style={{
              fontFamily: monoFont,
              fontSize: 20,
              fontWeight: 800,
              color: "#fef2f2",
              letterSpacing: "0.08em",
            }}
          >
            EMAIL MASUK • PRIORITAS TINGGI
          </span>
          <span style={{ fontFamily: monoFont, fontSize: 18, fontWeight: 800, color: "#fde047" }}>
            BARU SAJA
          </span>
        </div>

        <div style={{ padding: "24px 28px", color: "#f8fafc" }}>
          <div style={{ fontSize: 21, color: "#94a3b8", fontWeight: 600 }}>Dari:</div>
          <div style={{ fontSize: 28, fontWeight: 800, color: "#f8fafc", marginBottom: 14 }}>
            Direksi Pusat — Audit Internal
          </div>

          <div style={{ fontSize: 21, color: "#94a3b8", fontWeight: 600 }}>Subjek:</div>
          <div
            style={{
              fontSize: 31,
              fontWeight: 800,
              color: "#fde047",
              marginBottom: 18,
              lineHeight: 1.25,
            }}
          >
            Panggilan Evaluasi Kinerja & Turnover Divisi
          </div>

          <div
            style={{
              backgroundColor: "#1e293b",
              borderRadius: 14,
              padding: "20px 22px",
              fontSize: 25,
              lineHeight: 1.48,
              color: "#e2e8f0",
              fontWeight: 600,
            }}
          >
            Pak Hendra, menyusul gagalnya tender PT Nusantara, laporan pengunduran diri tiga staf
            berturut-turut, serta temuan manipulasi data proposal, Anda diminta hadir di rapat
            evaluasi direksi besok jam delapan pagi.
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Reusable Season 4 teaser black card for Ep 5 Post-Credit.
 */
export const Season4TeaserCard: React.FC = () => {
  const frame = useCurrentFrame();
  const fade = interpolate(frame, [0, 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#000000",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 18,
        opacity: fade,
      }}
    >
      <div
        style={{
          fontFamily: monoFont,
          fontSize: 24,
          fontWeight: 800,
          color: "#2dd4bf",
          letterSpacing: "0.2em",
        }}
      >
        CERITA IJAL
      </div>
      <div
        style={{
          fontFamily: displayFont,
          fontSize: 78,
          fontWeight: 700,
          color: "#ffffff",
          textAlign: "center",
          lineHeight: 1.05,
        }}
      >
        SEASON 4
      </div>
      <div
        style={{
          fontFamily: monoFont,
          fontSize: 26,
          fontWeight: 800,
          color: "#fbbf24",
          letterSpacing: "0.14em",
        }}
      >
        COMING SOON
      </div>
    </AbsoluteFill>
  );
};
