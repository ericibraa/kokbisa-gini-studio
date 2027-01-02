import { AbsoluteFill, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { LivingKampung } from "../../shared/three/universe/LivingKampung";
import { FloatingCaptions } from "../../shared/components/FloatingCaptions";
import { PremiumQA } from "../dunia-ijal-mulai-dari-nol-p1/Video";
import { JabatanApa } from "../dunia-ijal-mulai-dari-nol-p2/Video";
import { displayFont } from "../../shared/lib/fonts";
import edit from "./edit.json";
import introTiming from "./timing.json";

const intro = introTiming.scenes[0];
const introFrames = introTiming.totalDurationInFrames;

// Native scene-frame edit: original acting, camera, voice, captions and foley
// stay synchronized. Each range uses the original clock, not speed ramps.
const clips = edit.map((clip, i) => ({
  ...clip,
  duration: clip.end - clip.start,
  from: introFrames + edit.slice(0, i).reduce((n, c) => n + c.end - c.start, 0),
}));
export const fullFrames =
  introFrames + clips.reduce((n, c) => n + c.duration, 0);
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
      <Sequence durationInFrames={introFrames} name="Pembuka Dunia Ijal">
        <LivingKampung droneOpeningFrames={introFrames} />
        <Audio src={staticFile("shared/foley/birds-0.wav")} volume={0.13} />
        <Sequence
          layout="none"
          from={intro.voDelayFrames}
          durationInFrames={intro.voDurationFrames}
          name="Narator"
        >
          <Audio src={staticFile(intro.audioFile)} />
          <FloatingCaptions
            captions={intro.captions}
            showSpeakerLabel
            speakerColors={{ Narator: "#ffdf76" }}
            style={{
              bottom: 350,
              left: 60,
              right: 60,
              filter: "drop-shadow(0 6px 14px rgba(0,0,0,.86))",
            }}
          />
        </Sequence>
        <ContextLabel text="DUNIA IJAL  •  MULAI DARI NOL" />
      </Sequence>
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
      {f >= introFrames && f < introFrames + 85 && (
        <ContextLabel text="RAKA BARU MENGAJUKAN RESIGN" />
      )}
      {f >= nextMorning && f < nextMorning + 105 && (
        <ContextLabel text="KEESOKAN PAGINYA" />
      )}
    </AbsoluteFill>
  );
}
