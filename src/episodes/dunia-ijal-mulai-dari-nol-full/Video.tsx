import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { PremiumQA } from "../dunia-ijal-mulai-dari-nol-p1/Video";
import { JabatanApa } from "../dunia-ijal-mulai-dari-nol-p2/Video";
import { displayFont } from "../../shared/lib/fonts";
import edit from "./edit.json";

// Native scene-frame edit: original acting, camera, voice, captions and foley
// stay synchronized. Each range uses the original clock, not speed ramps.
const clips = edit.map((clip, i) => ({
  ...clip,
  duration: clip.end - clip.start,
  from: edit.slice(0, i).reduce((n, c) => n + c.end - c.start, 0),
}));
export const fullFrames = clips.reduce((n, c) => n + c.duration, 0);
const nextMorning = clips.find((c) => c.part === 2)!.from;

function ContextLabel({ text, y = 72 }: { text: string; y?: number }) {
  return (
    <div
      style={{
        position: "absolute",
        top: y,
        left: 48,
        right: 48,
        textAlign: "center",
        fontFamily: displayFont,
        fontWeight: 700,
        fontSize: 46,
        color: "#fff",
        letterSpacing: 1.7,
        textShadow: "0 3px 8px #152033",
      }}
    >
      <span
        style={{
          background: "#182537d9",
          padding: "10px 25px",
          borderRadius: 14,
          display: "inline-block",
        }}
      >
        {text}
      </span>
    </div>
  );
}
export function MulaiDariNolFull() {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      {clips.map((c) => (
        <Sequence
          key={c.name}
          from={c.from}
          durationInFrames={c.duration}
          trimBefore={c.start}
          name={c.name}
        >
          {c.part === 1 ? <PremiumQA /> : <JabatanApa hideHook />}
        </Sequence>
      ))}
      {f < 85 && <ContextLabel text="DUNIA IJAL  •  MULAI DARI NOL" />}
      {f >= 95 && f < 156 && (
        <ContextLabel text="RAKA BARU MENGAJUKAN RESIGN" />
      )}
      {f >= nextMorning && f < nextMorning + 105 && (
        <ContextLabel text="KEESOKAN PAGINYA" />
      )}
    </AbsoluteFill>
  );
}
