// Node 24. Resolve the same extensionless TS import as the Remotion bundle.
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { Euler, Vector3 } from "three";
import {
  stance,
  soleY,
  levelShoe,
  strideHeight,
} from "../src/shared/three/ijalBlocking.ts";
import { productionCast } from "../src/shared/three/productionCast.ts";
const hooks = registerHooks({
  resolve(id, ctx, next) {
    return next(id === "./ijalBlocking" ? id + ".ts" : id, ctx);
  },
});
const { exchange, approach, castFrames, wristReach } =
  await import("../src/shared/three/castBlocking.ts");
hooks.deregister();
const canon = productionCast("premium");
for (const actor of Object.values(productionCast()))
  assert.equal(actor.bodyVariant, "legacy");
for (const actor of Object.values(canon))
  assert.equal(actor.bodyVariant, "premium");
assert.equal(canon.ijal.headStudy, "twoBlock");
assert.equal(canon.lole.hairStyle, "classic");
assert.equal(canon.lole.eyeStyle, "alert");
const max = { wrist: 0, sole: 0, cupStep: 0, handStep: 0, slide: 0 };
let last;
for (let f = 0; f < castFrames; f++) {
  const pose = exchange(f);
  assert.equal(Math.max(pose.raka.grip, pose.dimas.grip), 1);
  const cup = new Vector3(...pose.cup);
  if (last)
    max.cupStep = Math.max(
      max.cupStep,
      cup.distanceTo(new Vector3(...last.cup)),
    );
  for (const id of ["raka", "dimas"]) {
    const a = pose[id],
      hand = new Vector3(...a.wrist);
    if (last)
      max.handStep = Math.max(
        max.handStep,
        hand.distanceTo(new Vector3(...last[id].wrist)),
      );
    if (a.grip > 0)
      assert.ok(
        hand.distanceTo(cup.clone().add(new Vector3(-a.side * 0.122, 0, 0))) <
          1e-10,
      );
    const { angle, root } = stance(a.sit, 0);
    const foot = new Vector3(0, -0.25, 0)
      .applyEuler(new Euler(-angle, 0, 0))
      .add(new Vector3(...root))
      .add(new Vector3(0, 0.49 - 0.19 - soleY, 0));
    max.sole = Math.max(max.sole, foot.length());
    // Include the entire breathing envelope of both S3 rigs.
    for (const dy of [-0.012, 0.012])
      for (const dp of [-0.015, 0.015]) {
        const pitch = a.pitch + dp;
        const arm = wristReach(a.target, 0.52 + dy, pitch, a.side);
        const solved = new Vector3(0, -0.168, 0)
          .applyEuler(new Euler(arm.elbowPitch, arm.elbowYaw, arm.elbowRoll))
          .add(new Vector3(0, -0.18, 0))
          .applyEuler(new Euler(...arm.shoulder))
          .add(new Vector3(a.side === 1 ? 0.22 : -0.218, 0.422, 0))
          .applyEuler(new Euler(pitch, 0, 0));
        solved.y += 0.52 + dy;
        max.wrist = Math.max(
          max.wrist,
          solved.distanceTo(new Vector3(...a.target)),
        );
      }
  }
  if (f > 4 && f <= 68) {
    const side = Math.floor((f - 5) / 16) % 2 ? 1 : -1;
    const ankle = (p) => {
      const angle = -side * 0.36 * p.phase;
      const shoe = levelShoe(angle, 0.44);
      const point = new Vector3(...shoe.position).applyEuler(
        new Euler(angle, 0, 0),
      );
      assert.ok(Math.abs(angle + shoe.rotation[0]) < 1e-10);
      assert.ok(
        Math.abs(point.y + 0.49 + strideHeight(p.phase) - soleY) < 1e-10,
      );
      return point.z - p.travel;
    };
    max.slide = Math.max(
      max.slide,
      Math.abs(ankle(approach(f)) - ankle(approach(f - 1))),
    );
  }
  last = pose;
}
console.log(castFrames, max);
assert.ok(max.wrist < 1e-8 && max.sole < 1e-8 && max.slide < 1e-8);
assert.ok(max.cupStep < 0.022 && max.handStep < 0.032);
