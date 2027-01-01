import assert from "node:assert/strict";
import { shapeSpeech, speechPatch } from "../src/shared/three/claySpeech.ts";

const surface = (x, y) =>
  0.284 * Math.sqrt(1 - (x / 0.302) ** 2 - (y / 0.285) ** 2);
const patch = speechPatch();
const { position, color, normal } = patch.attributes;
const shape = {
  halfWidth: 0.041,
  centerY: -0.103,
  jawTravel: 0.026,
  smileLift: 0.022,
};
const mid = patch.parameters.widthSegments / 2;
for (const emotion of [
  [0, 0, 0],
  [1, 0, 0],
  [0, 1, 0],
  [0, 0, 1],
]) {
  const pose = (speech) =>
    shapeSpeech(patch, surface, shape, speech, ...emotion);
  let previous;
  for (let i = 0; i <= 100; i++) {
    pose(i / 100);
    const aperture =
      position.getY(mid) - position.getY(position.count - 1 - mid);
    assert.ok(
      Math.abs(aperture - (0.012 + (2 * shape.jawTravel * i) / 100)) < 1e-7,
    );
    for (let j = 0; j < position.count; j++) {
      const offset =
        position.getZ(j) - surface(position.getX(j), position.getY(j));
      assert.ok(offset > 0.0024 && offset < 0.0046);
    }
    assert.ok(normal.array.every(Number.isFinite));
    assert.ok(color.array.every(Number.isFinite));
    if (previous)
      assert.ok(
        position.array.every((x, j) => Math.abs(x - previous[j]) < 0.0004),
      );
    previous = position.array.slice();
  }
  pose(0.059999);
  const before = [position, color].map((a) => a.array.slice());
  pose(0.060001);
  for (const [i, attr] of [position, color].entries()) {
    assert.ok(attr.array.every((v, j) => Math.abs(v - before[i][j]) < 0.00001));
  }
  pose(0.059999);
  assert.deepEqual(position.array, before[0]);
  assert.deepEqual(color.array, before[1]);
}
patch.dispose();
console.log("PASS clay speech continuity, projection and seek");
