# Studi Motion — 4 Video Referensi (Kinetic Typography + Mograph)

**Tanggal:** 30 Nov 2026
**Metode:** skill `kinetic-mograph-master` (Lapis 1: contact sheet 2 fps; Lapis 2: strip 6 fps di jendela transisi; metrik `qa_and_audio_tools.py metrics --fps 10 --center 0.5`; audio: RMS per detik + faster-whisper tiny rute raw-numpy).
**Kerja di:** `~/workspace/research/xauusd-motion-study/` — subdir `v1/`, `v2/`, `v3/`, `v4/` berisi `sheet2fps.png`, `f_*.png` (1 fps), `w*-6fps.png` (strip 6 fps per jendela), `audio.wav`, `transcript.json`, `pal/p*.png` (sampel palet).

## 0. Koreksi identifikasi (penting)

Brief awal menyebut keempatnya "trading/XAUUSD promo". **Yang benar: hanya V4 yang XAUUSD.** Tiga lainnya beda produk — tapi justru itu yang bikin studi ini berharga: ketiganya memakai perangkat motion yang SAMA dengan V4, jadi aturannya lintas-genre.

| Video | Identitas dari frame | Format | Durasi |
|---|---|---|---|
| V1 | Iklan coding-AI "Clawd" (maskot piksel merah, scene meja 3D, EN) | 1024×576, 24 fps | 27,59 dtk (662 f) |
| V2 | Iklan Google Gemini "AI Mode" (ID: "Apa itu Gemini AI?", "Hai Deka") | 1024×576, 30 fps | 27,80 dtk (834 f) |
| V3 | Lyric video anime (pink/putih, lirik EN, karakter anime + Mona Lisa) | 576×720, 30 fps | 16,97 dtk (509 f) |
| V4 | Promo XAUUSD "PRO STRATEGY V6.1" (hook stop-loss, 4 masalah, all-in-one, hard-gate, timeframe M5/M15/H4) | 720×1280, 30 fps | 33,34 dtk (1000 f) |

**Audio: keempat video TIDAK punya VO/narasi.** faster-whisper tiny hanya mengembalikan halusinasi lirik lagu / segmen sampah di semua video (V1: "Kau mencoba" berulang; V2: 1 segmen; V4: 2 segmen). V1 dan V3 punya lagu bervokal (lirik = teks di layar pada V3); V2 dan V4 musik instrumental. Semua angka ritme di bawah diukur dari teks di layar dan RMS, bukan dari VO.

## 1. Metrik gerak (semua `--fps 10`, jadi bisa dibandingkan)

| Video | Full mean_diff | Full near_static | Full mean_jerk | Center mean_diff | Center near_static | Center mean_jerk |
|---|---|---|---|---|---|---|
| V1 | 7,234 | 3,64% | 5,549 | 11,544 | 4,36% | 10,448 |
| V2 | 7,769 | 5,78% | 6,102 | 13,219 | 9,39% | 10,849 |
| V3 | 8,504 | 0,59% | 6,966 | 15,541 | 0,59% | 13,682 |
| V4 | 7,046 | 0,00% | 7,432 | 9,067 | 0,00% | 11,808 |

Pembacaan:

- **V4 paling "hidup" (near_static 0,00% di full DAN center)** — tidak ada satu pun jendela 0,1 dtk yang diam. Penyebabnya: garis waveform zigzag emas di bawah layar yang bergerak terus + push-in pelan yang tidak pernah berhenti + teks yang selalu berganti tiap ~0,3 dtk.
- **V3 punya center mean_diff tertinggi (15,541)** — kata raksasa yang menghantam layar (slam) memberi selisih piksel terbesar di area tengah. near_static 0,59%: hampir tidak ada diam.
- **V2 paling banyak diam (center near_static 9,39%)** — penyebabnya satu: jeda loading "Memuat Nano Banana 2." (~1,5 dtk, hanya titik-titik "..." yang bergerak) pada t≈14,5–16 dtk. Satu hold statis itu saja yang mengangkat angka.
- **V1 di tengah (4,36% center)** — hold pada kartu teks + akhir scene.
- **Pembanding jujur:** tes kit mograph kita (`mograph-test.mp4`, metrik sama `--fps 10`) mencatat near_static **14,29% full / 16,81% center** — jauh lebih statis daripada keempat referensi ini (0,00–9,39%). Target realistis untuk build berikutnya: **center near_static < 5%**.

## 2. V1 — Clawd (coding-AI, 24 fps)

**Ringkasan:** Promo 27,6 dtk dengan struktur hook–masalah–solusi–bukti–penutup. Dua dunia visual yang bergantian: scene meja 3D (hangat, krem) dan kartu tipografi (gelap/terang). Perangkat khasnya: strikethrough merah, ketik di pill, karakter maskot yang jatuh dari atas, dan counter odometer 91→0.

| # | Scene | Waktu | Frame (24 fps) | Gerak utama |
|---|---|---|---|---|
| S1 | Meja 3D (monitor + maskot + mug) | 0–2,5 dtk | 0–60 | Push-in pelan (tepi kiri area gelap bergeser ~80 px/dtk, ≈7%/dtk — batas atas, tercemar kartu error yang muncul di monitor); pill ketik "why is everything broken?" ~14 karakter/dtk |
| S2 | Kartu gelap "it's just overwhelming." | 2,5–4,5 dtk | 60–108 | Slide masuk dari kanan ~8 f; "it's just" fade ~5 f; "overwhelming." blur-slide kiri→kanan ~12 f; teks outline berulang di belakang |
| S3 | Kartu error melayang (47 tabs, TypeError, 404, Merge conflict) | 4,5–7,0 dtk | 108–168 | Kartu drift pelan ~15–30 px/dtk + bob halus; ticker bawah "47 tabs. 91 errors. 0 progress." statis |
| S4 | Ketik "What if I told you" → "Coding shouldn't feel overwhelming." + coret | 7,0–11,3 dtk | 168–271 | Ketik ~12 karakter/dtk + kursor merah; whip-slide ke "Coding" ~12 f (blur, masuk dari kanan); "shouldn't feel" fade ~7 f; "overwhelming." slide-in ~12 f; garis coret digambar kiri→kanan ~8 f; hold ~12 f |
| S5 | Wipe bar merah → "Meet" + maskot jatuh | 11,3–14,0 dtk | 271–336 | Bar merah wipe dari kiri ~12 f; mask lingkaran (glow putih) ~8 f; garis burst radial ~8 f; maskot jatuh dari atas ~8 f dengan motion blur vertikal + squash saat mendarat; label "Clawd" fade ~7 f |
| S6 | Marquee "ship it • fix it • ..." + pill prompt | 14,0–17,5 dtk | 336–420 | Marquee scroll kiri ~150–250 px/dtk (estimasi sheet); pill prompt statis di tengah |
| S7 | Kembali ke meja 3D, checklist + "All tests passed" | 17,5–21,5 dtk | 420–516 | Kamera kembali ke meja (slide); centang checklist muncul; badge hijau pop (scale ~0,8→1, ~7 f); lingkaran hijau zoom membesar ~12 f sebagai jembatan ke counter |
| S8 | Counter 91→0 errors | 22,0–23,7 dtk | 528–569 | Odometer roll-down 91→0 dalam ~20 f (0,83 dtk), ease-out (lompatan 91→86→57→22→11→0, digit roll vertikal + blur); "fixed by Clawd" fade-in ~7 f; hold ~17 f; slide keluar ~7 f |
| S9 | Finale "Just ship it." + logo | 23,7–27,6 dtk | 569–662 | Gelombang per huruf (amplitudo ~5 px, periode ~12 f); zoom-through teks membesar ~12 f; lockup logo (maskot + "Clawd" + pill "out now"); fade ke hitam ~12 f |

**Tipografi:** sans-serif geometric bold, hitam di krem / putih di gelap; kata kunci merah-terracotta; ukuran headline ~90–150 px di frame 1024 lebar (≈9–15% lebar frame). Satu kata kunci per scene, tidak pernah dua headline berebut.

**Palet (terukur):** krem `#f3ede4`, near-white `#fdfdfd`, terracotta `#cc5941` (≈`#c05040`), near-black `#0c0a08`, hijau mint `#80c090` (dot counter / centang).

**Audio:** lagu bervokal (ID) sebagai bed, RMS datar 0,12–0,19 sepanjang video — tidak ada drop/mati. SFX transisi tidak bisa dipastikan (tidak ada lonjakan RMS yang khas; tidak ada yang mendengarkan audio).

## 3. V2 — Gemini AI Mode (30 fps)

**Ringkasan:** Iklan 27,8 dtk yang seluruhnya adalah demo UI: titik-titik Google berkumpul jadi logo G, lalu G bermetamorfosis jadi search bar, lalu chat, lalu loading, lalu kartu meme, lalu foto. Geraknya paling "UI": morph, ketik, pop, dan satu jeda loading yang sengaja lambat.

| # | Scene | Waktu | Frame (30 fps) | Gerak utama |
|---|---|---|---|---|
| S1 | 4 titik Google → logo G | 0–2,8 dtk | 0–84 | Titik orbit/drift dan konvergen ke garis horizontal ~45 f; morph jadi G (draw-on) ~39 f; latar putih→gelap ~15 f |
| S2 | Search bar ketik "Apa itu Gemini AI?" + pill "AI Mode" | 2,8–5,5 dtk | 84–165 | Pill tumbuh dari logo G; ketik ~11 karakter/dtk; pill mengecil/settle ~15 f; border gradient pelangi ber-glow |
| S3 | Sapaan "Hai Deka / Where should we start?" + panel "Minta Gemini" | 5,5–9,0 dtk | 165–270 | Teks besar blur-slide masuk ~15 f (≈16 karakter/dtk, kata muncul utuh bukan per huruf); panel slide-in dari kanan + item menu stagger ~5 f |
| S4 | Prompt ketik kata-per-kata + loading + placeholder | 9,0–16,0 dtk | 270–480 | Prompt muncul 1 kata per ~5 f (≈6 kata/dtk); UI zoom-out ~15 f; "Memuat Nano Banana 2." + placeholder abu-abu diam ~45 f (beat paling lambat — sumber near_static 9,39%) |
| S5 | Kartu putih pop "Kerja Bang jangan ngalu" | 16,0–18,0 dtk | 480–540 | Spring pop scale ~0,8→1 + overshoot ~9 f; teks ketik di dalam kartu |
| S6 | Foto (papan Google) Ken Burns + bingkai seleksi | 18,0–23,0 dtk | 540–690 | Zoom-in pelan ~3–5%/dtk (estimasi sheet); border warna-warni digambar mengelilingi objek |
| S7 | Outro: titik-titik di putih | 23,0–27,8 dtk | 690–834 | Titik menyebar/drift pelan; fade akhir |

**Tipografi:** sans-serif netral (mirip Google Sans), putih di gelap / hitam di putih; headline besar ~60–80 px di frame 1024 lebar. Tidak ada kata kunci berwarna — warna hanya di titik/logo/border.

**Palet (terukur):** putih `#ffffff`, navy gelap `#060d19`, titik biru `#4e7fe3` / merah `#e83d32` / kuning `#fbba01` / hijau `#31a35a` (diukur dari frame t=1 dtk). Sparkle biru-muda Gemini tidak terukur presisi (gradien biru-putih, selisih kanal kecil).

**Audio:** musik instrumental; RMS 0,13–0,26 lalu melonjak ke 0,37–0,59 mulai ~16 dtk (seksi kartu/foto lebih keras — swell musik sejajar dengan pop kartu putih). Tidak ada VO.

## 4. V3 — Lyric video anime (30 fps)

**Ringkasan:** Lyric video 17 dtk, paling agresif dari keempatnya: kata raksasa menghantam layar, huruf-huruf scramble, gambar anime di-slice dan dirakit, flash grayscale↔warna, dan satu ekor yang hampir diam (kata "attention" yang meregang pelan). Latarnya grid + blob pink yang selalu melayang.

| # | Scene | Waktu | Frame (30 fps) | Gerak utama |
|---|---|---|---|---|
| S1 | "hypnoti…" slide-in | 0–1,5 dtk | 0–45 | Kata slide dari kiri, keluar lagi (batas ±0,5 dtk, dari sheet 2 fps) |
| S2 | "by the way" scramble + panah + "she" slam + "moves" | 1,5–4,5 dtk | 45–135 | Scramble huruf ~15 f ("by noti zed"→"by the way"); panah lengkung pink digambar ~15 f; "she" masuk sebagai ghost abu-abu raksasa dari kanan lalu snap ke pink dalam ~10–15 f (scale ~2,5×→1); "moves" slide-in ~9 f; kepala karakter + bar pink di mata ~9 f |
| S3 | "then she started dancin'" + karakter | 4,5–6,5 dtk | 135–195 | Gambar karakter slide-in; kata muncul stagger per kata |
| S4 | "nasty" scramble → "fancy" | 6,5–9,5 dtk | 195–285 | Huruf mulai tersebar/terotasi lalu snap ke posisi ~10 f; "fancy" slide menumpuk "nasty" (keduanya terlihat bersama ~15 f, bukan hard cut) |
| S5 | Mona Lisa: 3 slice dirakit + face-swap + "masterpiece" | 9,5–12,0 dtk | 285–360 | 3 potong gambar terbang dari arah berbeda dan snap menyatu ~10 f; wajah anime jatuh dari atas ke wajah Mona Lisa ~9 f; "masterpiece" slide-in bawah ~9 f |
| S6 | "what's your NATIONALITY" + karakter | 12,0–13,5 dtk | 360–405 | Teks besar slide-in; gambar karakter slide dari kanan |
| S7 | "i wonder if there's more of you" + flash warna | 13,5–15,0 dtk | 405–450 | Kata-per-kata ~6 kata/dtk; gambar wipe-in dari kanan; flash grayscale↔warna ~6 f per flash |
| S8 | "she's got my attention" meregang | 15,0–17,0 dtk | 450–509 | Kata "attention" pecah jadi "att / ent / ion" dan melebar pelan (~100 px dalam 1,5 dtk, melambat); beat paling statis di video |

**Tipografi:** sans-serif bold lowercase, pink dusty untuk kata utama, merah burgundy untuk kata kedua ("moves" — tidak diukur presisi); kata kunci raksasa ~200–300 px di frame 576 lebar (≈35–50% lebar frame — jauh lebih besar dari V1/V2/V4). Satu kata per momen, sinkron dengan lirik lagu.

**Palet (terukur):** near-white `#f9fef8`, pink dusty `#d090a0` (modal kata besar), abu-abu gambar `#9c9f9e`. Latar: grid garis pink tipis + blob pink lembut yang melayang pelan.

**Audio:** lagu bervokal EN (lirik = teks di layar); RMS datar 0,06–0,18. Ritme kata mengikuti lagu, ~2–4 kata/dtk, dengan slam di downbeat.

## 5. V4 — PRO STRATEGY V6.1 XAUUSD (30 fps)

**Ringkasan:** Promo vertikal 33,3 dtk, paling sistematis: hook chart → 4 kartu masalah (carousel) → kalimat pembalik + coret → search bar ketik → kartu judul → checklist 5 baris + chart tumbuh → seksi timeframe → kartu install. Ritme dark/cream bergantian tiap scene. Ini video yang paling banyak perangkatnya bisa dicuri mentah-mentah untuk kit.

| # | Scene | Waktu | Frame (30 fps) | Gerak utama |
|---|---|---|---|---|
| S1 | Hook: chart + "Trading XAUUSD masih sering kena SL?" | 0–4,5 dtk | 0–135 | 4 titik warna (t≈0–1 dtk) → kartu chart slide-in ~15 f; candle muncul 1 per ~22 f (5→7 candle); headline kata-per-kata tiap ~9–15 f (blur 8px→0 + naik ~8 px); candle merah besar tumbuh dari atas ~15 f + tag "STOP LOSS HIT" pop ~5 f + marker lingkaran di garis SL; waveform zigzag emas di bawah bergerak terus |
| S2 | Carousel 4 kartu masalah | 4,5–8,0 dtk | 135–240 | Transisi slide kiri ~15 f; strip kartu scroll kiri konstan ~260 px/dtk (frame 720 lebar), 1 kartu di tengah per ~33 f; kartu miring ±3° di tepi, lurus di tengah; baris bawah "4 masalah. 0 konfluensi." muncul kata-per-kata; "Indikator sendirian bikin boncos." fade ~15 f; wipe ke hitam ~6 f di ujung |
| S3 | "Bagaimana jika…" → "Trading Emas gak seharusnya bikin pusing." + coret-jadi-wipe | 8,0–12,5 dtk | 240–375 | Ketik ~20 karakter/dtk (estimasi sheet 2 fps); headline kata-per-kata blur-slide ~9 f/kata; garis coret merah digambar kiri→kanan ~10 f; garis MENEBAL jadi bar merah penuh ~5 f; panel hitam wipe masuk ~15 f |
| S4 | Search bar ketik + 5 chip | 12,5–16,0 dtk | 375–480 | Pill slide-in; ketik ~13 karakter/dtk (23 karakter dalam ~1,8 dtk); chip pop (scale 0,7→1, ~5 f) stagger ~5–10 f: SMC → Fibo OTE → Storyline H4 → Asia Sweep → Volume POC; border pill ber-glow oranye saat ketik selesai |
| S5 | Kartu judul "PRO STRATEGY V6.1" | 16,0–20,5 dtk | 480–615 | Transisi slide-kiri + crossfade ~30 f (transisi paling lambat di video); garis burst radial digambar ~9 f; teks outline "PRO STRATEGY" marquee di belakang, drift pelan ~10–20 px/dtk (estimasi sheet) |
| S6 | Checklist 5 baris + chart tumbuh + centang | 20,5–24,0 dtk | 615–720 | Slide masuk dari kanan ~9 f; baris muncul atas→bawah 1 baris per 5 f (slide kiri ~20 px + fade; badge PASS pop scale ~5 f di ujung kanan); candle chart tumbuh 1 per 5 f (scaleY 0→1 dari baseline), total ~8–9 candle dalam ~1,5 dtk; pill "A+ OB BUY (5/5)" pop; lingkaran centang hijau scale-in + pulse pelan |
| S7 | "PF ≥ 1.5" + 3 timeframe (M5/M15/H4) | ~24,3–28,5 dtk | ~730–855 | Tiba lewat slide (awal ±0,5 dtk, tidak tertangkap strip 6 fps); seksi hampir statis — hanya push-in pelan + waveform bawah yang bergerak |
| S8 | Kartu install + marquee | 28,5–33,3 dtk | 855–1000 | Marquee "PRO STRATEGY V6.1 • … • GRADE A+ • …" scroll kiri; kartu "2 Menit Install. Lengkap PDF Panduan 10 Bab." pop (scale 0,9→1 + fade ~9 f); hold sampai akhir |

**Tipografi:** sans-serif bold; headline ~40–55 px di frame 720 lebar; eyebrow caps kecil merah/emas; kata kunci emas; "SL?" merah. Hierarki ketat: eyebrow kecil → headline besar → sub kecil.

**Palet (terukur):** near-black `#16130e`, krem `#f6f2ea`, emas `#f0b030` (headline + badge), candle hijau `#10b080`, candle merah `#e04040`, biru `#2060e0` (chip H4).

**Audio:** musik instrumental; RMS 0,12–0,34 lalu melonjak ke ~0,52 mulai ~18 dtk (drop musik sejajar dengan kartu judul S5) dan bertahan sampai akhir. Tidak ada VO. Tidak ada jeda hening di beat tegang — musik jalan terus; ketegangan dibuat oleh visual (candle merah, coret), bukan oleh musik yang mati.

**Catatan batas:** angka/nama di layar (PF, Max DD, timeframe, "non-repaint", dsb) adalah klaim marketing video itu sendiri — dicatat di sini hanya sebagai label teks yang dianimasikan, BUKAN sebagai fakta yang diverifikasi.

## 6. Pola lintas-video (yang berulang di ≥2 video)

1. **Coret merah** — V1 ("overwhelming.") dan V4 ("bikin pusing."). Sama-sama garis digambar kiri→kanan ~8–10 f. V4 melangkah lebih jauh: garisnya menebal jadi wipe.
2. **Ketik di pill** — V1, V2, V4. Kecepatan konsisten **11–16 karakter/dtk** (≈1 karakter per 2 frame @30 fps), kursor "|" terlihat, pill ber-glow saat selesai.
3. **Pembuka 4 titik** — V2 dan V4 sama-sama dibuka 4 titik warna yang bergerak sebelum konten masuk.
4. **Alternasi gelap/terang** — V1 dan V4 berganti dark↔cream tiap scene sebagai penanda ritme (V4: gelap–krem–gelap–krem–gelap, 5 kali).
5. **Headline kata-per-kata** — V1, V2 (prompt), V4. Interval **~9–15 frame per kata**, tiap kata blur-in + naik ~8 px.
6. **Marquee / teks outline berulang di latar** — V1 ("CLAWD"), V4 ("PRO STRATEGY"), V3 (grid + blob, bukan teks). Selalu lambat, selalu di belakang, tidak pernah bersaing dengan headline.
7. **Satu elemen latar selalu hidup** — waveform (V4), blob+grid (V3), nebula (V2), glow+push-in (V1). Ini yang menjaga near_static tetap rendah (lihat §1).
8. **Tidak ada freeze dramatis** di keempat video. Momen paling lambat adalah loading V2 (~1,5 dtk) dan ekor V3 (~2 dtk) — keduanya "hampir diam", bukan freeze total, dan keduanya langsung terlihat di metrik center near_static.

## 7. ATURAN R1–R12 (bisa dikode — angka, bukan kata sifat)

Pemetaan kit: primitif di `~/workspace/custom-skills/local-kinetic-mograph/scripts/mograph_kit.tsx` — `evalCamChain` (kamera estafet aditif), `Row` (baris kata blur-in + re-center), `Tile` (kartu + bayangan), `Trans` (tumpang tindih scene ±8 f, scene lama tetap opaque), `LiveWaveform` (waveform dari RMS), `EZ` (amTail/amMid/amSym/amSmooth/amOut/whip), `add` (segmen aditif).

### R1 — Coret merah, lalu jadikan wipe
**Bukti:** V1 t≈10,5–10,8 dtk (garis tipis, 8 f @24 fps); V4 t≈11,3–12,3 dtk (garis 10 f → bar merah penuh 5 f → panel hitam wipe 15 f).
**Aturan:** kata negatif dicoret garis aksen (tebal ~8–10% tinggi huruf) yang digambar kiri→kanan dalam **10 frame** (`interpolate` width 0→100%, `EZ.amOut`). Untuk transisi scene: setelah garis penuh, **tebalkan garis jadi bar setinggi 2× huruf dalam 5 frame**, lalu bar itu melebar menutupi layar dalam 15 frame dan scene berikut masuk dari baliknya.
**Kit:** `Row` + div garis (width via `interpolate`) + `Trans` yang diganti dari crossfade menjadi bar-wipe.

### R2 — Headline kata-per-kata, 9–15 frame per kata
**Bukti:** V4 S1 (7 kata dalam ~2,8 dtk, tiap kata blur 8px→0 + naik ~8 px + fade); V4 S2 baris bawah; V1 S4.
**Aturan:** tiap kata masuk dengan delay **12 frame** dari kata sebelumnya; masuk = blur 8px→0, translateY +8px→0, opacity 0→1, durasi **9 frame**, `EZ.amOut`. Kata kunci diberi warna aksen (emas/merah), sisanya netral. Jangan tampilkan dua kata kunci berwarna dalam satu baris.
**Kit:** `Row` dengan `startFrame` per kata = `i * 12`.

### R3 — Ketik di pill, 11–16 karakter/detik
**Bukti:** V4 pill t=14,0–14,8 dtk (11 karakter dalam 0,83 dtk ≈ 13 karakter/dtk); V2 search bar ~11 karakter/dtk; V1 prompt pill ~14 karakter/dtk.
**Aturan:** **1 karakter per 2 frame** @30 fps; kursor "|" (lebar 2–3 px, warna aksen) berkedip tiap 15 frame; saat ketik selesai, border pill ber-glow (box-shadow aksen, fade-in 10 frame) dan elemen turunan (chip/badge) mulai pop (lihat R5).
**Kit:** `Row` per karakter atau substring `text.slice(0, n)` dengan `n = floor(f / 2)`; glow via `boxShadow` + `interpolate`.

### R4 — Candle tumbuh dari baseline, 5 frame per candle
**Bukti:** V4 S6 (chart bawah: 1 candle per 5 frame, ~8–9 candle dalam 1,5 dtk); V4 S1 varian lambat (1 candle per ~22 frame, dramatis).
**Aturan:** tiap candle = rect + wick; muncul dengan **scaleY 0→1 dari baseline dalam 5 frame** (`EZ.amOut`, `transformOrigin: bottom`); stagger **5 frame** antar candle untuk mode "bukti cepat", **22 frame** untuk mode "hook dramatis". Candle kunci (merah besar) tumbuh **15 frame** + tag pop (scale 0,7→1, 5 frame) + marker lingkaran di garis referensi.
**Kit:** `Tile` per candle (bukan komponen chart baru) + `interpolate` scaleY; tag = `Tile` kecil dengan spring.

### R5 — Checklist stagger: 1 baris per 5 frame, badge pop di ujung
**Bukti:** V4 S6 t≈20,8–21,7 dtk (5 baris dalam ~0,9 dtk).
**Aturan:** baris muncul atas→bawah, stagger **5 frame**; tiap baris slide dari kiri **20 px** + fade, durasi **7 frame**; badge di ujung kanan pop **scale 0,7→1 dalam 5 frame** dengan delay 2 frame setelah barisnya; garis pemisah antar baris fade-in bersama baris.
**Kit:** `Tile` (kartu baris) + `spring()` untuk badge pop.

### R6 — Carousel kartu: scroll konstan ~260 px/detik, 1 kartu per 33 frame
**Bukti:** V4 S2 t=4,5–8,0 dtk (strip 4 kartu, pusat kartu berganti tiap ~33 frame; kartu miring ±3° di tepi).
**Aturan:** strip horizontal (lebar = jumlah kartu × pitch) digeser kiri dengan **kecepatan konstan ~260 px/dtk** (di frame 720 lebar; skala ke lebar frame: ~36% lebar frame/dtk); tiap kartu **rotasi ±3°** proporsional dengan jarak dari tengah layar, **0° tepat di tengah**; kartu di tengah mendapat scale 1,02 + shadow lebih dalam. Jangan pakai easing pada gerak stripnya — konstan, lalu berhenti mendadak saat kartu terakhir di tengah (hold).
**Kit:** `evalCamChain` dengan satu segmen `dx` linear panjang (atau `translateX` linear) pada wrapper strip; rotasi per kartu = `interpolate` dari posisi relatif terhadap tengah.

### R7 — Counter odometer: 91→0 dalam ~20 frame, ease-out
**Bukti:** V1 S8 t=22,0–23,0 dtk (91→86→57→22→11→0; digit roll vertikal + blur).
**Aturan:** angka berjalan dari N ke 0 dalam **20 frame** dengan ease-out kuat (lompatan besar di awal, merapat di akhir); tiap pergantian digit memakai **roll vertikal** (digit lama geser ke atas + blur 4 px, digit baru dari bawah); saat mencapai 0, tahan **15 frame**, lalu teks penutup fade-in 7 frame. Cocok untuk angka "sebelum→sesudah".
**Kit:** `interpolate` dengan `EZ.amOut` pada nilai + dua lapis digit (keluar/masuk) dengan translateY + blur.

### R8 — Kata raksasa slam: scale ~2,5×→1 dalam 15 frame
**Bukti:** V3 "she" t≈2,5–2,8 dtk (ghost abu-abu raksasa dari kanan → snap pink); V1 "Coding" whip-slide; V2 "Hai Deka" blur-slide.
**Aturan:** kata masuk dari luar frame (slide dari kanan **atau** scale dari **2,5×**) dan settle ke ukuran final dalam **15 frame**, `EZ.amOut` (pop cepat, settle panjang); **1–2 frame pertama** tampilkan versi ghost (abu-abu, opacity 0,3) sebelum warna final snap-in; setelah settle, tahan minimal 15 frame sebelum kata berikutnya.
**Kit:** `Row` dengan `scale` via `interpolate(f, [s, s+15], [2.5, 1], EZ.amOut)` + lapis ghost.

### R9 — Scramble huruf (10 frame) dan gelombang per huruf saat hold
**Bukti:** V3 "nasty"/"fancy" (huruf tersebar/terotasi → snap ~10 f); V1 "Just ship it." (gelombang per huruf saat hold); V3 "by the way" (scramble ~15 f).
**Aturan:** *Scramble:* tiap huruf mulai dengan offset acak (±30 px, rotasi ±25°) lalu snap ke posisi dalam **10 frame**, delay per huruf **1 frame**. *Wave (saat hold):* tiap huruf translateY = **sin((f − i×2) × 2π/12) × 5 px** — amplitudo 5 px, periode 12 frame, fase bergeser 2 frame per huruf. Jangan pakai keduanya sekaligus pada kata yang sama.
**Kit:** `Row` dengan transform per huruf (huruf sebagai span); wave via `Math.sin` pada frame lokal.

### R10 — Transisi slide + crossfade, 15–30 frame (bukan hard cut)
**Bukti:** V4 hook→kartu (~15 f slide kiri); V4 search→judul (~30 f slide-kiri + crossfade — transisi paling lambat); V1 meja→kartu gelap (~8 f @24 fps).
**Aturan:** scene lama geser keluar (translateX −100% atau ke kiri) dalam **15–30 frame** sementara scene baru crossfade masuk di atasnya; durasi default **15 frame**, untuk momen judul/CTA pakai **30 frame**. Scene lama tetap opaque selama transisi (jangan `opacity = inP × (1 − outP)` — itu penyebab black-flash, lihat `remotion-pitfalls-and-pipeline.md`).
**Kit:** `Trans` dengan `overlap` **15–30** (bukan default 8) + `translateX` pada scene lama; ini satu-satunya aturan yang mengubah default kit.

### R11 — Satu elemen latar SELALU bergerak (anti-static)
**Bukti:** V4 waveform zigzag emas di bawah (kontinu — near_static 0,00%); V3 grid + blob pink melayang; V2 nebula biru drift; V1 glow radial + push-in. Kebalikannya: V2 loading placeholder (hanya "…" bergerak) → center near_static 9,39%.
**Aturan:** tiap scene wajib punya minimal satu gerak latar kontinu: **waveform zigzag** di tepi bawah (amplitudo berubah tiap frame dari RMS), **atau** blob/gradien yang drift sin/cos (±20 px, periode ~120 frame), **atau** push-in kamera pelan (scale +2–3%/dtk). Ukur dengan metrik: target **center near_static < 5%** pada `--fps 10`.
**Kit:** `LiveWaveform` (bawah) + glow radial sin/cos + `evalCamChain` push-in pelan.

### R12 — Pembuka 4 titik → morph logo (45 + 39 frame)
**Bukti:** V2 t=0–2,8 dtk (titik konvergen 45 f → morph G 39 f → latar putih→gelap 15 f); V4 t=0–1 dtk (4 titik di latar gelap sebelum kartu chart masuk).
**Aturan:** 4 titik warna aksen mulai tersebar, bergerak orbit/drift dan **konvergen ke satu garis horizontal dalam 45 frame**; lalu morph menjadi logo/marka (draw-on atau scale) dalam **39 frame**; bersamaan, latar beralih terang→gelap (atau sebaliknya) dalam 15 frame. Setelah logo terbentuk, logo itu menjadi elemen pertama scene berikut (match-cut: logo jadi ikon di pill/bar).
**Kit:** 4 div bulat + `interpolate` posisi (jalur orbit → garis) + `Trans` untuk pergantian latar.

## 8. Yang bisa dicuri untuk kit Remotion kita

| Perangkat | Dari | Status di kit kita | Catatan implementasi |
|---|---|---|---|
| Strikethrough → wipe (R1) | V1, V4 | **Belum ada** — baru | Tambah primitif `Strike` (garis + bar) di `kit.tsx`; pakai di headline negatif |
| Headline kata-per-kata 12 f (R2) | V4, V1 | Ada (`Row`) — tinggal pakai delay 12 f | Sudah didukung; jadikan default, bukan variasi |
| Ketik di pill 1 karakter/2 f (R3) | V1, V2, V4 | **Belum ada** — baru | Tambah primitif `TypePill` (pill + kursor + glow) |
| Candle grow 5 f (R4) | V4 | **Belum ada** — baru | `Tile` + scaleY; butuh komponen `Candle` kecil (rect + wick) |
| Checklist stagger 5 f (R5) | V4 | Ada (`Tile` + spring) — tinggal pakai stagger 5 f | Sudah didukung |
| Carousel kartu 260 px/dtk (R6) | V4 | Ada (`evalCamChain`) — tinggal pakai segmen linear panjang | Sudah didukung; rotasi ±3° per kartu baru |
| Counter odometer 20 f (R7) | V1 | **Belum ada** — baru | Tambah primitif `Odometer` (roll digit + blur) |
| Kata slam 2,5×→1 (R8) | V3, V1, V2 | Ada (`Row` + scale) — tinggal pakai | Sudah didukung; tambah lapis ghost 1–2 f |
| Scramble / wave huruf (R9) | V3, V1 | **Belum ada** — baru | Tambah mode `scramble` dan `wave` di `Row` |
| Slide + crossfade 15–30 f (R10) | V4, V1 | Ada (`Trans`) — **ubah default overlap 8 → 15** | Satu-satunya perubahan default kit yang direkomendasikan |
| Latar hidup / waveform (R11) | V4, V3, V2, V1 | Ada (`LiveWaveform` + glow sin/cos) | Sudah didukung; jadikan wajib di tiap scene |
| 4 titik → morph logo (R12) | V2, V4 | **Belum ada** — baru | Tambah komposisi pembuka `DotsMorph` |
| Alternasi gelap/terang per scene | V1, V4 | Konvensi, bukan komponen | Aturan desain: ganti tema tiap scene |

**Tiga yang paling berdampak kalau dibangun duluan:** R1 (coret-jadi-wipe — dipakai 2 dari 4 video, belum ada di kit), R4+R5 (candle + checklist — pasangan "bukti" V4 yang paling bisa dipakai ulang untuk segala jenis klaim visual), R10 (overlap `Trans` 8→15 f — satu angka, memperbaiki semua transisi).

## 9. Yang TIDAK boleh dicopy

- **Naskah, nama produk, dan klaim mereka.** "Clawd", "Gemini AI", "PRO STRATEGY V6.1", beserta semua angka/nama di layar (PF, Max DD, timeframe, "non-repaint", dsb) adalah milik video itu. Studi ini hanya memakai *cara geraknya*. Jangan pakai satu pun kalimat mereka sebagai VO/deskripsi di video kita.
- **Aset gambar mereka.** Foto papan Google (V2), gambar anime dan lukisan Mona Lisa (V3), screenshot chart (V4) — semuanya bukan aset kita. Kalau butuh gambar sejenis, buat/generate sendiri.
- **Gaya visual mentah-mentah.** Palet boleh dipelajari (1 aksen + netral, §2–5), tapi jangan meniru kombinasi warna + layout V4 secara utuh untuk video dengan topik yang sama — hasilnya akan terlihat seperti jiplakan, bukan seperti referensi yang dipelajari.
- **Lirik lagu V3.** Teks di layar V3 adalah lirik lagu berhak cipta; yang dicuri hanya mekanisme slam/scramble-nya.

## 10. Batas kejujuran — apa yang tidak bisa dipastikan

- **Easing persis.** Semua durasi diukur dari strip 6 fps (resolusi ±5 frame) dan sheet 2 fps (±15 frame). Kurva bezier yang dicantumkan (`EZ.amOut` dsb) adalah **padanan kit terdekat**, bukan hasil fitting kurva dari video — fitting bezier butuh sampling 30 fps penuh per elemen, yang tidak dilakukan.
- **Font persis.** Tidak ada identifikasi font (tidak ada akses ke file sumber). Yang dicatat hanya keluarga (sans-serif geometric bold) dan ukuran relatif terhadap lebar frame.
- **Kecepatan ketik V4 "Bagaimana jika…" (~20 karakter/dtk).** Hanya dari sheet 2 fps (resolusi ±0,5 dtk) — angka ini estimasi, bukan ukuran 6 fps seperti ketik pill (13 karakter/dtk).
- **Kecepatan marquee V1 (~150–250 px/dtk), zoom foto V2 (~3–5%/dtk), drift marquee latar V4 (~10–20 px/dtk), drift kartu V1 (~15–30 px/dtk).** Semua estimasi dari sheet 2 fps, bukan pengukuran piksel-per-frame.
- **SFX.** Tidak ada yang mendengarkan audio; tidak ada lonjakan RMS yang khas untuk whoosh/pop. Semua transisi di studi ini diasumsikan sinkron dengan musik — keberadaan SFX khusus tidak bisa dipastikan.
- **Transkrip Whisper.** Model tiny menghalusinasi lirik pada lagu (V1, V3) dan mengembalikan segmen sampah pada musik instrumental (V2, V4). Transkrip di `transcript.json` **tidak boleh dipakai sebagai lirik/VO** — fungsinya hanya membuktikan tidak ada narasi spoken.
- **Batas scene V3 (±0,5 dtk) dan awal S7 V4 (±0,5 dtk).** Tidak tertangkap strip 6 fps; batas diambil dari sheet 2 fps.
- **Push-in V1 (~7%/dtk).** Diukur dari bounding box area gelap (lebar 562→722 px dalam 2 dtk); angka ini batas atas karena kartu error yang muncul di monitor ikut memperbesar bbox.
- **Audio V2/V4 "drop" di ~16 dtk / ~18 dtk.** Didasarkan pada lonjakan RMS per detik (V2: 0,16→0,59; V4: 0,34→0,52), bukan pada analisis spektral — jenis perubahan musiknya (drop vs swell vs instrumen baru) tidak diidentifikasi.
