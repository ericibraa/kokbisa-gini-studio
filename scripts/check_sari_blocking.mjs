// Node 24. Run the exact preview marks through the shared SW03 solver.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { Vector3 } from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { registerHooks } from "node:module";
import { soleY } from "../src/shared/three/ijalBlocking.ts";
const hooks = registerHooks({
  resolve(id, ctx, next) {
    return next(/\/(ijalBlocking|blocking)$/.test(id) ? id + ".ts" : id, ctx);
  },
});
const { duoStage, sariMotion, stool } =
  await import("../src/shared/three/sariBlocking.ts");
hooks.deregister();
const { sin, cos, abs, max, hypot } = Math;
// Check the actual skinned trousers over the circular seat, including the
// forward edge. All seat samples are stationary in the route's local axes.
async function seatCheck(garment) {
  const url = new URL(
    "../public/shared/female/" + garment + "-v1.glb",
    import.meta.url,
  );
  const data = await readFile(url);
  const { scene } = await new GLTFLoader().parseAsync(
    data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength),
    "",
  );
  const mesh = scene.getObjectByName("Trousers"),
    v = new Vector3();
  assert.ok(
    scene.getObjectByName("Sweater").morphTargetDictionary.SeatedHem !==
      undefined,
  );
  return ({ root, angle, extra }, sit) => {
    for (const suffix of ["L", "R"]) {
      const bone = (part) => scene.getObjectByName(part + suffix);
      bone("Thigh").rotation.x = -angle;
      bone("Knee").rotation.x = angle / 2;
      bone("Shin").rotation.x = angle;
      bone("Ankle").position.y = -0.095 - extra;
    }
    scene.position.set(...root);
    scene.updateMatrixWorld(true);
    mesh.skeleton.update();
    let min = Infinity;
    for (let i = 0; i < mesh.geometry.attributes.position.count; i++) {
      mesh.getVertexPosition(i, v).applyMatrix4(mesh.matrixWorld);
      if (hypot(v.x, v.z + 0.29) <= 0.19) min = Math.min(min, v.y);
    }
    const gap = min - stool[1] - 0.02;
    assert.ok(
      gap >= -0.0001 && (sit < 1 || gap < 0.0001),
      garment + " seat gap " + gap,
    );
  };
}
const centers = [];
for (const [actor, stage] of Object.entries(duoStage)) {
  const checkSeat = await seatCheck(actor === "sari" ? "cardigan" : "blouse");
  const seatX = stage.x + stool[0] * cos(stage.yaw) + stool[2] * sin(stage.yaw);
  const seatZ = stool[2] * cos(stage.yaw) - stool[0] * sin(stage.yaw);
  const prev = [],
    swings = [];
  let drift = 0,
    maxTravel = 0,
    last,
    seatFrames = 0;
  for (let f = 204; f < 370; f++) {
    const { walk, feet, sit } = sariMotion(f - stage.delay);
    const { step } = walk;
    const yaw = stage.yaw + walk.yaw;
    const x = stage.x + walk.x * cos(stage.yaw) + walk.z * sin(stage.yaw);
    const z = walk.z * cos(stage.yaw) - walk.x * sin(stage.yaw);
    const { root, angle } = feet;
    const world = (side, forward) => [
      x + side * cos(yaw) + forward * sin(yaw),
      z - side * sin(yaw) + forward * cos(yaw),
    ];
    const hip = world(0, root[2]);
    if (centers[f])
      assert.ok(hypot(hip[0] - centers[f][0], hip[1] - centers[f][1]) > 0.94);
    centers[f] = hip;
    if (last)
      maxTravel = max(
        maxTravel,
        hypot(hip[0] - last[0], root[1] - last[1], hip[1] - last[2]),
      );
    last = [hip[0], root[1], hip[1]];
    if (sit > 0) checkSeat(feet, sit);
    if (sit === 1) {
      seatFrames++;
      assert.ok(hypot(hip[0] - seatX, hip[1] - seatZ) < 0.05);
    }
    assert.ok(step.some((a) => a.lift < 1e-8));
    for (const [i, a] of step.entries()) {
      const y =
        root[1] + 0.49 - 0.25 * cos(angle) - 0.19 - feet.extra + a.lift - soleY;
      assert.ok(y >= -1e-8 && y <= 0.05200001);
      const [X, Z] = world(
        (i ? 0.108 : -0.108) + a.x,
        root[2] + 0.25 * sin(angle) + a.z,
      );
      const rotation = yaw + a.yaw;
      const old = prev[i];
      if (old?.y < 1e-8) {
        if (y > 1e-8) swings.push(i);
        else
          drift = max(
            drift,
            hypot(X - old.X, Z - old.Z),
            abs(rotation - old.rotation),
          );
      }
      prev[i] = { X, Z, y, rotation };
    }
  }
  console.log({ actor, swings, drift, maxTravel, seatFrames });
  assert.deepEqual(swings, [1, 0, 1, 0]);
  assert.ok(drift < 1e-8 && maxTravel < 0.03 && seatFrames === 21);
}
