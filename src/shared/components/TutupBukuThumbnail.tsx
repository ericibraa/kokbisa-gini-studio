import type { ReactNode } from "react";
import { AbsoluteFill } from "remotion";
import { displayFont } from "../lib/fonts";
import { CameraRig, StudioCanvas3D } from "../three/StudioBase3D";

export function TutupBukuThumbnail({
  episode,
  headline,
  emphasis,
  headlineSize = 99,
  morning = false,
  children,
}: {
  episode: number;
  headline: string;
  emphasis: string;
  headlineSize?: number;
  morning?: boolean;
  children: ReactNode;
}) {
  return (
    <AbsoluteFill style={{ background: "#10192b" }}>
      <StudioCanvas3D width={1080} height={1920} cinematicToneMapping>
        <CameraRig
          position={[0.09, 1.57, 4.42]}
          target={[0.045, 1.46, 0]}
          fov={32}
        />
        <color attach="background" args={[morning ? "#91b9c9" : "#17243a"]} />
        <fog
          attach="fog"
          args={morning ? ["#aec7cc", 6.8, 14] : ["#17243a", 4.8, 9.1]}
        />
        <ambientLight color="#cadbfa" intensity={0.56} />
        <pointLight
          position={[-1.2, 2.36, 1.85]}
          color="#ffdfb8"
          intensity={10}
          decay={2}
        />
        <pointLight
          position={[1.35, 1.8, 1.4]}
          color="#d6e7ff"
          intensity={4}
          decay={2}
        />
        <pointLight
          position={[0.28, 2.05, -0.9]}
          color="#f9b47e"
          intensity={3}
          decay={2}
        />
        {children}
      </StudioCanvas3D>
      <AbsoluteFill
        style={{
          background: morning
            ? "linear-gradient(180deg, #081224 15%, #142b3bb5 35%, transparent 50%, transparent 75%, #081224 100%)"
            : "radial-gradient(ellipse 85% 43% at 50% 53%, transparent 38%, #091223b0 100%), linear-gradient(180deg, #081224 15%, #111c30ba 34%, transparent 49%, transparent 73%, #081224 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 535,
          left: 100,
          right: 100,
          textAlign: "center",
          fontFamily: displayFont,
          fontWeight: 700,
        }}
      >
        <div
          style={{
            display: "inline-block",
            color: "#fde047",
            background: "#111b2e",
            border: "3px solid #fde047",
            borderRadius: 999,
            padding: "5px 22px",
            fontSize: 36,
            lineHeight: 1.1,
            letterSpacing: 2,
          }}
        >
          S4 • EP {episode}
        </div>
        <div
          style={{
            marginTop: 12,
            fontSize: headlineSize,
            lineHeight: 1.03,
            letterSpacing: -2,
            color: "#fff",
            WebkitTextStroke: "13px #101827",
            paintOrder: "stroke fill",
            textShadow: "0 10px 16px #070b16",
            whiteSpace: "nowrap",
          }}
        >
          {headline} <span style={{ color: "#fde047" }}>{emphasis}</span>
        </div>
      </div>
    </AbsoluteFill>
  );
}
