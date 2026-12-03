"""Lane 3 state check (takeover): setup state + chunk3 + render log + procs.
Run via `colab exec -s sekian3 -f colab-sekian-check3b.py --timeout 60`."""
import subprocess

def run(cmd):
    p = subprocess.run(cmd, text=True, capture_output=True, timeout=60)
    out = ((p.stdout or "") + (p.stderr or "")).strip().splitlines()
    return p.returncode, (out[-3:] if out else ["(no output)"])

checks = [
    ("tarball", ["bash", "-c", "ls -lh /content/sekian.tar.gz"]),
    ("project", ["bash", "-c", "ls /content/lyric-rangga/ 2>/dev/null | tr '\\n' ' '"]),
    ("md5-choreo", ["bash", "-c", "md5sum /content/lyric-rangga/choreography.js 2>/dev/null || echo MISSING"]),
    ("node", ["bash", "-c", "node --version 2>/dev/null || echo NO-NODE"]),
    ("pw-core", ["bash", "-c", "ls /content/lyric-rangga/node_modules/playwright-core/index.mjs 2>/dev/null || echo NO-PW-CORE"]),
    ("chrome", ["bash", "-c", "google-chrome --version 2>/dev/null || echo NO-CHROME"]),
    ("gl-libs", ["bash", "-c", "dpkg -l libnvidia-gl-580 libvulkan1 2>/dev/null | grep -c '^ii' || echo 0"]),
    ("pw-path", ["bash", "-c", "cat /content/sekian-pw-path.txt 2>/dev/null || echo NO-PW-PATH"]),
    ("chunk3", ["bash", "-c", "ls -lh /content/lyric-rangga/chunk3.mp4 2>/dev/null || echo NO-CHUNK3"]),
    ("render-log", ["bash", "-c", "tail -n 4 /content/lyric-render.log 2>/dev/null || echo NO-LOG"]),
    ("render-proc", ["bash", "-c", "pgrep -af 'render_120fps.mjs' 2>/dev/null || echo NO-RENDER-PROC"]),
    ("server-proc", ["bash", "-c", "pgrep -af 'node server.mjs' 2>/dev/null || echo NO-SERVER-PROC"]),
    ("gpu", ["bash", "-c", "nvidia-smi --query-gpu=name --format=csv,noheader 2>/dev/null || echo NO-GPU"]),
]
for name, cmd in checks:
    rc, last = run(cmd)
    print(f"{name}: rc={rc} :: {' | '.join(last)}", flush=True)
print("CHECK3B DONE", flush=True)
