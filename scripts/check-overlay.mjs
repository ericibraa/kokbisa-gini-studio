// Usage and thresholds in V2_4D_TURBO_RENDER.md.
import assert from "node:assert/strict";
import { execFileSync, spawn } from "node:child_process";
import console from "node:console";
import { createHash } from "node:crypto";
import { once } from "node:events";
import { join } from "node:path";
import process from "node:process";
import { createInterface } from "node:readline";
import { Buffer } from "node:buffer";

const [start, reference, candidate, expected] = process.argv.slice(2);
assert(
  candidate && /^\d+$/.test(start),
  "Expected START SWANGLE.mp4 GPU.mp4 [COUNT]",
);
const bin =
  process.env.FFMPEG_DIR ?? "node_modules/@remotion/compositor-linux-x64-gnu";
const width = 1080,
  height = 1920;
const pixels = width * height;
const stride = pixels * 1.5; // YUV 4:2:0

// Drain stdout with backpressure. A failed or interrupted decode must fail QA.
function run(tool, args) {
  const child = spawn(join(bin, tool), ["-v", "error", ...args], {
    stdio: ["ignore", "pipe", "inherit"],
  });
  const done = once(child, "close");
  return { child, done };
}

async function inspect(path) {
  const { streams } = JSON.parse(
    execFileSync(
      join(bin, "ffprobe"),
      [
        "-v",
        "error",
        "-of",
        "json",
        "-show_entries",
        "stream=codec_name,width,height,pix_fmt,r_frame_rate,sample_rate,channels,time_base,start_time,duration,nb_frames",
        path,
      ],
      { encoding: "utf8" },
    ),
  );
  const video = streams.find((s) => s.codec_name === "h264");
  const audio = streams.find((s) => s.codec_name === "aac");
  assert(
    video?.width === width &&
      video.height === height &&
      video.r_frame_rate === "30/1",
  );
  const count = Number(video.nb_frames);
  assert(Number.isSafeInteger(count) && count > 0 && audio);
  if (expected !== undefined)
    assert.equal(count, Number(expected), "Unexpected frame count");

  // B-frames can arrive out of order. Check one video packet per presentation
  // slot, and hash ordered AAC payload hashes, timestamps and skip samples.
  const [num, den] = video.time_base.split("/").map(Number);
  const ticks = den / (30 * num);
  const seen = new Uint8Array(count);
  const digest = createHash("sha256");
  let packets = 0;
  for (const type of ["v:0", "a:0"]) {
    const isAudio = type === "a:0";
    const { child, done } = run("ffprobe", [
      "-select_streams",
      type,
      "-show_packets",
      "-show_entries",
      isAudio ? "packet=pts,dts,duration,data_hash" : "packet=pts,duration",
      ...(isAudio ? ["-show_data_hash", "sha256"] : []),
      "-of",
      "compact",
      path,
    ]);
    try {
      for await (const line of createInterface({ input: child.stdout })) {
        if (isAudio) {
          assert(
            /data_hash=SHA256:[a-f0-9]{64}/.test(line),
            "Missing AAC hash",
          );
          digest.update(line + "\n");
          packets++;
        } else {
          const [, pts, duration] =
            /^packet\|pts=(-?\d+)\|duration=(\d+)/.exec(line) ?? [];
          const slot = Number(pts) / ticks;
          assert(
            Number(duration) === ticks && seen[slot] === 0,
            "Invalid video PTS or duration: " + line,
          );
          seen[slot] = 1;
        }
      }
      assert.equal((await done)[0], 0, "ffprobe failed");
    } finally {
      child.kill();
    }
  }
  assert(seen.every(Boolean), "Missing video PTS");
  assert.equal(packets, Number(audio.nb_frames));
  return { streams, count, aac: digest.digest("hex") };
}

// Reuse one buffer per decoder. The caller compares both frames before
// asking either iterator to advance, even if a pipe chunk spans frames.
async function* frames(path) {
  const { child, done } = run("ffmpeg", [
    "-xerror",
    "-i",
    path,
    "-map",
    "0:v:0",
    "-an",
    "-fps_mode",
    "passthrough",
    "-pix_fmt",
    "yuv420p",
    "-c:v",
    "rawvideo",
    "-f",
    "image2pipe",
    "-",
  ]);
  const frame = Buffer.allocUnsafe(stride);
  let used = 0;
  try {
    for await (const chunk of child.stdout) {
      for (let offset = 0; offset < chunk.length; ) {
        const size = chunk.copy(frame, used, offset);
        used += size;
        offset += size;
        if (used === stride) {
          yield frame;
          used = 0;
        }
      }
    }
    assert.equal((await done)[0], 0, "ffmpeg failed");
    assert.equal(used, 0, "Truncated frame");
  } finally {
    child.kill();
  }
}

// Include both caption positions and the hook, even when a layer should be absent.
// Large Y errors catch missing shapes. U/V catch changed word highlights.
function compare(index, a, b) {
  let square = 0,
    luma = 0,
    chroma = 0;
  for (let j = 0; j < stride; j++) {
    const delta = Math.abs(a[j] - b[j]);
    if (j < pixels) {
      square += delta * delta;
      if (
        delta > 55 &&
        (j < 650 * width || (j >= 1250 * width && j < 1620 * width))
      )
        luma++;
    } else if (delta > 30) {
      const pos = (j - pixels) % (pixels / 4);
      if (
        pos < (650 * width) / 4 ||
        (pos >= (1250 * width) / 4 && pos < (1620 * width) / 4)
      )
        chroma++;
    }
  }
  const psnr = 10 * Math.log10((255 ** 2 * pixels) / square);
  // Conservative review triggers for this checkout, not a perceptual guarantee.
  const review = psnr < 40 || luma > 1000 || chroma > 500;
  console.log(
    Number(start) + index,
    psnr.toFixed(2),
    luma,
    chroma,
    review ? "REVIEW" : "OK",
  );
  if (review) process.exitCode = 1;
}

const a = await inspect(reference);
const b = await inspect(candidate);
assert.equal(b.count, a.count);
assert.equal(b.aac, a.aac, "AAC packet content or timing differs");
const left = frames(reference);
const right = frames(candidate);
try {
  for (let index = 0; index <= a.count; index++) {
    const [x, y] = await Promise.all([left.next(), right.next()]);
    assert.equal(x.done, index === a.count, "Reference decode length");
    assert.equal(y.done, index === a.count, "Candidate decode length");
    if (!x.done) compare(index, x.value, y.value);
  }
} finally {
  await Promise.all([left.return(), right.return()]);
}

// Report visual mismatches even if capture changed the pixel format.
assert.deepEqual(b.streams, a.streams);
