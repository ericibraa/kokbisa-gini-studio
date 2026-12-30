import timing from "../episodes/s4-ep03-bukan-keponakan-lagi/timing.json";

export const episode = timing;
export const [answer, pressure, choice, testimony] = episode.scenes;
export type Scene = typeof pressure;
export const nightStart = answer.durationInFrames;
export const decision = nightStart + pressure.durationInFrames;
export const morning = decision + choice.durationInFrames;
export const cut = episode.totalDurationInFrames - 45;
export const flashback = answer.speakerTurns[0].endFrame + 54;
export const letter = nightStart + 82;
export const proof = decision + 389;
export const auditProof = morning + 91;
export const hold = 111;

export function voice(
  scene: Scene,
  f: number,
  speaker: "Raka" | "Pak Hendra" | "Audit Pusat",
) {
  const isTalking = scene.speakerTurns.some(
    (t) => t.speaker === speaker && f >= t.startFrame && f < t.endFrame,
  );
  return {
    isTalking,
    mouthOpen: isTalking
      ? (scene.mouthEnvelopeBySpeaker[speaker]?.[f] ?? 0)
      : 0,
  };
}

const punctuation = new Map([
  ["tapi", "Tapi"],
  ["klien,", "klien."],
  ["catatannya", "Catatannya"],
  ["kalau", "Kalau"],
  ["pengalaman.", "pengalaman?"],
  ["konsekuensinya.", "konsekuensinya..."],
  ["Pak", "Pak."],
  ["audit.", "Audit."],
  ["semalam", "Semalam"],
  ["sesuai.", "sesuai?"],
  ["ya", "Iya,"],
]);
export function captions(scene: Scene) {
  return scene.captions.map((word, i) => {
    const raw = word.text.trim();
    const text =
      i === 0 ||
      (scene === testimony && raw === "waktu" && word.speaker === "Audit Pusat")
        ? raw[0].toUpperCase() + raw.slice(1)
        : scene === pressure && raw === "Om"
          ? "Om..."
          : scene === testimony && raw === "Pak"
            ? raw
            : (punctuation.get(raw) ?? raw);
    return { ...word, text: word.text.replace(raw, text) };
  });
}
