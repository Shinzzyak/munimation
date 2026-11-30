"""Lane 1: launch chunk render DETACHED (nohup-equivalent Popen).
Frames 0-89 (90 frames). --gl=angle-egl (GPU T4).
Log: /content/render-chunk1.log. Output: out/mograph-chunk1.mp4.
Run via `colab exec -s mograph1 -f colab-mograph-launch1.py --timeout 0`."""
import os
import subprocess

ENGINE = "/content/remotion"
env = dict(os.environ)
subprocess.run(["rm", "-f", "out/mograph-chunk1.mp4"], cwd=ENGINE)
log = open("/content/render-chunk1.log", "w")
p = subprocess.Popen(
    ["node", "node_modules/@remotion/cli/remotion-cli.js", "render",
     "src/index.ts", "MographTest", "out/mograph-chunk1.mp4",
     "--gl=angle-egl", "--frames=0-89"],
    cwd=ENGINE, env=env, stdout=log, stderr=subprocess.STDOUT,
    start_new_session=True)
print(f"LAUNCHED pid={p.pid}", flush=True)
print("RENDER LAUNCHED", flush=True)
