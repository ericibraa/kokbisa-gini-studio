import { diningStance } from "../../shared/three/ijalBlocking";
import { footLock } from "../../shared/three/universe/blocking";

// World X/Z marks inside the aisle. Pass behind the receiving pallet with the bag.
// The carton routes approach the pallet from the left.
const lanes = {
  hook: [0.32, 0.22, 0.08, 0.69, 4],
  stock: [-0.28, -0.23, 0.3, 0.53, 9],
  rush: [0.3, -0.16, -0.19, 0.36, 5],
  exit: [-0.34, -0.34, 0.32, 0.21, 8],
  first: [-0.18, -0.27, 0.31, 0.18, 5],
  second: [0.16, -0.24, -0.34, 0.36, 4],
} as const;

export function warehouseWalk(
  lane: keyof typeof lanes,
  frame: number,
  start: number,
  cut: number,
) {
  const [x, z, endX, endZ, count] = lanes[lane];
  const dx = endX - x,
    dz = endZ - z;
  const yaw = Math.atan2(dx, dz);
  // Short first and closing steps. Slow the root before both soles settle.
  const marks = Array.from({ length: count + 1 }, (_, i) => {
    const t = i / count;
    const distance = i === 0 || i === count ? t : (i - 0.5) / (count - 1);
    return {
      frame: Math.round(start + t * (cut - start - 2)),
      x: x + dx * distance,
      z: z + dz * distance,
      yaw,
    };
  });
  return footLock(marks, frame);
}

// stance() places a seated hip .25 behind its origin. Workstation coordinates
// refer to the desk centre, with the chair .56 behind it in desk space.
export function atDesk(x: number, z: number, yaw: number, lateral = 0) {
  const offset = 0.49 - 0.25;
  return {
    position: [
      x - offset * Math.sin(yaw) + lateral * Math.cos(yaw),
      0,
      z - offset * Math.cos(yaw) - lateral * Math.sin(yaw),
    ] as [number, number, number],
    rotation: [0, yaw, 0] as [number, number, number],
  };
}

export function workerStance(
  sit: number,
  office: boolean,
  walk?: ReturnType<typeof warehouseWalk>,
) {
  const feet = diningStance(sit, walk?.step);
  // P1 cushion is at .469. Lower the hip and shorten the shin equally.
  const seatDrop = (office ? 0.0065 : 0.009) * sit;
  feet.extra = (feet.extra ?? 0) - seatDrop;
  feet.root[1] -= seatDrop;
  return feet;
}
