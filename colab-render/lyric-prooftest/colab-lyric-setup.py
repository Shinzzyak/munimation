"""Colab-side setup for the vscode-lyric-studio proof test (1 lane, T4).
Tarball lyric.tar.gz must already be uploaded to /content/.
Steps: extract -> verify project files -> Node 24 -> npm install
playwright-core (NO browser download) -> full Chrome + system ffmpeg ->
NVIDIA GL libs -> WebGL check (vulkan + gl-egl) -> playwright import check.
Run via `colab exec -s lyric1 -f colab-lyric-setup.py --timeout 0`."""
import re
import subprocess

ENGINE = "/content/lyric-prooftest"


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
        raise SystemExit(p.returncode)
    return p.returncode


print("== GPU ==", flush=True)
run(["nvidia-smi", "--query-gpu=name,memory.total,driver_version",
     "--format=csv"], check=False)

print("== extract tarball ==", flush=True)
run(["bash", "-c",
     "rm -rf /content/lyric-prooftest && mkdir -p /content/lyric-prooftest && "
     "tar -xzf /content/lyric.tar.gz -C /content/lyric-prooftest && "
     "ls -la /content/lyric-prooftest"])
run(["bash", "-c", "ls index.html engine.js choreography.js server.mjs "
                   "render_120fps.mjs assets/CascadiaCode.ttf assets/edit.wav "
                   "assets/edit.mp3 assets/edit_envelopes.json"], cwd=ENGINE)
run(["bash", "-c", "md5sum index.html engine.js choreography.js server.mjs "
                   "render_120fps.mjs"], cwd=ENGINE)

print("== Node check / install ==", flush=True)
r = subprocess.run(["node", "--version"], capture_output=True, text=True)
print("node:", (r.stdout or r.stderr).strip(), flush=True)
if r.returncode != 0:
    run(["bash", "-c",
         "curl -fsSL https://deb.nodesource.com/setup_24.x | bash - "
         "&& apt-get install -y nodejs"])
    run(["node", "--version"])
    run(["npm", "--version"])

print("== playwright-core (no browser download) ==", flush=True)
run(["npm", "install", "playwright-core", "--no-audit", "--no-fund"],
    cwd=ENGINE)
run(["bash", "-c", "ls node_modules/playwright-core/index.mjs && "
                   "node --input-type=module -e "
                   "\"import('playwright-core').then(m => "
                   "console.log('PW-CORE-OK chromium=' + typeof m.chromium))\""],
    cwd=ENGINE)

print("== playwright module path for render script ==", flush=True)
r = subprocess.run(
    ["bash", "-c",
     "if [ -f node_modules/playwright-core/index.mjs ]; then "
     "echo /content/lyric-prooftest/node_modules/playwright-core/index.mjs "
     "> /content/lyric-pw-path.txt; else echo BUILTIN "
     "> /content/lyric-pw-path.txt; fi; cat /content/lyric-pw-path.txt"],
    cwd=ENGINE, text=True, capture_output=True)
print(r.stdout, flush=True)
if "BUILTIN" in (r.stdout or ""):
    print("playwright-core index.mjs missing -> installing full playwright "
          "(skip browser download) as fallback", flush=True)
    run(["bash", "-c",
         "PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 npm install playwright "
         "--no-audit --no-fund"], cwd=ENGINE)
    run(["bash", "-c",
         "node --input-type=module -e "
         "\"import('playwright').then(m => "
         "console.log('PW-OK chromium=' + typeof m.chromium))\""], cwd=ENGINE)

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

print("LYRIC SETUP DONE", flush=True)
