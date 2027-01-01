import { MathUtils, Vector3 } from "three";
import { reach, stance } from "./ijalBlocking";

type Point = [number, number, number];
const up = new Vector3(0, 1, 0);
export const castFrames = 510;
export function wristReach(
  target: Point,
  height: number,
  pitch: number,
  side: 1 | -1,
) {
  const shoulder = new Vector3(
    side === 1 ? 0.22 : -0.218,
    height + 0.422 * Math.cos(pitch),
    0.422 * Math.sin(pitch),
  );
  return reach(shoulder, new Vector3(...target), pitch, side);
}

// Each step advances the root by the backwards displacement of its support shoe.
// Start and finish with both feet under the hips.
export function approach(f: number) {
  const stride = 0.14;
  const offsets = [0, stride, -stride, stride, 0];
  let travel = 0,
    offset = 0,
    velocity = 0;
  for (let i = 0; i < 4; i++) {
    const t = MathUtils.clamp((f - 4 - 16 * i) / 16, 0, 1);
    const delta = offsets[i + 1] - offsets[i];
    travel += Math.abs(delta) * (1 - MathUtils.smoothstep(t, 0, 1));
    offset += delta * MathUtils.smoothstep(t, 0, 1);
    velocity += Math.sign(delta) * Math.sin(Math.PI * t) ** 2;
  }
  const yaw = 0.81;
  return {
    yaw,
    phase: Math.asin(offset / 0.44) / 0.36,
    velocity,
    travel,
    position: [
      -0.57 - Math.sin(yaw) * travel,
      0,
      3.63 - Math.cos(yaw) * travel,
    ] as Point,
  };
}

export function exchange(f: number) {
  const step = (a: number, b: number) => MathUtils.smoothstep(f, a, b);
  const beat = (a: number, b: number, c: number, d: number) =>
    step(a, b) - step(c, d);
  function actor(side: 1 | -1) {
    const raka = side === 1;
    const sit = raka ? beat(46, 101, 202, 259) : beat(29, 83, 165, 220);
    const load = raka
      ? beat(38, 65, 78, 114) + beat(181, 217, 224, 268)
      : beat(17, 48, 57, 96) + beat(145, 181, 188, 232);
    const pitch = 0.055 * sit + 0.207 * load + 0.064 * beat(258, 295, 350, 378);
    const position: Point = [1 - side * 0.49, 0, 3.21];
    const scale = raka ? 1.05 : 1.04,
      yaw = side * 0.45;
    return contactActor({ side, position, scale, yaw, sit, pitch, load });
  }
  const giver = actor(-1),
    receiver = actor(1);
  const offer = step(251, 295),
    accept = step(348, 395);
  const cup = passPoint(
    giver.hold,
    receiver.hold,
    [1, 0.974, 3.407],
    offer,
    accept,
  );
  // The receiver closes before the giver releases. Both contacts use the
  // same world-space prop, even through cuts and out-of-order seeks.
  return {
    cup: cup.toArray(),
    raka: contactHand(receiver, cup, step(272, 305), step(305, 315)),
    dimas: contactHand(giver, cup, 1 - step(329, 347), 1 - step(318, 329)),
  };
}

// Convert between a shared stage and the local root used by wristReach.
export function contactActor({
  side,
  position,
  scale,
  yaw,
  sit,
  pitch,
  load = 0,
  offset = stance(sit, 0).root,
}: {
  side: 1 | -1;
  position: Point;
  scale: number;
  yaw: number;
  sit: number;
  pitch: number;
  load?: number;
  offset?: Point;
}) {
  const root = new Vector3(...offset)
    .applyAxisAngle(up, yaw)
    .multiplyScalar(scale)
    .add(new Vector3(...position));
  const world = (x: number, y: number, z: number) =>
    new Vector3(x * side, y, z)
      .applyAxisAngle(up, yaw)
      .multiplyScalar(scale)
      .add(root);
  const rest = world(0.29, 0.701 + 0.04 * sit, 0.111 + 0.14 * pitch);
  const hold = world(0.313, 0.853 + 0.049 * load, 0.247 + 0.16 * pitch);
  return { side, position, scale, yaw, root, sit, pitch, rest, hold };
}
export function contactHand(
  a: ReturnType<typeof contactActor>,
  cup: Vector3,
  contact: number,
  grip: number,
  span = 0.122,
) {
  const wrist = a.rest
    .clone()
    .lerp(cup.clone().add(new Vector3(-a.side * span, 0, 0)), contact);
  wrist.y += 0.03 * Math.sin(contact * Math.PI);
  const local = wrist
    .clone()
    .sub(a.root)
    .divideScalar(a.scale)
    .applyAxisAngle(up, -a.yaw);
  return {
    ...a,
    grip,
    contact,
    wrist: wrist.toArray(),
    target: local.toArray(),
  };
}

export function passPoint(
  from: Vector3,
  to: Vector3,
  meet: Point,
  offer: number,
  accept: number,
) {
  const prop = from
    .clone()
    .lerp(new Vector3(...meet), offer)
    .lerp(to, accept);
  prop.y += 0.034 * Math.sin((offer + accept) * Math.PI);
  return prop;
}
