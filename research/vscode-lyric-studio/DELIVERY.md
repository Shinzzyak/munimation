# Delivery TikTok — standar baru (Opsi C, 3 Des 2026)

Langkah terakhir setiap video jadi: jalankan `tiktok_prep.mjs` dari skill
vscode-lyric-studio ke master mp4. Script murni ffmpeg/ffprobe, zero npm dep,
tanpa network. Dibaca penuh sebelum dipakai (3 Des 2026).

## Perintah

```bash
node ~/workspace/custom-skills/local-vscode-lyric-studio/scripts/tiktok_prep.mjs \
  <master.mp4> <nama>_TIKTOK_HD_60FPS.mp4
```

Output default (tanpa argumen kedua): `<master>_TIKTOK_HD_60FPS.mp4` di folder yang sama.

## Yang dilakukan script

- Input ≥ 100fps: `tmix=frames=2:weights='2 1'` + drop tiap frame genap → 60fps CFR
  (blend shutter optik 2:1). Input 30/60fps: tmix dilewati, frame di-double ke 60fps.
- `scale=1080:1920` (lanczos, aspect dijaga) + pad hitam + `setsar=1:1`.
- `unsharp=3:3:0.32` (kompensasi soften TikTok) + `format=yuv420p` + bt709 tv.
- libx264 **High Profile Level 4.2**, preset `slow`, **CRF 15**,
  `-maxrate 15M -bufsize 24M`, GOP 120, `aq-mode=3:aq-strength=1.1`,
  `deblock=-1,-1`, `psy-rd=1.05,0.10`.
- Audio AAC-LC 48 kHz stereo 256 kbps. `-movflags +faststart`, `-brand isom`,
  metadata dihapus (`-map_metadata -1`).
- Verifikasi akhir (di dalam script): atom `moov` sebelum `mdat` (`fastStartOk`),
  resolusi, fps, frame, codec, warna, bitrate — dicetak sebagai JSON
  `=== VERIFIED CLEAN TIKTOK HD 60FPS ===`.

## Hasil verifikasi (3 Des 2026, dijalankan lokal)

| Master | Output | Spec terverifikasi |
|---|---|---|
| `mograph-test.mp4` (1080×1920, 30fps, 12 dtk) | `mograph-test_TIKTOK_HD_60FPS.mp4` (2,52 MB) | 1080×1920, SAR 1:1, 60/1 fps, 720 frame, h264 High L4.2, bt709 tv, fastStartOk true, 12,005 dtk, AAC 48 kHz 2ch |
| `ps61-final.mp4` (720×1280, 30fps, 33,3 dtk) | `ps61-final_TIKTOK_HD_60FPS.mp4` (13,85 MB) | 1080×1920, SAR 1:1, 60/1 fps, 2000 frame, h264 High L4.2, bt709 tv, fastStartOk true, 33,333 dtk, AAC 48 kHz 2ch — dicek ulang dengan ffprobe independen, cocok |

## Aturan & batas

- File TikTok HD **bukan** master — master asli (30fps, CRF asli) tetap disimpan.
  TikTok HD hanya turunan upload.
- Master 720×1280 (seperti ps61) akan di-**upscale** ke 1080×1920 — bukan
  1080p asli. Catat di laporan bila itu terjadi.
- Ukuran harus < 72 MB (dinding Android TikTok). Kedua file di atas jauh di bawah.
- Kirim file TikTok HD langsung (jangan lewat WhatsApp/Telegram yang mengompres).
  Aktifkan "Allow high-quality uploads" di TikTok.
- Jangan pernah pakai "hack" upload pihak ketiga (spoof fps, suntik mention) —
  risiko shadowban; tidak pernah dibutuhkan.
