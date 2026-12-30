import { useCurrentFrame } from "remotion";
import { ShotCamera, type Shot } from "../../shared/three/universe/ShotCamera";
import { endCard } from "../../data/s4_ep4";

const plea: Shot = {
  start: 0,
  framing: "closeUp",
  target: [-0.653, 1.412, -1.35],
  from: [1.18, 0.08, 1.69],
  to: [1.09, 0.06, 1.62],
};
const reverse: Shot = {
  start: 84,
  framing: "ots",
  target: [-0.5, 1.345, -1.38],
  from: [2.84, 0.162, 3.32],
  fov: 33,
};
const laptop: Shot = {
  start: 136,
  framing: "ots",
  target: [0.83, 0.997, -0.31],
  from: [0.021, 0.218, 0.89],
  fov: 59,
};
const pair: Shot = {
  start: 250,
  framing: "twoShot",
  target: [-0.07, 1.185, 0.86],
  from: [0.06, 0.26, -3.1],
  fov: 46,
};
const sinta: Shot = {
  start: 331,
  framing: "medium",
  target: [0.69, 1.22, -1.34],
  from: [-0.39, 0.14, 1.76],
};
const director: Shot = {
  start: 1483,
  framing: "ots",
  target: [1.14, 1.15, 0.04],
  from: [1.12, 0.38, 1.99],
  fov: 43,
};
const table: Shot = {
  start: 588,
  framing: "tracking",
  from: [-0.09, 0.85, 0.275],

  fov: 52,
};
const refusal: Shot = {
  start: 1622,
  fov: 44,
  framing: "medium",
  target: [-0.68, 1.265, -1.32],
  from: [0.46, 0.13, 1.74],
  to: [0.56, 0.16, 1.82],
};
const shots: [Shot, ...Shot[]] = [
  plea,
  reverse,
  laptop,
  pair,
  sinta,
  {
    start: 378,
    framing: "ots",
    target: [-0.59, 0.83, 0.229],
    from: [0, 0.61, 0.012],
    fov: 44,
  },
  {
    start: 483,
    framing: "ots",
    target: [0.231, 0.812, -0.426],
    from: [0, 0.378, 0.018],
    fov: 42,
  },

  {
    start: 704,
    framing: "ots",
    target: [0.74, 0.81, -0.835],
    from: [0, 0.68, 0.03],
    fov: 51,
  },
  { ...sinta, start: 812, from: [-0.26, 0.09, 1.72] },
  {
    ...refusal,
    start: 905,
    fov: 44,
    from: [1.06, 0.19, 1.77],
    to: [0.73, 0.1, 1.73],
  },
  { ...laptop, start: 1020, from: [-0.28, 0.19, 0.97] },
  {
    ...plea,
    start: 1080,
    fov: 43,
    from: [0.3, 0.09, 1.71],
    to: [0.48, 0.08, 1.63],
  },
  { ...pair, start: 1148 },
  { ...reverse, start: 1203, to: [2.76, 0.12, 3.27] },
  {
    ...plea,
    start: 1340,
    from: [1.32, 0.06, 1.98],
    to: [1.23, 0.04, 1.76],
    target: [-0.56, 1.285, -1.22],
  },
  { ...director, target: [0.99, 1.21, 0.21], from: [1.39, 0.38, 1.82] },
  refusal,
  { ...plea, start: 1724, from: [1.21, 0.04, 1.72], to: [1.17, 0.09, 1.7] },
  { ...reverse, start: 1823, to: [3.02, 0.24, 3.58], endFov: 34 },
  {
    ...refusal,
    start: 1916,
    target: [-0.67, 1.18, -1.27],
    from: [0.52, 0.15, 1.67],
    to: [0.53, 0.14, 1.62],
  },
  { ...pair, start: 1952, to: [0.12, 0.2, -2.96] },
  { ...laptop, start: 1991, to: [0.09, 0.14, 0.79] },
  {
    ...director,
    start: 2060,
    from: [0.49, 0.74, 2.21],
    to: [0.61, 0.6, 2.12],
  },
  { ...pair, start: 2138 },
  {
    ...director,
    start: 2242,
    target: [1.11, 1.18, 0.14],
    from: [0.42, 0.34, 2.18],
    to: [0.34, 0.27, 2.04],
  },
  { ...reverse, start: 2340 },
  {
    // Start on the table side of Lole's seat to clear her head through the push-in.
    ...refusal,
    start: 2407,
    target: [-0.69, 1.17, -1.3],
    from: [0.43, 0.29, 1.76],
    to: [0.49, 0.25, 1.63],
  },
  {
    ...director,
    start: 2497,
    from: [0.32, 0.53, 2.12],
    to: [0.52, 0.34, 2.19],
  },
  { ...sinta, start: 2622 },
  { ...laptop, start: 2731 },
  {
    ...refusal,
    start: 2790,
    fov: 49,
    from: [1.15, 0.13, 1.76],
    to: [0.86, 0.12, 1.68],
  },
  { ...sinta, start: 2923, to: [-0.32, 0.13, 1.66] },
  { ...reverse, start: 3072 },
  {
    ...refusal,
    start: 3183,
    target: [-0.67, 1.15, -1.28],
    from: [0.7, 0.18, 1.69],
    to: [0.7, 0.16, 1.67],
  },
  { ...pair, start: 3207, to: [0.04, 0.36, -3.39] },
];
export function Camera({ slide }: { slide: number }) {
  const frame = useCurrentFrame();
  // Track the tender sheet until Sinta uncovers the interview notes.
  if (frame >= 588 && frame < 704) {
    return (
      <ShotCamera
        shots={[
          {
            ...table,
            target: [0.752 - 0.349 * slide, 0.825 + 0.072 * slide, -0.797],
          },
        ]}
        duration={704}
      />
    );
  }
  return <ShotCamera shots={shots} duration={endCard} />;
}
