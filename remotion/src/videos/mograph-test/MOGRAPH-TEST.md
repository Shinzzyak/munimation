# Mograph kit test — `MographTest` (12 detik, 360 frame)

Tes pertama skill `kinetic-mograph-master` (baca `README.md` bagian skill)
di Remotion, 30 Nov 2026. Komposisi `MographTest`, 1080×1920, 30 fps.

## Isi video

- **Scene A (0–120)** — hook kinetic typography di navy gelap + glow merah
  yang melayang: GERAK / TIDAK PERNAH / BERHENTI, push-in pelan pakai
  `evalCamChain` (s 1.00 → 1.10, `amSmooth`).
- **Scene B (112–240)** — demo kamera estafet: 3 gerakan `evalCamChain`
  tumpang tindih (gerak 2 mulai di 66,7% gerak 1; gerak 3 mulai di 76,7%
  gerak 2), dunia 2700 px, 3 `Tile` 65% / 84% / V ≠ 0.
- **Scene C (232–360)** — kontras gelap + scanline + `LiveWaveform` (RMS dari
  `wave.json`, 360 frame) + whip-settle kamera (`whip` lalu `amSmooth`).
- Audio: bed sine pad 12 detik (`bed.mp3`, dibuat lokal pakai ffmpeg lavfi),
  RMS diekstrak pakai tool skill (`qa_and_audio_tools.py audio`), disimpan
  sebagai `wave.ts` (tsconfig proyek tidak punya `resolveJsonModule`, jadi
  JSON tidak bisa di-import langsung).
- Transisi antar scene pakai `Trans` overlap 8 frame (kit).

## Render

Colab T4 **4 lane** (semua akun, perintah Avres 18:06 WIB): 90 frame/lane,
`--gl=angle-egl`, speedtest ~1,18–1,35 dtk/frame. Semua chunk VERIFY PASS
(90 frame, 1080×1920, 30 fps, 3,00 dtk, tanpa audio). Concat 360 frame
tepat + mux `bed.mp3` → `mograph-test.mp4` (12,000 dtk, video + audio).
Sesi Colab dimatikan semua setelah download.

Script lane (setup/speedtest/launch/poll/verify + generator) ada di
`colab-render/mograph-test/` — adaptasi dari skrip cap-remake.

## QA (tool skill sendiri + baca frame)

- `qa_and_audio_tools.py metrics --fps 10 --center 0.5`:
  full-frame mean_diff 6,000, **near_static 14,29%**, mean_jerk 9,145;
  center 50% mean_diff 8,957, **near_static 16,81%**, mean_jerk 9,566.
  Gerakan kontinu, bukan slideshow.
- Contact sheet 2 fps: 3 scene berurutan, nol frame blank/hitam, nol
  black-flash antar scene.
- Frame dari file jadi (dibaca sendiri): f30 GERAK bersih; f150 judul
  Scene B bersih (sudah diperbaiki dari versi wrap); f250 MOTION
  mid blur-in (benar, Row mulai f10); f330 MOTION / ADALAH SISTEM tajam
  + waveform terbaca.

## Catatan jujur

- **Dissolve f112–120:** di 8 frame overlap `Trans`, teks Scene A masih
  terbaca samar di atas Scene B (crossfade bawaan kit: scene masuk fade
  0→1 sementara scene lama tetap opaque + blur). Bukan error render —
  cara kerja `Trans` memang begitu — tapi kelihatan berantakan karena
  kedua scene sama-sama padat teks. Untuk video beneran, jangan
  tumpuk dua scene teks berat dalam satu dissolve.
- **Judul Scene B sempat cacat di stills QA:** satu baris 44 px terlalu
  panjang, wrap + mentok tepi. Dipecah jadi judul 58 px + subjudul 38 px,
  terverifikasi bersih di f150 file jadi.
- **Speedtest script** mencetak baris `| {line}` kosong (bug kosmetik
  escaping f-string di generator) — angka SPEEDTEST-nya tetap benar.
- Audio tidak didengarkan siapa pun (hanya dicek durasi + stream ada).
- Inter font tidak dijamin ada di Chrome Colab — fallback DejaVu Sans
  yang kepakai, dan untuk tes ini cukup.
