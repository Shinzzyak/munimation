"""Generate per-lane Colab scripts for the Sekian full render (4 lanes, T4).
Adapts the proven proof-test scripts in ../lyric-prooftest/:
- setup/probe/run-probe: same for all lanes (path renames only)
- launch/poll/verify: one file per lane with hardcoded START/END + chunkN.mp4
Lane ranges (total 2602 frames @120fps, DURATION=21.68):
  lane1 0-651, lane2 651-1302, lane3 1302-1953, lane4 1953-2602.
Chunked lanes are VIDEO-ONLY (render_120fps.mjs in the project already
carries the vulkan + START/END_FRAME patch — do NOT re-patch).
"""
import pathlib

SRC = pathlib.Path("/home/hatch/workspace/colab-render-test/lyric-prooftest")
DST = pathlib.Path("/home/hatch/workspace/colab-render-test/lyric-rangga")
ENGINE = "/content/lyric-rangga"
LANES = {1: (0, 651), 2: (651, 1302), 3: (1302, 1953), 4: (1953, 2602)}

DST.mkdir(parents=True, exist_ok=True)


def adapt(text, mapping):
    for old, new in mapping.items():
        if old in text:
            text = text.replace(old, new)
    return text


common = {
    "lyric-prooftest": "lyric-rangga",
    "lyric.tar.gz": "sekian.tar.gz",
    "lyric-pw-path.txt": "sekian-pw-path.txt",
    "LYRIC SETUP DONE": "SEKIAN SETUP DONE",
    "LYRIC PROBE DONE": "SEKIAN PROBE DONE",
    "Colab-side setup for the vscode-lyric-studio proof test (1 lane, T4).":
        "Colab-side setup for the Sekian full render (4 lanes, T4).",
    "Tarball lyric.tar.gz must already be uploaded to /content/.":
        "Tarball sekian.tar.gz must already be uploaded to /content/.",
    "Run via `colab exec -s lyric1 -f colab-lyric-setup.py --timeout 0`.":
        "Run via `colab exec -s sekianN -f colab-sekian-setup.py --timeout 0`.",
    "Run via `colab exec -s lyric1 -f colab-lyric-probe.mjs --timeout 0`.":
        "Run via `colab exec -s sekianN -f colab-sekian-probe.mjs --timeout 0`.",
    "Run via `colab exec -s lyric1 -f colab-lyric-run-probe.py --timeout 0`.":
        "Run via `colab exec -s sekianN -f colab-sekian-run-probe.py --timeout 0`.",
}

for name in ["colab-lyric-setup.py", "colab-lyric-probe.mjs",
             "colab-lyric-run-probe.py"]:
    src = (SRC / name).read_text()
    out = adapt(src, common)
    dst_name = name.replace("colab-lyric-", "colab-sekian-")
    (DST / dst_name).write_text(out)
    print("wrote", dst_name)

# --- per-lane launch/poll/verify (from proof-test originals) ---
launch_src = (SRC / "colab-lyric-launch.py").read_text()
poll_src = (SRC / "colab-lyric-poll.py").read_text()
verify_src = (SRC / "colab-lyric-verify.py").read_text()

for n, (s0, s1) in LANES.items():
    launch = adapt(launch_src, {
        "lyric-prooftest": "lyric-rangga",
        "lyric-pw-path.txt": "sekian-pw-path.txt",
        'env["DURATION"] = "10"': 'env["DURATION"] = "21.68"',
        'env["OUTPUT_MP4"] = f"{ENGINE}/output_10s.mp4"':
            f'env["OUTPUT_MP4"] = f"{{ENGINE}}/chunk{n}.mp4"',
        "Launch the 10s proof-test render DETACHED (nohup-equivalent Popen).":
            f"Launch the Sekian lane {n} render DETACHED "
            f"(frames {s0}-{s1}, nohup-equivalent Popen).",
        "  DURATION=10, CHROME=/usr/bin/google-chrome,":
            f"  DURATION=21.68, START_FRAME={s0}, END_FRAME={s1}, "
            "CHROME=/usr/bin/google-chrome,",
        "  OUTPUT_MP4=/content/lyric-prooftest/output_10s.mp4":
            f"  OUTPUT_MP4=/content/lyric-rangga/chunk{n}.mp4",
        "Run via `colab exec -s lyric1 -f colab-lyric-launch.py --timeout 0`.":
            f"Run via `colab exec -s sekian{n} -f colab-sekian-launch{n}.py "
            "--timeout 0`.",
    })
    # insert START/END env right after the DURATION line
    anchor = 'env["DURATION"] = "21.68"\n'
    assert anchor in launch
    launch = launch.replace(
        anchor,
        anchor + f'env["START_FRAME"] = "{s0}"\n'
                 f'env["END_FRAME"] = "{s1}"\n')
    # output filename in the rm line
    launch = launch.replace(
        f'subprocess.run(["rm", "-f", f"{{ENGINE}}/output_10s.mp4",',
        f'subprocess.run(["rm", "-f", f"{{ENGINE}}/chunk{n}.mp4",')
    (DST / f"colab-sekian-launch{n}.py").write_text(launch)

    poll = adapt(poll_src, {
        "lyric-prooftest": "lyric-rangga",
        "output_10s.mp4": f"chunk{n}.mp4",
        "Poll the proof-test render: tail log + check MP4 + render/server proc.":
            f"Poll the Sekian lane {n} render: tail log + check MP4 + "
            "render/server proc.",
        "Run via `colab exec -s lyric1 -f colab-lyric-poll.py`.":
            f"Run via `colab exec -s sekian{n} -f colab-sekian-poll{n}.py`.",
    })
    (DST / f"colab-sekian-poll{n}.py").write_text(poll)

    verify = adapt(verify_src, {
        "lyric-prooftest": "lyric-rangga",
        "output_10s.mp4": f"chunk{n}.mp4",
        "Verify the proof-test output on the lane: ffprobe + md5 + size.":
            f"Verify the Sekian lane {n} chunk on the lane: "
            "ffprobe + md5 + size.",
        "Run via `colab exec -s lyric1 -f colab-lyric-verify.py`.":
            f"Run via `colab exec -s sekian{n} -f colab-sekian-verify{n}.py`.",
    })
    (DST / f"colab-sekian-verify{n}.py").write_text(verify)
    print(f"wrote lane {n} scripts (frames {s0}-{s1})")

print("GEN DONE")
