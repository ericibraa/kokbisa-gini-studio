import { Audio } from "@remotion/media";
import { AbsoluteFill, Freeze, Sequence, staticFile, useCurrentFrame } from "remotion";
import timing from "../../episodes/paket-salah-alamat/timing.json";
import reactions from "../../episodes/paket-salah-alamat/reactions.json";
import { Opening } from "./Preview";
import { Counter } from "./Counter";
import { draftFrames } from "./staging";
import { beat } from "../../shared/three/universe/acting";

type Cue = { start: number; parts: [number, string][] };
const cues: Record<string, Cue> = {
  hook: {
    start: 10,
    parts: [
      [0, "Lah, kok paket warung"],
      [4, "sampai di rumah saya?"],
    ],
  },
  ask: { start: 174, parts: [[0, "Bu, ini paket warung ujung, ya?"]] },
  reply: { start: 244, parts: [[0, "Iya, Jal. Dekat belokan."]] },
  drop: {
    start: 438,
    parts: [
      [0, "Pak, ini paket warung."],
      [4, "Nyasar ke rumah saya."],
    ],
  },
  twist: {
    start: 552,
    parts: [
      [0, "Wah, pas banget!"],
      [3, "Paket kamu nyasar ke sini."],
    ],
  },
  joke: {
    start: 779,
    parts: [
      [0, "Ini kurirnya ngajak kita"],
      [4, "tukeran kado,"],
      [6, "apa gimana, Pak?"],
    ],
  },
};
const voices = timing.scenes.map((scene) => {
  const { start, parts } = cues[scene.id];
  const speaker = scene.speakerTurns[0].speaker;
  return {
    start,
    speaker,
    audio: scene.audioFile,
    end: start + scene.durationInFrames,
    mouth: Object.values(scene.mouthEnvelopeBySpeaker)[0],
    captions: parts.map(([word, text]) => ({
      text,
      frame: start + Math.round(scene.captions[word].startMs * 0.03),
    })),
  };
});
const folder = "episodes/paket-salah-alamat/audio/";
const chuckle = 903;
const laughs = [
  { start: chuckle, clip: reactions.chuckle, frames: 84 },
  { start: 922, clip: reactions.laugh, frames: 86 },
];

export function Episode() {
  const frame = useCurrentFrame();
  const voice = voices.find((v) => frame >= v.start && frame < v.end);
  const mouth = voice?.mouth[frame - voice.start] ?? 0;
  const ijal = voice?.speaker === "Ijal" ? mouth : 0;
  const response = frame >= 940 && frame < 978;
  const subtitle = response
    ? { text: "Bisa aja, Jal." }
    : voice?.captions.filter((c) => frame >= c.frame).at(-1);
  const speaker = response ? "Bapak" : voice?.speaker;
  const laughter = frame < chuckle + 84 ? (reactions.chuckle.mouth[frame - chuckle] ?? 0) : 0;
  const laugh = beat(frame, chuckle - 6, chuckle + 5, chuckle + 78, chuckle + 96);
  return (
    <AbsoluteFill>
      {frame < draftFrames ? (
        <Opening voice={{ ijal, ibu: voice?.speaker === "Ibu" ? mouth : 0 }} />
      ) : (
        <Counter mouth={Math.max(ijal, laughter)} laugh={laugh} />
      )}
      {voices.map((v) => (
        <Sequence key={v.audio} from={v.start} durationInFrames={v.end - v.start} layout="none">
          <Audio src={staticFile(v.audio)} volume={0.84} />
        </Sequence>
      ))}
      {laughs.map(({ start, clip, frames }) => (
        <Sequence key={clip.file} from={start} durationInFrames={frames} layout="none">
          <Audio
            src={staticFile(folder + clip.file)}
            volume={(f) => 0.78 * beat(f, -2, 2, frames - 6, frames)}
          />
        </Sequence>
      ))}
      <Audio src={staticFile(folder + "foley.wav")} volume={(f) => 1.15 * beat(f, -3, 8, 990, 1019)} />
      {subtitle && speaker && (
        <div
          style={{
            position: "absolute",
            bottom: frame >= 430 && frame < 470 ? "78%" : "23%",
            alignSelf: "center",
            background: "#21162cef",
            color: speaker === "Ijal" ? "white" : "#ffda79",
            font: "bold 47px sans-serif",
            padding: "13px 28px",
            borderRadius: 28,
            textAlign: "center",
          }}
        >
          {speaker === "Bapak" && (
            <div style={{ fontSize: 31, color: "#ffe1af", letterSpacing: 2 }}>BAPAK WARUNG</div>
          )}
          {subtitle.text}
        </div>
      )}
    </AbsoluteFill>
  );
}

export function Cover() {
  return (
    <AbsoluteFill>
      <Freeze frame={49}>
        <Opening voice={{ ijal: 0.22, ibu: 0 }} />
      </Freeze>
      <div
        style={{
          position: "absolute",
          bottom: "17%",
          left: "7%",
          background: "#211530",
          borderRadius: 30,
          transform: "rotate(-3deg)",
          padding: "22px 44px",
          font: "900 99px/1.03 sans-serif",
          letterSpacing: -4,
          color: "white",
          boxShadow: "0 12px #0d091d",
        }}
      >
        PAKET
        <br />
        <span style={{ color: "#ffda67" }}>SALAH ALAMAT</span>
      </div>
    </AbsoluteFill>
  );
}
