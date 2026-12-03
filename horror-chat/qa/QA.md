# PC 7 — Board A Engine QA (stills, lokal SwiftShader)

Komposisi `Pc7` (1800f = 60 dtk @30fps, 1080×1920). Engine: `~/workspace/remotion/src/videos/pc7/`.
Stills: `~/workspace/horror-chat/qa/pc7-still-*.jpg` (v1), `pc7-v2-*.jpg` (v2, setelah fix 1–7),
`pc7-v3-*.jpg` (v3, setelah fix 8–10). Render: `scripts/pc7-stills.mjs`, scale 0.5.
v4 = shot 1 saja (f75, f120); v5/v6 = shot 7 saja (f1080).

## tsc
`npx tsc --noEmit`: 0 error di folder pc7 (dicek tiap ronde). 2 error pre-existing di
`src/videos/bridge/cast.ts` (`fxBlob`, `LIGHTS` unused) — bukan file pc7, tidak disentuh.

## VO (sudah di-wire ke komposisi)
4 klip di `public/audio/pc7/` (kopi render dari `~/workspace/horror-chat/voice/`).
Mapping dibuktikan transkrip faster-whisper tiny (id), bukan tebakan:
- bimo-01 (4,08 dtk) "jam tiga pagi, warnet lantai dua sepi." — f15 (beat 1, narasi hook)
- bimo-02 (2,96 dtk) "udah jarang. lu siapa sih?" — f486 (beat 4)
- bimo-03 (2,60 dtk) "cuma satu orang yang tau itu." — f765 (beat 6)
- bimo-04 (3,94 dtk) "boleh. pulang ya, Dik." — f1185 (beat 8)
Audio belum pernah didengar telinga manusia — cek dengar saat QC render penuh.

## Fix list

### v1 → v2 (fatal, semua diperbaiki + terverifikasi di v2)
1. Framing terlalu ketat di mana-mana (kepala kartun ~0,5 m; jarak kamera dihitung buat kepala 0,2 m):
   S4 MS → kamera ~2,9 m; S5 CU → ~2,2 m; S6 kursi → ~2,9 m + monitor masuk frame;
   S7 keyboard → ~2,1 m. V2: f510 MS proper, f668 CU shock proper, f870 kursi + monitor.
2. Shot 2 cuma 1 gelas (frame ~0,8 m di kedalaman counter; gelas berjarak 1,0 m):
   kamera mundur ke dinding depan, fov 45. V2: dua gelas kelihatan (gelas 2 masih setengah terpotong — fix 9).
3. Uap melayang lepas dari gelas (f225 v1: garis putih di dinding). Kartu uap turun ke bibir
   gelas (y +0,15), diperkecil (0,16×0,14). V2: uap nempel di atas gelas. PASS.
4. Kartu tangan ketutup slab keyboard (y 1,06 < atas slab 1,07). Naik ke 1,09 (+0,05 beat 8).
   V2: tangan kelihatan di keyboard. PASS (tapi lihat fix 10).
5. Gelas kedua masih ada disc kopi — payoff "KOSONG" gagal. Disc cuma dibangun buat CUP1.
   V2 f1650: interior putih, tanpa uap — KOSONG kebaca. PASS.
6. Layar terlalu redup (f360 v1: hijau gelap, tidak kebaca NYALA). Background chat
   #0a0f0c → #14231b, warna emissive (1,6/1,9/1,7) → (2,2/2,6/2,3). V2: hijau terang, glow. PASS.
7. Beat 1 layar masih mati (nyala baru f300) padahal STORY.md beat 1: "1 layar nyala".
   Layar flicker-on f60–78 (t=2,0–2,6), KICK pindah t=10,0 → t=2,0. V2 f120: layar nyala + "dika_07". PASS.

### v2 → v3 (kecil, targeted)
8. Shot 1: PC 7 masih terpotong di tepi kanan (f120 v2) + lantai dominan bawah.
   Kamera turun (y 2,3→1,9), look naik (1,3→1,4), S1b geser kanan (look x 2,0→2,4).
9. Shot 2: gelas kedua setengah terpotong di tepi kanan (f225 v2). Look x 0,4→0,55, fov 45→48.
10. Shot 7: badan Bimo nutupin tangan kiri + wajahnya terpotong di tepi frame (f1080 v2).
    Kamera geser kanan (pos x 0,4→0,9, look x -0,8→-0,5) supaya keyboard + dua tangan di tengah.
11. S3/S8: look y 1,2→1,1, kurangi pita dinding kosong di atas monitor.

### v3 → v4 (shot 1)
12. S1b geser kanan bikin JAM terpotong di tepi kiri (f120 v3). Look x → 1,85 (tengah antara
    jam 0,4 dan PC 7 3,3), fov 54/52. V4 f120: jam 03:00 penuh + layar PC 7 nyala penuh. PASS.

### v3 → v5 → v6 (shot 7)
13. Wajah Bimo masih terpotong di tepi kiri (f1080 v3) — lalu v5 (kamera dari atas) lebih parah:
    kepala 0,5 m dari jarak 1,5 m itu raksasa; hitungan sudut sebagai titik itu salah.
    Fix bersih: Bimo disembunyikan di beat 7 (beat 6 juga tanpa Bimo — tidak ada masalah
    kontinuitas) + framing v3 dikembalikan. V6 f1080: keyboard + DUA tangan, tanpa wajah. PASS.

### Minor, tidak blokir GO
- Gagang gelas masih kebaca seperti balok putih kecil di samping gelas (f1650 v2) — bentuknya
  kotak; tidak merusak payoff (gelas tetap kebaca kosong).
- Pita dinding kosong di atas monitor (S3/S8) masih ~50% frame — rhyme shot 3/8, layar tetap subjek.
- f675 v1 mata ketutup blink (deterministik, 4 frame) — still QA pakai f668 (mata kebuka).

## Hasil baca stills FINAL (per beat, setelah semua fix)
| frame | beat | still final | hasil |
|---|---|---|---|
| 75 | 1 wide | v4 | PASS (jam 03:00 penuh; layar masih flicker-dim di f75 — by design) |
| 120 | 1 wide | v4 | PASS — jam 03:00 + layar PC 7 nyala penuh, "dika_07" kebaca |
| 225 | 2 gelas | v3 | PASS — dua gelas penuh + uap nempel di gelas |
| 360 | 3 layar CU | v3 | PASS — hijau terang, header + typing dots tajam |
| 510 | 4 MS Bimo | v2 | PASS — nervous + sweat drop nempel di kepala |
| 668 | 5 CU shock | v2 | PASS — mata lebar, mulut O, intens |
| 870 | 6 kursi kosong | v2 | PASS — kursi kosong + layar chat kebaca di belakangnya (money shot) |
| 1080 | 7 tangan | v6 | PASS — keyboard + dua tangan beku, tanpa wajah nyelonong |
| 1290 | 8 logout | v3 | PASS — layar gelap pasca-logout |
| 1650 | 9 gelas kosong | v2 | PASS — interior putih, tanpa uap |

Tidak ada black flash, clipping, atau karakter beku di stills manapun.
Audio: belum didengar (VO + tidak ada SFX/musik di komposisi ini — SFX/musik bukan scope engine).

## Final render QA (video jadi, 4 Des ~20:00 WIB)

### Render — 4 lane Colab T4 (akun 1–4, 450f/lane)
- Sesi pc71–pc74, Tesla T4 15360 MiB, driver 580.82.07, Chrome 158.0.8127.107.
- **Insiden + fix (penting buat render berikut):** speedtest awal rc=1 di 4 lane —
  `THREE.WebGLRenderer: Error creating WebGL context` di frame 0. Penyebab:
  Remotion pakai headless-shell bawaan yang tidak bisa bikin konteks WebGL di
  Colab. Fix terbukti (fix1, lane 1): `--browser-executable=/usr/bin/google-chrome
  --gl=vulkan` → rc=0, 30f/22,4 dtk (0,75 dtk/f incl. bundling). Juga pin
  `@remotion/compositor-linux-x64-gnu@4.0.535` (setup tanpa pin instal 4.0.548,
  mismatch warning vs 4.0.535 lainnya). Kecepatan render riil ~0,27 dtk/f
  (L1 218/450 dalam ~60 dtk); tiap chunk selesai ~3 menit.
- Chunks `--muted` (video-only; VO di-mux lokal setelahnya):
  L1 450f/15,0 dtk/7.282.467 B, L2 450f/5.892.414 B, L3 450f/4.915.459 B,
  L4 450f/3.749.216 B — semua VERIFY PASS (1080×1920, 30fps, 0 audio).
- Concat: `pc7-video-only.mp4` = 1800f, 60,000 dtk, h264 1080×1920 30fps.
- VO mux (adelay f15=0,5 dtk, f486=16,2 dtk, f765=25,5 dtk, f1185=39,5 dtk;
  amix + apad 60 dtk, AAC 48kHz mono 192k):
  `~/workspace/colab-render-test/pc7-final.mp4` — 22.145.483 B,
  md5 `92d4ef7a3858ed82003a9640fa5151aa`, video 1800f/60,000 dtk,
  audio AAC 60,000 dtk (2813 frame), faststart.
- TikTok: `pc7-final_TIKTOK_HD_60FPS.mp4` — 44.347.120 B (43 MB, <72 MB),
  md5 `52e69f2b9b6c8dab804c8014071ef1f2`, h264 High L4.2, 1080×1920,
  60fps CFR 3600f/60,000 dtk, AAC 48kHz stereo, bt709, moov di 4KB pertama
  (faststart TRUE), video 5,86 Mbps. Durasi format 60,010 dtk (10 ms priming AAC).
- Audio: stream ADA + durasi cocok — **belum pernah didengar telinga manusia**
  (cek-dengar outstanding buat Avres).

### Frame QA — dibaca sendiri dari video jadi (9 frame)
| frame | beat | hasil |
|---|---|---|
| 75 | 1 wide | PASS (catatan diterima: jam 03:00 penuh; layar PC 7 selipan di tepi kanan, flicker-dim by design f60–78; langit-langit gelap besar di atas) |
| 225 | 2 gelas | PASS — dua gelas + uap nempel di gelas. Minor baru: gelas kiri terpotong ~50% di tepi kiri |
| 360 | 3 layar CU | PASS — hijau terang, "dika_07" + online + typing dots tajam |
| 510 | 4 MS Bimo | PASS — nervous, mulut zigzag, sweat drop nempel di kepala |
| 668 | 5 CU shock | PASS — mata lebar kebuka (bukan blink), mulut O, intens |
| 870 | 6 kursi kosong | PASS (money shot) — kursi kosong + layar chat "masih main game itu?" / "lu yang tiap malem nyeduhin kopi dua gelas, kan?" + typing dots, semua kebaca |
| 1080 | 7 tangan | PASS — keyboard + DUA tangan beku, tanpa wajah nyelonong |
| 1290 | 8 logout | PASS — layar gelap pasca-logout, benar-benar mati |
| 1650 | 9 gelas kosong | PASS (payoff) — interior putih, tanpa uap, KOSONG kebaca. Gagang kotak (minor, sudah dicatat) |

**Verdict frame QA: GO — 9/9 PASS.** Tidak ada black flash, clipping, atau
karakter beku di frame manapun. Frame: `~/workspace/colab-render-test/pc7/qa-frames/pc7-final-f*.png`.
