"""Patch the lane copy of render_120fps.mjs: add ANGLE/vulkan flags.
Proof (probe, same lane): script-exact args -> SwiftShader CPU;
+ --use-gl=angle --use-angle=vulkan -> real NVIDIA Tesla T4.
Only the lane copy is patched; the local copy stays verbatim.
Run via `colab exec -s lyric1 -f colab-lyric-patch-render.py`."""
import subprocess

ENGINE = "/content/lyric-prooftest"
OLD = ("const launchArgs = ['--enable-webgl', '--enable-gpu', "
       "'--ignore-gpu-blocklist'];")
NEW = ("const launchArgs = ['--enable-webgl', '--enable-gpu', "
       "'--ignore-gpu-blocklist', '--use-gl=angle', '--use-angle=vulkan']; "
       "// PATCH 2026-12-03 (proof test): script-exact args = SwiftShader "
       "CPU on Colab T4; vulkan = real NVIDIA T4 (probe)")

p = subprocess.run(
    ["python3", "-c",
     "import pathlib; f = pathlib.Path('/content/lyric-prooftest/"
     "render_120fps.mjs'); s = f.read_text(); "
     "assert s.count(%r) == 1, 'launchArgs line not found exactly once'; "
     "f.write_text(s.replace(%r, %r)); print('patched')" % (OLD, OLD, NEW)],
    text=True, capture_output=True)
print(p.stdout)
print(p.stderr)
print(f"-> exit {p.returncode}")
p = subprocess.run(["bash", "-c",
                    "grep -n 'launchArgs' render_120fps.mjs && "
                    "node --check render_120fps.mjs && echo SYNTAX-OK"],
                   cwd=ENGINE, text=True, capture_output=True)
print(p.stdout)
print(p.stderr)
