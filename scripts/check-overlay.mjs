// Short 1080p portrait QA clips only. Usage in V2_4A_1_OVERLAY_RELIABILITY.md.
import assert from "node:assert/strict";
import process from "node:process";
import console from "node:console";
import { execFileSync } from "node:child_process";
import { join } from "node:path";

const [start, reference, candidate] = process.argv.slice(2);
assert(candidate && /^\d+$/.test(start), "Expected START SWANGLE.mp4 GPU.mp4");
const bin =
  process.env.FFMPEG_DIR ?? "node_modules/@remotion/compositor-linux-x64-gnu";
const width = 1080,
  height = 1920;
const pixels = width * height;
const stride = pixels * 1.5; // YUV 4:2:0
const limit = 24;

function probe(path, args) {
  return JSON.parse(
    execFileSync(
      join(bin, "ffprobe"),
      ["-v", "error", "-of", "json", ...args, path],
      { encoding: "utf8" },
    ),
  );
}

function inspect(path) {
  const { streams } = probe(path, [
    "-show_entries",
    "stream=codec_name,width,height,pix_fmt,r_frame_rate,sample_rate,channels,time_base,start_time,duration,nb_frames",
  ]);
  const video = streams.find((s) => s.codec_name === "h264");
  assert(
    video?.width === width &&
      video.height === height &&
      video.r_frame_rate === "30/1",
  );
  assert(video.nb_frames > 0 && video.nb_frames <= limit);
  assert(streams.some((s) => s.codec_name === "aac"));
  // Compare compressed audio and packet timing, ignoring container offsets.
  const { packets } = probe(path, [
    "-select_streams",
    "a",
    "-show_packets",
    "-show_data_hash",
    "sha256",
    "-show_entries",
    "packet=pts,dts,duration,data_hash",
  ]);
  assert(
    packets.length && packets.every((p) => p.data_hash?.startsWith("SHA256:")),
  );
  const frames = execFileSync(
    join(bin, "ffmpeg"),
    [
      "-v",
      "error",
      "-i",
      path,
      "-an",
      "-pix_fmt",
      "yuv420p",
      "-c:v",
      "rawvideo",
      "-f",
      "image2pipe",
      "-",
    ],
    { maxBuffer: limit * stride },
  );
  assert.equal(frames.length, Number(video.nb_frames) * stride);
  return { streams, packets, frames };
}

const a = inspect(reference),
  b = inspect(candidate);
assert.equal(b.frames.length, a.frames.length);
assert.deepEqual(b.packets, a.packets);

// Include both caption positions and the hook, even when a layer should be absent.
// Large Y errors catch missing shapes. U/V catch changed word highlights.
for (let offset = 0; offset < a.frames.length; offset += stride) {
  let square = 0,
    luma = 0,
    chroma = 0;
  for (let j = 0; j < stride; j++) {
    const delta = Math.abs(a.frames[offset + j] - b.frames[offset + j]);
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
    Number(start) + offset / stride,
    psnr.toFixed(2),
    luma,
    chroma,
    review ? "REVIEW" : "OK",
  );
  if (review) process.exitCode = 1;
}

// Report visual mismatches even if capture changed the pixel format.
assert.deepEqual(b.streams, a.streams);
