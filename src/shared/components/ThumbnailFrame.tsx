import React from "react";
import { Img, staticFile } from "remotion";
import { bodyFont, displayFont } from "../lib/fonts";

export type ThumbnailFrameProps = {
  readonly bgImage: string;
  readonly badgeText: string;
  readonly titleLine1: string;
  readonly titleLine2: string;
  readonly subPillText: string;
  readonly handle?: string;
};

export const ThumbnailFrame: React.FC<ThumbnailFrameProps> = ({
  bgImage,
  badgeText,
  titleLine1,
  titleLine2,
  subPillText,
  handle = "@kokbisa.gini",
}) => {
  return (
    <div
      style={{
        position: "relative",
        width: 1080,
        height: 1920,
        overflow: "hidden",
        backgroundColor: "#2d4a47",
      }}
    >
      <Img
        src={staticFile(bgImage)}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />

      {/* Top Vignette Scrim for Razor-Sharp Headline */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 620,
          background:
            "linear-gradient(180deg, rgba(16, 32, 30, 0.72) 0%, rgba(16, 32, 30, 0.42) 60%, rgba(16, 32, 30, 0) 100%)",
        }}
      />

      {/* Upper Safe Area (4:5 Center Grid Safe: y = 285..1635) */}
      <div
        style={{
          position: "absolute",
          top: 284,
          left: 60,
          right: 60,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <div
          style={{
            transform: "rotate(-1.5deg)",
            backgroundColor: "#fbbf24",
            border: "5px solid #1c1917",
            boxShadow: "0 7px 0 #b45309, 0 16px 32px rgba(0, 0, 0, 0.45)",
            borderRadius: 22,
            padding: "7px 32px",
            marginBottom: 12,
          }}
        >
          <span
            style={{
              fontFamily: displayFont,
              fontSize: 38,
              fontWeight: 700,
              color: "#1c1917",
              letterSpacing: "0.03em",
            }}
          >
            {badgeText}
          </span>
        </div>

        <div
          style={{
            fontFamily: displayFont,
            fontSize: 60,
            fontWeight: 700,
            color: "#ffffff",
            lineHeight: 1.06,
            WebkitTextStroke: "10px #1c1917",
            paintOrder: "stroke fill",
            textShadow: "0 8px 20px rgba(0, 0, 0, 0.75)",
          }}
        >
          {titleLine1}
        </div>
        <div
          style={{
            fontFamily: displayFont,
            fontSize: 82,
            fontWeight: 700,
            color: "#fbbf24",
            lineHeight: 1.02,
            WebkitTextStroke: "12px #1c1917",
            paintOrder: "stroke fill",
            textShadow: "0 10px 24px rgba(0, 0, 0, 0.8)",
          }}
        >
          {titleLine2}
        </div>
      </div>

      {/* Bottom Tabletop Pill (Inside 4:5 Safe Zone, Clear of Reels/TikTok UI) */}
      <div
        style={{
          position: "absolute",
          top: 1582,
          left: 60,
          right: 60,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 12,
        }}
      >
        <div
          style={{
            backgroundColor: "#faf3e0",
            border: "4px solid #1c1917",
            boxShadow: "0 6px 0 #b45309, 0 14px 28px rgba(0, 0, 0, 0.45)",
            borderRadius: 20,
            padding: "10px 30px",
          }}
        >
          <span
            style={{
              fontFamily: bodyFont,
              fontSize: 28,
              fontWeight: 800,
              color: "#1c1917",
              letterSpacing: "0.01em",
            }}
          >
            {subPillText}
          </span>
        </div>

        <div
          style={{
            backgroundColor: "rgba(28, 25, 23, 0.78)",
            border: "2.5px solid #6d4aff",
            borderRadius: 999,
            padding: "5px 22px",
          }}
        >
          <span
            style={{
              fontFamily: bodyFont,
              fontSize: 22,
              fontWeight: 700,
              color: "#faf3e0",
              letterSpacing: "0.02em",
            }}
          >
            {handle}
          </span>
        </div>
      </div>
    </div>
  );
};
