import { Vector3 } from "three";
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
const hook = registerHooks({
  resolve(id, ctx, next) {
    return next(
      id.startsWith(".") && !id.endsWith(".ts") && ctx.parentURL.endsWith(".ts")
        ? id + ".ts"
        : id,
      ctx,
    );
  },
});
const {
  catalog,
  morning,
  visible,
  acting,
  legPose,
  armPose,
  service,
  broom,
  resident,
} = await import("../src/shared/three/population/schedule.ts");
const { transfer } = await import("../src/shared/three/motionStudy.ts");
hook.deregister();
const { abs, min, max, hypot, cos, sin } = Math;
const seen = new Set();
const planted = new Map();
let drift = 0,
  gap = Infinity,
  bone = 0,
  grip = 0,
  broomError = 0,
  handStep = 0;
const up = new Vector3(0, 1, 0);
const oldHands = new Map();
function check(id, a, override) {
  const p = a.pose;
  for (let i = 0; i < 2; i++) {
    const { hip, knee, ankle } = legPose(p, i);
    bone = max(
      bone,
      abs(hip.distanceTo(knee) - 0.25),
      abs(ankle.distanceTo(knee) - 0.19),
    );
    const key = id + i;
    const foot = ankle
      .clone()
      .applyAxisAngle(up, p.yaw)
      .multiplyScalar(p.scale)
      .add(new Vector3(...p.position));
    assert(ankle.y >= 0.05876 - 1e-8);
    if (ankle.y < 0.05876001) {
      const old = planted.get(key);
      if (old) drift = max(drift, old.distanceTo(foot));
      planted.set(key, foot);
    } else planted.delete(key);
    const { target, shoulder, elbow } = armPose(
      a,
      i ? 1 : -1,
      i ? undefined : override,
    );
    bone = max(
      bone,
      abs(shoulder.distanceTo(elbow) - 0.18),
      abs(elbow.distanceTo(target) - 0.168),
    );
    const old = oldHands.get(key);
    if (old) handStep = max(handStep, old.distanceTo(target));
    oldHands.set(key, target);
    if (a.task === "sweep" && i) {
      const { angle } = broom(a.t);
      broomError = max(
        broomError,
        abs(
          target.y +
            p.feet.root[1] -
            0.803 * cos(angle) -
            0.1505 * abs(sin(angle)),
        ),
      );
    }
    if (a.task === "parcel")
      assert(
        abs(abs(target.x) - 0.1805) < 0.065 && abs(target.z - 0.308) < 0.057,
      );
  }
}
for (const [site, count] of [
  ["gang", 215],
  ["warung", 175],
  ["mart", 200],
]) {
  for (let f = 0; f < count; f++) {
    const discs = [];
    function add([x, , z], r) {
      for (const [u, v, s] of discs)
        gap = min(gap, hypot(x - u, z - v) - r - s);
      discs.push([x, z, r]);
    }
    for (const c of morning) {
      assert(!visible(c, site, f, "off"));
      if (!visible(c, site, f, "ramai")) continue;
      const a = acting(c, f);
      seen.add(c.person);
      check(c.id, a);
      const p = a.pose;
      add(p.position, 0.395 * p.scale);
      const [x, , z] = p.position;
      if (site === "gang")
        gap = min(gap, z - 2.4 - 0.355 * p.scale, 6 - z - 0.355 * p.scale);
      if (site === "warung" && c.task !== "sell")
        gap = min(
          gap,
          hypot(max(8.365 - x, 0, x - 9.355), max(1.11 - z, 0, z - 1.53)) -
            0.37 * p.scale,
          hypot(x - 11.65, z - 1.59) - 0.068 - 0.383 * p.scale,
          z - 0.8 - 0.4 * p.scale,
        );
      if (site === "mart")
        gap = min(gap, x + 1.89 - 0.4 * p.scale, z + 3.22 - 0.4 * p.scale);
      if (f % 27 === 0) assert.deepEqual(acting(c, f), a);
    }
    if (site === "mart") {
      const tr = transfer(f),
        a = service(f, tr);
      seen.add("ratih");
      check("ratih", a, tr.giver.target);
      for (const p of [tr.d, tr.r]) add(p.position, 0.394 * p.scale);
      if (tr.giver.grip > 0) {
        assert.equal(tr.d.scale, catalog.ratih.scale);
        const wrist = new Vector3(...tr.giver.target)
          .applyAxisAngle(up, tr.d.yaw)
          .multiplyScalar(tr.d.scale)
          .add(tr.giver.root);
        grip = max(
          grip,
          wrist.distanceTo(
            new Vector3(tr.point[0] + 0.122, tr.point[1], tr.point[2]),
          ),
        );
      }
    }
  }
}
const test = resident("ina", "gang", [0, 3, 0], {
  start: 21,
  end: 73,
  level: "ramai",
});
for (const f of [20, 21, 72, 73])
  assert.equal(visible(test, "gang", f, "ramai"), f === 21 || f === 72);
assert(!visible(test, "gang", 21, "normal"));
assert(!visible(test, "mart", 21, "ramai"));
console.log({ count: seen.size, drift, gap, bone, grip, broomError, handStep });
assert(
  seen.size === Object.keys(catalog).length &&
    drift < 1e-7 &&
    gap > 0 &&
    grip < 1e-7 &&
    bone < 1e-7 &&
    broomError < 0.001 &&
    handStep < 0.09,
);
