import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { bodyFont, displayFont } from "../lib/fonts";

export const TopPillBadge: React.FC<{
  readonly text: string;
  readonly enterFrame?: number;
  readonly top?: number;
  readonly bgColor?: string;
}> = ({ text, enterFrame = 0, top = 128, bgColor = "#fbbf24" }) => {
  const frame = useCurrentFrame();
  const local = Math.max(0, frame - enterFrame);
  const scale = interpolate(local, [0, 14], [0.76, 1], {
    easing: Easing.spring({ damping: 14, stiffness: 220 }),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = interpolate(local, [0, 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 35,
      }}
    >
      <div
        style={{
          transform: `scale(${scale})`,
          opacity,
          backgroundColor: bgColor,
          border: "4px solid #1c1917",
          boxShadow: "0 7px 0 #b45309, 0 18px 34px rgba(0, 0, 0, 0.45)",
          borderRadius: 24,
          padding: "12px 34px",
        }}
      >
        <span
          style={{
            fontFamily: displayFont,
            fontSize: 42,
            fontWeight: 700,
            color: "#1c1917",
            letterSpacing: "0.02em",
          }}
        >
          {text}
        </span>
      </div>
    </div>
  );
};

export const CreamExplainerCard: React.FC<{
  readonly badgeTitle: string;
  readonly subtitle: string;
  readonly enterFrame?: number;
  readonly exitFrame?: number;
  readonly top?: number;
  readonly children: React.ReactNode;
}> = ({
  badgeTitle,
  subtitle,
  enterFrame = 8,
  exitFrame = 9999,
  top = 250,
  children,
}) => {
  const frame = useCurrentFrame();

  const enterLocal = Math.max(0, frame - enterFrame);
  const scaleIn = interpolate(enterLocal, [0, 16], [0.85, 1], {
    easing: Easing.spring({ damping: 15, stiffness: 210 }),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacityIn = interpolate(frame, [enterFrame, enterFrame + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacityOut = interpolate(frame, [exitFrame - 8, exitFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const opacity = Math.min(opacityIn, opacityOut);
  if (opacity <= 0.01) {
    return null;
  }

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: `rgba(15, 23, 26, ${0.42 * opacity})`,
        backdropFilter: "blur(8px)",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingTop: top,
        zIndex: 30,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          width: 870,
          backgroundColor: "#faf3e0",
          border: "5px solid #292524",
          borderRadius: 36,
          boxShadow: "0 26px 70px rgba(0, 0, 0, 0.55)",
          padding: "64px 36px 36px",
          position: "relative",
          transform: `scale(${scaleIn})`,
          opacity,
        }}
      >
        {/* Top Overlapping Yellow Pill Header (Dalah Animation style) */}
        <div
          style={{
            position: "absolute",
            top: -40,
            left: "50%",
            transform: "translateX(-50%) rotate(-1.5deg)",
            backgroundColor: "#fbbf24",
            border: "4px solid #292524",
            boxShadow: "0 6px 0 #b45309",
            borderRadius: 22,
            padding: "10px 36px",
            whiteSpace: "nowrap",
          }}
        >
          <span
            style={{
              fontFamily: displayFont,
              fontSize: 44,
              fontWeight: 700,
              color: "#1c1917",
              letterSpacing: "0.02em",
            }}
          >
            {badgeTitle}
          </span>
        </div>

        <div
          style={{
            textAlign: "center",
            fontFamily: bodyFont,
            fontSize: 30,
            fontWeight: 800,
            color: "#292524",
            letterSpacing: "0.02em",
            marginBottom: 26,
          }}
        >
          {subtitle}
        </div>

        {children}
      </div>
    </div>
  );
};
