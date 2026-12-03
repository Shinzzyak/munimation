"""Launch the Sekian lane 4 render DETACHED (frames 1953-2602, nohup-equivalent Popen).
- starts node server.mjs detached, waits for :4174
- launches node render_120fps.mjs detached with:
  DURATION=21.68, START_FRAME=1953, END_FRAME=2602, CHROME=/usr/bin/google-chrome,
  PLAYWRIGHT_PATH from /content/sekian-pw-path.txt (or unset if BUILTIN),
  OUTPUT_MP4=/content/lyric-rangga/output_10s.mp4
Log: /content/lyric-render.log. Server log: /content/lyric-server.log.
Run via `colab exec -s sekian4 -f colab-sekian-launch4.py --timeout 0`."""
import os
import subprocess
import time
import urllib.request

ENGINE = "/content/lyric-rangga"
PW_PATH_FILE = "/content/sekian-pw-path.txt"


def wait_port(url, timeout=30):
    t0 = time.time()
    while time.time() - t0 < timeout:
        try:
            with urllib.request.urlopen(url, timeout=2) as r:
                if r.status == 200:
                    return True
        except Exception:
            time.sleep(0.5)
    return False


# clean slate: kill old server/render, remove old output
subprocess.run(["bash", "-c",
                "pkill -f 'node server.mjs' 2>/dev/null; "
                "pkill -f 'render_120fps.mjs' 2>/dev/null; sleep 1; echo cleaned"],
               check=False)
subprocess.run(["rm", "-f", f"{ENGINE}/chunk4.mp4",
                "/content/lyric-render.log", "/content/lyric-server.log"],
               check=False)

env = dict(os.environ)
try:
    pw_path = open(PW_PATH_FILE).read().strip()
except FileNotFoundError:
    pw_path = ""
if pw_path and pw_path != "BUILTIN":
    env["PLAYWRIGHT_PATH"] = pw_path
    print(f"PLAYWRIGHT_PATH={pw_path}", flush=True)
else:
    env.pop("PLAYWRIGHT_PATH", None)
    print("PLAYWRIGHT_PATH unset (builtin 'playwright' import)", flush=True)
env["DURATION"] = "21.68"
env["START_FRAME"] = "1953"
env["END_FRAME"] = "2602"
env["CHROME"] = "/usr/bin/google-chrome"
env["OUTPUT_MP4"] = f"{ENGINE}/chunk4.mp4"
env["AUDIO_WAV"] = f"{ENGINE}/assets/edit.wav"
env["STUDIO_URL"] = "http://127.0.0.1:4174/?capture=1"

print("== start server (detached) ==", flush=True)
slog = open("/content/lyric-server.log", "w")
sp = subprocess.Popen(["node", "server.mjs"], cwd=ENGINE, env=env,
                      stdout=slog, stderr=subprocess.STDOUT,
                      start_new_session=True)
print(f"server pid={sp.pid}", flush=True)
if not wait_port("http://127.0.0.1:4174/", timeout=30):
    print("SERVER DID NOT COME UP", flush=True)
    raise SystemExit(1)
print("server up on :4174", flush=True)

print("== launch render (detached) ==", flush=True)
log = open("/content/lyric-render.log", "w")
rp = subprocess.Popen(["node", "render_120fps.mjs"], cwd=ENGINE, env=env,
                      stdout=log, stderr=subprocess.STDOUT,
                      start_new_session=True)
print(f"LAUNCHED pid={rp.pid}", flush=True)
print("RENDER LAUNCHED", flush=True)
