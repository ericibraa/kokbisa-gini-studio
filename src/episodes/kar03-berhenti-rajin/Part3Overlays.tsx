import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { bodyFont, displayFont, monoFont } from "../../shared/lib/fonts";
import { useViewport } from "../../shared/lib/viewport";

export { HookBannerOverlay, Part2ClockHud as Part3ClockHud, PartBadgeHud } from "../kar02-lembur-janji/Part2Overlays";

export type PhoneChatMessage = {
  readonly id: string;
  readonly text: string;
  readonly timeStr: string;
  readonly accent?: "incoming" | "outgoing" | "alert";
  readonly enterFrame?: number;
  readonly exitFrame?: number;
  readonly highlightPhrase?: string;
};

/** Reusable WhatsApp Dark-Mode Overlay inside smartphone safe-zone bounds. */
export const PhoneChatOverlay: React.FC<{
  readonly contactName: string;
  readonly contactInitials: string;
  readonly statusText?: string;
  readonly avatarBg?: string;
  readonly headerTag?: string;
  readonly messages: readonly PhoneChatMessage[];
  readonly enterFrame?: number;
  readonly exitFrame?: number;
  readonly dndActiveFrame?: number;
  readonly typingText?: string;
  readonly typingStartFrame?: number;
  readonly sentFrame?: number;
  readonly typingTimeStr?: string;
  readonly positionMode?: "bottom-safe" | "upper-mid";
  readonly bubbleFontSize?: number;
  readonly horizontalPadding?: number;
  readonly highlightPhrase?: string;
  readonly topOffset?: number;
}> = ({
  contactName,
  contactInitials,
  statusText = "Online",
  avatarBg = "#1d4ed8",
  headerTag,
  messages,
  enterFrame = 0,
  exitFrame = 9999,
  dndActiveFrame,
  typingText,
  typingStartFrame = 0,
  sentFrame = 9999,
  typingTimeStr = "17:42",
  positionMode = "bottom-safe",
  bubbleFontSize = 30,
  horizontalPadding = 66,
  highlightPhrase,
  topOffset = 0,
}) => {
  const renderMsgText = (txt: string, msgHighlight?: string) => {
    const activeHighlight = msgHighlight ?? highlightPhrase;
    if (!activeHighlight) return txt;
    const idx = txt.toLowerCase().indexOf(activeHighlight.toLowerCase());
    if (idx === -1) return txt;
    return (
      <>
        {txt.slice(0, idx)}
        <span
          style={{
            color: "#fde047",
            fontWeight: 900,
            backgroundColor: "rgba(253, 224, 71, 0.14)",
            borderRadius: 6,
            padding: "0 2px",
          }}
        >
          {txt.slice(idx, idx + activeHighlight.length)}
        </span>
        {txt.slice(idx + activeHighlight.length)}
      </>
    );
  };
  const frame = useCurrentFrame();
  const { isLandscape } = useViewport();
  if (frame < enterFrame || frame > exitFrame + 8) {
    return null;
  }

  const localF = frame - enterFrame;
  const fadeIn = interpolate(localF, [0, 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(frame, [exitFrame - 6, exitFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const popScale = interpolate(localF, [0, 8], [0.93, 1], {
    easing: Easing.out(Easing.back(1.3)),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const dndOn = dndActiveFrame !== undefined && frame >= dndActiveFrame;
  const dndScale = dndOn
    ? interpolate(frame - dndActiveFrame!, [0, 9], [0.82, 1], {
        easing: Easing.out(Easing.back(1.5)),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  const showTypedMsg = typingText !== undefined && frame >= sentFrame;
  const typingProgress =
    typingText !== undefined
      ? Math.floor(
          interpolate(frame, [typingStartFrame, Math.max(typingStartFrame + 1, sentFrame - 8)], [0, typingText.length], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        )
      : 0;
  const typedPreview = typingText ? typingText.slice(0, typingProgress) : "";

  return (
    <div
      style={{
        position: "absolute",
        ...(isLandscape
          ? {
              left: "auto",
              right: 52,
              ...(positionMode === "bottom-safe" ? { bottom: 138 } : { top: 128 }),
              width: 660,
            }
          : {
              left: horizontalPadding,
              right: horizontalPadding,
              ...(positionMode === "bottom-safe" ? { bottom: "30%" } : { top: 270 + topOffset }),
            }),
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 14,
        opacity: fadeIn * fadeOut,
        transform: `scale(${isLandscape ? popScale * 0.85 : popScale})`,
        transformOrigin: isLandscape
          ? positionMode === "bottom-safe"
            ? "bottom right"
            : "top right"
          : "center center",
        zIndex: 48,
        pointerEvents: "none",
      }}
    >
      {/* DND Toggle Banner (pops smoothly when Ijal silences Hendra at 20:45) */}
      {dndOn && (
        <div
          style={{
            transform: `scale(${dndScale})`,
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            backgroundColor: "rgba(30, 41, 59, 0.98)",
            border: "2.5px solid #a78bfa",
            borderRadius: 999,
            padding: "10px 26px",
            boxShadow: "0 14px 32px rgba(0, 0, 0, 0.65)",
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"
              stroke="#c4b5fd"
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
          </svg>
          <span
            style={{
              fontFamily: bodyFont,
              fontSize: 22,
              fontWeight: 800,
              color: "#e9d5ff",
              letterSpacing: "0.02em",
            }}
          >
            Do Not Disturb: ON
          </span>
        </div>
      )}

      {/* Dark Mode WhatsApp-style Phone/Desktop Card */}
      <div
        style={{
          width: "100%",
          maxWidth: 920,
          backgroundColor: "rgba(11, 20, 26, 0.96)",
          border: dndOn ? "3px solid #64748b" : "3px solid rgba(34, 197, 94, 0.55)",
          borderRadius: 28,
          overflow: "hidden",
          boxShadow: "0 24px 60px rgba(0, 0, 0, 0.72)",
          opacity: dndOn ? 0.8 : 1,
        }}
      >
        {/* Header Bar */}
        <div
          style={{
            backgroundColor: "#1f2c34",
            padding: "16px 24px",
            borderBottom: "2px solid rgba(148, 163, 184, 0.16)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 999,
                backgroundColor: avatarBg,
                border: "2.5px solid rgba(255,255,255,0.45)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: displayFont,
                fontSize: 20,
                fontWeight: 700,
                color: "#ffffff",
              }}
            >
              {contactInitials}
            </div>
            <div>
              <div style={{ fontFamily: bodyFont, fontSize: 28, fontWeight: 800, color: "#f8fafc" }}>
                {contactName}
              </div>
              <div style={{ fontFamily: bodyFont, fontSize: 16, fontWeight: 600, color: "#94a3b8" }}>
                {statusText}
              </div>
            </div>
          </div>

          {headerTag && (
            <span
              style={{
                fontFamily: monoFont,
                fontSize: 16,
                color: "#94a3b8",
                backgroundColor: "rgba(15, 23, 42, 0.72)",
                padding: "5px 14px",
                borderRadius: 999,
              }}
            >
              {headerTag}
            </span>
          )}
        </div>

        {/* Bubbles Area */}
        <div style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: 14 }}>
          {messages.map((msg) => {
            if (msg.enterFrame !== undefined && frame < msg.enterFrame) {
              return null;
            }
            if (msg.exitFrame !== undefined && frame >= msg.exitFrame) {
              return null;
            }
            const msgAlphaIn =
              msg.enterFrame !== undefined
                ? interpolate(frame - msg.enterFrame, [0, 6], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  })
                : 1;
            const msgAlphaOut =
              msg.exitFrame !== undefined
                ? interpolate(frame, [msg.exitFrame - 6, msg.exitFrame], [1, 0], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  })
                : 1;
            const msgAlpha = Math.min(msgAlphaIn, msgAlphaOut);
            const msgY =
              msg.enterFrame !== undefined
                ? interpolate(frame - msg.enterFrame, [0, 7], [12, 0], {
                    easing: Easing.out(Easing.cubic),
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  })
                : 0;
            const isOut = msg.accent === "outgoing";
            const isAlert = msg.accent === "alert";
            return (
              <div
                key={msg.id}
                style={{
                  alignSelf: isOut ? "flex-end" : "flex-start",
                  maxWidth: "92%",
                  backgroundColor: isOut ? "#005c4b" : isAlert ? "#2c1d27" : "#202c33",
                  borderLeft: isOut ? undefined : `5px solid ${isAlert ? "#f87171" : "#4ade80"}`,
                  borderRadius: isOut ? "20px 8px 20px 20px" : "8px 20px 20px 20px",
                  padding: "16px 22px",
                  opacity: msgAlpha,
                  transform: `translateY(${msgY}px)`,
                }}
              >
                <div style={{ fontFamily: bodyFont, fontSize: bubbleFontSize, fontWeight: 700, color: "#f8fafc", lineHeight: 1.32 }}>
                  {renderMsgText(msg.text, msg.highlightPhrase)}
                </div>
                <div
                  style={{
                    fontFamily: monoFont,
                    fontSize: 15,
                    color: "#94a3b8",
                    textAlign: "right",
                    marginTop: 6,
                  }}
                >
                  {msg.timeStr}
                </div>
              </div>
            );
          })}

          {showTypedMsg && typingText && (
            <div
              style={{
                alignSelf: "flex-end",
                maxWidth: "92%",
                backgroundColor: "#005c4b",
                borderRadius: "20px 8px 20px 20px",
                padding: "16px 22px",
              }}
            >
              <div style={{ fontFamily: bodyFont, fontSize: bubbleFontSize, fontWeight: 700, color: "#f8fafc", lineHeight: 1.32 }}>
                {renderMsgText(typingText)}
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "flex-end",
                  gap: 6,
                  marginTop: 6,
                }}
              >
                <span style={{ fontFamily: monoFont, fontSize: 15, color: "#cbd5e1" }}>{typingTimeStr}</span>
                <svg width="18" height="14" viewBox="0 0 20 14" fill="none">
                  <path d="M1.5 7.5L5.2 11.2L12.5 3.2" stroke="#cbd5e1" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M7.5 11.2L14.8 3.2" stroke="#cbd5e1" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          )}

          {/* Input composer bar before sending */}
          {typingText !== undefined && !showTypedMsg && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                backgroundColor: "#202c33",
                borderRadius: 999,
                padding: "14px 22px",
                border: "2px solid rgba(56, 189, 248, 0.35)",
              }}
            >
              <div style={{ flex: 1, fontFamily: bodyFont, fontSize: 25, fontWeight: 600, color: "#f8fafc" }}>
                {typedPreview}
                <span style={{ color: "#38bdf8", opacity: frame % 16 < 8 ? 1 : 0 }}>|</span>
              </div>
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 999,
                  backgroundColor: "#00a884",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M22 2L11 13" stroke="#0b141a" strokeWidth="2.4" strokeLinecap="round" />
                  <path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="#0b141a" strokeWidth="2.2" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/** Clean Email Sent Proof Card for Scene 4 (16:00 • Final_Report.xlsx • Data Valid 100%). */
export const EmailDetailOverlay: React.FC<{
  readonly enterFrame: number;
  readonly exitFrame?: number;
}> = ({ enterFrame, exitFrame = 9999 }) => {
  const frame = useCurrentFrame();
  const { isLandscape } = useViewport();
  if (frame < enterFrame || frame > exitFrame + 6) {
    return null;
  }
  const fadeIn = interpolate(frame - enterFrame, [0, 7], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(frame, [exitFrame - 6, exitFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pop = interpolate(frame - enterFrame, [0, 9], [0.92, 1], {
    easing: Easing.out(Easing.back(1.3)),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        ...(isLandscape
          ? { left: "auto", right: 52, top: 118, width: 680 }
          : { left: 64, right: 64, top: 155 }),
        display: "flex",
        justifyContent: "center",
        opacity: fadeIn * fadeOut,
        transform: `scale(${isLandscape ? pop * 0.86 : pop})`,
        transformOrigin: isLandscape ? "top right" : "center center",
        zIndex: 47,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 920,
          backgroundColor: "rgba(248, 250, 252, 0.98)",
          border: "3px solid #1e293b",
          borderRadius: 24,
          overflow: "hidden",
          boxShadow: "0 22px 54px rgba(0, 0, 0, 0.65)",
        }}
      >
        <div
          style={{
            backgroundColor: "#0f172a",
            padding: "14px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span style={{ fontFamily: bodyFont, fontSize: 22, fontWeight: 800, color: "#f8fafc" }}>
            EMAIL TERKIRIM
          </span>
          <span
            style={{
              fontFamily: monoFont,
              fontSize: 20,
              fontWeight: 700,
              color: "#38bdf8",
            }}
          >
            TIME: 16:00 WIB
          </span>
        </div>

        <div style={{ padding: "20px 26px", display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontFamily: bodyFont, fontSize: 24, fontWeight: 700, color: "#1e293b" }}>
              From: <span style={{ color: "#4338ca" }}>Ijal</span> &nbsp;•&nbsp; To: <span style={{ color: "#0284c7" }}>Raka</span>
            </div>
            <div
              style={{
                backgroundColor: "#dcfce7",
                border: "2px solid #16a34a",
                borderRadius: 999,
                padding: "5px 16px",
                fontFamily: bodyFont,
                fontSize: 20,
                fontWeight: 800,
                color: "#15803d",
              }}
            >
              Data Valid 100%
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              backgroundColor: "#e2e8f0",
              borderRadius: 14,
              padding: "12px 18px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="#15803d" strokeWidth="2.3" />
                <polyline points="14 2 14 8 20 8" stroke="#15803d" strokeWidth="2.3" />
              </svg>
              <span style={{ fontFamily: monoFont, fontSize: 24, fontWeight: 700, color: "#0f172a" }}>
                Final_Report.xlsx
              </span>
            </div>
            <span style={{ fontFamily: bodyFont, fontSize: 18, fontWeight: 700, color: "#475569" }}>
              Attachment Verified
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

/** High-Contrast Version History + Exact Spreadsheet Formula Tamper Proof (Scene 4). */
export const FileVersionHistoryOverlay: React.FC<{
  readonly enterFrame: number;
  readonly highlightFrame: number;
  readonly exitFrame?: number;
}> = ({ enterFrame, highlightFrame, exitFrame = 9999 }) => {
  const frame = useCurrentFrame();
  const { isLandscape } = useViewport();
  if (frame < enterFrame || frame > exitFrame + 6) {
    return null;
  }

  const fadeIn = interpolate(frame - enterFrame, [0, 7], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(frame, [exitFrame - 6, exitFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pop = interpolate(frame - enterFrame, [0, 9], [0.92, 1], {
    easing: Easing.out(Easing.back(1.25)),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const isRedActive = frame >= highlightFrame;

  return (
    <div
      style={{
        position: "absolute",
        ...(isLandscape
          ? { left: "auto", right: 52, bottom: 132, width: 700 }
          : { left: 56, right: 56, bottom: "30%" }),
        display: "flex",
        justifyContent: "center",
        opacity: fadeIn * fadeOut,
        transform: `scale(${isLandscape ? pop * 0.85 : pop})`,
        transformOrigin: isLandscape ? "bottom right" : "center center",
        zIndex: 49,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 940,
          backgroundColor: "rgba(15, 23, 42, 0.97)",
          border: isRedActive ? "3.5px solid #ef4444" : "3px solid #475569",
          borderRadius: 26,
          overflow: "hidden",
          boxShadow: "0 26px 64px rgba(0, 0, 0, 0.78)",
        }}
      >
        {/* Top File Version History Header */}
        <div
          style={{
            backgroundColor: "#1e293b",
            padding: "14px 24px",
            borderBottom: "2px solid rgba(148, 163, 184, 0.2)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ fontFamily: bodyFont, fontSize: 22, fontWeight: 800, color: "#f8fafc" }}>
            VERSION HISTORY — Final_Report.xlsx
          </span>
          <span style={{ fontFamily: monoFont, fontSize: 17, fontWeight: 700, color: "#94a3b8" }}>
            AUDIT LOG
          </span>
        </div>

        {/* Version Rows */}
        <div style={{ padding: "18px 24px", display: "flex", flexDirection: "column", gap: 10 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              backgroundColor: "#172554",
              borderRadius: 12,
              padding: "10px 16px",
            }}
          >
            <span style={{ fontFamily: monoFont, fontSize: 22, fontWeight: 700, color: "#4ade80" }}>
              16:00
            </span>
            <span style={{ fontFamily: bodyFont, fontSize: 23, fontWeight: 700, color: "#f8fafc" }}>
              File created / sent by Ijal
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              backgroundColor: isRedActive ? "rgba(185, 28, 28, 0.42)" : "#1e293b",
              border: isRedActive ? "2.5px solid #ef4444" : "2px solid transparent",
              borderRadius: 12,
              padding: "12px 16px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <span style={{ fontFamily: monoFont, fontSize: 24, fontWeight: 800, color: "#fca5a5" }}>
                23:15
              </span>
              <span style={{ fontFamily: bodyFont, fontSize: 25, fontWeight: 800, color: "#ffffff" }}>
                Formula modified by <span style={{ color: "#fbbf24" }}>Raka</span>
              </span>
            </div>
            {isRedActive && (
              <span
                style={{
                  backgroundColor: "#ef4444",
                  color: "#ffffff",
                  fontFamily: monoFont,
                  fontSize: 15,
                  fontWeight: 800,
                  padding: "4px 12px",
                  borderRadius: 999,
                }}
              >
                CHANGED
              </span>
            )}
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              backgroundColor: "#1e293b",
              borderRadius: 12,
              padding: "10px 16px",
            }}
          >
            <span style={{ fontFamily: monoFont, fontSize: 22, fontWeight: 700, color: "#94a3b8" }}>
              23:16
            </span>
            <span style={{ fontFamily: bodyFont, fontSize: 22, fontWeight: 600, color: "#cbd5e1" }}>
              Report recalculated
            </span>
          </div>

          {/* Crisp Side-by-Side Formula Diff Box */}
          <div
            style={{
              marginTop: 6,
              backgroundColor: "#090d16",
              borderRadius: 14,
              padding: "14px 18px",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 14,
              border: "2px solid rgba(148, 163, 184, 0.18)",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span style={{ fontFamily: bodyFont, fontSize: 15, fontWeight: 700, color: "#4ade80" }}>
                ORIGINAL (16:00 • IJAL)
              </span>
              <span style={{ fontFamily: monoFont, fontSize: 24, fontWeight: 800, color: "#86efac" }}>
                =SUM(B2:B10)
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span style={{ fontFamily: bodyFont, fontSize: 15, fontWeight: 700, color: "#f87171" }}>
                MODIFIED (23:15 • RAKA)
              </span>
              <span style={{ fontFamily: monoFont, fontSize: 24, fontWeight: 800, color: "#fca5a5" }}>
                =SUM(B2:B9)
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
