import timing from "../episodes/s4-ep02-catatan-tambahan/timing.json";
export const episode = timing;
export type Scene = (typeof timing.scenes)[number];
export const [pressure, call, choice, testimony] = episode.scenes;
export const testimonyStart =
  pressure.durationInFrames + call.durationInFrames + choice.durationInFrames;
export const [answer, record, question, hesitation] = testimony.speakerTurns;
export const proofStart = record.endFrame + 3;
export const proofEnd = question.startFrame - 2;
export const cliff = 45;
export const send = choice.voDelayFrames + choice.voDurationFrames;
export const interview = pressure.speakerTurns[2].endFrame + 27;
export const logIn = pressure.speakerTurns[1].startFrame + 47;
export const logOut = logIn + 111;
export const reply =
  "Saya nggak mau nyalahin siapa-siapa, Pak. Tapi saya juga nggak mau bohong.";

export function voice(scene: Scene, f: number, speaker: string) {
  const tracks: Record<string, number[] | undefined> =
    scene.mouthEnvelopeBySpeaker;
  const isTalking = scene.speakerTurns.some(
    (t) => t.speaker === speaker && f >= t.startFrame && f < t.endFrame,
  );
  return { isTalking, mouthOpen: isTalking ? (tracks[speaker]?.[f] ?? 0) : 0 };
}
export function captions(scene: Scene) {
  return scene.captions.map((word, i) => {
    let text = word.text;
    if (scene === testimony) {
      text = text
        .replace("kalau", "Kalau")
        .replace("Raka,", "Raka?")
        .replace("apa", "Apa")
        .replace("sebenarnya,", "Sebenernya,")
        .replace("Bu,", "Bu...");
    }
    if (!i && scene === pressure) text = "Le,";
    if (!i && scene === call) text = "Jal,";
    if (scene === pressure)
      text = text
        .replace("10.00", "sepuluh")
        .replace("tim.", "tim?")
        .replace("langsung", "langsung.")
        .replace("kalau", "Kalau")
        .replace(/^ inisiatif$/i, i === 13 ? " Inisiatif" : text);
    return {
      ...word,
      text: text.replace("ternyata", "Ternyata").replace("iya.", "Iya."),
    };
  });
}
