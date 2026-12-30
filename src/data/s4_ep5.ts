import timing from "../episodes/s4-ep05-tutup-buku/timing.json";

import laughterTiming from "../episodes/s4-ep05-tutup-buku/laughter.json";

export const episode = timing;
const [office, hall, bench, ending] = timing.scenes;
export const corridor = office.durationInFrames;
export const resignation = corridor + 55;
export const newYear = resignation + hall.durationInFrames + 35;
export const street = newYear + 42;
export const coffee = street + 46;
export const ring = coffee + bench.durationInFrames + 60;
export const payoff = ring + 63;
// Each laugh plays in a dialogue gap. The shared take follows the final line.
export const laughs = {
  ijal: {
    ...laughterTiming.ijal,
    start: coffee + bench.voDelayFrames + bench.voDurationFrames + 5,
  },
  lole: { ...laughterTiming.lole, start: payoff + 56 },
  together: {
    ...laughterTiming.both_ending,
    start: payoff + ending.voDelayFrames + ending.voDurationFrames + 5,
  },
};
export const closing = Math.max(
  payoff + ending.durationInFrames + 16,
  laughs.together.start + laughs.together.durationInFrames + 43,
);
export const duration = closing + 90;
const corrections: Record<string, string> = {
  "audit,": "Audit,",
  "Bu.": "Bu?",
  "lah.": "Le.",
  "Leh.": "Le.",
  dulu: "Dulu",
  "pelan-pelan,": "Pelan-pelan,",
  "Jal,": "Jal.",
  mulai: "Mulai",
};
export const scenes = timing.scenes.map((scene, index) => ({
  ...scene,
  start: [0, resignation, coffee, payoff][index],
  captions: scene.captions.map((word) => {
    const token = word.text.trim();
    const text =
      token === "mulai" && index !== 2
        ? token
        : token === "gue" && word.startMs === 7000
          ? "Gue"
          : (corrections[token] ?? token);
    return { ...word, text: word.text.replace(token, text) };
  }),
}));
export function voice(f: number, speaker: string) {
  const scene = scenes.find(
    (s) => f >= s.start && f < s.start + s.durationInFrames,
  );
  if (!scene) return { isTalking: false, mouthOpen: 0 };
  const local = f - scene.start;
  const levels: Record<string, number[] | undefined> =
    scene.mouthEnvelopeBySpeaker;
  const active = scene.speakerTurns.some(
    (t) => t.speaker === speaker && local >= t.startFrame && local < t.endFrame,
  );
  const mouthOpen = active ? (levels[speaker]?.[local] ?? 0) : 0;
  return { isTalking: mouthOpen > 0.045, mouthOpen };
}

// PCM energy per frame at the composition's 30 fps. The shared take has
// one mix, so each performer follows it with a distinct response and cadence.
export function laughEnergy(frame: number, cue: keyof typeof laughs) {
  const { start, mouthEnvelope } = laughs[cue];
  const index = frame - start;
  return (
    (mouthEnvelope[index] ?? 0) * 0.76 + (mouthEnvelope[index - 1] ?? 0) * 0.24
  );
}
