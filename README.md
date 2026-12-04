# Munimation Studio v2.0

Studio produksi animasi & motion graphics berbasis kode (Remotion, WebGL2 3D OLED, Three.js 2D-in-3D, dan Canvas 2D Boiling Ink) — dengan satu *source-of-truth* kit, Quality Gate otomatis, audio mastering `-14 LUFS`, dan ekspor **TikTok HD 60fps Anti-Burik**.

> Riwayat lengkap riset, benchmark Colab T4, dan catatan produksi harian dipindahkan ke [`docs/DEVLOG.md`](./docs/DEVLOG.md).

---

## Arsitektur Repo

```text
munimation/
├── kinetic-mograph-master/   # Master Skill V7 All-in-One (Core + Sub-Skill A OLED Lyric + Sub-Skill B Kartun 2D/Diorama)
├── tools/                    # Unified Studio CLI (QA, TikTok HD 60fps, Choreography Linter, -14 LUFS Muxer)
│   ├── tiktok_prep.mjs       # Konverter lokal TikTok HD 60fps (tmix 2:1, H.264 High L4.2, aq-mode=3, bt709, FastStart)
│   ├── qa_and_audio_tools.py # Contact sheet 2/6 fps, RMS 30fps JSON, metrics full + center-crop (<= 6.0%)
│   ├── lint_choreography.mjs # Quality Gate Linter v2.2 untuk 3D OLED Coding Lyric (0.1 dtk)
│   └── mux_loudnorm.sh       # Mux video + audio -14 LUFS tanpa bug pemotongan frame -shortest
├── remotion/                 # Engine 1: Kinetic Mograph & UI Storytelling (Remotion + Three.js)
│   └── src/
│       ├── kit/              # Unified Shared Kit (evalCamChain, EZ.snapOut, zollyPair, readHoldFrames, Strike, TypePill, Candle, dll.)
│       ├── videos/           # Komposisi aktif (Ps61Short, MographTest, BridgeShort, ShipsShort)
│       └── archive/          # Prototipe lama yang tidak terdaftar di Root.tsx
├── engines/
│   └── cartoon-2d/           # Engine 2: Hand-Drawn 2D Boiling-Ink Cartoon (Canvas 2D 24fps, boil 12fps, 3-layer audio)
├── lyric-videos/             # Engine 3: 3D Curved OLED Coding Lyric (WebGL2 1800R + f/1.4 DOF + Terminal Dive)
├── cartoon-3d-short/         # Engine 4: 2D-in-3D Painted & Diorama World (Three.js + Remotion)
├── claude-3d-animated-shorts/# Proyek 3D ShipsShort ("Kapal Lewat Darat")
├── roblox-shorts/            # Eksperimen & story scripts Roblox R6 Shorts
├── colab-render/             # Script render multi-lane GPU T4 Colab
├── research/                 # Bedah kuantitatif video referensi (xauusd-motion-study, vscode-lyric-studio)
└── docs/                     # DEVLOG.md & dokumen desain cerita
```

---

## Quickstart Studio Pipeline

### 1. Kinetic Mograph (Remotion + Unified Kit)
Semua komposisi baru cukup mengimpor dari satu pintu `remotion/src/kit`:
```tsx
import {
  EZ, add, evalCamChain, zollyPair, readHoldFrames,
  Row, Tile, Trans, LiveWaveform,
  Strike, TypePill, Candle, DotsMorph, WaveBar, WordRow,
} from '../../kit';
```

### 2. Hand-Drawn 2D Cartoon Short (`engines/cartoon-2d/`)
```bash
cd engines/cartoon-2d
python3 mix_audio.py               # Sintesis 3-layer audio (ambience + foley + score + 2 real silences)
CHROME=/path/to/chrome node render_cartoon.mjs
```

### 3. 3D Curved OLED Lyric (`lyric-videos/<song>/`)
```bash
node tools/lint_choreography.mjs lyric-videos/sekian-terima-kasih/choreography.js
```

### 4. Mastering `-14 LUFS`, QA Gate & TikTok HD 60fps Anti-Burik
```bash
# Mux audio -14 LUFS tanpa memotong frame akhir video
sh tools/mux_loudnorm.sh raw_video.mp4 mix.wav master_full.mp4

# Audit QA (wajib CENTER near_static <= 6.0% @ 10fps) + Contact Sheet 2fps
python3 tools/qa_and_audio_tools.py metrics master_full.mp4 --fps 10 --center 0.5
python3 tools/qa_and_audio_tools.py sheet master_full.mp4 qa_2fps.png 2 8 6

# Ekspor final siap upload TikTok HD 60fps (< 72 MB, High L4.2, Rec.709, FastStart)
node tools/tiktok_prep.mjs master_full.mp4 final_TIKTOK_HD_60FPS.mp4
```

---

## Standar Kualitas Inti (V7)
- **Anti-AI-Slop**: `Edge Density 3.4%–5.5%` (95% ruang lega, 1 fokus/frame), saturasi `< 20%`, *Polarity Flip* terencana.
- **Anti-Jedag-Jedug**: *beat zoom coupling* `0.000–0.008` saat *hold*; energi gerak lewat 4 kurva kamera (`snapOut`, `whip`, `zolly`, `float`) + `evalCamChain` overlap 65%–84%.
- **Sound & Readability**: One-Timeline, 3-layer audio + 2 momen hening + `-14 LUFS`, tahan teks minimal `readHoldFrames(text, fps)` = `(huruf / 15 + 1.5)` detik, serta *animate-on-twos* 12fps khusus karakter 2D (kamera & cahaya tetap mulus penuh).
