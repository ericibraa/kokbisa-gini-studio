import { AbsoluteFill, Sequence } from "remotion";
import { Arrival, Overnight } from "./Bridges";
import { PremiumQA } from "../dunia-ijal-mulai-dari-nol-p1/Video";
import { JabatanApa } from "../dunia-ijal-mulai-dari-nol-p2/Video";
import { displayFont } from "../../shared/lib/fonts";
import edit from "./edit.json";

const clips = edit.map((clip, index) => ({
  ...clip,
  from: edit.slice(0, index).reduce((n, c) => n + c.end - c.start, 0),
  duration: clip.end - clip.start,
}));
export const recutFrames = clips.reduce((n, c) => n + c.duration, 0);
const morning = clips.find((c) => c.part === 3)!.from;

export function MulaiDariNolRecut() {
  return (
    <AbsoluteFill>
      {clips.map((c) => (
        <Sequence
          key={c.name}
          name={c.name}
          from={c.from}
          durationInFrames={c.duration}
          trimBefore={c.start}
        >
          {c.part === 0 ? (
            <Arrival />
          ) : c.part === 3 ? (
            <Overnight />
          ) : c.part === 1 ? (
            <PremiumQA />
          ) : (
            <JabatanApa hideHook />
          )}
        </Sequence>
      ))}
      <Sequence
        name="Pergantian hari"
        from={morning + 21}
        durationInFrames={33}
      >
        <div
          style={{
            position: "absolute",
            top: 126,
            left: "50%",
            transform: "translateX(-50%)",
            whiteSpace: "nowrap",
            fontFamily: displayFont,
            fontWeight: 700,
            letterSpacing: 1.6,
            fontSize: 47,
            color: "#fff7de",
            background: "#182537e8",
            borderRadius: 16,
            padding: "12px 28px",
          }}
        >
          KEESOKAN PAGINYA
        </div>
      </Sequence>
    </AbsoluteFill>
  );
}
