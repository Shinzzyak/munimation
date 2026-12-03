"""Verify the Sekian lane 4 chunk on the lane: ffprobe + md5 + size.
Run via `colab exec -s sekian4 -f colab-sekian-verify4.py`."""
import subprocess

ENGINE = "/content/lyric-rangga"
p = subprocess.run(
    ["ffprobe", "-v", "error", "-count_frames", "-show_streams",
     "-show_format", "-of", "json", f"{ENGINE}/chunk4.mp4"],
    text=True, capture_output=True)
print(p.stdout or p.stderr)
p = subprocess.run(["bash", "-c",
                    "ls -lh chunk4.mp4 && md5sum chunk4.mp4"],
                   cwd=ENGINE, text=True, capture_output=True)
print(p.stdout or p.stderr)
