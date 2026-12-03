"""Verify the proof-test output on the lane: ffprobe + md5 + size.
Run via `colab exec -s lyric1 -f colab-lyric-verify.py`."""
import subprocess

ENGINE = "/content/lyric-prooftest"
p = subprocess.run(
    ["ffprobe", "-v", "error", "-count_frames", "-show_streams",
     "-show_format", "-of", "json", f"{ENGINE}/output_10s.mp4"],
    text=True, capture_output=True)
print(p.stdout or p.stderr)
p = subprocess.run(["bash", "-c",
                    "ls -lh output_10s.mp4 && md5sum output_10s.mp4"],
                   cwd=ENGINE, text=True, capture_output=True)
print(p.stdout or p.stderr)
