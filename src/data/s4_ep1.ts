import timing from "../episodes/s4-ep01-delapan-pagi/timing.json";

export const episode = timing;
export type Scene = (typeof timing.scenes)[number];
export const cliffFrames = 45;

export function voice(scene: Scene, frame: number, speaker: string) {
  const tracks: Record<string, number[] | undefined> =
    scene.mouthEnvelopeBySpeaker;
  return {
    isTalking: scene.speakerTurns.some(
      (t) =>
        t.speaker === speaker && frame >= t.startFrame && frame < t.endFrame,
    ),
    mouthOpen: tracks[speaker]?.[frame] ?? 0,
  };
}

export function cue(scene: Scene, word: string) {
  const caption = scene.captions.find(
    (c) =>
      c.text
        .trim()
        .toLowerCase()
        .replace(/[.,?!]/g, "") === word,
  );
  if (!caption) throw new Error("Missing subtitle cue " + word);
  return (
    scene.voDelayFrames + Math.round((caption.startMs * episode.fps) / 1000)
  );
}
