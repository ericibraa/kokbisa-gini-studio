import timing from "../episodes/s4-ep04-satu-keluarga/timing.json";

export const episode = timing;
export const decision = 3072;
export const cardFrames = 111;
export const endCard = episode.totalDurationInFrames;
export const duration = endCard + 30;

const corrections: Record<string, string> = {
  tiga: "Tiga",
  catatan: "Catatan",
  "lole,": "Lole,",
  "Catraka,": "chat Raka,",
  "perusahaan.": "perusahaan!",
  target: "Target",
  "perusahaan,": "perusahaan",
  mengejar: "ngejar",
  untuk: "Untuk",
  "staf.": "staf,",
  Selama: "selama",
  Divisi: "divisi",
  Pahendra: "Pak Hendra",
};

let offset = 0;
export const scenes = timing.scenes.map((scene) => {
  const start = offset;
  offset += scene.durationInFrames;
  return {
    ...scene,
    start,
    audio: scene.speakerTurns.some((turn) => turn.speaker === "Audit Pusat")
      ? scene.audioFile.replace(".mp3", ".eq.wav")
      : scene.audioFile,
    captions: scene.captions.map((word) => {
      const token = word.text.trim();
      const corrected =
        token === "target" && word.speaker !== "Audit Pusat"
          ? token
          : (corrections[token] ?? token);
      return { ...word, text: word.text.replace(token, corrected) };
    }),
  };
});

// Speaker envelopes already include the lead-in. MP3 and caption timestamps start at zero.
export function performance(frame: number) {
  const scene =
    scenes.find((item) => frame < item.start + item.durationInFrames) ??
    scenes[scenes.length - 1];
  const local = frame - scene.start;
  const levels: Record<string, number[] | undefined> =
    scene.mouthEnvelopeBySpeaker;
  return (speaker: string) => {
    const mouthOpen = levels[speaker]?.[local] ?? 0;
    return { mouthOpen, isTalking: mouthOpen > 0.045 };
  };
}
