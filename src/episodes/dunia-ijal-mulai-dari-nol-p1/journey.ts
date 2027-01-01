import routes from "./routes.json";
import {
  footLock,
  planSteps,
  progress,
} from "../../shared/three/universe/blocking";
import type { Point } from "../../shared/three/universe/ShotCamera";

// Chair backs clear the aisle before standing. The seated actor scoots
// in with the chair only after the weight has settled on the cushion.
export function pullout(actor: "raka" | "ijal", f: number) {
  return actor === "raka"
    ? 0.33 * (1 - progress(f, 1000, 1024))
    : 0.31 * (progress(f, 738, 763) - progress(f, 935, 959));
}
const paths = { raka: planSteps(routes.raka), ijal: planSteps(routes.ijal) };
export function journey(actor: keyof typeof paths, f: number, sit: number) {
  const { x, z, yaw, velocity, step } = footLock(paths[actor], f);
  if (sit > 0) {
    // Move the feet in sequence during the short chair shuffle.
    const start = actor === "raka" ? 1000 : f < 800 ? 738 : 935;
    const amount = actor === "raka" ? 0.33 : f < 800 ? -0.31 : 0.31;
    const end = start + (start === 738 ? 25 : 24);
    const mid = start + 12;
    step.forEach((_, i) => {
      const u = progress(f, i === 1 ? start : mid, i === 1 ? mid : end);
      step[i] = {
        x: 0,
        z: amount * (u - progress(f, start, end)),
        yaw: 0,
        lift: 0.034 * Math.sin(Math.PI * u),
      };
    });
  }
  const phase = (step[1].z - step[0].z) / 0.32;
  const position: Point =
    actor === "raka"
      ? [x + 0.33 - pullout(actor, f), 0, z]
      : [x, 0, z + 0.31 - pullout(actor, f)];
  return { position, yaw, sit, phase, velocity, step };
}
