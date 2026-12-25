import React from "react";
import { Easing, Interactive, interpolate, useCurrentFrame } from "remotion";
import { displayFont } from "../../shared/lib/fonts";
import { Scene05World3D } from "./scenes/Scene05JebakanMeeting";

const EndCardPart4Inner: React.FC = () => {
  const frame = useCurrentFrame();

  const blurPx = interpolate(frame, [0, 10], [0, 26], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bgBrightness = interpolate(frame, [0, 10], [1, 0.42], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bgScale = interpolate(frame, [0, 10], [1, 1.12], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const textOpacity = interpolate(frame, [4, 13], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const textScale = interpolate(frame, [4, 13], [1.08, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scrimOpacity = interpolate(frame, [0, 10], [0, 1], {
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
      {/* Smooth transition into heavy frosted blur of Ijal's final cold gaze */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          filter: `blur(${blurPx}px) brightness(${bgBrightness}) saturate(0.82)`,
          transform: `scale(${bgScale})`,
          pointerEvents: "none",
        }}
      >
        <Scene05World3D freezeFinal />
      </div>

      {/* Dark Vignette Scrim fading in smoothly alongside blur */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: scrimOpacity,
          background:
            "radial-gradient(circle at 50% 48%, rgba(2,6,23,0.42) 0%, rgba(2,6,23,0.84) 100%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 10,
          textAlign: "center",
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
    </div>
  );
};

export const EndCardPart4 = Interactive.create({
  Component: EndCardPart4Inner,
  layout: "absolute-fill",
  schema: {},
});
