// Offline only. Render a separate stem once, never mix inside a Remotion frame.
import { readFileSync } from "node:fs";
const rate = 24000;
const gain = (db) => 10 ** (db / 20);
const clamp = (x) => Math.min(1, Math.max(0, x));
export const bank = {
  asphalt: 6,
  paving: 6,
  tile: 6,
  cloth: 3,
  sit: 1,
  wood: 1,
  door: 1,
  close: 1,
  glass: 2,
  chair: 2,
  box: 2,
  coins: 1,
  cash: 2,
  cat: 1,
  rooster: 2,
  sweep: 3,
  bag: 2,
  bottle: 2,
  birds: 1,
  night: 1,
  traffic: 1,
  wind: 1,
  crowd: 1,
  room: 1,
  cooler: 1,
  kitchen: 1,
};
const cache = new Map();
export function sample(name, variant = 0) {
  if (
    !Object.hasOwn(bank, name) ||
    !Number.isInteger(variant) ||
    variant < 0 ||
    variant >= bank[name]
  )
    throw Error("Unknown sound " + name + " " + variant);
  const key = name + "-" + variant;
  if (!cache.has(key)) {
    const wav = readFileSync(
      new URL("../public/shared/foley/" + key + ".wav", import.meta.url),
    );
    if (
      wav.toString("ascii", 0, 4) !== "RIFF" ||
      wav.readUInt32LE(16) !== 16 ||
      wav.readUInt16LE(20) !== 1 ||
      wav.readUInt16LE(22) !== 1 ||
      wav.readUInt32LE(24) !== rate ||
      wav.readUInt16LE(34) !== 16 ||
      wav.toString("ascii", 36, 40) !== "data" ||
      wav.readUInt32LE(40) !== wav.length - 44
    )
      throw Error(key);
    cache.set(
      key,
      Float32Array.from(
        { length: (wav.length - 44) / 2 },
        (_, i) => wav.readInt16LE(44 + i * 2) / 32768,
      ),
    );
  }
  return cache.get(key);
}
const places = {
  morning: [
    ["birds", -12, -0.32],
    ["wind", -19, 0.24],
    ["traffic", -22, 0.5],
  ],
  night: [
    ["night", -14, 0.23],
    ["wind", -22, -0.3],
  ],
  home: [["room", -17, 0]],
  warung: [
    ["kitchen", -16, -0.32],
    ["crowd", -19, 0.38],
    ["traffic", -21, 0.1],
  ],
  mart: [
    ["cooler", -17, 0.32],
    ["crowd", -23, -0.42],
  ],
};
export function ambience(place, frame, end, trim = 0) {
  return places[place].map(([sound, db, pan]) => ({
    sound,
    frame,
    end,
    db: db + trim,
    pan,
    bed: true,
  }));
}
// Inclusive frame range in motionTrack time. Return the first grounded frame.
export function landings(track, start, end) {
  const frames = [];
  let last = track(start - 1).feet.step;
  for (let f = start; f <= end; f++) {
    const step = track(f).feet.step;
    if (step.some(({ lift }, i) => lift < 1e-5 && last[i].lift >= 1e-5))
      frames.push(f);
    last = step;
  }
  return frames;
}
export function loopAt(x, t) {
  const cross = Math.min(rate / 2, Math.floor(x.length / 4)),
    period = x.length - cross;
  const i = t < x.length ? t : cross + ((t - x.length) % period);
  if (i < period) return x[i];
  const a = ((i - period) * Math.PI) / (2 * cross);
  return x[i] * Math.cos(a) + x[i - period] * Math.sin(a);
}
export function mix({ frames, fps = 30, cues, dialogue = [] }) {
  const at = (f) => Math.round((f * rate) / fps);
  if (!(fps > 0 && frames > 0)) throw Error("Invalid timeline");
  const size = at(frames),
    left = new Float32Array(size),
    right = new Float32Array(size);
  const duck = new Float32Array(size);
  for (const [start, end] of dialogue) {
    if (!(start >= 0 && end > start)) throw Error("Invalid dialogue range");
    const a = at(start),
      b = at(end);
    for (
      let i = Math.max(0, a - rate * 0.08);
      i < Math.min(size, b + rate * 0.24);
      i++
    )
      duck[i] = Math.max(
        duck[i],
        Math.min(1, 1 + (i - a) / (rate * 0.08), 1 + (b - i) / (rate * 0.24)),
      );
  }
  const counts = new Map();
  for (const {
    sound,
    frame,
    db = -12,
    bed = false,
    end = frames,
    pan = 0,
    panTo = pan,
    distance = 1,
    distanceTo = distance,
    variant,
  } of cues) {
    const start = at(frame);
    if (
      ![frame, db, end, pan, panTo, distance, distanceTo].every(
        Number.isFinite,
      ) ||
      frame < 0 ||
      frame >= frames ||
      end <= frame ||
      Math.max(Math.abs(pan), Math.abs(panTo)) > 1 ||
      Math.min(distance, distanceTo) <= 0
    )
      throw Error("Invalid cue " + sound + " at " + frame);
    const n = counts.get(sound) ?? 0;
    counts.set(sound, n + 1);
    const x = sample(sound, variant ?? n % bank[sound]);
    const len = Math.min(
      size - start,
      at(end) - start,
      bed ? Infinity : x.length,
    );
    let filtered = 0;
    const volume = gain(db);
    for (let j = 0; j < len; j++) {
      const i = start + j,
        q = j / Math.max(1, len - 1);
      const angle = ((1 + pan + (panTo - pan) * q) * Math.PI) / 4;
      const d = Math.max(1, distance + (distanceTo - distance) * q);
      const raw = bed ? loopAt(x, j) : x[j];
      filtered += (raw - filtered) / Math.sqrt(d);
      const fade = clamp(
        Math.min(
          bed ? j / (0.24 * rate) : 1,
          (len - 1 - j) / ((bed ? 0.32 : 0.009) * rate),
        ),
      );
      const y =
        (filtered * volume * fade * gain((bed ? -10 : -5) * duck[i])) / d;
      left[i] += y * Math.cos(angle);
      right[i] += y * Math.sin(angle);
    }
  }
  let peak = 0;
  for (let i = 0; i < size; i++)
    peak = Math.max(peak, Math.abs(left[i]), Math.abs(right[i]));
  if (!Number.isFinite(peak)) throw Error("Invalid mix");
  const scale = peak > 0.8 ? 0.8 / peak : 1;
  const wav = Buffer.alloc(44 + 4 * size);
  wav.write("RIFF");
  wav.writeUInt32LE(wav.length - 8, 4);
  wav.write("WAVEfmt ", 8);
  wav.writeUInt32LE(16, 16);
  wav.writeUInt16LE(1, 20);
  wav.writeUInt16LE(2, 22);
  wav.writeUInt32LE(rate, 24);
  wav.writeUInt32LE(rate * 4, 28);
  wav.writeUInt16LE(4, 32);
  wav.writeUInt16LE(16, 34);
  wav.write("data", 36);
  wav.writeUInt32LE(size * 4, 40);
  for (let i = 0; i < size; i++) {
    wav.writeInt16LE(Math.round(left[i] * 32767 * scale), 44 + 4 * i);
    wav.writeInt16LE(Math.round(right[i] * 32767 * scale), 46 + 4 * i);
  }
  return { wav, peak, scale };
}
