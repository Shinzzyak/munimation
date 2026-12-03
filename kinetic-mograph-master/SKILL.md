---
name: kinetic-mograph-master
description: All-in-one master playbook & engine V7 untuk membedah video referensi secara kuantitatif, merancang video motion graphics domain-first 100% orisinal (anti-AI-slop, anti-jedag-jedug, anti-reskin), fisika Additive Keyframe Overlapping (Null-layer estafet) + 4 kurva kamera AE (snapOut/whip/zolly/float), Full-Canvas UI Storytelling, hukum Sound & Readability (One-Timeline, 3-layer audio, 2 real silences, J/L-cut, -14 LUFS, readcheck hold), 2 sub-skill modular (Sub-Skill A: 3D OLED Code & Lyric Typography; Sub-Skill B: Hand-Drawn 2D Boiling-Ink & 2D-in-3D Diorama Cartoon Short), Anti-Regression QA Guardrails, serta ekspor TikTok HD 60fps anti-burik. Gunakan SETIAP KALI membuat, membedah, mengaudit, atau memperbaiki video mograph, kinetic typography, UI mograph, lyric video, promo produk, kartun pendek 2D/diorama, atau animasi kamera.
---
# Kinetic Mograph Master Skill V7 (All-in-One Studio Engine)

Satu skill utuh yang menyatukan seluruh standar produksi motion graphics, kinetic typography, 3D OLED coding lyric, dan kartun pendek 2D/3D Diorama:

1. **Core Kinetic Mograph & Physics**: bedah referensi 2 fps & 6 fps, Additive Keyframe Overlapping (`evalCamChain`, overlap 65%-84%), 4 kurva kamera AE (`snapOut`, `whip`, `zolly`, `float`), dan 5 Hukum Kuantitatif Anti-AI-Slop (`Edge Density 3.4%-5.5%`, saturasi `< 20%`, *Polarity Flip*, antisipasi `-2` sampai `-3` frame).
2. **Sound & Readability Laws (`lemo-opuscar`)**: One-Timeline penggerak gambar+suara, 3 layer audio (ambience + material-matched procedural foley + skor orisinal) dengan **2 momen hening**, J/L-cut, master `-14 LUFS`, rumus *readcheck* `(huruf / 15 + 1.5)` detik, serta aturan *animate-on-twos* 12fps khusus karakter sementara kamera & cahaya tetap mulus penuh.
3. **Sub-Skill A (Modular): 3D OLED Code & Lyric Typography** (`references/subskill-vscode-oled-lyric.md`) - bisa dipakai sebagai **animasi selingan 15%-30%** di video umum atau **mode penuh** untuk video lirik/coding 3D OLED.
4. **Sub-Skill B (Modular): Cartoon Story Short 2D & 2D-in-3D Diorama** (`references/subskill-cartoon-2d-acting-boil.md` & `references/subskill-cartoon-3d-diorama.md`) - bisa dipakai untuk video cerita kartun pendek, maskot bergerak, atau selingan karakter hand-drawn.

> **Bundled Files**:
> - `references/creative-direction-and-optics-v2.md` - 5 Hukum Kuantitatif Anti-AI-Slop, Anti-Jedag-Jedug, 4 Kurva AE, hukum Sound/Readability, Anti-Regression Guardrails, dan resep TikTok HD.
> - `references/subskill-vscode-oled-lyric.md` - **Sub-Skill A**: 3D OLED Code & Lyric Typography (geometri 1800R, f/1.4 DOF, Tiffen Pro-Mist, verbatim TS lyric syntax, Micro-UI craft, Terminal Dive).
> - `references/subskill-cartoon-2d-acting-boil.md` - **Sub-Skill B1**: Hand-Drawn 2D Cartoon (Canvas 2D `window.renderAt(t)` @ 24fps, boiling ink deterministik 12fps per elemen, `emotions()` squint-swap, `jumpArc()`, eyes-first, audio prosedural 3-layer).
> - `references/subskill-cartoon-3d-diorama.md` - **Sub-Skill B2**: 2D-in-3D Diorama / Painted World (karakter kartu 2D di dunia Three.js, urutan post-processing ink -> Bokeh DOF -> bloom -> NEUTRAL tone map -> grade).
> - `references/claude-thought-playbook.md` - Playbook bedah referensi 2 fps/6 fps & arsitektur Remotion.
> - `references/keyframe-overlapping-physics.md` - Bedah fisika Additive Keyframe Overlapping (`Project 21/22/23.xml`).
> - `references/remotion-pitfalls-and-pipeline.md` - Pipeline render + audio muxing, perbaikan `Trans` anti black-flash, dan QA anti-curang.
> - `references/mograph-kit-tsx.md` - Library TypeScript/Remotion siap pakai (`EZ`, `add`, `evalCamChain`, `useF`, `measureTextWidth`, `Row`, `Tile`, `Trans` dengan guard `overlap=0`, `LiveWaveform`).
> - `references/tiktok-hd-prep-mjs.md` - Konverter lokal TikTok HD 60fps Anti-Burik (`tmix` 2:1, `unsharp`, H.264 High L4.2, `aq-mode=3`, Rec.709, FastStart, `< 72 MB`).
> - `scripts/qa_and_audio_tools.py` - Tool Python untuk contact sheet 2 fps/6 fps, ekstraksi audio RMS 30 fps JSON, serta metrik `near_static %` & `mean_jerk` (full + center-crop).

---

## 1. Aturan Routing Modular (Anti Auto-Hijack)

- **Video Promo / SOP / Explainer Umum**: bangun 100% identitas visual *domain-first*. Pertimbangkan secara proaktif apakah cocok menyisipkan **1-2 beat selingan** dari Sub-Skill A (3D OLED Code/Terminal/Live-Replace) atau Sub-Skill B (maskot/karakter 2D singkat) tanpa menelan gaya utama.
- **Video Lirik / Coding Typography**: aktifkan penuh **Sub-Skill A** (`references/subskill-vscode-oled-lyric.md`).
- **Video Kartun Pendek / Storytime Karakter / Maskot**: aktifkan penuh **Sub-Skill B** (`references/subskill-cartoon-2d-acting-boil.md` untuk 2D hand-drawn boiling ink, atau `references/subskill-cartoon-3d-diorama.md` untuk 2D-in-3D Diorama).

---

## 2. Prinsip Inti & Hukum Anti-AI-Slop

1. **Dilarang Reskin Layout Referensi & Dilarang Menyalin Karakter Contoh.** Referensi hanya untuk fisika gerak, kepadatan, dan ritme.
2. **Hukum 95% Ruang Kosong (`Edge Density <= 5.5%`) & Saturasi `< 20%`** untuk mograph/UI umum; 1 fokus utama per frame.
3. **Anti-Jedag-Jedug & 4 Kurva Kamera AE.** `beat` zoom coupling `0.000-0.008` saat *hold*; energi gerak ada di `snapOut`, `whip`, `zolly`, `float`, serta overlap kamera `evalCamChain` 65%-84%.
4. **Hukum Sound & Readability.** Tahan teks minimal `(huruf / 15 + 1.5)` detik; audio 3 layer + **2 momen hening** + J/L-cut + `-14 LUFS`; di animasi 2D *on twos* (12fps), **kamera dan cahaya tetap mulus penuh** (24/30/60fps).
5. **Nol Karakter/Layar Beku.** Setiap *hold* tetap punya napas/idle atau *creeping push-in* `0.15-0.35%/frame`, dan akselerasi visual mulai `-2` sampai `-3` frame sebelum ketukan audio.

---

## 3. Alur Kerja Wajib (End-to-End Pipeline)

1. **Fase A - Bedah & Rencana**: Inspeksi referensi/audio (`ffprobe`, `qa_and_audio_tools.py audio`), tentukan mode utama + sub-skill (jika relevan), tulis storyboard/cue map satu timeline.
2. **Fase B - Produksi Engine**: Bangun komponen reusable di Remotion (`mograph_kit.tsx`), WebGL2 3D OLED (Sub-Skill A), atau Canvas 2D `window.renderAt(t)` / Three.js (Sub-Skill B) dengan semua fungsi deterministik.
3. **Fase C - Audio & Ekspor TikTok HD Anti-Burik**: Mux audio asli atau sintesis 3-layer `-14 LUFS` (`loudnorm=I=-14:TP=-1.5:LRA=11`), ekspor `1080x1920` H.264 High L4.2, `aq-mode=3:aq-strength=1.1`, `bt709`, AAC 48kHz 256kbps, `-movflags +faststart`, `< 72 MB` (`references/tiktok-hd-prep-mjs.md`).
4. **Fase D - QA Wajib**: Jalankan `qa_and_audio_tools.py sheet` (2 fps) + `metrics --fps 10 --center 0.5` (`CENTER near_static <= 6.0%`), inspeksi visual contact sheet (0 black flash, 0 clipping, 0 karakter beku, frame penutup tajam) sebelum menyerahkan hasil.
