import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { Interiors } from "../three/universe/Interiors";
import { LivingKampung } from "../three/universe/LivingKampung";
import { cuts, passFrames } from "./foleyCuts";

export function FoleyStudy() {
  return (
    <AbsoluteFill style={{ backgroundColor: "#30261c" }}>
      {[0, 1].map((pass) => (
        <Sequence
          key={pass}
          from={pass * passFrames}
          durationInFrames={passFrames}
        >
          {cuts.map(({ start, source }, i) => {
            const Clip = i === 0 ? LivingKampung : Interiors;
            return (
              <Sequence
                key={start}
                from={start}
                durationInFrames={(cuts[i + 1]?.start ?? passFrames) - start}
              >
                <Sequence from={-source}>
                  <Clip />
                </Sequence>
              </Sequence>
            );
          })}
          {pass === 1 && <Audio src={staticFile("shared/foley/study.wav")} />}
          <div
            style={{
              position: "absolute",
              left: 54,
              top: 46,
              color: "#ffefd2",
              background: "#231e19dc",
              borderRadius: 26,
              padding: "12px 24px",
              font: "600 28px sans-serif",
            }}
          >
            {pass === 0
              ? "A   ·   Asli tanpa suara"
              : "B   ·   Foley + ambience"}
          </div>
        </Sequence>
      ))}
    </AbsoluteFill>
  );
}
