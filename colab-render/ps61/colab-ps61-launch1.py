"""Lane 1: launch chunk render DETACHED (nohup-equivalent Popen).
Frames 0-249 (250 frames). --gl=angle-egl (GPU T4).
Log: /content/render-chunk1.log. Output: out/chunk1.mp4.
Run via `colab exec -s ps611 -f colab-ps61-launch1.py --timeout 0`."""
import os
import subprocess

ENGINE = "/content/remotion"
env = dict(os.environ)
subprocess.run(["rm", "-f", "out/chunk1.mp4"], cwd=ENGINE)
log = open("/content/render-chunk1.log", "w")
p = subprocess.Popen(
    ["node", "node_modules/@remotion/cli/remotion-cli.js", "render",
     "src/index.ts", "Ps61Short", "out/chunk1.mp4",
     "--gl=angle-egl", "--frames=0-249"],
    cwd=ENGINE, env=env, stdout=log, stderr=subprocess.STDOUT,
    start_new_session=True)
print(f"LAUNCHED pid={p.pid}", flush=True)
print("RENDER LAUNCHED", flush=True)
