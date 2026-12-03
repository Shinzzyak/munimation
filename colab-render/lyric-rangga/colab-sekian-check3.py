"""Quick state check for lane 3 after the lost setup connection:
tarball present? project extracted? node? playwright-core? chrome?
GL libs? pw-path file? Prints one line per check.
Run via `colab exec -s sekian3 -f colab-sekian-check3.py --timeout 60`."""
import subprocess

def run(cmd):
    p = subprocess.run(cmd, text=True, capture_output=True, timeout=60)
    out = ((p.stdout or "") + (p.stderr or "")).strip().splitlines()
    return p.returncode, (out[-1] if out else "(no output)")

checks = [
    ("tarball", ["bash", "-c", "ls -lh /content/sekian.tar.gz"]),
    ("project", ["bash", "-c", "ls /content/lyric-rangga/ 2>/dev/null | tr '\\n' ' '"]),
    ("md5-choreo", ["bash", "-c", "md5sum /content/lyric-rangga/choreography.js 2>/dev/null || echo MISSING"]),
    ("node", ["bash", "-c", "node --version 2>/dev/null || echo NO-NODE"]),
    ("pw-core", ["bash", "-c", "ls /content/lyric-rangga/node_modules/playwright-core/index.mjs 2>/dev/null || echo NO-PW-CORE"]),
    ("chrome", ["bash", "-c", "google-chrome --version 2>/dev/null || echo NO-CHROME"]),
    ("ffmpeg", ["bash", "-c", "ffmpeg -version 2>/dev/null | head -n 1 || echo NO-FFMPEG"]),
    ("gl-libs", ["bash", "-c", "dpkg -l libnvidia-gl-580 libvulkan1 2>/dev/null | grep -c '^ii' || echo 0"]),
    ("pw-path", ["bash", "-c", "cat /content/sekian-pw-path.txt 2>/dev/null || echo NO-PW-PATH"]),
]
for name, cmd in checks:
    rc, last = run(cmd)
    print(f"{name}: rc={rc} :: {last}", flush=True)
print("CHECK DONE", flush=True)
