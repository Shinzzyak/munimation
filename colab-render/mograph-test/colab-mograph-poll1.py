"""Poll lane 1 chunk render: tail log + check MP4 + render proc.
Run via `colab exec -s mograph1 -f colab-mograph-poll1.py`."""
import subprocess

ENGINE = "/content/remotion"
p = subprocess.run(["tail", "-n", "15", "/content/render-chunk1.log"],
                   text=True, capture_output=True)
print(p.stdout or "(empty log)")
p = subprocess.run(["bash", "-c",
                    "ls -lh out/mograph-chunk1.mp4 2>/dev/null || echo NO-MP4-YET; "
                    "pgrep -af 'remotion-cli.js render' || echo NO-RENDER-PROC"],
                   cwd=ENGINE, text=True, capture_output=True)
print(p.stdout)
