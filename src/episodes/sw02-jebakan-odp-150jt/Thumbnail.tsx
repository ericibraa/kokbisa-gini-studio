import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { displayFont, monoFont } from "../../shared/lib/fonts";
import { RakaCharacter3D } from "../../shared/three/OfficeCharacters3D";
import { CameraRig, StudioCanvas3D } from "../../shared/three/StudioBase3D";
import { SW02_METRICS } from "./data";

const salary = SW02_METRICS.probationSalaryJt.toLocaleString("id-ID");
const penalty = SW02_METRICS.newPenaltyJt;
const invoice = (penalty * 1_000_000).toLocaleString("id-ID");

const RedEnvelope: React.FC = () => (
  <svg
    viewBox="0 0 500 510"
    width={500}
    height={510}
    style={{
      position: "absolute",
      left: 525,
      top: 961,
      transform: "rotate(7deg)",
      filter:
        "drop-shadow(0 28px 22px #18041699) drop-shadow(0 0 32px #fa402652)",
    }}
  >
    <defs>
      <linearGradient id="paper" x2="0" y2="1">
        <stop stopColor="#fffef6" />
        <stop offset="0.55" stopColor="#fff4d8" />
        <stop offset="1" stopColor="#daa27d" />
      </linearGradient>
      <linearGradient id="front" x2="0.2" y2="1">
        <stop stopColor="#ff8062" />
        <stop offset="0.45" stopColor="#ff392f" />
        <stop offset="1" stopColor="#bd1028" />
      </linearGradient>
      <linearGradient id="sides" x2="0.1" y2="1">
        <stop stopColor="#ff6249" />
        <stop offset="1" stopColor="#cc0925" />
      </linearGradient>
    </defs>
    <path
      d="M8 218 Q8 203 22 194 L228 37 Q250 20 272 37 L478 194 Q492 203 492 218 V466 H8Z"
      fill="#911027"
      stroke="#ff7552"
      strokeWidth="6"
    />
    <rect
      x="46"
      y="98"
      width="408"
      height="330"
      rx="12"
      fill="url(#paper)"
      stroke="#fff9ea"
      strokeWidth="4"
    />
    <g textAnchor="middle" fontWeight={700}>
      <text
        x="250"
        y="155"
        fontFamily={monoFont}
        fontSize="31"
        letterSpacing="3"
        fill="#382127"
      >
        DENDA RESIGN
      </text>
      <path
        d="M76 177 H424"
        stroke="#d6b39c"
        strokeWidth="3"
        strokeDasharray="8 5"
      />
      <text
        x="250"
        y="236"
        fontFamily={displayFont}
        fontSize="49"
        fill="#c71b29"
      >
        Rp{invoice}
      </text>
      <path
        d="M135 270 H365 M166 292 H334"
        stroke="#cfbba5"
        strokeWidth="9"
        strokeLinecap="round"
      />
    </g>
    <path
      d="M7 216 L250 366 L493 216 V472 Q493 489 476 489 H24 Q7 489 7 472Z"
      fill="url(#sides)"
      stroke="#ff8c71"
      strokeWidth="4"
      strokeLinejoin="round"
    />
    <path
      d="M9 473 L226 325 Q250 309 274 325 L491 473 Q489 489 473 489 H27 Q11 489 9 473Z"
      fill="url(#front)"
      stroke="#ff8266"
      strokeWidth="4"
    />
    <circle cx="250" cy="367" r="54" fill="#a80925" />
    <circle
      cx="250"
      cy="361"
      r="51"
      fill="#ffcd3f"
      stroke="#fff0a2"
      strokeWidth="6"
    />
    <path
      d="M250 335 L250 363"
      stroke="#8b1720"
      strokeWidth="15"
      strokeLinecap="round"
    />
    <circle cx="250" cy="385" r="8" fill="#8b1720" />
    <path
      d="M140 80 L99 43 M180 55 L161 7 M358 69 L398 24"
      stroke="#ffe378"
      strokeWidth="14"
      strokeLinecap="round"
    />
  </svg>
);

export const Sw02Thumbnail: React.FC = () => {
  const { width, height } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        background: [
          "radial-gradient(ellipse at 16% 50%, #12dece 0%, #077686 19%, transparent 43%)",
          "radial-gradient(ellipse at 88% 57%, #ff513b 0%, #92223a 20%, transparent 44%)",
          "linear-gradient(#060d1c, #17273e, #060b18)",
        ].join(","),
      }}
    >
      <AbsoluteFill
        style={{
          background:
            "repeating-linear-gradient(104deg, transparent 0 135px, #040a1a38 137px 163px, #ffffff10 164px 169px)",
          maskImage:
            "linear-gradient(transparent 8%, black 52%, transparent 90%)",
          filter: "blur(5px)",
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle, #fff 2px, transparent 3px) 0 0 / 18px 18px",
          maskImage:
            "linear-gradient(120deg, black, transparent 38%, transparent 58%, black)",
          opacity: 0.105,
        }}
      />
      <StudioCanvas3D
        width={width}
        height={height}
        camera={{ position: [0, 1.459, 2.2], fov: 44 }}
        cinematicToneMapping
        toneMappingExposure={1.18}
      >
        <CameraRig position={[0, 1.459, 2.2]} target={[0, 1.459, 0]} />
        <hemisphereLight
          intensity={1.15}
          color="#ffeade"
          groundColor="#a4c1fc"
        />
        <directionalLight
          position={[2, 3, 4]}
          intensity={2.35}
          color="#fff4ee"
        />
        <pointLight
          position={[-0.74, 1.72, -0.12]}
          intensity={7}
          color="#20fff2"
        />
        <pointLight
          position={[0.46, 1.25, 0.04]}
          intensity={2.65}
          color="#ff5436"
        />
        <RakaCharacter3D
          position={[-0.27, 0, 0]}
          scale={1}
          rotation={[0, 0.36, 0]}
          pose="scratching_head"
          expression="shocked"
          headPitch={0.135}
          season3Quality
        />
      </StudioCanvas3D>
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(transparent 68%, #060d1c70 80%, #060d1c 100%), radial-gradient(ellipse at 50% 54%, transparent 42%, #02071ba3 85%)",
        }}
      />
      <RedEnvelope />
      {/* Keep both lines and the series tag inside the centered 4:5 crop. */}
      <div
        style={{
          position: "absolute",
          top: 368,
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          transform: "rotate(-3deg)",
          fontFamily: displayFont,
          fontWeight: 700,
          lineHeight: 1,
          whiteSpace: "nowrap",
        }}
      >
        <div
          style={{
            backgroundColor: "#45f1d3",
            color: "#082633",
            fontFamily: monoFont,
            fontSize: 31,
            letterSpacing: 2,
            padding: "12px 23px",
            borderRadius: 12,
            boxShadow: "0 6px 0 #047778, 0 10px 34px #14b8a655",
            marginBottom: 19,
          }}
        >
          SPESIAL WEEKEND • #02
        </div>
        <div
          style={{
            color: "white",
            fontSize: 112,
            WebkitTextStroke: "17px #070e1e",
            paintOrder: "stroke fill",
            textShadow: "0 11px 0 #070e1e, 0 16px 32px #000b",
            textAlign: "center",
          }}
        >
          GAJI {salary} JUTA
          <div style={{ color: "#ffd036", fontSize: 111, marginTop: 6 }}>
            DENDA {penalty} JT?!
          </div>
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          top: 1528,
          alignSelf: "center",
          fontFamily: monoFont,
          color: "#f5fffd",
          fontSize: 25,
          letterSpacing: 2,
          backgroundColor: "#071225eb",
          borderRadius: 32,
          padding: "11px 25px",
          border: "2px solid #60eeda99",
        }}
      >
        CURHAT ANONIM <span style={{ color: "#52ebd4" }}>• @kokbisa.gini</span>
      </div>
    </AbsoluteFill>
  );
};
