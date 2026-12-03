# Creative Direction, Quantitative Anti-AI-Slop & Studio Playbook (V4)

Rangkuman standar produksi dari bedah ulang kuantitatif 6 video referensi komersial serta riset repo studio GitHub (`lemo-opuscar`, `claude-animated-shorts`, `helios/cartoon-short`, `claude-remotion-skill`, `video-shotcraft`).

---

## 1. Lima Hukum Kuantitatif Anti-AI-Slop (Hasil Ukur 6 Video Referensi)

1. **Hukum 95% Ruang Kosong (`Edge Density` target `3.4% - 5.5%`)**:
   - Semua video referensi kelas studio menjaga >94% layar tetap bersih. Setiap frame hanya memiliki **1 fokus utama** (1 judul, atau 1 interaksi UI, atau 1 chart). Menumpuk header + badge + grid + 5 kartu + footer secara bersamaan langsung menghasilkan kesan "AI slop".
2. **Disiplin Saturasi Rendah (`5.7% - 20%` rata-rata HSV)**:
   - Jaga 85-90% piksel tetap netral (marble/paper/ivory/obsidian/vault). Belanjakan saturasi tinggi hanya pada **1 warna aksen bedah** per scene.
3. **Reset Mata via Polaritas Terang <-> Gelap**:
   - Video produk & UI membalik latar terang <-> gelap secara terencana (2-4 kali untuk alur produk; lebih cepat untuk showreel) untuk menyegarkan perhatian mata tanpa goyangan kamera berlebihan.
   - Jika video bertahan di 1 polaritas warna (0 flip), maka kamera wajib terus bergerak halus tanpa jeda.
4. **Empat Kelas Tempo (*Pacing Archetypes*)**:
   - **1.4 - 1.6 dtk/momen**: hook cepat, showreel, lirik padat.
   - **3.0 dtk/scene**: *sweet spot* promo produk (1 kalimat + 1 *physical bridge*).
   - **6.0 dtk/dunia UI**: *UI storytelling* yang taktil (Full-Canvas UI).
   - **0 cut / single-take**: 1 bidang kontinu dengan *pull-back breather* 15-20 frame di akhir frasa.
5. **Antisipasi Audio `-2` sampai `-3` Frame (`-100 ms`)**:
   - Mulai akselerasi visual 2-3 frame SEBELUM ketukan musik jatuh agar puncak kecepatan / benturan mendarat tepat pada beat.

---

## 2. Prinsip Studio dari Riset GitHub (`lemo-opuscar`, `cartoon-short`, `claude-animated-shorts`)

- **Domain-First Originality (Dilarang Reskin Layout Referensi)**:
  - Referensi hanya dipakai untuk mengukur *look*, fisika gerak, kepadatan, dan ritme - **bukan** untuk meniru urutan layout atau palet warnanya. Bangun identitas warna, metafora, dan prop 100% dari dunia asli produknya.
- **Style-Frame First (`lemo-opuscar`)**:
  - Untuk gaya visual baru, render dan inspeksi 1 style frame (`npx remotion still`) sebelum merender penuh 1000 frame.
- **Every Shot Has an Event & Arcs (`helios/cartoon-short`)**:
  - Setiap shot wajib punya perubahan nyata dari frame pertama ke terakhir. Prop masuk dan keluar lewat lengkungan (*arcs*), bukan pop kaku.
  - Untuk animasi hand-drawn 2D (*boiling linework*): gunakan 24 fps dengan boil 12 fps (hold 2 frame) dan RNG seed deterministik per elemen agar garis tidak jitter acak.
- **Full-Canvas UI, Safe Tilt & Transisi Fisik**:
  - Gunakan UI penuh satu layar (bukan bezel HP sempit), tilt 3D aman `<= 8 derajat`, dan transisi fisik (*Object Anchor Match-Cut*, *Directional Whip-Blur*, *Diagonal Blade Slash*, *Staircase Wipe*, *Portal Zoom-Through*).

---

## 3. Anti-Regression QA Guardrails & Pipeline Remotion

- **Gerbang Lolos QA (@ 10 fps)**:
  - `CENTER (50%x50%) near_static <= 6.0%` (jika > 6%, berarti terlalu statis ala slide -> revisi!).
  - `mean_jerk` ideal `1.2 - 5.5` untuk ritme tenang-dinamis (hindari hard cut tak terencana).
  - Frame penutup (outro CTA) wajib tetap tajam sampai frame terakhir (beri `dur` lebih panjang pada `Trans` scene penutup agar tidak kena blur `outP`).
- **Remotion Asli di Linux/Sandbox**:
  - Gunakan `npx remotion browser ensure` agar Remotion memakai `chrome-headless-shell` bawaan (menghindari `ERR_BLOCKED_BY_ADMINISTRATOR` pada `/usr/bin/chromium` sistem).
  - Render H.264 tanpa `<Audio>` dengan `--concurrency=2`, lalu mux audio asli via `ffmpeg -c:v copy -c:a aac -b:a 192k -shortest`.
  - Jika sandbox offline (tanpa `npm install`), fallback ke engine lokal Python (`PyCairo` + `OpenCV` + `ffmpeg`).
