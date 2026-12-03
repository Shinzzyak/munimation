# Checklist QA koreografi / lirik (Opsi C, 3 Des 2026)

Diadaptasi dari Quality Gate v2.2 (`lint_choreography.mjs`) skill
vscode-lyric-studio ke pipeline kita (Remotion + Colab T4). Bukan linter
otomatis — checklist yang dicek manusia di stills QA / baca frame file jadi.
Angka ambang diambil dari kode linter, bukan dari klaim dokumen.

## Verbatim & kata

- [ ] Kata yang dinyanyikan muncul dalam urutan vokal yang sama persis.
      Tidak ada kata karangan yang tidak dinyanyikan (mis. `.decline()`).
- [ ] Kata kode yang cocok dengan lirik ≥ 65% (kata glue `const`/`if`/`return`
      dikecualikan).
- [ ] Lirik Indonesia yang rawan salah dengar Whisper ("berpagi"→"berbagi",
      "jalan"→"dalam", "perih"→"pilu") sudah dikonfirmasi ke Avres sebelum render.
- [ ] Tidak ada pola karaoke: jangan bungkus semua baris dalam satu string
      / `phrases.map(...)` / `l("...")`.

## Granularitas & variasi

- [ ] Rata-rata ≥ 4,2 token/kata per baris; ≤ 55% baris punya ≤ 3 token.
- [ ] ≥ 5 warna/kelas visual berbeda dipakai (sintaks / aksen / hierarki).
- [ ] ≥ 55% baris TIDAK diawali token pertama yang sama (anti wrapper spam).
- [ ] Token 1–2 huruf tidak diregang > 0,70 dtk (maks 1 kejadian).

## Momen puncak (hero / bloom)

- [ ] ≥ 4 momen hero (kata/frasa yang dibloom / diperbesar / di-slam).
- [ ] Nilai hero tidak semuanya sama persis — skala naik ke klimaks.
- [ ] Minimal 2× "snap-in" (elemen masuk cepat + settle panjang).

## Micro-UI / variasi visual (bila ada di video)

- [ ] ≥ 2 ghost text / teks bayangan, tampil ≥ 0,35 dtk sebelum diterima.
- [ ] ≥ 4 seleksi/highlight, masing-masing tahan 0,8–1,8 dtk.
- [ ] ≥ 2 tooltip / kartu info, tampil 1,2–2,8 dtk.
- [ ] ≥ 1 autocomplete / dropdown, ≥ 3 item, tidak terpotong tepi frame.
- [ ] ≥ 1 live-replace (kata lama → kata baru) + ≥ 1 badge/error lens.

## Kamera & sinkronisasi

- [ ] ≥ 50% baris lirik punya gerakan kamera dalam ±0,35 dtk dari awal baris.
- [ ] Kamera tidak diam > 2,5 dtk — saat hold pun ada drift pelan.
- [ ] Gerakan kamera bervariasi (yaw/pitch/posisi unik — bukan loop robotik).
- [ ] Impact (zoom/punch) HANYA di puncak asli (vokal/snare/drop), bukan di
      tiap ketuk bass. Nilai impact naik ke klimaks, tidak datar.
- [ ] Gap antar shot kamera 0,28–3,0 dtk.

## Layout & akhir

- [ ] Tidak ada baris teks > 42 karakter yang menabrak elemen lain / tepi frame.
- [ ] Baris terakhir bersih di atas elemen bawah (terminal / waveform).
- [ ] Outro ada: pull-back lebar ke hitam, bukan hard cut mendadak.
- [ ] Durasi: sweet spot 30–40 dtk untuk klip klimaks; > 45 dtk harus ada alasan.
