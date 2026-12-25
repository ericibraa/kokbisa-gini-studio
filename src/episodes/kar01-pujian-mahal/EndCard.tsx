import React from "react";
import { Easing, Interactive, interpolate, useCurrentFrame } from "remotion";
import { displayFont } from "../../shared/lib/fonts";

const EndCardInner: React.FC = () => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [4, 20], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scale = interpolate(frame, [4, 22], [0.95, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lineWidth = interpolate(frame, [10, 28], [0, 120], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: "#000000",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          opacity,
          transform: `scale(${scale})`,
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 18,
        }}
      >
        <div
          style={{
            fontFamily: displayFont,
            fontSize: 64,
            fontWeight: 700,
            color: "#fafaf9",
            letterSpacing: "0.02em",
          }}
        >
          Lanjut Part 2?
        </div>
        <div
          style={{
            width: lineWidth,
            height: 4,
            borderRadius: 999,
            backgroundColor: "#fbbf24",
          }}
        />
      </div>
    </div>
  );
};

export const EndCard = Interactive.create({
  Component: EndCardInner,
  layout: "absolute-fill",
});
