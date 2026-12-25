import React from "react";
import { Audio } from "@remotion/media";
import { Easing, Interactive, interpolate, staticFile, useCurrentFrame } from "remotion";
import { displayFont } from "../../shared/lib/fonts";
import { Scene06BWorld3D } from "./scenes/Scene06BShockCut";

const EndCardPart2Inner: React.FC<{ readonly includeImpactSfx?: boolean }> = ({
  includeImpactSfx = true,
}) => {
  const frame = useCurrentFrame();

  const blurPx = interpolate(frame, [0, 8], [10, 28], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bgBrightness = interpolate(frame, [0, 8], [0.64, 0.42], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const textOpacity = interpolate(frame, [2, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const textScale = interpolate(frame, [2, 10], [1.08, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: "#040814",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Heavy Frosted Blur of Final Scene 6B Shock Frame */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          filter: `blur(${blurPx}px) brightness(${bgBrightness}) saturate(0.85)`,
          transform: "scale(1.12)",
          pointerEvents: "none",
        }}
      >
        <Scene06BWorld3D freezeFinal />
      </div>

      {/* Dark Vignette Scrim for Text Contrast */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 48%, rgba(2,6,23,0.42) 0%, rgba(2,6,23,0.82) 100%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 10,
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 18,
          opacity: textOpacity,
          transform: `scale(${textScale})`,
        }}
      >
        <div
          style={{
            fontFamily: displayFont,
            fontSize: 72,
            fontWeight: 800,
            color: "#ffffff",
            letterSpacing: "0.04em",
            textShadow: "0 10px 32px rgba(0, 0, 0, 0.9)",
          }}
        >
          BERSAMBUNG...
        </div>
      </div>

      {includeImpactSfx && (
        <Audio
          name="EndCard Final Hard Impact"
          src={staticFile("episodes/kar02-lembur-janji/sfx/sfx-endcard-impact.wav")}
          volume={0.78}
        />
      )}
    </div>
  );
};

export const EndCardPart2 = Interactive.create({
  Component: EndCardPart2Inner,
  layout: "absolute-fill",
  schema: {
    includeImpactSfx: {
      type: "boolean",
      default: true,
      description: "Play abrupt cut-to-black impact hit at start of End Card",
    },
  },
});
