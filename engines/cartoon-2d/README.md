# Hand-Drawn 2D Boiling-Ink Cartoon Engine (Sub-Skill B1)

Starter engine kartun 2D deterministik (`1080×1920 @ 24fps`) berbasis Canvas 2D `window.renderAt(t)`:
- **Boiling ink 12fps deterministik** dengan *per-element seeded RNG* (`rng(key, boilIdx)`) sementara kamera & cahaya aditif tetap mulus 24fps.
- **Closed-form acting helpers**: `emotions()` (*squint-swap* 0,10s → swap → 0,14s + overshoot), `jumpArc()`, *eyes-first tracking*, dan tanda komik tanpa teks.
- **3-Layer Procedural Audio (`mix_audio.py`)**: ambience malam + material-matched foley + skor kalimba dengan **2 momen hening** dan mastering `-14 LUFS`.

## Cara Menjalankan
```bash
npm install puppeteer-core
python3 mix_audio.py
CHROME=/path/to/chrome-headless-shell OUT_MP4=out/demo.mp4 node render_cartoon.mjs
```
