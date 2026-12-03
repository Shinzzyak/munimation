# Proof test Opsi A — engine lyric-studio render di Colab T4 (3 Des 2026)

**Verdict: GO untuk render penuh 36 detik — dengan 2 patch wajib (lihat §4).**
Render 10 detik (1200 frame @120fps) selesai penuh di 1 lane Colab T4 dengan
**GPU NVIDIA Tesla T4 asli** (bukan SwiftShader), 0 error, 0 frame non-finite.
Semua angka di bawah diverifikasi parent dari file jadi (ffprobe + md5 + baca
3 frame), bukan hanya dari laporan agent.

## 1. Probe renderer (Playwright, 3 varian argumen, lane yang sama)

Server `node server.mjs` naik, `webContentStudio.ready` true, `meta.duration` 36,
`__seek(5)` finite, 0 console error di semua varian. Setup lane: Tesla T4 15 GB
driver 580.82.07, Node v22.23.4, Chrome 158.0.8127.107, `playwright-core`
ter-install — **tidak perlu download Chromium Playwright**. Launch **tidak
butuh `--no-sandbox`** (jalan sebagai root tanpa itu).

| Varian | Renderer | Putusan |
|---|---|---|
| default (script-exact) | `ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero)), SwiftShader driver)` | SwiftShader CPU |
| + `--use-gl=angle --use-angle=vulkan` | `ANGLE (NVIDIA, Vulkan 1.4.312 (NVIDIA Tesla T4), NVIDIA)` | **GPU T4 asli** |
| + `--use-gl=angle --use-angle=gl-egl` | `ANGLE (NVIDIA Corporation, Tesla T4/PCIe/SSE2, OpenGL ES 3.2)` | GPU T4 asli |

## 2. Render — 10 detik, 1 lane (akun 1), DURATION=10

Patch SATU BARIS pada **salinan lane** `render_120fps.mjs` saja (salinan lokal
tetap verbatim): `launchArgs` += `'--use-gl=angle', '--use-angle=vulkan'` —
patch ini **wajib**, tanpa itu render jalan di SwiftShader. `PLAYWRIGHT_PATH` →
`node_modules/playwright-core/index.mjs`, `CHROME=/usr/bin/google-chrome`.
Detached launch + poll (tanpa pipe `tail`).

Waktu render (dari log): **1200/1200 frame (100%) dalam 326,5 detik =
3,7 render-fps = 0,272 dtk/frame**, stabil 10%→100%. **Klaim penulis ~16 fps
tidak terbukti — terukur 4,3× lebih lambat.** Blok
`=== VERIFIED 120FPS MASTER EXPORT ===` tercetak lengkap.

## 3. Verifikasi output (ffprobe + md5, lane + lokal cocok)

`~/workspace/lyric-prooftest/output_10s.mp4` — 14.969.280 byte,
md5 `7ae7437dca18b5e94cadf65e496f9456` (sama di lane dan lokal):
h264 High L5.1, **1080×1920, 120/1 fps, durasi 10,000000 dtk,
nb_frames = nb_read_frames = 1200** (dicek parent dengan `-count_frames`),
~12 Mbps, bt709 tv, audio AAC 48 kHz 2ch (silent, sesuai aset tes).

## 4. Isi 3 frame — dibaca parent dari file jadi

- **t=0** — hitam pekat (PNG 10 KB). Konsisten dengan bukaan: shot pertama
  kamera wide dist 760 atas monitor OLED yang nyaris hitam (`#030406`)
  sebelum ketikan pertama di t=0,80. **Bukan** kegagalan render (1200/1200
  tanpa error, 2 frame berikut kaya konten). Sisa ketidakpastian jujur:
  tidak ada frame pembanding t=0 dari penulis.
- **t=5** — PASS: macro VS Code — breadcrumb `Title.ts > fn iconicLyricPhras…`
  blur (DOF), kode besar `unction iconi…`, `ught(was, "fa…`, baris aktif
  ter-highlight dengan caret merah-oranye menyala + flare, warna sintaks
  oranye/amber/pink/putih, baris non-aktif blur.
- **t=9,5** — PASS: `"fast learner"` (string pink), `went.everMind);`
  (magenta), kotak seleksi teal/cyan berisi `"the siler|` dengan caret di
  dalam — micro-UI selectAt sedang jalan (kata "silence" masih diketik).

## 5. Yang harus diubah sebelum render penuh

1. **Patch `launchArgs` += `--use-gl=angle --use-angle=vulkan`** (terbukti —
   tanpa ini SwiftShader; gl-egl juga jalan, tapi vulkan yang dipakai karena
   sejalan dengan jalur Remotion yang sudah terbukti).
2. **Patch `render_120fps.mjs` dengan `START_FRAME`/`END_FRAME`** untuk
   chunking 4 lane — script aslinya selalu render 0..akhir. Estimasi:
   full 36 dtk = 4320 frame ÷ 3,7 fps ≈ **~19,5 menit di 1 lane** (muat
   dalam umur sesi 30–45 menit, tapi mepet — setup ~2 menit + render
   ~20 menit), atau **~5 menit/lane di 4 lane** (1080 frame/lane).
   Rekomendasi: 4 lane.
3. Yang sudah terbukti dan tinggal dipakai ulang: `playwright-core` +
   `PLAYWRIGHT_PATH` (tanpa download browser), Node ≥ 22 di lane, aset audio
   **harus ada** — `edit.wav` wajib (script `fs.access` dulu), `edit.mp3` +
   `edit_envelopes.json` wajib juga karena script gagal keras pada console
   error apa pun (404 aset = render mati).

## 6. File

- Proyek: `~/workspace/lyric-prooftest/` (engine/template/choreography disalin
  verbatim; aset tes: edit.wav + edit.mp3 silent 10 dtk 48 kHz stereo +
  edit_envelopes.json nol 1200 entri; `probe.mjs` juga di sana).
- Script lane: `colab-render/lyric-prooftest/` — `colab-lyric-setup.py`,
  `colab-lyric-probe.mjs`, `colab-lyric-run-probe.py`,
  `colab-lyric-patch-render.py`, `colab-lyric-launch.py`, `colab-lyric-poll.py`,
  `colab-lyric-verify.py`, `lyric.tar.gz` (209 KB). Catatan: `colab exec -f`
  mengeksekusi file sebagai **Python** — file `.mjs` harus di-upload lalu
  dijalankan lewat runner `.py` kecil.
- Sesi Colab: 0 aktif di akhir (`colab stop -s lyric1` → terminated).
- Output mp4 TIDAK di-push ke repo (terlalu besar untuk GitHub, seperti biasa).
