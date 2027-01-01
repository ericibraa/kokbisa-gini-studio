// Node 24. Resolve TS and JSON imports like the Remotion bundle.
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { diningStance, soleY } from "../src/shared/three/ijalBlocking.ts";
const hooks = registerHooks({
  resolve(id, ctx, next) {
    if (id.endsWith(".json"))
      return { ...next(id, ctx), importAttributes: { type: "json" } };
    return next(id.endsWith("/blocking") ? id + ".ts" : id, ctx);
  },
});
const { journey, pullout } =
  await import("../src/episodes/dunia-ijal-mulai-dari-nol-p1/journey.ts");
const { progress } = await import("../src/shared/three/universe/blocking.ts");
hooks.deregister();
const max = { drift: 0, sole: 0, seat: 0, travel: 0 };
for (const actor of ["ijal", "raka"]) {
  const last = [];
  let prev;
  for (let f = 0; f <= 1039; f++) {
    const sit =
      actor === "ijal"
        ? 1 - progress(f, 763, 789) + progress(f, 907, 935)
        : progress(f, 974, 1000);
    const {
      position: [x, , z],
      step,
      yaw,
    } = journey(actor, f, sit);
    const { root, angle, extra } = diningStance(sit, step);
    if (prev)
      max.travel = Math.max(max.travel, Math.hypot(x - prev.x, z - prev.z));
    prev = { x, z };
    if (sit === 1) {
      const distance =
        (actor === "raka" ? x - 1.26 : z - 0.24) + pullout(actor, f);
      max.seat = Math.max(max.seat, Math.abs(distance + root[2]));
    }
    assert.ok(step.some((s) => s.lift < 1e-8));
    step.forEach((foot, i) => {
      const lateral = (i === 0 ? -0.108 : 0.108) + foot.x;
      const forward = root[2] + 0.25 * Math.sin(angle) + foot.z;
      const X = x + lateral * Math.cos(yaw) + forward * Math.sin(yaw);
      const Z = z - lateral * Math.sin(yaw) + forward * Math.cos(yaw);
      const y =
        root[1] +
        0.49 -
        0.25 * Math.cos(angle) -
        0.19 -
        extra +
        foot.lift -
        soleY;
      max.sole = Math.max(max.sole, Math.abs(y - foot.lift));
      if (last[i] && y < 1e-8 && last[i].y < 1e-8)
        max.drift = Math.max(
          max.drift,
          Math.hypot(X - last[i].X, Z - last[i].Z),
        );
      last[i] = { X, Z, y };
    });
  }
}
console.log(max);
assert.ok(
  max.seat < 1e-8 && max.sole < 1e-8 && max.drift < 1e-8 && max.travel < 0.09,
);
