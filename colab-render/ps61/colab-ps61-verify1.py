"""Verify lane 1 Ps61Short chunk MP4 on Colab: frame count + dims/fps/duration.
Expect 250 video frames, 720x1280 30fps, video ~8.33s, NO audio
(composition is video-only; music is muxed locally afterwards).
Run via `colab exec -s ps611 -f colab-ps61-verify1.py`."""
import json
import subprocess
import sys

ENGINE = "/content/remotion"
OUT = "out/chunk1.mp4"
p = subprocess.run(["ffprobe", "-v", "quiet", "-count_frames",
                    "-print_format", "json", "-show_streams", "-show_format",
                    OUT], cwd=ENGINE, text=True, capture_output=True)
if p.returncode != 0:
    print("FFPROBE FAILED", p.stderr[-2000:])
    sys.exit(1)
info = json.loads(p.stdout)
v = [s for s in info["streams"] if s["codec_type"] == "video"][0]
a = [s for s in info["streams"] if s["codec_type"] == "audio"]
print("video frames:", v.get("nb_read_frames"), "expect 250")
print("video:", v.get("codec_name"), v.get("width"), "x", v.get("height"),
      v.get("r_frame_rate"), "dur", v.get("duration"))
print("audio streams:", len(a), "expect 0")
print("format duration:", info["format"].get("duration"),
      "size:", info["format"].get("size"))
ok = (int(v.get("nb_read_frames", 0)) == 250
      and v.get("width") == 720 and v.get("height") == 1280
      and v.get("r_frame_rate") == "30/1"
      and abs(float(v.get("duration", 0)) - 8.33) < 0.5
      and len(a) == 0)
print("VERIFY:", "PASS" if ok else "FAIL")
sys.exit(0 if ok else 2)
