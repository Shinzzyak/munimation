# Sekian, Terima Kasih — lyric video pertama (vscode-lyric-studio)

Lagu pertama yang dibangun penuh lewat pipeline lyric-studio: klip 21,68 dtk
kiriman Avres (3 Des 2026, "Coba lirik ini"), render 4 lane Colab T4, master
120fps + TikTok HD 60fps.

## Lagu

**"Sekian, Terima Kasih" — The Jeblogs x Lealona** (11 Juli 2025, viral TikTok).
Audio kiriman Avres adalah varian remix TikTok: baris 1 ("Cinta boleh saja mati,
tapi Rangga punya jalan sendiri") dikonfirmasi lirik resmi LRCLIB (lagu 298 dtk,
synced); baris 2–3 ("dikatain anak haram tau… kampanye", "Tenang saja Pak
Prabowo…") TIDAK ada di lagu resmi — hanya didukung transkrip Whisper-medium.
Avres mengonfirmasi lirik itu ("Oke gas", 3 Des 22:35) sebelum choreography
ditulis.

Transkripsi: script skill gagal (`av` decode, `metadata_errors`), diulang
lewat rute raw-numpy — 34 kata, 3 baris, `assets/word_timings.json`.
Envelopes: BPM 73,47 / beatPhase 0,4083 / 2602 frame (`assets/edit_envelopes.json`).

## Build

- `choreography.js` — `sekian.ts`, 13 baris, 34 kata verbatim. liveReplace
  "jalan mati" → "jalan sendiri" di t=7.96, ghostText ×2, tooltip ×2,
  autocomplete "sudahAda", badge Error Lens "dikatain", Terminal Dive
  `bun run sekian.ts` → `✓ done — 0 errors`. 18 camera shot, 10 impact time.
- **Lint Quality Gate v2.2: 0 errors, 0 warnings** (jalan pertama).
- **Contact-sheet QA (14 frame, lokal SwiftShader): GO** — tooltip +
  dropdown IntelliSense 3 item tidak terpotong; outro blur selama dive itu
  by-design (rack-focus template), baris done terbaca di pull-out.
  Lihat `qa/QA.md` + `qa/contact-sheet.png`.
- `render_120fps.mjs` — copy script skill dengan patch `PATCH 2026-12-03
  (lyric-rangga)`: launchArgs vulkan (WAJIB — tanpa itu SwiftShader CPU) +
  START_FRAME/END_FRAME + chunk video-only. Skill original tidak disentuh.

## Render (4 Des 2026 ~00:26–00:43)

- Koordinator render pertama jalan 98 menit lalu diam 48 menit — exec
  terakhirnya (`colab exec … | tail`) nggantung 51 menit tanpa output.
  Ditutup, diambil alih, recovery selesai ~15 menit.
- 4 lane T4, 651/651/651/649 frame, 3,7–3,9 fps, semua chunk terverifikasi
  di lane (ffprobe `-count_frames` + md5 cocok).
- Insiden mux: mux pertama pakai `-shortest` menghasilkan 2599 frame (audio
  21,68 dtk 3,3 ms lebih pendek dari video 21,6833 dtk) — mux ulang tanpa
  `-shortest` → 2602/2602. Concat video-only sendiri sudah 2602, tidak ada
  frame hilang dari render.
- Final: `sekian-final.mp4` — 1080×1920, 120fps, 2602 frame, 21,6833 dtk,
  AAC 21,68 dtk, 30,5 MB, md5 `d08fdbc416fb4b74b3192de6ef284dcf`.
  Verifikasi independen (ffprobe + 3 frame dibaca sendiri dari file jadi):
  f240 hook PASS, f1560 rap PASS (`"anak"` terseleksi + badge error di tepi
  kanan), f2520 outro PASS (pull-out + terminal, blur rack-focus by-design).
  Audio tidak pernah didengarkan siapa pun.
- 0 sesi Colab aktif di akhir. Script lane di `colab-render/lyric-rangga/`.

## Delivery

Master 120fps + versi TikTok HD 60fps (`tiktok_prep.mjs`: tmix 2:1,
H.264 High L4.2, fastStart). MP4 tidak masuk repo (aturan repo) — file
ada di `~/workspace/colab-render-test/sekian-final*.mp4`.

## Yang TIDAK masuk repo

`assets/edit.wav` / `edit.mp3` (audio lagu berhak cipta) dan
`assets/official_lyrics.txt` (teks lirik lengkap) sengaja tidak di-push.
`sekian.tar.gz` (berisi audio) juga tidak di-push — rebuild dari file
di sini + font CascadiaCode dari skill.
