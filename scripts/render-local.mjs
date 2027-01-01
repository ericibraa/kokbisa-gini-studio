import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const args = process.argv.slice(2);
const safe = args[0] === "--safe";
if (safe) args.shift();
const qa = args[0] === "--qa";
if (qa) args.shift();

const usage = () => console.log(
  "Usage: npm run render -- [--qa] <composition-id> [output.mp4]\n" +
  "       npm run render:safe -- [--qa] <composition-id> [output.mp4]"
);
function fail(message) {
  console.error(message);
  process.exit(1);
}

if (args.length === 1 && ["--help", "-h"].includes(args[0])) {
  usage();
  process.exit(0);
}
const [id, explicitOutput] = args;
if (!id || !/^[A-Za-z0-9_-]+$/.test(id) || id.startsWith("-") || args.length > 2 ||
    (explicitOutput && (explicitOutput.startsWith("-") || extname(explicitOutput).toLowerCase() !== ".mp4"))) {
  usage();
  fail("Specify a valid composition ID and, optionally, an MP4 output path.");
}

const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
const output = resolve(root, explicitOutput ?? join("out", `${id}-${timestamp}.mp4`));
if (existsSync(output)) fail(`Output already exists; refusing to overwrite: ${output}`);

if (id === "DuniaIjal-MulaiDariNol-P1-Premium-QA") {
  const foley = join(root, "public/episodes/dunia-ijal-mulai-dari-nol-p1/sfx/foley-premium.wav");
  if (!existsSync(foley)) fail("Premium foley is missing. Run: python3 scripts/kursi_foley.py --premium");
}

mkdirSync(dirname(output), { recursive: true });
const renderer = safe ? "render:swangle" : "render:turbo";
console.log(`[${renderer}] ${id} → ${output}`);
const cli = process.env.npm_execpath;
if (!cli) fail("Launch this script using npm run render (or npm run render:safe).");

const result = spawnSync(process.execPath, [
  cli, "run", renderer, "--", "src/index.ts", id, output,
  "--overwrite=false", `--is-production=${!qa}`,
], { cwd: root, stdio: "inherit" });

if (result.error) fail(result.error.message);
if (result.signal) fail(`Render interrupted by ${result.signal}.`);
if (result.status !== 0) process.exit(result.status ?? 1);
if (!existsSync(output) || !statSync(output).isFile() || statSync(output).size === 0) {
  fail(`Renderer exited without a nonempty MP4: ${output}`);
}
console.log(`Rendered: ${output}`);
