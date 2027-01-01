import React from "react";
import { AbsoluteFill } from "remotion";
import { displayFont, monoFont } from "../lib/fonts";

type Props = {
  readonly setup: string;
  readonly punchline: string;
  readonly setupSize?: number;
  readonly punchlineSize?: number;
  readonly children: React.ReactNode;
};

// 1080 × 1920. Keep the masthead and both lines in the central square.
export const SpesialWeekendCover: React.FC<Props> = ({
  setup,
  punchline,
  setupSize = 99,
  punchlineSize = 144,
  children,
}) => (
  <AbsoluteFill style={{ backgroundColor: "#071525" }}>
    {children}
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(#041023ed, #04102385 29%, transparent 46%, transparent 81%, #041023ed), radial-gradient(ellipse at 47% 56%, transparent 38%, #001027aa 91%)",
      }}
    />
    <div
      style={{
        position: "absolute",
        top: 454,
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        transform: "rotate(-3deg)",
        color: "#fffdf6",
        textAlign: "center",
        fontFamily: displayFont,
        fontWeight: 700,
        lineHeight: 1,
        whiteSpace: "nowrap",
      }}
    >
      <div
        style={{
          background: "#45f1d3",
          color: "#062434",
          fontFamily: monoFont,
          fontSize: 34,
          letterSpacing: 2,
          padding: "12px 26px",
          borderRadius: 12,
          boxShadow: "0 7px 0 #047778, 0 12px 30px #031225aa",
          marginBottom: 18,
        }}
      >
        SPESIAL WEEKEND
      </div>
      <div
        style={{
          fontSize: setupSize,
          WebkitTextStroke: "18px #061325",
          paintOrder: "stroke fill",
          textShadow: "0 12px 0 #061325,0 16px 30px #0009",
        }}
      >
        {setup}
        <div
          style={{
            color: "#ffd036",
            fontSize: punchlineSize,
            letterSpacing: -3,
          }}
        >
          {punchline}
        </div>
      </div>
    </div>
    <div
      style={{
        position: "absolute",
        top: 1720,
        alignSelf: "center",
        fontFamily: monoFont,
        fontSize: 29,
        letterSpacing: 1.5,
        fontWeight: 700,
        color: "#fff",
        background: "#071525ed",
        padding: "12px 26px",
        borderRadius: 40,
        border: "2px solid #45f1d390",
      }}
    >
      CURHAT ANONIM <span style={{ color: "#45f1d3" }}>• @kokbisa.gini</span>
    </div>
  </AbsoluteFill>
);
