// Frame-pure Premium motion. Coordinates are in a common stage, +Z forward.
import { loadPelvis } from "./gait";
import { Vector3 } from "three";
import { footLock, planSteps, progress } from "./universe/blocking";
import { beat } from "./universe/acting";
import { stance, diningStance, type Stance } from "./ijalBlocking";
import { lowSeatStance } from "./sariBlocking";
import { contactActor, contactHand, passPoint } from "./castBlocking";
import type { Point } from "./universe/ShotCamera";
export { greetingArm as gesture, beat } from "./universe/acting";
export { wristReach } from "./castBlocking";

type Cue = { end: number } & (
  | { kind: "walk"; x: number; z: number; yaw?: number; steps?: number }
  | { kind: "turn"; yaw: number; steps?: number }
  | { kind: "stop" | "sit" | "stand" }
);
type Track = {
  start: [x: number, z: number, yaw: number];
  scale?: number;
  seat?: "stool" | "low" | "dining";
  cues: Cue[];
};

// Compile once. Scale the path into rig space before footLock so the solver
// keeps its calibrated hip width even for actors staged at different scales.
export function motionTrack({ start, scale = 1, seat = "stool", cues }: Track) {
  if (!(scale > 0) || !cues.length)
    throw new Error("Motion needs a positive scale and at least one cue");
  let [x, z, yaw] = start;
  let frame = 0,
    seated = false;
  const route = [[0, x / scale, z / scale, yaw]];
  const changes: { a: number; b: number; direction: number }[] = [];
  for (const cue of cues) {
    const end = cue.end;
    let steps = 0;
    if (cue.kind === "walk" || cue.kind === "turn") {
      if (seated) throw new Error("Stand before moving");
      const angle = cue.yaw ?? yaw;
      const delta = Math.atan2(Math.sin(angle - yaw), Math.cos(angle - yaw));
      const distance =
        cue.kind === "walk" ? Math.hypot(cue.x - x, cue.z - z) / scale : 0;
      steps =
        cue.steps ??
        Math.max(
          2,
          Math.ceil(distance / 0.29) + 1,
          Math.ceil(Math.abs(delta) / 0.32),
        );
      if (!Number.isInteger(steps) || steps < 2)
        throw new Error("Both feet must be able to close");
      if (cue.kind === "walk") {
        x = cue.x;
        z = cue.z;
      }
      yaw += delta;
    } else if (cue.kind !== "stop") {
      if (seated === (cue.kind === "sit"))
        throw new Error("Seat cues must alternate");
      seated = !seated;
      changes.push({ a: frame, b: end, direction: seated ? 1 : -1 });
    }
    if (!Number.isInteger(end) || end - frame < Math.max(steps, 1))
      throw new Error("Allow at least one frame per step");
    route.push([end, x / scale, z / scale, yaw, steps]);
    frame = end;
  }
  const path = planSteps(route);
  // Shorten the first and last strides at a stop, as in SW03. Preserve
  // intermediate route marks (especially where a straight meets a turn).
  let index = 0;
  for (let i = 1; i < route.length; i++) {
    const n = route[i][4];
    const isolated = (j: number) =>
      !route[j]?.[4] || cues[j - 1].kind !== cues[i - 1].kind;
    if (n >= 3 && isolated(i - 1) && isolated(i + 1)) {
      const a = path[index],
        b = path[index + n];
      for (let j = 1; j < n; j++) {
        const mark = path[index + j],
          t = n === 3 ? (j === 1 ? 0.3 : 0.7) : (j - 0.5) / (n - 1);
        mark.x = a.x + (b.x - a.x) * t;
        mark.z = a.z + (b.z - a.z) * t;
        mark.yaw = a.yaw + (b.yaw - a.yaw) * t;
      }
    }
    index += n || 1;
  }
  return (f: number) => {
    const walk = footLock(path, f, true);
    let sit = 0,
      load = 0;
    for (const { a, b, direction } of changes) {
      sit += direction * progress(f, a, b);
      const d = b - a;
      load = Math.max(
        load,
        beat(f, a - d * 0.21, a + d * 0.31, a + d * 0.52, b + d * 0.15),
      );
    }
    const feet: Stance =
      seat === "dining"
        ? diningStance(sit)
        : seat === "low"
          ? lowSeatStance(sit)
          : stance(sit, 0);
    feet.step = walk.step;
    loadPelvis(feet, walk.velocity);
    const stride = (walk.step[1].z - walk.step[0].z) / 0.32;
    const pitch = 0.055 * sit + 0.207 * load;
    const position: Point = [walk.x * scale, 0, walk.z * scale];
    const rotation: Point = [0, walk.yaw, 0];
    return {
      position,
      rotation,
      scale,
      yaw: walk.yaw,
      feet,
      sit,
      load,
      pitch,
      stride,
      torso: { torsoYaw: -0.063 * stride, torsoRoll: 0.026 * walk.velocity },
      rig: {
        position,
        rotation,
        scale,
        motionFeet: feet,
        sitProgress: sit,
        torsoPitch: pitch,
        walkPhaseOverride: -stride,
        walkVelocityOverride: walk.velocity,
      },
      clay: { feet, sitProgress: sit, stride, lean: pitch / 0.24 },
    };
  };
}
export type MotionPose = ReturnType<ReturnType<typeof motionTrack>>;

export function reaction(f: number, start: number, direction: number) {
  const glance = beat(f, start, start + 7, start + 31, start + 44);
  const look = beat(f, start + 3, start + 17, start + 36, start + 54);
  return {
    headYaw: direction * 0.52 * look,
    headPitch: 0.123 * beat(f, start + 11, start + 20, start + 22, start + 33),
    gaze: [direction * 0.24 * glance, 0] as [number, number],
    smile: 0.65 * beat(f, start + 9, start + 23, start + 40, start + 62),
  };
}

export function carry(p: MotionPose, side: 1 | -1) {
  const actor = contactActor({ ...p, side, offset: p.feet.root });
  if (p.feet.gait) {
    // The bent arm absorbs most of the pelvic bob while carrying.
    const [sway, height] = p.feet.root;
    const bob = height - stance(0, 0).root[1];
    actor.hold.sub(
      new Vector3(
        sway * Math.cos(p.yaw),
        bob,
        -sway * Math.sin(p.yaw),
      ).multiplyScalar(0.85 * p.scale),
    );
  }
  return actor;
}
type Carrier = ReturnType<typeof carry>;
export function reach(
  actor: Carrier,
  point: Point,
  contact: number,
  grip = 0,
  span = 0.122,
) {
  return contactHand(actor, new Vector3(...point), contact, grip, span);
}
type Pickup = {
  at: Point;
  timing: [reach: number, touch: number, closed: number, lifted: number];
};
function ordered(times: number[]) {
  if (times.some((v, i) => !Number.isFinite(v) || (i > 0 && v <= times[i - 1])))
    throw new Error("Contact cues must be strictly ordered");
}
export function pickup(
  f: number,
  actor: Carrier,
  { at, timing }: Pickup,
  span = 0.122,
) {
  ordered(timing);
  const [start, touch, closed, lifted] = timing;
  const lift = progress(f, closed, lifted);
  const point = new Vector3(...at).lerp(actor.hold, lift);
  point.y += 0.038 * Math.sin(Math.PI * lift);
  const hand = contactHand(
    actor,
    point,
    progress(f, start, touch),
    progress(f, touch, closed),
    span,
  );
  return { point: point.toArray(), hand };
}

type Transfer = {
  pickup?: Pickup;
  meet: Point;
  span?: number;
  timing: [
    offer: number,
    offered: number,
    touch: number,
    closed: number,
    release: number,
    open: number,
    clear: number,
    taken: number,
  ];
};
// The prop owns the contact, including the interval with two hands on it.
export function handoff(
  f: number,
  giver: Carrier,
  receiver: Carrier,
  plan: Transfer,
) {
  const { timing, meet, span = 0.122 } = plan;
  ordered(plan.pickup ? [...plan.pickup.timing, ...timing] : timing);
  const [offer, offered, touch, closed, release, open, clear, taken] = timing;
  const initial = plan.pickup ? pickup(f, giver, plan.pickup, span) : undefined;
  const out = progress(f, offer, offered),
    back = progress(f, clear, taken);
  const point = passPoint(
    initial ? new Vector3(...initial.point) : giver.hold,
    receiver.hold,
    meet,
    out,
    back,
  );
  return {
    point: point.toArray(),
    giver: contactHand(
      giver,
      point,
      (initial?.hand.contact ?? 1) - progress(f, open, clear),
      (initial?.hand.grip ?? 1) - progress(f, release, open),
      span,
    ),
    receiver: contactHand(
      receiver,
      point,
      progress(f, offer, touch),
      progress(f, touch, closed),
      span,
    ),
  };
}
