# Sub-Skill: 3D OLED Code & Lyric Typography (Integrasi `vscode-lyric-studio`)

Sub-skill modular di dalam `kinetic-mograph-master` V5. Memberikan kemampuan menyisipkan elemen *coding/terminal/lyric typography* bergaya monitor OLED lengkung 3D — baik sebagai **animasi selingan (cutaway)** di video mograph biasa, maupun sebagai **mode produksi penuh** saat user meminta lyric/coding edit.

---

## 1. Kapan Dipakai (2 Mode Eksekusi)

### Mode A — Animasi Selingan / Cutaway (15%–30% Durasi di Video Umum)
Pertimbangkan secara proaktif saat membuat video promo, SOP, trading/EA, otomasi, atau explainer yang punya momen teknis/emosional kuat:
- **Code/Script Beat**: Menampilkan 2–4 baris kode nyata (Pine Script, Python, TypeScript, JSON config) dengan *syntax highlighting* penuh warna + kursor aktif + *Copilot ghostText* -> `[Tab]` snap-in.
- **Live Replace Punchline**: Mengganti kata salah -> benar secara *live* di atas baris kode/teks (mis. `"tebak_arah"` -> `"konfirmasi_OB"`, atau `"emosi"` -> `"SOP_5_langkah"`) disertai *Error Lens* merah -> hijau.
- **Terminal Dive Closing/Transition**: Menukik cepat (`whip`) ke panel terminal gelap (`$ run strategy --verify` -> `✓ done — 0 errors`) lalu *snapOut* ke logo/CTA utama.
- **Aturan Ketat Mode A**: Jangan menelan seluruh identitas visual video utama; gunakan hanya sebagai 1–2 beat kontras (mis. *polarity flip* ke `#000000` OLED) lalu kembali ke dunia visual produk.

### Mode B — Mode Penuh 3D Curved OLED Coding Lyric Video
Gunakan hanya bila user secara eksplisit meminta video lirik, edit *coding typography*, atau gaya VS Code 3D OLED:
- Wajib pakai aturan optik, penulisan kode verbatim, dan Quality Gate `Quality Gate Linter (`references/subskill-vscode-oled-lyric.md`)` di bawah ini.

---

## 2. Hukum Optik & Geometri 3D Curved OLED

1. **Pure `#000000` Void & Zero Gradients**: Latar luar mutlak `#000000`, permukaan editor `#030406`, terminal `#040508`, sidebar `#050609`, divider `2px #161b24`. Tidak ada kabut abu-abu atau gradien neon generik.
2. **Geometri Lengkung 1800R**: `curveZ(wx) = wx * wx * 0.00028` (sinkron antara focus solver kamera CPU dan vertex shader GPU agar fokus makro tetap terkunci pada sudut `yaw` ekstrem `±0.50 rad`).
3. **Stack Post-Processing Sinema**:
   - **32-Tap `f/1.4` Bokeh DOF**: fokus ketat tepat pada posisi 3D kursor mengetik aktif + *rack-focus pull* saat transisi act.
   - **Tiffen Black Pro-Mist 1/4 + Kodak Vision3 Crimson Halation**: pendaran optik halus hanya di sorotan `hero` (`hero: 1.15–1.55`), tidak merusak hitam `#000000`.
   - **Analytic Anti-Moiré RGB Subpixel Lattice**: garis subpiksel OLED R-G-B muncul di *macro close-up*, hilang bersih tanpa moiré di *wide shot*.
   - **35mm Grain Ter-Masker**: hanya diterapkan pada piksel terang (`luma > 0.02`).
4. **Native IDE Branding Only**: Taruh judul/brand di chrome asli IDE (Titlebar, Explorer root, tab kedua, Breadcrumbs, prompt Terminal, Status Bar, monitor chin) — dilarang menaruh teks watermark/GitLens palsu di samping baris kode.

---

## 3. Aturan Penulisan Kode & Lirik (Verbatim Left-to-Right)

- **Dilarang Karaoke Loop (`phrases.map`) & Dilarang Parafrase**: Setiap baris harus ditulis tangan sebagai kode idiomatik nyata (TypeScript/Python/Pine) dengan **≥ 5 kelas warna sintaks** (`kw`, `fn`, `obj`, `orange`, `danger`, `teal`, `strGold`, `strGreen`, `brGold`, `brViolet`), indentasi bertingkat nyata (`2 -> 4` spasi), dan 1–2 baris kosong pemisah bait.
- **Urutan Kata Kronologis 100% Sesuai Vokal**: Jangan pernah membalik urutan kata atau mengarang kata yang tidak dinyanyikan. Gabungkan frasa kerja dengan `camelCase` (`dontWanna`, `waitFor`) — **maksimal 1–2 titik per rantai** (dilarang `but.i.dont.wanna.feed`).
- **Prettier-Clean**: Selalu ada spasi setelah koma dan di sekitar operator; panjang baris `<= 41` karakter (termasuk indent) agar tidak menabrak Minimap; maksimal 19 baris tanpa scroll (`scrollKeepRow: 14`).

---

## 4. Micro-UI Storytelling Craft (Wajib Bermakna, Bukan Dummy)

- **`ghostText` + `[Tab]`** (`>= 2x`): melengkapi ekor frasa bermakna (`>= 4` karakter, ditahan `>= 0.35s` sebelum `tAccept` + `snapIn: true`).
- **Selection Highlight (`#2dd4bf`)** (`>= 4x`): blok sorotan per token selama `0.8–1.8s`.
- **Floating `tooltip`** (`>= 2x`): tipe/signature hover selama `1.2–2.8s`.
- **3D `autocomplete` IntelliSense** (`>= 1x`): `anchorChar <= 24`, minimal 3 item `{ kind, color, label, sig }`, **wajib dipasangkan dengan camera pullback** (`dist: 345–385`, `panBiasY: -28..-38`) agar dropdown tidak pernah terpotong tepi layar.
- **`liveReplace` + `squiggle` Error Lens** (`>= 1x`): mengganti kata kontras nyata (`oldText.length >= 3`), bukan placeholder `'...'`.
- **Terminal Dive Ending (3–4 dtk terakhir)**: `whip` ke panel Terminal (`panBiasY: -215`, `dist: 245–268`), ketik command, picu `0.22s` glitch error lalu bersihkan jadi `✓ done — 0 errors`, tutup dengan `snapOut` wide (`dist: 690–790`).

---

## 5. Kamera 4-Act & Deterministic Pipeline

- **4 Kurva Kamera**: `snapOut` (opening dive / slam-out), `whip` (pergantian frasa/act), `zolly` (dolly-zoom `dist 345 -> 222` + `fov 35° -> 49°` di klimaks), `float` (Steadicam drift).
- **Kerapatan Shot**: 1 shot tiap `1.2–2.0s` (tidak boleh ada jeda `> 2.5s` atau `< 0.30s`), dilarang mengulang nilai `|yaw|` / `pitch` / `impact` secara mekanis.
- **Quality Gate Wajib (Mode B)**:
  1. Jalankan `node Quality Gate Linter (`references/subskill-vscode-oled-lyric.md`) <choreography.js> --lyrics <official_lyrics.txt>` hingga `0` error.
  2. Tangkap contact sheet `6x2` (`?capture=1` + `window.__seek(t)`) dan periksa visual (0 clipping IntelliSense, 0 kode masuk terminal, `#000000` bersih).
  3. Render 120fps deterministik via Playwright + FFmpeg, lalu konversi ke TikTok HD 60fps via `node references/tiktok-hd-prep-mjs.md`.
