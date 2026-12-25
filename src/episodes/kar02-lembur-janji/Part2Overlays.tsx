import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { bodyFont, displayFont, monoFont } from "../../shared/lib/fonts";
import { useViewport } from "../../shared/lib/viewport";

export const PartBadgeHud: React.FC<{
  readonly label?: string;
  readonly opacity?: number;
}> = ({ label = "PART 2", opacity = 1 }) => {
  const { isLandscape, isFullMovie } = useViewport();
  if (isFullMovie || opacity <= 0.01) {
    return null;
  }

  return (
    <div
      style={{
        position: "absolute",
        top: isLandscape ? 38 : 112,
        left: isLandscape ? 48 : 68,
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
          backgroundColor: "rgba(15, 23, 42, 0.86)",
          border: "2.5px solid #fbbf24",
          borderRadius: 999,
          padding: "10px 22px",
          boxShadow: "0 10px 24px rgba(0, 0, 0, 0.3)",
          backdropFilter: "blur(6px)",
        }}
      >
        <span
          style={{
            fontFamily: displayFont,
            fontSize: 22,
            fontWeight: 700,
            color: "#fbbf24",
            letterSpacing: "0.06em",
          }}
        >
          {label}
        </span>
      </div>
    </div>
  );
};

export const Part2ClockHud: React.FC<{
  readonly mainText: string;
  readonly subLabel?: string;
  readonly accentColor?: string;
  readonly opacity?: number;
}> = ({
  mainText,
  subLabel = "AREA KANTOR",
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
        top: isLandscape ? 38 : 112,
        right: isLandscape ? 48 : 68,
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
          backgroundColor: "rgba(15, 23, 42, 0.86)",
          border: "2.5px solid rgba(226, 232, 240, 0.28)",
          borderRadius: 999,
          padding: "10px 22px",
          boxShadow: "0 10px 24px rgba(0, 0, 0, 0.28)",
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
              letterSpacing: "0.08em",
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
              fontWeight: 700,
              color: "#f8fafc",
              letterSpacing: "0.02em",
            }}
          >
            {mainText}
          </span>
        </div>
      </div>
    </div>
  );
};

export const WaNotificationPopup: React.FC<{
  readonly enterFrame?: number;
  readonly exitFrame?: number;
  readonly sender?: string;
  readonly message?: string;
  readonly timeStr?: string;
}> = ({
  enterFrame = 8,
  exitFrame = 110,
  sender = "Lole",
  message = "Balik woii, udah jam 10 malem",
  timeStr = "22:14",
}) => {
  const frame = useCurrentFrame();
  const { isLandscape } = useViewport();
  if (frame < enterFrame || frame > exitFrame + 12) {
    return null;
  }

  const enterLocal = frame - enterFrame;
  const popIn = interpolate(enterLocal, [0, 10], [0.88, 1], {
    easing: Easing.out(Easing.back(1.5)),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeIn = interpolate(enterLocal, [0, 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(frame, [exitFrame - 10, exitFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = fadeIn * fadeOut;

  return (
    <div
      style={{
        position: "absolute",
        ...(isLandscape
          ? { left: "auto", right: 48, top: 132, width: 620 }
          : { left: 90, right: 90, top: 245 }),
        display: "flex",
        justifyContent: "center",
        opacity,
        transform: `scale(${popIn})`,
        transformOrigin: isLandscape ? "top right" : "center center",
        zIndex: 44,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 820,
          backgroundColor: "rgba(15, 23, 42, 0.94)",
          border: "3px solid #22c55e",
          borderRadius: 28,
          padding: "20px 26px",
          boxShadow: "0 18px 40px rgba(0, 0, 0, 0.55)",
          display: "flex",
          alignItems: "center",
          gap: 18,
        }}
      >
        {/* Clean Vector Chat App Badge */}
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: 16,
            backgroundColor: "#16a34a",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
            <path
              d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H9l-4.2 3.6c-.45.38-1.1.06-1.1-.53V5.5Z"
              stroke="#ffffff"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
            <span style={{ fontFamily: bodyFont, fontSize: 22, fontWeight: 800, color: "#4ade80" }}>
              {sender}
            </span>
            <span style={{ fontFamily: monoFont, fontSize: 18, color: "#94a3b8" }}>{timeStr}</span>
          </div>
          <div style={{ fontFamily: bodyFont, fontSize: 28, fontWeight: 700, color: "#f8fafc", lineHeight: 1.25 }}>
            {message}
          </div>
        </div>
      </div>
    </div>
  );
};

export const HookBannerOverlay: React.FC<{
  readonly text?: string;
  readonly endFrame?: number;
  readonly top?: number;
  readonly fontSize?: number;
  readonly maxWidth?: number;
}> = ({ text = "ALASAN MAS DIMAS RESIGN", endFrame = 105, top, fontSize, maxWidth }) => {
  const frame = useCurrentFrame();
  const { isLandscape, isFullMovie } = useViewport();
  if (isFullMovie || frame > endFrame) {
    return null;
  }

  // Instant scroll-stopping pop-in from frame 0 (no slow fade-in), crisp exit at 00:03.5
  const popScale = interpolate(frame, [0, 3], [0.94, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exitOpacity = interpolate(frame, [endFrame - 5, endFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: isLandscape ? 32 : (top ?? 196),
        left: isLandscape ? 160 : 52,
        right: isLandscape ? 160 : 52,
        display: "flex",
        justifyContent: "center",
        opacity: exitOpacity,
        transform: `scale(${popScale}) rotate(-1deg)`,
        zIndex: 46,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          maxWidth,
          backgroundColor: "#fbbf24",
          border: "4.5px solid #1c1917",
          borderRadius: 18,
          padding: isLandscape ? "9px 24px" : "12px 28px",
          boxShadow: "0 8px 0 #b45309, 0 18px 34px rgba(0, 0, 0, 0.52)",
          textAlign: "center",
        }}
      >
        <span
          style={{
            fontFamily: displayFont,
            fontSize: isLandscape ? 32 : (fontSize ?? 46),
            fontWeight: 800,
            color: "#111827",
            letterSpacing: "0.02em",
            lineHeight: 1.08,
            display: "block",
          }}
        >
          {text}
        </span>
      </div>
    </div>
  );
};

export const OmHendraDesktopChatOverlay: React.FC<{
  readonly bubble1Frame: number;
  readonly bubble2Frame: number;
}> = ({ bubble1Frame, bubble2Frame }) => {
  const frame = useCurrentFrame();
  const { isLandscape } = useViewport();
  if (frame < bubble1Frame) {
    return null;
  }

  const cardAlpha = interpolate(frame - bubble1Frame, [0, 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cardScale = interpolate(frame - bubble1Frame, [0, 10], [0.92, 1], {
    easing: Easing.out(Easing.back(1.3)),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const b2Active = frame >= bubble2Frame;
  const b2Alpha = b2Active
    ? interpolate(frame - bubble2Frame, [0, 8], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;
  const b2Y = b2Active
    ? interpolate(frame - bubble2Frame, [0, 10], [18, 0], {
        easing: Easing.out(Easing.cubic),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 18;

  return (
    <div
      style={{
        position: "absolute",
        ...(isLandscape
          ? { left: "auto", right: 56, bottom: 135, width: 700 }
          : { left: 66, right: 66, bottom: "30%" }),
        display: "flex",
        justifyContent: "center",
        opacity: cardAlpha,
        transform: `scale(${isLandscape ? cardScale * 0.88 : cardScale})`,
        transformOrigin: isLandscape ? "bottom right" : "center center",
        zIndex: 48,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 940,
          backgroundColor: "rgba(15, 23, 42, 0.96)",
          border: "3px solid rgba(96, 165, 250, 0.55)",
          borderRadius: 28,
          overflow: "hidden",
          boxShadow: "0 24px 60px rgba(0, 0, 0, 0.72)",
        }}
      >
        {/* Desktop Chat Header Bar */}
        <div
          style={{
            backgroundColor: "#1e293b",
            padding: "16px 26px",
            borderBottom: "2px solid rgba(148, 163, 184, 0.2)",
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
                backgroundColor: "#1d4ed8",
                border: "2.5px solid #93c5fd",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: displayFont,
                fontSize: 20,
                fontWeight: 700,
                color: "#ffffff",
              }}
            >
              OH
            </div>
            <div>
              <div style={{ fontFamily: bodyFont, fontSize: 28, fontWeight: 800, color: "#f8fafc" }}>
                Om Hendra
              </div>
              <div style={{ fontFamily: bodyFont, fontSize: 16, fontWeight: 600, color: "#4ade80" }}>
                Online • Desktop Chat
              </div>
            </div>
          </div>

          <span
            style={{
              fontFamily: monoFont,
              fontSize: 18,
              color: "#94a3b8",
              backgroundColor: "rgba(15, 23, 42, 0.7)",
              padding: "5px 14px",
              borderRadius: 999,
            }}
          >
            NEW MSG
          </span>
        </div>

        {/* High-Contrast Message Bubbles */}
        <div style={{ padding: "22px 26px", display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              backgroundColor: "#263349",
              borderLeft: "6px solid #60a5fa",
              borderRadius: "8px 20px 20px 20px",
              padding: "18px 24px",
            }}
          >
            <div style={{ fontFamily: bodyFont, fontSize: 31, fontWeight: 700, color: "#f8fafc", lineHeight: 1.32 }}>
              “Aman hari pertama, Ka? Santai aja, teknis lempar ke Ijal semua.”
            </div>
          </div>

          {b2Active && (
            <div
              style={{
                opacity: b2Alpha,
                transform: `translateY(${b2Y}px)`,
                backgroundColor: "#2c1d27",
                borderLeft: "6px solid #f87171",
                borderRadius: "8px 20px 20px 20px",
                padding: "18px 24px",
              }}
            >
              <div style={{ fontFamily: bodyFont, fontSize: 31, fontWeight: 700, color: "#fef2f2", lineHeight: 1.32 }}>
                “Dia gak bakal naik kok. Rugi kita kalau anak paling rajinnya pindah posisi.”
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
