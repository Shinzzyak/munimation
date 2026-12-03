"""Poll the proof-test render: tail log + check MP4 + render/server proc.
Run via `colab exec -s lyric1 -f colab-lyric-poll.py`."""
import subprocess

ENGINE = "/content/lyric-prooftest"
p = subprocess.run(["tail", "-n", "20", "/content/lyric-render.log"],
                   text=True, capture_output=True)
print(p.stdout or "(empty render log)")
p = subprocess.run(["bash", "-c",
                    "ls -lh output_10s.mp4 2>/dev/null || echo NO-MP4-YET; "
                    "pgrep -af 'render_120fps.mjs' || echo NO-RENDER-PROC; "
                    "pgrep -af 'node server.mjs' || echo NO-SERVER-PROC"],
                   cwd=ENGINE, text=True, capture_output=True)
print(p.stdout)
