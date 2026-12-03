"""Run the Playwright probe (probe.mjs) on the lane.
Run via `colab exec -s lyric1 -f colab-lyric-run-probe.py --timeout 0`."""
import subprocess

p = subprocess.run(["node", "probe.mjs"], cwd="/content/lyric-prooftest",
                   text=True, capture_output=True, timeout=900)
print(p.stdout)
if p.stderr:
    print("--- stderr ---")
    print(p.stderr[-3000:])
print(f"-> exit {p.returncode}")
