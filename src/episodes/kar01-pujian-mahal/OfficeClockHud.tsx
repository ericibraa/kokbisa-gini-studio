import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { bodyFont, monoFont } from "../../shared/lib/fonts";
import { useViewport } from "../../shared/lib/viewport";

export const OfficeClockHud: React.FC<{
  readonly timeText?: string;
  readonly enterFrame?: number;
  readonly opacity?: number;
}> = ({ timeText = "10:15 AM", enterFrame = 0, opacity = 1 }) => {
  const frame = useCurrentFrame();
  const { isLandscape } = useViewport();
  const local = Math.max(0, frame - enterFrame);
  const scale = interpolate(local, [0, 12], [0.9, 1], {
    easing: Easing.out(Easing.back(1.4)),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeIn = interpolate(local, [0, 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const finalOpacity = fadeIn * Math.max(0, Math.min(1, opacity));
  if (finalOpacity <= 0.01) {
    return null;
  }

  return (
    <div
      style={{
        position: "absolute",
        top: isLandscape ? 38 : 112,
        right: isLandscape ? 48 : 68,
        opacity: finalOpacity,
        transform: `scale(${scale})`,
        transformOrigin: "top right",
        zIndex: 42,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 12,
          backgroundColor: "rgba(15, 23, 42, 0.84)",
          border: "2.5px solid rgba(226, 232, 240, 0.25)",
          borderRadius: 999,
          padding: "10px 22px",
          boxShadow: "0 10px 24px rgba(0, 0, 0, 0.28)",
          backdropFilter: "blur(6px)",
        }}
      >
        {/* Crisp Vector Clock Icon (zero OS emoji artifacts) */}
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9.5" stroke="#fbbf24" strokeWidth="2.4" />
          <path d="M12 7v5l3.5 2" stroke="#fbbf24" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
        <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.05 }}>
          <span
            style={{
              fontFamily: bodyFont,
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: "0.08em",
              color: "#94a3b8",
              textTransform: "uppercase",
            }}
          >
            AREA KANTOR
          </span>
          <span
            style={{
              fontFamily: monoFont,
              fontSize: 24,
              fontWeight: 700,
              color: "#f8fafc",
              letterSpacing: "0.03em",
            }}
          >
            {timeText}
          </span>
        </div>
      </div>
    </div>
  );
};
