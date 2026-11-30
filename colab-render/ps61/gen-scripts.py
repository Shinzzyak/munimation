"""Generate Colab-side scripts for the Ps61Short video (Remotion).
Composition Ps61Short, 1000 frames, 720x1280, 30 fps.
Tarball ps61.tar.gz (remotion project, no node_modules) -> /content/.
4 lanes x 250 frames, --gl=angle-egl (proven for Remotion on Colab T4).
Chunks are VIDEO-ONLY (no audio in composition; music muxed locally).
Adapted from mograph gen-scripts.py (verified 2026-11-30).

Lane -> Colab session -> HOME (local side, for `colab` CLI):
  1 -> ps611, HOME default
  2 -> ps612, HOME=/home/hatch/.colab-acct2
  3 -> ps613, HOME=/home/hatch/.colab-acct3
  4 -> ps614, HOME=/home/hatch/.colab-acct4
For lanes 2-4 use the ABSOLUTE colab binary path
(/home/hatch/workspace/colab-cli-venv/bin/colab) because ~/... expands
to the new HOME after export.

FIX vs mograph template: SPEEDTEST used `{{line}}` inside a plain
(non-format) string, so generated speedtests printed the literal text
"{line}" instead of the log lines. Here it is single `{line}`.
"""
import os

OUT = "/home/hatch/workspace/colab-render-test/ps61"
LANES = {1: (0, 249, 250), 2: (250, 499, 250),
         3: (500, 749, 250), 4: (750, 999, 250)}

SETUP = '''"""Colab-side setup for the Ps61Short video (Remotion).
Tarball ps61.tar.gz must already be uploaded to /content/.
Steps: extract -> verify composition files -> Node 24 -> npm ci ->
linux compositor -> full Chrome + system ffmpeg -> NVIDIA GL libs ->
WebGL check -> Colab remotion.config.ts (angle, no local browser path).
Run via `colab exec -s ps61N -f colab-ps61-setup.py --timeout 0`."""
import re
import subprocess
import sys

ENGINE = "/content/remotion"


def run(cmd, cwd=None, check=True):
    print(f"$ {' '.join(cmd)}", flush=True)
    p = subprocess.run(cmd, cwd=cwd, text=True,
                       capture_output=True, timeout=1200)
    tail = ((p.stdout or "") + (p.stderr or "")).strip().splitlines()
    for line in tail[-4:]:
        print(f"  | {line}", flush=True)
    print(f"-> exit {p.returncode}", flush=True)
    if check and p.returncode != 0:
        print("--- FAILED OUTPUT (last 60 lines) ---", flush=True)
        for line in tail[-60:]:
            print(line, flush=True)
        sys.exit(p.returncode)
    return p.returncode


print("== GPU ==", flush=True)
run(["nvidia-smi", "--query-gpu=name,memory.total,driver_version",
     "--format=csv"], check=False)

print("== extract tarball ==", flush=True)
run(["bash", "-c",
     "rm -rf /content/remotion && mkdir -p /content/remotion && "
     "tar -xzf /content/ps61.tar.gz -C /content/remotion && "
     "ls /content/remotion | head"])
run(["bash", "-c", "ls src/videos/ps61/Ps61Short.tsx "
                   "src/videos/ps61/kit-ps61.tsx "
                   "src/videos/ps61/scenes1.tsx "
                   "src/videos/ps61/scenes2.tsx "
                   "src/videos/ps61/wave.ts "
                   "src/videos/mograph-test/kit.tsx src/Root.tsx "
                   "src/index.ts package.json package-lock.json "
                   "remotion.config.ts tsconfig.json"], cwd=ENGINE)
run(["bash", "-c", "grep -c 'Ps61Short' src/Root.tsx; "
                   "grep -c 'PS61_FRAMES = 1000' "
                   "src/videos/ps61/Ps61Short.tsx"],
    cwd=ENGINE)

print("== Node check / install ==", flush=True)
r = subprocess.run(["node", "--version"], capture_output=True, text=True)
print("node:", (r.stdout or r.stderr).strip(), flush=True)
if r.returncode != 0:
    run(["bash", "-c",
         "curl -fsSL https://deb.nodesource.com/setup_24.x | bash - "
         "&& apt-get install -y nodejs"])
    run(["node", "--version"])
    run(["npm", "--version"])

print("== npm ci ==", flush=True)
run(["npm", "ci", "--no-audit", "--no-fund"], cwd=ENGINE)

print("== linux compositor (Remotion's ffmpeg; lockfile only has win32) ==", flush=True)
run(["npm", "install", "@remotion/compositor-linux-x64-gnu", "--no-save",
     "--no-audit", "--no-fund"], cwd=ENGINE)
run(["bash", "-c", "ls node_modules/@remotion/compositor-linux-x64-gnu/ffmpeg "
                   "&& ./node_modules/@remotion/compositor-linux-x64-gnu/ffmpeg "
                   "-version 2>&1 | head -1"], cwd=ENGINE)

print("== full Chrome + system ffmpeg ==", flush=True)
run(["bash", "-c",
     "cd /tmp && curl -fsSL -o chrome.deb "
     "https://dl.google.com/linux/direct/google-chrome-stable_current_amd64.deb "
     "&& apt-get update -qq && apt-get install -y ./chrome.deb ffmpeg"])
run(["google-chrome", "--version"])
run(["ffmpeg", "-version"], check=False)

print("== NVIDIA userspace GL libs ==", flush=True)
run(["bash", "-c",
     "apt-get install -y libnvidia-gl-580 libvulkan1 2>&1 | tail -n 2"])

print("== GPU WebGL check (vulkan first) ==", flush=True)
open("/tmp/webgl.html", "w").write(
    """<!doctype html><html><body><pre id="r">pending</pre><script>
const c = document.createElement('canvas');
const gl = c.getContext('webgl2') || c.getContext('webgl');
let out = 'context: ' + (gl ? 'OK' : 'FAIL');
if (gl) { const e = gl.getExtension('WEBGL_debug_renderer_info');
  if (e) out += ' | ' + gl.getParameter(e.UNMASKED_RENDERER_WEBGL); }
document.getElementById('r').textContent = out;
</script></body></html>""")
for name, flags in [("vulkan", ["--use-gl=angle", "--use-angle=vulkan"]),
                    ("gl-egl", ["--use-gl=angle", "--use-angle=gl-egl"])]:
    p = subprocess.run(
        ["google-chrome", "--headless=new", "--no-sandbox",
         "--disable-dev-shm-usage", "--dump-dom",
         "--virtual-time-budget=8000"] + flags + ["file:///tmp/webgl.html"],
        text=True, capture_output=True, timeout=120)
    m = re.search(r'<pre id="r">(.*?)</pre>', p.stdout or "", re.S)
    print(f"  {name}: {(m.group(1).strip() if m else '(no output)')[:200]}",
          flush=True)

print("== Colab remotion.config.ts (angle GPU, Chrome from PATH) ==", flush=True)
open(f"{ENGINE}/remotion.config.ts", "w").write(
    "import { Config } from '@remotion/cli/config';\\n"
    "\\n"
    "// COLAB 2026-11-30: GPU angle, browser = /usr/bin/google-chrome via PATH.\\n"
    "// Local VM config (swangle + headless-shell path) does NOT apply here.\\n"
    "Config.setChromiumOpenGlRenderer('angle');\\n"
    "Config.setVideoImageFormat('jpeg');\\n"
    "Config.setOverwriteOutput(true);\\n")
run(["cat", "remotion.config.ts"], cwd=ENGINE)
print("PS61 SETUP DONE", flush=True)
'''

SPEEDTEST = '''"""Lane @@N@@ speed test: 30 frames at chunk start (@@F0@@-@@F0P29@@) with
--gl=angle-egl. STOP if ~25 s/frame (CPU SwiftShader) — do not launch.
Do NOT pipe the colab exec call through `tail` for long jobs: tail hides
that there is no streaming output.
Run via `colab exec -s ps61@@N@@ -f colab-ps61-speedtest@@N@@.py --timeout 0`."""
import subprocess
import time

ENGINE = "/content/remotion"


def run(cmd, cwd=None):
    p = subprocess.run(cmd, cwd=cwd, text=True, capture_output=True)
    tail = ((p.stdout or "") + (p.stderr or "")).strip().splitlines()
    for line in tail[-6:]:
        print(f"  | {line}", flush=True)
    return p.returncode


print("== kill any stray render ==", flush=True)
run(["pkill", "-f", "remotion-cli.js render"])
time.sleep(3)

print("== speed test angle-egl, frames @@F0@@-@@F0P29@@ ==", flush=True)
t0 = time.time()
run(["rm", "-f", "/tmp/speed-egl.mp4"])
rc = run(["node", "node_modules/@remotion/cli/remotion-cli.js", "render",
          "src/index.ts", "Ps61Short", "/tmp/speed-egl.mp4",
          "--gl=angle-egl", "--frames=@@F0@@-@@F0P29@@"], cwd=ENGINE)
dt = time.time() - t0
print(f"SPEEDTEST lane @@N@@ angle-egl: rc={rc} elapsed={dt:.1f}s for 30 frames "
      f"-> {dt/30:.2f} s/frame -> chunk @@FRAMES@@ frames ~{dt/30*@@FRAMES@@/60:.1f} min",
      flush=True)
run(["ls", "-lh", "/tmp/speed-egl.mp4"])
'''

LAUNCH = '''"""Lane {n}: launch chunk render DETACHED (nohup-equivalent Popen).
Frames {f0}-{f1} ({frames} frames). --gl=angle-egl (GPU T4).
Log: /content/render-chunk{n}.log. Output: out/chunk{n}.mp4.
Run via `colab exec -s ps61{n} -f colab-ps61-launch{n}.py --timeout 0`."""
import os
import subprocess

ENGINE = "/content/remotion"
env = dict(os.environ)
subprocess.run(["rm", "-f", "out/chunk{n}.mp4"], cwd=ENGINE)
log = open("/content/render-chunk{n}.log", "w")
p = subprocess.Popen(
    ["node", "node_modules/@remotion/cli/remotion-cli.js", "render",
     "src/index.ts", "Ps61Short", "out/chunk{n}.mp4",
     "--gl=angle-egl", "--frames={f0}-{f1}"],
    cwd=ENGINE, env=env, stdout=log, stderr=subprocess.STDOUT,
    start_new_session=True)
print(f"LAUNCHED pid={{p.pid}}", flush=True)
print("RENDER LAUNCHED", flush=True)
'''

POLL = '''"""Poll lane {n} Ps61Short chunk render: tail log + Encoded progress + MP4 + proc.
Run via `colab exec -s ps61{n} -f colab-ps61-poll{n}.py`."""
import subprocess

ENGINE = "/content/remotion"
p = subprocess.run(["tail", "-n", "15", "/content/render-chunk{n}.log"],
                   text=True, capture_output=True)
print(p.stdout or "(empty log)")
p = subprocess.run(["bash", "-c",
                    "grep -h 'Encoded' /content/render-chunk{n}.log "
                    "| tail -n 3; "
                    "ls -lh out/chunk{n}.mp4 2>/dev/null || echo NO-MP4-YET; "
                    "pgrep -af 'remotion-cli.js render' || echo NO-RENDER-PROC"],
                   cwd=ENGINE, text=True, capture_output=True)
print(p.stdout)
'''

VERIFY = '''"""Verify lane {n} Ps61Short chunk MP4 on Colab: frame count + dims/fps/duration.
Expect {frames} video frames, 720x1280 30fps, video ~{dur:.2f}s, NO audio
(composition is video-only; music is muxed locally afterwards).
Run via `colab exec -s ps61{n} -f colab-ps61-verify{n}.py`."""
import json
import subprocess
import sys

ENGINE = "/content/remotion"
OUT = "out/chunk{n}.mp4"
p = subprocess.run(["ffprobe", "-v", "quiet", "-count_frames",
                    "-print_format", "json", "-show_streams", "-show_format",
                    OUT], cwd=ENGINE, text=True, capture_output=True)
if p.returncode != 0:
    print("FFPROBE FAILED", p.stderr[-2000:])
    sys.exit(1)
info = json.loads(p.stdout)
v = [s for s in info["streams"] if s["codec_type"] == "video"][0]
a = [s for s in info["streams"] if s["codec_type"] == "audio"]
print("video frames:", v.get("nb_read_frames"), "expect {frames}")
print("video:", v.get("codec_name"), v.get("width"), "x", v.get("height"),
      v.get("r_frame_rate"), "dur", v.get("duration"))
print("audio streams:", len(a), "expect 0")
print("format duration:", info["format"].get("duration"),
      "size:", info["format"].get("size"))
ok = (int(v.get("nb_read_frames", 0)) == {frames}
      and v.get("width") == 720 and v.get("height") == 1280
      and v.get("r_frame_rate") == "30/1"
      and abs(float(v.get("duration", 0)) - {dur:.2f}) < 0.5
      and len(a) == 0)
print("VERIFY:", "PASS" if ok else "FAIL")
sys.exit(0 if ok else 2)
'''

os.makedirs(OUT, exist_ok=True)
with open(os.path.join(OUT, "colab-ps61-setup.py"), "w") as f:
    f.write(SETUP)
for n, (f0, f1, frames) in LANES.items():
    dur = frames / 30
    with open(os.path.join(OUT, f"colab-ps61-speedtest{n}.py"), "w") as f:
        f.write(SPEEDTEST.replace("@@N@@", str(n)).replace("@@F0@@", str(f0))
                .replace("@@F0P29@@", str(f0 + 29)).replace("@@FRAMES@@", str(frames)))
    with open(os.path.join(OUT, f"colab-ps61-launch{n}.py"), "w") as f:
        f.write(LAUNCH.format(n=n, f0=f0, f1=f1, frames=frames))
    with open(os.path.join(OUT, f"colab-ps61-poll{n}.py"), "w") as f:
        f.write(POLL.format(n=n))
    with open(os.path.join(OUT, f"colab-ps61-verify{n}.py"), "w") as f:
        f.write(VERIFY.format(n=n, frames=frames, dur=dur))
print("scripts written:", sorted(os.listdir(OUT)))
