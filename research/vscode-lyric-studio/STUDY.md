# Studi Skill — vscode-lyric-studio (3D Curved OLED VS Code Kinetic Coding Typography)

**Tanggal:** 3 Des 2026
**Metode:** baca penuh semua file skill (SKILL.md, README.md, 5 referensi, template, engine, 7 script, CHANGELOG). **Tidak ada satu pun script/engine/server yang dijalankan** — studi murni hasil baca, sesuai batas tugas.
**Kerja di:** `~/workspace/research/vscode-lyric-studio/` — hanya file ini.
**Repo:** https://github.com/adityaputrabramasta/vscode-lyric-studio — 13★, 1 fork, MIT, dibuat 2026-12-01, update terakhir 2026-12-03, branch `main`, HEAD `86750556`. Topik: ai-skill, coding-video, ffmpeg, kinetic-typography, motion-graphics, playwright, threejs, tiktok, vscode, webgl. Bahasa: JavaScript.

## Ringkasan

Skill ini adalah studio mandiri untuk membuat video lirik lagu yang tampil sebagai **kode TypeScript asli yang diketik di VS Code 3D** — monitor OLED melengkung 1800R, hitam pekat `#000000`, kamera makro sinematik (whip, zolly, snapOut, float), dengan micro-UI VS Code yang hidup (Copilot ghost text, popup IntelliSense 3D, Live Replace, tooltip, Error Lens, Terminal Dive di akhir) — output master **1080×1920 @ 120fps** lalu di-master ke **TikTok HD 60fps**. Lirik TIDAK boleh diparafrase: setiap kata nyanyian dipetakan verbatim kiri-ke-kanan ke token kode dengan timestamp Whisper, dan linter deterministik Quality Gate v2.2 memblokir koreografi yang tidak lolos sebelum satu frame pun di-render. Sejak v1.4.0, workflow peniru video referensi (Mode B) **dihapus** — skill ini hanya untuk kreasi orisinal dari nol, sejalan dengan aturan "tanpa copas".

---

## 1. Cara kerja engine

### 1.1 Gambaran — deterministik, pre-bake lalu interpolasi

Satu-satunya entry point: `createTypographyEngine(canvas)` (async, `templates/engine.js`, 2353 baris) — mengembalikan `{ meta, renderAtTime, resetState }`. Engine mengimpor `choreography.js` (`import * as CHOREO`) dan mengambil `./assets/edit_envelopes.json` (array 120 Hz `kick_120hz` / `vocal_120hz`; kalau tidak ada, fallback dari array kosong).

Kuncinya **deterministik**: sebelum render, engine men-simulasikan **seluruh** video sekali jalan — `N = totalFrames + 60` frame @120 Hz (36 dtk → 4380 frame) — dan menyimpan hasilnya ke `Float32Array`: posisi mata/target kamera (`simEye`, `simTarget`), roll, fov, jarak fokus, baris aktif, kolom aktif, posisi/warna caret, motion vector, elevasi-Z per baris, dan scroll. `renderAtTime(t)` hanya **menginterpolasi linier** antara dua frame pre-bake terdekat (`f0`, `f1`). Waktu yang sama → piksel yang sama persis. Inilah yang membuat render frame-by-frame via Playwright bisa diandalkan.

### 1.2 Lirik jadi kode — format LINES / token

Satu baris = satu objek `{ num, indent, cursorColor, tokens[] }` plus nol/lebih micro-UI (`ghostText`, `squiggle`, `badge`, `tooltip`, `autocomplete`, `liveReplace`). Satu token = `tok(text, color, t0, t1, opts)` — `opts` bisa berisi `hero` (1,15–1,55, luminance untuk bloom), `snapIn: true`, `selectAt` / `selectUntil` / `selectCol`, `italic`.

- **5–8 token per baris**, 1 token per kata (atau pasangan kata yang rapat). DILARANG memampatkan kalimat 7 kata jadi 3 token, DILARANG meregang token 1–2 huruf > 0,70 dtk, DILARANG membungkus semua baris dalam `l("...")` atau `phrases.map(...)`.
- **Kelas token (≥ 5 wajib dipakai):** `kw` (keyword), `fn` (fungsi), `obj` (objek/variabel), `orange`, `danger` (kata emosional), `teal`, `strGold` (string koral), `strGreen` (string hijau), `brGold` / `brViolet` / `brCyan` (kurung), `punct`, `comment`, `backing`, `white`, `gutter`.
- **Palet default (Warm Cinema):** `kw #ff6b35` oranye, `fn #fbbf24` amber, `obj #f8fafc` putih, `strGold #fb7185` koral, `strGreen #34d399`, `teal #2dd4bf`, `orange #fb923c`, `danger #ff4d6d`. (Varian One Dark Pro di `architecture-and-shaders.md`: keyword `#c678dd`, fungsi `#61afef`, objek `#e06c75`, string emas `#e5c07b`, hijau `#98c379`.)
- **Indent naik +2 hanya** di dalam blok `{` / `(` atau pada lanjutan `.method()`; baris kosong `{ blank: true, tokens: [] }` dipakai 1–2× sebagai jeda antar bait.
- **Verbatim kiri-ke-kanan:** kata nyanyian harus muncul dalam urutan vokal yang sama persis; kata kerja yang tidak dinyanyikan (mis. `.decline()`, `.refuse()`) dilarang. Rantai dot maksimal 2 (`dontWanna`, `cantBe`, `waitFor` — camelCase, bukan `but.i.dont.wanna.feed`); spasi wajib setelah koma (Prettier-clean); minimal 2–4 konstruksi TS asli (`const`/`if`/`while`/`await`/`return`/`&&`/`=>`); kurung `{ }` harus seimbang.

### 1.3 Micro-UI (kuota wajib dari linter — lihat §3)

| Perangkat | Cara kerja (dari engine + template) |
|---|---|
| `hero` bloom | Token dengan `hero: 1,15–1,55` mendapat luminance lebih di shader → bloom OLED pada puncak vokal. Minimal 4 token, idealnya 8–14, skala naik ke klimaks (1,15–1,25 di verse → 1,40–1,55 di chorus). |
| `ghostText` | Teks abu-abu Copilot di `colStart`, muncul di `tGhostStart`, diterima (diketik penuh + `snapIn`) di `tAccept`. Minimal 2×, teks ≥ 4 karakter, tampil ≥ 0,35 dtk sebelum accept. |
| `autocomplete` | Dropdown IntelliSense 3D: `anchorChar` (≤ 24 supaya tidak terpotong Minimap), `tOpen`/`tSelect`/`tAccept`, ≥ 3 item `{ kind, color, label, sig }`. WAJIB ada shot kamera pullback (dist 345–385, `panBiasY` −28..−38) di jendela `[tOpen−0,5, tAccept+0,3]`. |
| `liveReplace` | Kata lama (`oldText`, ≥ 3 karakter, mis. `"fine"`) di-seleksi lalu diganti token baru di `tReplaceAt` (mis. `"alive"`). Minimal 1×. |
| `squiggle` + `badge` | Garis error merah di bawah rentang karakter (`startChar`/`endChar`, hitung kolom **tanpa indent**) + pill Error Lens (mis. `⊗ error: never learned`). Minimal 1×. |
| `tooltip` | Kartu hover (tipe/signature), tampil 1,2–2,8 dtk. Minimal 2×. |
| `selectAt` | Blok highlight cyan per token (`selectCol: '#2dd4bf'`), tahan 0,8–1,8 dtk. Minimal 4×. |
| Keystroke sparks | Partikel mikro hanya dari ketikan hero (`hero ≥ 1,1` → 2 sparks, kalau tidak 1). |

### 1.4 Geometri monitor OLED 3D + shader

- **Kelengkungan:** `curveZ(wx) = wx² · K` — dipakai SAMA di solver fokus CPU dan vertex shader GPU, supaya bidang fokus makro mengikuti kaca melengkung tanpa drift (sampai yaw ±0,50 rad). **Koreksi (dicek langsung di kode, 3 Des): konstanta di kode adalah `MONITOR_CURVE_K = 0.00034` (`templates/engine.js:219`); dokumen `architecture-and-shaders.md` menulis 0.00028 — dokumen dan kode tidak cocok, yang berlaku saat render adalah 0.00034.** (Catatan: dokumen menyebut 1800R; satu komentar di engine menulis "1500R".)
- **Batas dunia IDE (world units):** `IDE_LEFT −292`, `IDE_RIGHT 348` (dilebarkan dari 280 supaya baris 40+ karakter tidak menabrak Minimap), `IDE_TOP 108`, `IDE_BOTTOM −660` (lebar 640 × tinggi 768). `CHAR_ADV_3D = 9,0`, `LINE_STEP_3D = 25,0`, `CENTER_COL = 12,0`.
- **Tekstur high-DPI:** shell IDE di-canvas 2560×3072; tiap baris tipografi di-canvas 4096×288 (`FONT_PX 108`, `CODE_START_PX 280`, `BASELINE_Y 178`, highlight baris aktif 3320 px). Font: Cascadia Code (dibundel `templates/assets/CascadiaCode.ttf`), fallback JetBrains Mono / Consolas.
- **Warna datar, nol gradien:** void luar `#000000` mutlak; editor `#030406`, terminal `#040508`, Explorer `#050609`, activity bar `#06070a`, titlebar/tab `#07080c`, divider `#161b24` (2 px solid).
- **Tumpukan shader (WebGL2, GLSL 300 es):** vertex shader quad tersubdivisi 32×4 mengikuti kurva; fragment shader lattice subpiksel RGB berbasis `fwidth()` (makro menampilkan garis R-G-B OLED asli, wide shot bebas moiré); DOF bokeh 32-tap f/1.4 golden-angle yang fokus ke posisi caret 3D + rack-focus pull; kompositor akhir v7: mikro-kurvatur lensa Zeiss + chromatic aberration tepi + RGB split saat impact, micro-glitch 2 skala, motion blur shutter 9-tap 200° searah kecepatan kamera + zoom micro-blur saat impact, difusi Tiffen Black Pro-Mist 1/4, halasi 3-oktaf, anamorphic caret streak, ghost coating lensa, halasi merah Kodak Vision3, falloff cosine-fourth, grain film 35mm yang **hanya** menempel di piksel terang (`luma > 0,02`) supaya hitam OLED tetap mati.

### 1.5 Sistem kamera

Satu shot = `{ t, dist, yaw, pitch, roll, fov, trackX, panBiasX, panBiasY, curve }`. Empat kurva Graph-Editor:

| Kurva | Matematika | Dipakai untuk |
|---|---|---|
| `snapOut` | ease-out eksponensial `1 − 2^(−7,2u)` | Dive pembuka, landing close-up dramatis |
| `whip` | easeInOutQuint + `whipEnergy` | Ganti bar/frasa, lompatan baris |
| `zolly` | S-curve kubik, `dist` dan `fov` berlawanan arah | Dolly-zoom Vertigo (dist 345→222 sementara fov 35→49) di kata emosional |
| `float` | spline Catmull-Rom multi-sumbu | Membaca lirik / drift chorus, Steadicam tanpa bobot |

**Guardrail angka:** `dist` makro ekstrem 218–260, baca standar 270–345, IntelliSense/wide 375–495, flyover/intro/outro 620–840. `yaw` ±0,52 rad (±30°), selang-seling kiri-kanan antar frasa. `pitch` −0,22..+0,30. `roll` ±0,16 (±9°), dikopel pelan dengan yaw. `fov` normal 36–46°, sampai 49° hanya saat zolly. `trackX` 0,88–0,96 saat close-up (mengunci caret yang bergerak), 0,25–0,45 saat flyover. Damping Steadicam adaptif terhadap kecepatan (kaku saat whip/snapOut, lembut saat float); handheld weave sinus/kosinus × `camBold`; kick breathing; impact punch aktif saat `s ≥ 1,15`.

**IMPACT_TIMES** `{ t, s }` — hanya di puncak vokal / snare drop asli, tipikal 8–12 momen per 36 dtk; `s` naik 0,95–1,20 (verse) → 1,35–1,55 (klimaks). **ERROR_GLITCH_WINDOWS** 0,15–0,25 dtk hanya saat squiggle / live-replace / rupture emosional. **DILARANG** memompa zoom di tiap ketuk bass (jedag-jedug); kamera tidak boleh diam > 2,5 dtk — saat hold pun ada drift `float` pelan.

**Terminal Dive (wajib, 3–4 dtk terakhir):** `whip` masuk ke panel terminal (`panBiasY −215`, `dist 245–268`, `trackX 0,15–0,20`, `panBiasX −28..−48`) sementara `TERMINAL_LOGS` mengetik `bun run <title>`, satu `ERROR_GLITCH_WINDOWS` ~0,22 dtk, `clearErrorAt` lalu `✓ done — 0 errors`, kemudian `snapOut` lebar (`dist 690–790`) ke kegelapan OLED.

**Pacing 4 babak (30–40 dtk):** I Hook Reveal (0–22%: wide `dist 790` → snapOut dive → zolly punchline pertama); II Kinetic Flow & UI (22–50%: whip orbit berlawanan + autocomplete + badge); III Flyover & Live-Replace (50–75%: flyover `dist 640` + rack-focus → snapOut dive + live replace di hook chorus); IV Klimaks & Outro (75–100%: zolly makro ketat → echo komentar `// ...` → float pull-back pelan ke hitam).

### 1.6 Batas layout

- Baris di `worldY = −lineIdx × 25`; panel terminal mulai di world Y `−485` → **tanpa scroll, maksimal 19 baris** (indeks 0–18).
- Engine v10 punya scroll gaya VS Code: baris caret tidak pernah turun di bawah `META.scrollKeepRow` (default 14); baris selesai naik dengan spring dan memudar di bawah tab bar (`SCROLL_FADE_Y0 2,0` → `Y1 20,0`). File boleh sepanjang apa pun; lagu 60 dtk+ ≈ 30 baris, bait dipisah baris kosong, chorus berulang dibungkus `loop { ... }`.
- Tiap baris ≤ ~41 kolom termasuk indent (linter memblokir > 42 — tabrakan dengan Minimap). `squiggle.startChar/endChar`, `autocomplete.anchorChar`, `liveReplace.colStart` menghitung kolom **tanpa indent**.
- Setelah ubah layout, cek stills di wide shot DAN outro: baris terakhir harus tetap di atas tab bar terminal.

---

## 2. Format choreography.js (lengkap)

Satu file per lagu (template: `templates/choreography.template.js`, 302 baris, 13 baris LINES termasuk 2 baris kosong, 23 `CAMERA_SHOTS`, 8 `IMPACT_TIMES`, 3 `ERROR_GLITCH_WINDOWS`, 4 `RACK_FOCUS_WINDOWS`, 4 `TERMINAL_LOGS`). Semua field di bawah ini dari template — contoh dipotong kecil, bukan salinan utuh.

### META (contoh nilai default template)

```js
export const META = {
  title: 'songTitle.ts', artist: 'Artist Name',
  author: 'SONG TITLE',            // JUDUL LAGU CAPS — jangan watermark seller
  brandTab: 'artist.ts', fnName: 'iconicLyricPhrase',
  width: 1080, height: 1920, fps: 120,
  duration: 36.0,                   // sweet spot default 32–40 dtk
  totalFrames: 4320,                // round(duration × 120)
  bpm: 96.0, beatPhase: 0.25,       // dari extract_audio_beats
  gitBumpAt: 26.45,                 // saat liveReplace commit
  errorTimes: [5.70, 14.20, 21.10], clearErrorAt: 33.85,
  fileIcon: 'TS', langLabel: 'TypeScript',
  tabIconCol: '#fbbf24', tab2IconCol: '#fb7185', accentCol: '#fbbf24',
  caretFlare: true,
  termTabs: ['PROBLEMS', 'OUTPUT', 'TERMINAL', 'DEBUG CONSOLE'],
  statusBarBg: '#d4a017', statusBarDarkText: true, statusBranch: '⎇ main*',
  moodShift: [27.5, 33.2],          // pergeseran halasi warm→cold
  flareWindow: [28.5, 29.8, 31.8, 33.0], // swell glow klimaks
  highlightWord: 'climax', highlightAt: 30.2,
  blurAmount: 1.45, monitorFx: 1.0, darkFx: 0.35, darkDesat: 0.0,
  camBold: 1.65, scrollKeepRow: 14, seed: 2026,
};
```

Knob tampilan yang sudah disetujui dari job klien nyata (`production-lessons.md` §6): `blurAmount 1,4`, `monitorFx 1,0`, `darkFx 1,0` (mood gelap — dengan `darkDesat: 0,0` supaya teks tetap full color), `camBold 1,7`. Nilai default template (`darkFx 0,35`, `camBold 1,65`) adalah varian warm TikTok-Pro; varian kalem One Dark Pro memakai `darkFx 0,0` / `camBold 1,0` / `statusBarBg '#07090e'` / `caretFlare false`.

### PALETTE, EXPLORER_FILES

`PALETTE` berisi 16 kunci warna (`kw`, `fn`, `obj`, `strGold`, `strGreen`, `teal`, `orange`, `danger`, `white`, `punct`, `brGold`, `brViolet`, `brCyan`, `comment`, `backing`, `gutter`, `gutterAct`). `EXPLORER_FILES` — daftar file sidebar (indent, ikon, warna, nama, `active`, `git: 'M'`); nama file di sini ikut `META.author` (judul lagu) — sebelum render, `grep -i` choreography untuk sisa string brand lama.

### LINES (satu baris — contoh bentuk, bukan salinan)

```js
{
  num: '02', indent: 2, cursorColor: '#fbbf24',
  ghostText: { colStart: 15, text: '"fast learner");', tGhostStart: 1.90, tAccept: 2.34 },
  tokens: [
    tok('i', 'obj', 0.80, 1.15),
    tok('thought', 'fn', 1.35, 1.82, { hero: 0.90 }),
    tok('"fast learner"', 'strGold', 2.34, 3.40, { hero: 1.28, snapIn: true }),
    tok(');', 'brGold', 3.40, 3.54),
  ],
},
{ num: '05', blank: true, indent: 0, tokens: [] },   // jeda antar bait
```

Aturan waktu antar baris: `line[i].tEnd ≤ line[i+1].tStart` (linter memberi toleransi overlap 0,12 dtk); jeda mati > 2,5 dtk di dalam satu baris dilarang (kecuali ada liveReplace).

### CAMERA_SHOTS, IMPACT_TIMES, TERMINAL_LOGS, jendela lain

```js
export const CAMERA_SHOTS = [
  { t: 0.00, dist: 760, yaw: -0.34, pitch: 0.18, roll: -0.06, fov: 44,
    trackX: 0.28, panBiasX: 18, panBiasY: -40, curve: 'snapOut' },
  { t: 0.80, dist: 245, yaw: -0.38, pitch: -0.04, roll: -0.09, fov: 40,
    trackX: 0.94, panBiasX: 16, panBiasY: 4, curve: 'float' },
  // ... 23 shot total di template; 1 shot per 1,2–2,0 dtk, gap tidak > 2,5 dtk, tidak < 0,30 dtk
  { t: 32.68, dist: 268, yaw: -0.22, pitch: -0.04, roll: -0.05, fov: 40,
    trackX: 0.20, panBiasX: -48, panBiasY: -215, curve: 'whip' },  // Terminal Dive
  { t: 34.15, dist: 690, yaw: -0.14, pitch: 0.12, roll: -0.02, fov: 43,
    trackX: 0.25, panBiasX: 10, panBiasY: -45, curve: 'snapOut' }, // pull-out outro
];
export const IMPACT_TIMES = [ { t: 0.80, s: 0.95 }, /* ... 8 total, s naik ke 1,50 di klimaks */ ];
export const TERMINAL_LOGS = [
  { t0: 5.75, t1: 6.20, prefix: 'warn  ', pCol: '#fbbf24', text: 'ln 3: ts(6133): heart never learned', col: '#cbd5e1' },
  { t0: 32.75, t1: 33.62, prefix: '~/song → ', pCol: '#2dd4bf', text: 'bun run songTitle.ts', col: '#ffffff' },
  { t0: 33.88, t1: 34.30, prefix: '✓ ', pCol: '#34d399', text: 'done — 0 errors', col: '#34d399' },
];
export const ERROR_GLITCH_WINDOWS = [ { t0: 5.68, t1: 5.88, strength: 0.85 } /* ... */ ];
export const RACK_FOCUS_WINDOWS = [ { t0: 0.00, t1: 0.55, shift: 58.0, mode: 'intro' } /* ... */ ];
```

Branding ditaruh di 7 permukaan IDE asli (bukan teks GitLens di samping baris kode): chin bawah monitor, pill titlebar, root Explorer, tab kedua, breadcrumbs, prompt terminal, status bar `@<BRAND>` + dot BPM. Untuk video buyer/klien, `META.author` = **judul lagu** — bukan watermark penjual.

---

## 3. Quality Gate v2.2 (linter)

File: `scripts/lint_choreography.mjs` (487 baris, zero npm dep). Cara jalan:

```bash
node scripts/lint_choreography.mjs "<project>/choreography.js" --lyrics "<project>/assets/official_lyrics.txt"
# ✅ ALL QUALITY GATES PASSED!   (atau daftar ❌ + exit 1)
```

Linter mengimpor choreography sebagai modul JS lalu memeriksa isinya; `--lyrics` menerima `word_timings.json` (array `words`) atau teks lirik polos. Laporan JSON di akhir: durasi, jumlah baris, rata-rata token/baris, jumlah shot kamera, warna sintaks, jumlah hero/snapIn, kuota micro-UI, ada/tidaknya Terminal Dive, jumlah error/warning.

### Aturan terpenting (langsung dari kode linter)

**Waktu & layout (error):**
- Baris > 42 karakter (termasuk indent) → error (tabrakan Minimap).
- Baris sebelumnya berakhir > 0,12 dtk setelah baris berikut mulai → error OVERLAP.
- Jeda mati > 2,5 dtk di dalam satu baris (tanpa liveReplace) → error DEAD GAP.
- Durasi > 45 dtk → warning (sweet spot 30–40 dtk); `caretFlare` false → warning.

**Anti-karaoke & granularitas (error, bila ≥ 4–5 baris lirik):**
- Warna sintaks semantik < 5 → error MONOTONE SYNTAX.
- ≥ 55% baris diawali token pertama yang sama (≥ 4 baris) → error REPETITIVE WRAPPER SPAM.
- ≥ 55% baris lirik hanya string (tanpa identifier/keyword) → error KARAOKE STRING SPAM.
- Rata-rata token/baris < 4,2, atau ≥ 55% baris punya ≤ 3 token → error COARSE WORD SYNC (kompresi 3-token).
- Token 1–2 huruf yang diregang > 0,70 dtk (≥ 2 kejadian) → error STRETCHED SHORT TOKENS.
- Pola `phrases.map(` atau `tok('l('` di source → error AUTO-GENERATED KARAOKE LOOP.
- Variasi `cursorColor` < 3 → warning.

**Grammar TS v2.2 (error):**
- Rantai dot ≥ 3 titik (≥ 2 baris) → error UNREALISTIC DOT-CHAIN.
- Tidak ada spasi setelah koma (≥ 1 baris) → error MISSING SPACE AFTER COMMA.
- Indent naik tanpa pembenaran blok (≥ 2 baris) → error BROKEN INDENTATION.
- Konstruksi TS asli < 2 baris (bila ≥ 6 baris lirik) → error NO REAL TS CONTROL FLOW.
- Kurung `{` vs `}` selisih > 1 → error UNBALANCED BRACES (selisih 1 → warning).

**Verbatim vs lirik resmi `--lyrics` (error):**
- Method hasil karangan yang tidak ada di lirik (≥ 2, mis. `.decline()`) → error INVENTED UNSUNG METHODS.
- Kata kode yang cocok dengan lirik < 65% (bila ≥ 10 kata diperiksa) → error PARAPHRASED LYRICS. Kata glue TS (`const`, `if`, `return`, dst.) dikecualikan.

**Hero & kuota micro-UI (error):**
- Token `hero ≥ 1,15` < 4 → error FLAT OLED LUMINANCE. Semua hero bernilai sama persis (≥ 6 token) → warning.
- `snapIn` < 2 → error. `ghostText` < 2, `selectAt` < 4, `tooltip` < 2, `autocomplete` < 1, `liveReplace` < 1, `badge` < 1 → error masing-masing.
- Seleksi < 0,55 dtk di ≥ 50% seleksi → error BLINKING SELECTIONS. Tooltip < 1,0 dtk → error. Ghost text tampil < 0,25 dtk → error (minimal 0,35 dtk). Ghost text < 4 karakter → error. `liveReplace.oldText` < 3 karakter → error. Badge muncul > 1,5 dtk sebelum baris selesai → error EARLY BADGE. Squiggle terlalu awal → warning.
- `autocomplete.anchorChar` > 24 → error CLIPPED. Item < 3 → error SPARSE. Tidak ada shot pullback (dist ≥ 325 dan `panBiasY` ≤ −18) di jendela `[tOpen−0,8, tAccept+0,35]` → error CLIPPED AUTOCOMPLETE CAMERA.

**Kamera & sinkronisasi lagu (error):**
- Shot makro lirik `dist` > 280 → error FLAT CAMERA. `panBiasY` < −18 di shot lirik → error WANDERING CAMERA (rentang aman −12..+12; −215 hanya untuk Terminal Dive).
- Gap antar shot > 3,0 dtk → error SLOW CAMERA PACING; gap < 0,28 dtk → error JERKY CAMERA.
- Kamera robotik (≥ 8 shot makro tapi `|yaw|` unik ≤ 2, atau pitch unik ≤ 1, atau `panBiasX` unik ≤ 1) → error ROBOTIC CAMERA LOOP.
- `IMPACT_TIMES` ≥ 5 tapi nilai `s` unik ≤ 2 → error FLAT IMPACT DYNAMICS.
- Terminal Dive tidak ada (tidak ada shot `panBiasY ≤ −160` di 6 dtk terakhir) → error MISSING TERMINAL DIVE.
- < 50% baris lirik punya shot kamera dalam ±0,35 dtk dari awal baris / kata hero → error UNSYNCED CAMERA_SHOTS (diduga copy-paste dari lagu lain).
- < 45% impact dalam ±0,40 dtk dari awal baris / kata hero / event terminal → error UNSYNCED IMPACT_TIMES.
- ≥ 8 baris lirik tanpa satu pun baris kosong dan indent ≤ 1 jenis → warning (tambah jeda bait / indent bersarang).

**Catatan jujur soal linter:** ia mengeksekusi `choreography.js` sebagai modul (dynamic `import`) — jadi menjalankan linter berarti menjalankan file choreography itu sendiri (isinya hanya ekspor data, tapi tetap eksekusi). Threshold Terminal Dive di linter (`panBiasY ≤ −160`) lebih longgar dari SKILL.md (`≤ −180`); template memakai −215, jadi ketiganya konsisten dalam praktik.

---

## 4. Pipeline end-to-end

```
audio (mp3/mp4/link TikTok) → ffmpeg 48kHz WAV
  → fetch_lyrics (LRCLIB) → extract_audio_beats / audio_envelopes (120 Hz envelope + BPM)
  → transcribe_lyrics (faster-whisper, --prompt lirik resmi → word_timings.json)
  → hand-author choreography.js → lint v2.2 (0 error)
  → server.mjs :4174 → contact sheet 12 frame (?capture=1 + window.__seek)
  → render_120fps (Playwright + WebGL2, frame-by-frame → ffmpeg, 120fps master)
  → tiktok_prep (TikTok HD 60fps)
```

### 4.1 Intake audio

- Lagu datang sebagai `.mp3`, `.mp4` (download TikTok), atau link TikTok → `ffmpeg -i <in> -ac 2 -ar 48000 assets/source.wav`.
- **Dua default durasi yang berbeda di dokumen:** SKILL.md default = potongan klimaks **32–40 dtk** (chorus/bridge) kecuali diminta lain, dan "jangan pernah" default ke 70–90 dtk+. Sebaliknya `production-lessons.md` (dari job klien nyata) default = **klip utuh yang dikirim buyer (25–65 dtk)**, potong klimaks hanya bila diminta. Perbedaan ini nyata — putuskan per lagu (lihat §7).
- Selalu tambah fade 0,3–0,5 dtk di akhir (`afade=t=out`) supaya ujung tidak klik; simpan `assets/edit.wav` + `assets/edit.mp3`. Satu folder per lagu (salin `templates/*` ke dalamnya); tweak engine per lagu tidak boleh mengubah folder lagu lain.

### 4.2 Lirik resmi — `fetch_lyrics.mjs` (58 baris, zero dep)

`GET https://lrclib.net/api/search?q=<artist + judul>` (gratis, tanpa API key), header `User-Agent: vscode-lyric-studio/1.0`. Pilih hit pertama yang punya `syncedLyrics`, kalau tidak ada pakai `plainLyrics`; kalau tidak ada sama sekali → cetak `NO_LRCLIB_MATCH` dan fallback ke transkrip Whisper. Opsi `--start/--duration` memotong lirik ke jendela klip (toleransi −2,0 dtk / +1,5 dtk) dan mencetak dua kolom waktu (sumber vs klip). Lirik yang dipakai harus **persis** — jangan terjemah, parafrase, atau susun ulang.

### 4.3 Envelope + BPM — dua alat, satu output

**`extract_audio_beats.mjs`** (195 baris, zero npm dep, butuh ffmpeg/ffprobe): potong klip (default `--start 0 --duration 36`, fade-in 0,14 dtk, fade-out 1,6 dtk) → `edit.wav` 48 kHz stereo PCM + `edit.mp3` 320 kbps → decode mono 12 kHz tiga jalur (fullband; bass lowpass 150 Hz; vokal bandpass 300–3400 Hz) → array 120 Hz `rms`/`bass`/`vocal`/`onset` ternormalisasi + `kick_120hz = bass×0,65 + onset×0,65`. BPM via autokorelasi onset, rentang **70–165 BPM**; `beatPhase` = offset fase terbaik (frame/120 dtk). Output `edit_envelopes.json` (`fps`, `duration`, `totalFrames`, `bpm`, `beatPhase`, `kick_120hz`, `vocal_120hz`, `rms_120hz`, `rms`, `bass`, `onset`).

**`audio_envelopes.py`** (61 baris; butuh `numpy` + `scipy`): jalur alternatif — filter Butterworth orde-4, envelope RMS jendela 30 ms, normalisasi persentil-98, kick dengan decay 0,93, BPM via autokorelasi onset rentang **60–160 BPM** (beda dari .mjs — lihat §7), plus cetakan: peta vokal per 0,1 dtk, 30 onset peak teratas (jarak minimal 30 frame = 0,25 dtk), RMS per detik. Dipakai via `python -I scripts/audio_envelopes.py assets/edit.wav assets/edit_envelopes.json <dur>`.

### 4.4 Alignment kata — `transcribe_lyrics.py` (50 baris)

faster-whisper, default model **`medium`**, `device="cpu"`, `compute_type="int8"`, `word_timestamps=True`, `beam_size=5`, `vad_filter=False`. Lirik resmi LRCLIB dilewatkan sebagai `--prompt` (`initial_prompt`) supaya Whisper menyelaraskan kata yang **tepat dinyanyikan**, bukan menebak di bawah instrumen keras. Ada koreksi khusus: kata pembuka segmen 1–3 huruf yang terseret silence > 0,50 dtk di-clamp jadi `t1 − 0,35`. Output `--json assets/word_timings.json` (`{ language, words: [{ word, t0, t1, clamped }] }`). Opsi `--lang` (mis. `en`, `id`).

**Peringatan nyata dari job klien:** Whisper sering salah dengar lirik Indonesia ("berpagi"→"berbagi", "jalan"→"dalam", "perih"→"pilu"). Setelah menulis baris kode, daftarkan semua kata yang dikoreksi / meragukan dan minta buyer mengonfirmasi — kata yang salah adalah revisi #1. Judul lagu yang tidak diketahui: jangan tebak artisnya; pakai frasa dari lirik sebagai judul dan katakan begitu.

### 4.5 Preview & QA visual — `server.mjs` + `index.html`

- `server.mjs` (64 baris, zero dep): server statis `node:http` di `127.0.0.1:4174` (env `PORT`), melayani folder proyek, MIME map (html/js/mjs/json/ttf/mp3/wav/mp4/png), dukungan HTTP Range, dan guard traversal path (harus di bawah ROOT).
- `index.html` (176 baris): dua mode. **Preview:** stage 9:16 + kontrol (tombol play, scrubber langkah 1/120 dtk, pill Act 0/25/50/75%, readout waktu + nomor frame) + elemen `<audio src="./assets/edit.mp3">`. **Capture** (`?capture=1`): canvas fixed 1080×1920, kontrol disembunyikan. Engine diekspos sebagai `window.__seek(t)` (render waktu t, kembalikan diagnostik — linter render melempar error bila diagnostik tidak finite) dan `window.webContentStudio = { ready, meta, reset, seek }`.
- **QA wajib sebelum render:** snapshot 10–12 momen (`?capture=1`, `window.__seek(t)`, `canvas.toDataURL`) mencakup kata hero, autocomplete, live replace, wide shot, baris terakhir, outro → tile jadi contact sheet 6×2 (`ffmpeg -i seq_%02d.png -vf "scale=270:480,tile=6x2"`) dan **periksa visual langsung**: nol error JS/WebGL, sintaks 5+ warna, bloom hero, caret flare, nol overlap Minimap, nol dropdown terpotong, void `#000000` murni, baris terakhir bersih di atas terminal.

### 4.6 Render master — `render_120fps.mjs` (130 baris)

Playwright Chromium headless (`--enable-webgl --enable-gpu --ignore-gpu-blocklist`; di Windows `--use-angle=d3d11`; bisa diarahkan via env `CHROME` atau `PLAYWRIGHT_PATH`). Env: `STUDIO_URL` (default `http://127.0.0.1:4174/?capture=1`), `AUDIO_WAV`, `OUTPUT_MP4`, `FPS` (default 120), `DURATION` (opsional, kalau tidak diambil dari `meta.duration`).

Loop deterministik: untuk tiap frame `0..TOTAL_FRAMES−1`, panggil `window.__seek(t)` di halaman, ambil `canvas.toDataURL('image/png')`, pipe base64 ke stdin ffmpeg (`image2pipe`, `-framerate 120`). FFmpeg: `scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p`, libx264 **High Level 5.1**, preset medium, **CRF 14**, `aq-mode=3:aq-strength=1.05`, metadata warna bt709, AAC 320k 48 kHz stereo, `-shortest`, `+faststart`. Gagal keras (throw) bila ada pageerror/console error atau diagnostik tidak finite. Di akhir, verifikasi via ffprobe (`nb_read_frames`, durasi, warna) dan cetak JSON `=== VERIFIED 120FPS MASTER EXPORT ===`.

**Kecepatan render (klaim penulis):** ~16 frame/dtk — lagu 32 dtk ≈ 4 menit, 64 dtk ≈ 10 menit. Jalankan di background.

### 4.7 Kenapa durasi default 32–40 dtk

Alasan dari dokumen: (a) TikTok sweet spot — klip klimaks 30–40 dtk memaksimalkan retensi short-form; (b) biaya render 120fps — tiap detik = 120 frame (36 dtk = 4320 frame), jadi durasi panjang mahal; (c) koreografi ditulis tangan per kata — 60 dtk+ butuh ~30 baris + scroll dan waktu authoring jauh lebih besar; (d) linter memberi warning di atas 45 dtk. Lagu ballad panjang tetap bisa (job klien 64 dtk ada), tapi itu pengecualian, bukan default.

---

## 5. Delivery spec TikTok HD 60fps

File: `scripts/tiktok_prep.mjs` (116 baris, zero npm dep, hanya ffmpeg/ffprobe). Selalu simpan **dua** deliverable: master `*_120fps_fhd.mp4` (arsip/YouTube Shorts, CRF 14, AAC 320k) dan `*_TIKTOK_HD_60FPS.mp4` (upload TikTok).

**Kenapa perlu:** TikTok memotong playback di 60fps. Upload 120fps + H.264 Level 5.1 memaksa server TikTok re-encode fallback agresif → frame dibuang tidak rata (patah-patah) + area gelap `#000000` jadi blok-blok (burik). File > 72 MB (Android) atau tanpa FastStart → throttling bitrate. "Hack" upload pihak ketiga (spoof `video_fps: 144`, suntik mention tersembunyi) berisiko shadowban — tidak pernah dibutuhkan.

| Parameter | Setting persis | Alasan |
|---|---|---|
| Konversi frame rate | `tmix=frames=2:weights='2 1', select='not(mod(n,2))', setpts=N/60/TB` → **60,00 fps CFR** | Blend shutter optik 2:1: 120fps → 60fps halus tanpa judder frame-drop |
| Resolusi | 1080×1920, SAR 1:1 (`setsar=1:1`), scale lanczos + pad hitam | 9:16 native TikTok, nol rescale server |
| Micro-sharpening | `unsharp=3:3:0.32:3:3:0.0` | Kompensasi soften low-pass TikTok pada tepi kode monospace |
| Codec & level | libx264 **High Profile Level 4.2**, preset `slow`, **CRF 15** | Spek hardware-decodable 1080p60 — hindari fallback transcode L5.1 |
| Bitrate ceiling | `-maxrate 15M -bufsize 24M` | Edit gelap 30–40 dtk tetap tajam ~10–14 Mbps (~45–65 MB, aman di bawah dinding 72 MB) |
| Proteksi dark scene | `aq-mode=3:aq-strength=1.1:deblock=-1,-1:psy-rd=1.05,0.10` | aq-mode 3 mengalokasikan bit ekstra ke area gelap OLED |
| GOP | `-g 120 -keyint_min 120 -sc_threshold 0 -bf 2` | Keyframe tiap 2 dtk persis seperti ekspektasi CDN short-form |
| Warna | bt709/bt709/bt709 eksplisit (VUI + container, range tv) | Cegah hitam pudar / warna sintaks bergeser di iOS/Android |
| Audio | AAC-LC 48 kHz stereo 256 kbps | Sinkron broadcast-grade |
| Container | `-map_metadata -1`, `-fflags +bitexact`, `-movflags +faststart`, `-brand isom` | `moov` sebelum `mdat` (`ftyp → moov → mdat`), nol junk tag |

**Penerapan tmix kondisional:** script memeriksa fps input — tmix hanya dipakai bila input ≥ 100fps. Untuk input 30/60fps, rantai lain tetap jalan tanpa tmix. Verifikasi akhir (JSON): `fastStartOk` (moov sebelum mdat — dicek dengan membaca atom file langsung), `fps: '60/1'`, `codec: 'h264 High L4.2'`, `sizeMB < 72`. Praktik upload: kirim file TikTok HD langsung (jangan lewat WhatsApp/Telegram yang mengompres), aktifkan "Allow high-quality uploads" di TikTok.

---

## 6. Pemetaan ke pipeline kita (Remotion + Colab T4 4 lane + QA metrik)

### 6.1 Fakta pipeline kita (yang dipakai sebagai pembanding)

- **Build:** Remotion 4.0.535 + React 19, `@react-three/fiber` 9.8.2, three 0.180; komposisi 1080×1920 @ **30fps**; kit motion sendiri (`evalCamChain`, `Row`, `Tile`, `Trans`, `LiveWaveform`, `EZ`) dengan fisika Additive Keyframe Overlapping.
- **Render:** Colab T4, 4 lane (akun 1–4, HOME terpisah), setup `libnvidia-gl-580 libvulkan1` + Chrome 158, `--gl=angle-egl`; chunk ~250 frame/lane; kecepatan 0,15–1,2 dtk/frame tergantung komposisi; concat + mux ffmpeg; sesi Colab mati ~30–45 menit.
- **QA:** contact sheet 2fps + metrik kit (`metrics --fps 10 --center 0.5`, target center `near_static` < 5% — ps61-final mencapai 3,61%; mograph-test 16,81%; referensi V4 0,00%) + baca frame dari file jadi + push munimation sebelum lapor selesai.
- **Audio/lirik:** tool kit `audio` → RMS per frame @30fps; faster-whisper **tiny** (venv lokal, rute raw-numpy) untuk word timing; belum ada linter koreografi; belum ada delivery TikTok khusus (file jadi langsung dikirim).

### 6.2 Perbandingan langsung

| Aspek | vscode-lyric-studio | Pipeline kita | Penilaian |
|---|---|---|---|
| Mesin render | Halaman WebGL2/three.js mandiri + Playwright, frame-by-frame `__seek(t)` → PNG → ffmpeg | Remotion (React + three via fiber), `npx remotion render` | **Beda stack total.** Engine ini bukan komponen Remotion — tidak bisa di-`import` ke komposisi. |
| Frame rate | **120fps** master (4320 frame / 36 dtk), lalu tmix → 60fps TikTok | 30fps (1000 frame / 33 dtk) | 120fps = 4× frame dari 30fps. Kehalusan gerak adalah proposisi nilai utama skill ini; di 30fps hilang. |
| Kecepatan render | Klaim penulis ~16 frame/dtk (32 dtk ≈ 4 mnt, 64 dtk ≈ 10 mnt, di mesin penulis) | 0,15–1,2 dtk/frame di Colab T4 (tergantung komposisi) | Tidak bisa dibandingkan langsung — mesin & beban berbeda. **Belum ada angka Colab untuk engine ini.** |
| GPU di Colab | Butuh Chromium headless + WebGL2 GPU (Playwright, env `CHROME`/`PLAYWRIGHT_PATH` didukung) | Terbukti: Remotion three.js jalan GPU via `--gl=angle-egl` | **Belum terbukti.** Chrome 158 kita mungkin bisa dipakai via `CHROME=/usr/bin/google-chrome`, tapi WebGL2 Playwright di Colab belum pernah dicoba. |
| Chunking 4 lane | Script `render_120fps.mjs` **tidak punya opsi rentang frame** — selalu render dari frame 0 sampai akhir | Chunk 250 frame/lane adalah cara kerja standar kita | Perlu patch kecil (env `START_FRAME`/`END_FRAME`) atau 4× render penuh (boros). |
| Koreografi | File `choreography.js` ditulis tangan per lagu (5–8 token/baris, timestamp Whisper) | Story ditulis sebagai komponen Remotion + timing manual | Biaya authoring per lagu adalah biaya terbesar skill ini — dan tidak bisa diotomasi tanpa merusak linter. |
| QA pra-render | Linter v2.2 (0 error wajib) + contact sheet 12 frame | Stills QA + metrik near_static + baca frame | **Linter langsung bisa dipakai** — pure Node, zero dep, tidak butuh render. |
| Delivery TikTok | `tiktok_prep.mjs` (tmix, L4.2, aq-mode 3, FastStart, < 72 MB) | Mux ffmpeg biasa | **Langsung bisa dipakai** untuk semua video kita — untuk input 30fps, tmix otomatis dilewati, rantai lain tetap jalan. |
| Word timing | faster-whisper **medium** + `--prompt` lirik LRCLIB + clamp silence-smear | faster-whisper **tiny**, tanpa prompt lirik | Medium + prompt = akurasi lebih baik (terutama lirik Indonesia yang rawan salah dengar); harga: download model + waktu CPU lebih lama. |
| Envelope audio | 120 Hz (kick/vocal/rms/bass/onset) + BPM autokorelasi | RMS 30fps via tool kit | Format envelope skill ini (120 Hz) lebih rapat; bisa dipakai sebagai `wave.ts` bila render 120fps, tidak cocok 1:1 untuk 30fps. |
| Kamera | 4 kurva Graph-Editor + guardrail angka + anti-jedag-jedug | `evalCamChain` aditif + `EZ` (amTail/amMid/amSym/amSmooth/amOut/whip) | **Doktrinnya langsung dipetakan:** snapOut ≈ `amOut` + spring; whip ≈ quintic; zolly = dist & fov berlawanan (belum ada padanan di kit); float ≈ drift sin/cos (sudah ada). Aturan "jangan diam > 2,5 dtk" dan "impact hanya di puncak asli" langsung berlaku untuk kit kita. |
| Tampilan | Monitor OLED melengkung + DOF 32-tap + Pro-Mist + halasi + grain + subpixel lattice (~1200 baris GLSL + shell Canvas2D) | three.js prosedural + postprocessing `@react-three/postprocessing` | Port penuh ke Remotion = pekerjaan besar (bukan drop-in). Versi sederhana (kotak VS Code datar + sintaks berwarna + kamera) bisa, tapi kehilangan identitas visualnya. |

### 6.3 Tiga cara memakai skill ini

**Opsi A — Pakai apa adanya (standalone, sesuai desain penulis).**
Cara: satu folder per lagu → salin `templates/` + script → fetch lirik LRCLIB → Whisper medium → tulis `choreography.js` → lint → contact sheet → `render_120fps` di Colab T4 → `tiktok_prep`.
- Keuntungan: nol porting; dapat tampilan penuh (120fps, semua shader, Terminal Dive); linter + QA sudah jadi.
- Risiko/batas: Playwright + WebGL2 GPU di Colab **belum terbukti** (butuh proof test); 120fps = 4320 frame (render lama, sesi Colab 30–45 mnt bisa mati di tengah — perlu chunking, dan script belum mendukungnya); koreografi ditulis tangan per lagu (jam kerja authoring, bukan menit); Node ≥ 20 + Playwright Chromium harus tersedia di lane Colab.
- Langkah pertama bila dipilih: proof test kecil — render 10 dtk (1200 frame) di 1 lane Colab, ukur dtk/frame + pastikan WebGL2 jalan (bukan SwiftShader).

**Opsi B — Adaptasi ke Remotion (port format koreografi).**
Cara: pakai `choreography.js` sebagai **data** (LINES/token/timing + CAMERA_SHOTS + IMPACT_TIMES), bangun komposisi Remotion baru yang me-render scene VS Code (teks per token dengan `interpolate`/`spring`, kamera three.js dari CAMERA_SHOTS, Terminal Dive sebagai scene akhir); linter dipakai sebagai QA pra-render; render 30fps (atau 60fps) 4 lane seperti biasa; delivery pakai `tiktok_prep`.
- Keuntungan: tetap di pipeline yang sudah terbukti (lane, QA metrik, push munimation); satu stack untuk semua video.
- Risiko/batas: port besar — scene VS Code (shell, Explorer, tab, terminal, Minimap) + kamera 3D + sebagian shader; tampilan akhir hanya subset dari aslinya (DOF/Pro-Mist/halasi/subpixel butuh GLSL kustom); 120fps → 30/60fps mengurangi kehalusan yang jadi nilai jual skill ini; render 60fps = 2× frame.
- Cocok bila: Avres mau tampilan VS Code **di dalam** Remotion (mis. dicampur dengan scene lain), bukan sebagai video mandiri.

**Opsi C — Curi aturannya saja (tanpa engine).**
Cara: (1) pakai `tiktok_prep.mjs` sebagai langkah delivery standar untuk semua video kita (master Remotion → TikTok HD 60fps); (2) adopsi kuota linter sebagai checklist QA koreografi/lirik kita (verbatim kata, ≥ 5 warna sintaks, hero/bloom, variasi kamera, tanpa jeda mati > 2,5 dtk); (3) adopsi doktrin kamera (4 kurva + anti-jedag-jedug + impact hanya di puncak) ke kit kinetic-mograph — tambah preset `zolly` (dist & fov berlawanan) dan aturan float-drift saat hold; (4) pakai pola LRCLIB + Whisper `--prompt` untuk video lirik berikutnya (ganti model tiny → small/medium bila akurasi kurang).
- Keuntungan: bisa mulai hari ini, nol risiko stack baru, manfaat langsung ke semua video (bukan cuma video VS Code).
- Risiko/batas: tidak menghasilkan tampilan VS Code sama sekali — hanya disiplin + delivery yang lebih baik.

### 6.4 Rekomendasi koordinator

**Opsi C sekarang, Opsi A sebagai build berikutnya (dengan proof test dulu).**
- C memberi nilai langsung tanpa risiko: `tiktok_prep` memperbaiki semua pengiriman TikTok kita, dan doktrin kamera + linter menaikkan kualitas koreografi yang sudah kita buat di Remotion. Tidak ada alasan menundanya.
- A adalah cara yang benar bila Avres mau video VS Code beneran (tampilan itu tidak bisa ditiru murah di Remotion). Tapi jangan komit sebelum proof test 10 dtk di 1 lane Colab membuktikan Playwright + WebGL2 GPU jalan dan mengukur dtk/frame — tanpa itu, estimasi waktu render hanya tebak-tebakan.
- B hanya bila Avres secara spesifik mau tampilan VS Code menyatu dengan komposisi Remotion lain. Jangan pilih B sebagai jalan pintas menuju A — port GLSL-nya lebih mahal daripada proof test A.

---

## 7. Batas kejujuran — apa yang belum terverifikasi

- **Tidak ada render yang dijalankan, tidak ada lagu yang dicoba, tidak ada script yang dieksekusi.** Semua angka di studi ini berasal dari membaca source — termasuk kecepatan render ~16 frame/dtk (klaim penulis di `production-lessons.md`), yang belum diukur di mesin mana pun di sini.
- **Playwright + WebGL2 GPU di Colab T4 belum terbukti.** Yang terbukti di Colab kita hanya Remotion + `--gl=angle-egl`. Apakah `render_120fps.mjs` jalan di lane Colab (dan berapa dtk/frame) hanya bisa dijawab oleh proof test.
- **Versi Node di lane Colab belum dicek dalam studi ini.** Skill butuh Node ≥ 20 (native ESM); `render_120fps.mjs` butuh paket `playwright` (atau `PLAYWRIGHT_PATH`/`CHROME`).
- **Perbedaan antar dokumen (dicatat, bukan diselesaikan):**
  - Default durasi: SKILL.md = potongan klimaks 32–40 dtk; `production-lessons.md` = klip utuh kiriman buyer 25–65 dtk.
  - Rentang BPM: `extract_audio_beats.mjs` 70–165 BPM; `audio_envelopes.py` 60–160 BPM.
  - Threshold Terminal Dive: linter `panBiasY ≤ −160`; SKILL.md `≤ −180`; template memakai −215.
  - Kelengkungan monitor: dokumen menyebut 1800R; satu komentar engine menulis "1500R" (konstanta `MONITOR_CURVE_K = 0,00028` yang berlaku).
  - **MONITOR_CURVE_K: dokumen `architecture-and-shaders.md` menulis 0.00028, kode `templates/engine.js:219` memakai 0.00034 — tidak cocok; yang berlaku saat render adalah 0.00034 (dicek langsung 3 Des).**
  - Template menyebut checklist "Quality Gate v2.0" padahal linter saat ini v2.2.
  - CHANGELOG v1.0.0 menyebut "6 Deep Technical Manuals" — repo saat ini berisi 5 file referensi (Mode B + `dna-extraction-rubric.md` dihapus di v1.4.0).
- **Klaim yang tidak bisa diverifikasi dari baca saja:** "lolos 0 error 0 warning" di `gpt-6.2-astra#low` (CHANGELOG v1.3.0); kualitas hasil render ("studio-grade", "anti-burik") — belum ada frame yang dilihat; akurasi Whisper medium + prompt LRCLIB untuk lagu Indonesia (hanya ada laporan kasus salah dengar di production-lessons).
- **Perilaku skill yang BUTUH keputusan Avres per lagu:**
  - **Auto-fetch audio YouTube via yt-dlp** (SKILL.md "Zero-Stall Rule": jangan tanya, langsung download). Jangan jadikan default tanpa kata dia — sumber audio per lagu harus dia yang tentukan (file kiriman / link / judul lagu).
  - **Branding `META.author` = judul lagu** (bukan watermark seller). Berlaku per video; untuk video jualan/promo perlu keputusan eksplisit soal apa yang tampil sebagai brand.
  - **Pilihan lagu & durasi** (32–40 dtk klimaks vs klip utuh 25–65 dtk) — putuskan per lagu.
  - **Pilihan mood** (Warm TikTok-Pro vs One Dark Pro) — putuskan per lagu.
  - **Kata lirik yang dikoreksi Whisper** (khususnya lagu Indonesia) — butuh konfirmasi dia sebelum render, karena kata salah = revisi #1 menurut production-lessons.
- **Catatan untuk parent:** Avres juga bilang "sekalian install remotion" — Remotion **sudah terinstall** di `~/workspace/remotion` (4.0.535) sejak lama dan dipakai di semua video terakhir (termasuk ps61). Maksud "install remotion" itu kemungkinan bukan install ulang — parent perlu klarifikasi dengan Avres (apakah maksudnya install skill ini ke alur Remotion, atau ada yang dia kira belum terpasang).
