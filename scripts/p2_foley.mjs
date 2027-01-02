/**
 * Generates contact-driven stereo 24 kHz V2.10A CC0 Foley & kampung morning ambience
 * for Dunia Ijal — Mulai dari Nol • Part 2: Jabatan Apa? (3324 frames @ 30fps).
 */
import fs from "node:fs";
import path from "node:path";
import { ambience, mix } from "./foley.mjs";

const root = path.resolve(import.meta.dirname, "..");
const timingPath = path.join(root, "src/episodes/dunia-ijal-mulai-dari-nol-p2/timing.json");
const outPath = path.join(root, "public/episodes/dunia-ijal-mulai-dari-nol-p2/sfx/foley-p2.wav");

const timing = JSON.parse(fs.readFileSync(timingPath, "utf8"));
const totalFrames = timing.totalDurationInFrames;

// Build global dialogue intervals for automatic -10 dB ambience / -5 dB action ducking
const dialogue = [];
let offset = 0;
for (const scene of timing.scenes) {
  for (const turn of scene.speakerTurns) {
    dialogue.push([offset + turn.startFrame, offset + turn.endFrame]);
  }
  offset += scene.durationInFrames;
}

const cues = [
  // Continuous gentle Sunday morning kampung birds & breeze
  ...ambience("morning", 0, totalFrames, -4),

  // S1: Ijal walks out from doorway with mugs, sets mugs on table, shifts chair & sits
  { frame: 22, sound: "tile", db: -11, pan: 0.1, distance: 2.2 },
  { frame: 44, sound: "tile", db: -10, pan: 0.08, distance: 1.9 },
  { frame: 66, sound: "tile", db: -10, pan: 0.05, distance: 1.6 },
  { frame: 88, sound: "tile", db: -10, pan: 0.02, distance: 1.4 },
  { frame: 108, sound: "tile", db: -11, pan: 0.0, distance: 1.3 },
  { frame: 124, sound: "glass", db: -12, pan: -0.18, distance: 1.4 },
  { frame: 136, sound: "glass", db: -11, pan: 0.14, distance: 1.4 },
  { frame: 146, sound: "chair", db: -12, pan: 0.08, distance: 1.5 },
  { frame: 158, sound: "sit", db: -11, pan: 0.06, distance: 1.4 },
  { frame: 256, sound: "cloth", db: -16, pan: -0.25, distance: 1.2 },

  // S2: Subtle cloth shift as Raka lowers finger in silence
  { frame: 738, sound: "cloth", db: -16, pan: -0.2, distance: 1.1 },

  // S3: Raka shifts laptop & Ijal slides teal mug closer on recognition
  { frame: 1072, sound: "wood", db: -14, pan: -0.1, distance: 1.3 },
  { frame: 1326, sound: "glass", db: -13, pan: 0.12, distance: 1.3 },

  // S4 & S5: Subtle posture shifts & closing senior tab
  { frame: 1426, sound: "cloth", db: -17, pan: -0.18, distance: 1.2 },
  { frame: 2224, sound: "cloth", db: -16, pan: -0.15, distance: 1.2 },

  // S6: Gentle click/table contact before "Lamaran dikirim"
  { frame: 2740, sound: "wood", db: -15, pan: -0.1, distance: 1.2 },

  // S7: Raka closes laptop lid, Ijal taps cooled mug, Raka pushes chair & picks up thermos
  { frame: 3038, sound: "wood", db: -11, pan: -0.12, distance: 1.2 },
  { frame: 3048, sound: "glass", db: -12, pan: 0.16, distance: 1.3 },
  { frame: 3124, sound: "chair", db: -10, pan: -0.26, distance: 1.3 },
  { frame: 3138, sound: "cloth", db: -14, pan: -0.22, distance: 1.3 },
  { frame: 3164, sound: "bottle", db: -10, pan: 0.08, distance: 1.3 },
  { frame: 3255, sound: "rooster", db: -18, pan: 0.55, distance: 3.5 },
];

const { wav, peak, scale } = mix({
  fps: 30,
  frames: totalFrames,
  dialogue,
  cues,
});

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, wav);
console.log(
  `[p2_foley] Wrote ${outPath} (${wav.length} bytes, frames=${totalFrames}, peak=${peak.toFixed(3)}, scale=${scale.toFixed(3)})`,
);
