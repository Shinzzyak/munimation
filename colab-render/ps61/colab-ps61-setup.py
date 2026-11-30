"""Colab-side setup for the Ps61Short video (Remotion).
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
    "import { Config } from '@remotion/cli/config';\n"
    "\n"
    "// COLAB 2026-11-30: GPU angle, browser = /usr/bin/google-chrome via PATH.\n"
    "// Local VM config (swangle + headless-shell path) does NOT apply here.\n"
    "Config.setChromiumOpenGlRenderer('angle');\n"
    "Config.setVideoImageFormat('jpeg');\n"
    "Config.setOverwriteOutput(true);\n")
run(["cat", "remotion.config.ts"], cwd=ENGINE)
print("PS61 SETUP DONE", flush=True)
