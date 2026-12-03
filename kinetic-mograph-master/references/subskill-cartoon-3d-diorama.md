# 2D-in-3D Diorama & Painted World Look Bible

Panduan teknis untuk Mode 2 (`cartoon-story-short`): karakter kartu 2D di dalam dunia 3D Three.js + Remotion (diadaptasi dari `cartoon-3d-short` dan `lemo-opuscar`).

## 1. Visual Modes

- **Painted World**: dunia 3D bertekstur cat Canvas2D + garis tinta dunia `#0b0a0c` (~3-5 px di 1080p) pada siluet, lompatan kedalaman, dan lipatan >35 derajat. Kartu karakter 2D ditaruh di layer `NOINK` karena sudah membawa tinta plum `#241726` sendiri.
- **Diorama House Style**: kartu potongan kertas (margin putih tipis, tepi potong, bayangan jatuh nyata) di dalam maket 3D hangat dengan macro DOF dan sudut kamera agak dari atas.

## 2. Post-Processing Order (Wajib Berurutan)

Jangan gabungkan pass tinta di dalam pass DOF (tinta akan terhapus blur). Gunakan urutan ketat:

1. **Ink Outline Pass** (khusus objek dunia 3D, kecualikan layer `NOINK`).
2. **Thin-Lens Bokeh DOF** (fokus ketat di mata karakter baris depan; `cInf` 10-16 px untuk CU/MS, 0 px untuk wide/aerial).
3. **HDR Bloom** (hanya untuk emissive terang, threshold `1.0`).
4. **NEUTRAL Tone Map -> Color Grade** (MSAA 4; matikan film grain berat saat ekspor 2K agar ukuran file tidak membengkak dan tidak hancur dikompresi).

## 3. Character & Camera Rules

- **Proporsi**: tinggi dewasa ~3.5 head-height, lengan/kaki stik tipis dengan telapak titik tinta, tanpa blush berlebih, *walk bob* 3-7% dengan kaki menapak mantap (*planted feet*).
- **Kamera**: *hard cut* pada perpindahan besar; selebihnya *smootherstep glide* 18-40 frame; setiap *hold* punya *creeping push-in* 0.15-0.35%/frame (0.6%/frame di kata bertekanan); roll aman 4-5 derajat; *impact shake* membalik tanda tiap frame dan meluruh dalam 7 frame.
- **Safe Zone Shorts**: jaga karakter utama di dalam batas aman (atas 8%, kanan 16%, bawah 25%, kiri 4%).

## 4. Readability Traps Checklist

- Cek *sight-line culling* agar kamera tidak pernah masuk ke dalam dinding atau tertutup prop dekat (<2 m dari lensa).
- Beri material *unlit* pada papan/tanda agar tidak berubah abu-abu gelap saat terkena cahaya samping.
- Jangan taruh pagar/railing setinggi dada yang memotong tubuh karakter; naikkan lensa agar garis pagar memotong area kaki.
- Semua parameter post-processing berbasis piksel wajib diskalakan terhadap `outputHeight / 1920`.
