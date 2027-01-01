import { progress } from "../../shared/three/universe/blocking";
import type { Point } from "../../shared/three/universe/ShotCamera";
import laughter from "./laugh.json";
import { timeline } from "./direction";

const at = (id: string) => timeline.find((s) => s.id === id)!.start;
export const family = at("s3c_pertanyaan_keluarga");
export const honest = at("s4_jujur_tanpa_dikasihani");
export const choice = at("s4b_pilih_jalan_sendiri");
export const request = at("s5_mulai_satu_langkah");

// Keep the original choreography on its own clock. In particular the jug
// must stay down and Raka must not take the cup during the family story.
export function actionFrame(frame: number) {
  if (frame < family) return frame;
  if (frame < honest) return 1292;
  if (frame < choice - 50) return frame - honest + 1292;
  if (frame < choice) return 1698;
  if (frame < request)
    return 1698 + 50 * progress(frame, request - 92, request - 8);
  return frame - request + 1748;
}

export const chuckles = [
  { speaker: "ijal", start: 3246, volume: 0.68 },
  { speaker: "lole", start: 3262, volume: 0.73 },
  { speaker: "raka", start: 3272, volume: 0.88 },
].map((c) => ({ ...c, levels: laughter[c.speaker as keyof typeof laughter] }));

export function laughAt(frame: number, actor: keyof typeof laughter) {
  const clip = chuckles.find((c) => c.speaker === actor)!;
  const i = frame - clip.start;
  return (
    0.52 * (clip.levels[i] ?? 0) +
    0.24 * ((clip.levels[i - 1] ?? 0) + (clip.levels[i + 1] ?? 0))
  );
}

// Coordinates relative to seated Raka, facing world +X. The phone lies
// screen down to the left of his mug after the confession.
export function familyPhone(frame: number) {
  const lift = progress(frame, family - 13, family + 33);
  const lower = progress(frame, 1450, 1498);
  const turn = progress(frame, 1769, 1802);
  const place = progress(frame, 1788, 1810);
  const read = lift - lower;
  const pos: Point = [
    -0.19 - 0.017 * turn - 0.174 * read,
    0.465 +
      0.515 * lift -
      0.177 * lower +
      0.09 * turn -
      0.316 * place -
      0.08 * read,
    0.17 + 0.228 * lift - 0.066 * lower + 0.218 * place,
  ];
  const pitch = 0.52 - 0.32 * lower - (Math.PI / 2 + 0.2) * turn;
  // Slide along the edge as the wrist turns. Keep the palm on the near
  // corner, above the tabletop, while the screen rotates face down.
  const along = -0.112 + 0.253 * turn;
  const normal = 0.012 + 0.036 * turn;
  const grip: Point = [
    pos[0] - 0.08,
    pos[1] + along * Math.cos(pitch) - normal * Math.sin(pitch),
    pos[2] + along * Math.sin(pitch) + normal * Math.cos(pitch),
  ];
  return { pos, pitch, grip };
}
