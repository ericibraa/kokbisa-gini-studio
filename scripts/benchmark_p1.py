"""Measure short P1 exports on Linux from a single, prebuilt Remotion bundle."""

import argparse
import json
import subprocess
import tempfile
import threading
import time
from pathlib import Path

COMPOSITION = "DuniaIjal-MulaiDariNol-P1"
CLIPS = {"dialog": (2400, 2699), "gang": (216, 275)}
CLI = "node_modules/.bin/remotion"


def pss_kib(pid):
    """Process tree PSS. Workers can exit between procfs reads."""
    process = Path("/proc") / str(pid)
    total = 0
    try:
        for line in (process / "smaps_rollup").read_text().splitlines():
            if line.startswith("Pss:"):
                total = int(line.split()[1])
                break
        for file in process.glob("task/*/children"):
            for child in file.read_text().split():
                total += pss_kib(child)
    except (FileNotFoundError, ProcessLookupError):
        pass
    return total


def cpu_ticks():
    with open("/proc/stat") as stat:
        ticks = [int(v) for v in stat.readline().split()[1:9]]
    return sum(ticks), sum(ticks[3:5])


def sensors():
    readings = {}
    for path in Path("/sys/class/hwmon").glob("hwmon*"):
        name = (path / "name").read_text().strip()
        if name in ("k10temp", "amdgpu"):
            readings[name + "_C"] = (path / "temp1_input", 1000)
        if name == "amdgpu":
            readings["vram_MiB"] = (path / "device/mem_info_vram_used", 2**20)
            readings["gpu_busy_pct"] = (path / "device/gpu_busy_percent", 1)
    return {key: source for key, source in readings.items() if source[0].is_file()}


def measure(bundle, clip, mode, folder):
    start, end = CLIPS[clip]
    gl = "swangle" if mode == "swangle" else "vulkan"
    concurrency = "2" if mode == "swangle" else mode
    command = [
        CLI, "render", bundle, COMPOSITION, folder / "sample.mp4",
        f"--frames={start}-{end}", "--is-production=false", f"--gl={gl}",
        "--chrome-mode=headless-shell", f"--concurrency={concurrency}",
    ]
    probes = sensors()
    samples = []
    events = {}

    def elapsed():
        return time.monotonic() - begin

    def monitor():
        while not stop.is_set():
            row = {"seconds": elapsed(), "pss_MiB": pss_kib(proc.pid) / 1024}
            for key, (file, divisor) in probes.items():
                try:
                    row[key] = int(file.read_text()) / divisor
                except OSError:
                    continue
            samples.append(row)
            stop.wait(0.4)

    stop = threading.Event()
    with (folder / "progress.log").open("x") as log:
        before, idle = cpu_ticks()
        begin = time.monotonic()
        with subprocess.Popen(
            command, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True
        ) as proc:
            sampler = threading.Thread(target=monitor)
            sampler.start()
            try:
                for line in proc.stdout:
                    now = elapsed()
                    print(f"{now:.4f}", line.rstrip(), file=log, flush=True)
                    if line.startswith("Rendered 0/"):
                        events.setdefault("startup", now)
                    if line.startswith("Encoded "):
                        events.setdefault("encoding", now)
                status = proc.wait()
                wall = elapsed()
                after, idle_after = cpu_ticks()
            finally:
                stop.set()
                sampler.join()
    (folder / "samples.json").write_text(json.dumps(samples, indent=2))
    if status:
        raise subprocess.CalledProcessError(status, command)
    # Encoding overlaps capture. Only the remaining encode/mux tail is isolated.
    report = {
        "clip": clip, "gl": gl, "concurrency": int(concurrency),
        "wall_s": wall, "wall_s_per_frame": wall / (end - start + 1),
        "startup_s": events["startup"],
        "render_s": events["encoding"] - events["startup"],
        "tail_s": wall - events["encoding"],
        "cpu_host_pct": 100 * (1 - (idle_after - idle) / (after - before)),
    }
    for key in ["pss_MiB", *probes]:
        values = [row[key] for row in samples if key in row]
        if values:
            report["peak_" + key] = max(values)
    (folder / "report.json").write_text(json.dumps(report, indent=2))
    print(json.dumps(report), flush=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("bundle", type=Path)
    parser.add_argument("clip", choices=CLIPS)
    parser.add_argument("modes", nargs="+", choices=["2", "3", "4", "5", "swangle"])
    args = parser.parse_args()
    bundle = args.bundle.resolve(strict=True)
    registry = subprocess.check_output(
        [CLI, "compositions", bundle, "--is-production=false"], text=True
    )
    if not any(
        row.split()[:4] == [COMPOSITION, "30", "1080x1920", "3325"]
        for row in registry.splitlines()
    ):
        parser.error("Expected P1 revision 3325 at 1080x1920, 30 fps")
    Path("out").mkdir(exist_ok=True)
    for index, mode in enumerate(args.modes):
        if index:
            time.sleep(4)
        folder = Path(tempfile.mkdtemp(prefix="v24d-", dir="out")).resolve()
        print(folder, flush=True)
        measure(bundle, args.clip, mode, folder)


if __name__ == "__main__":
    main()
