"""Poll lane 1 Ps61Short chunk render: tail log + Encoded progress + MP4 + proc.
Run via `colab exec -s ps611 -f colab-ps61-poll1.py`."""
import subprocess

ENGINE = "/content/remotion"
p = subprocess.run(["tail", "-n", "15", "/content/render-chunk1.log"],
                   text=True, capture_output=True)
print(p.stdout or "(empty log)")
p = subprocess.run(["bash", "-c",
                    "grep -h 'Encoded' /content/render-chunk1.log "
                    "| tail -n 3; "
                    "ls -lh out/chunk1.mp4 2>/dev/null || echo NO-MP4-YET; "
                    "pgrep -af 'remotion-cli.js render' || echo NO-RENDER-PROC"],
                   cwd=ENGINE, text=True, capture_output=True)
print(p.stdout)
