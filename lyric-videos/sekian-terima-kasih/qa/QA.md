# QA — "Sekian, Terima Kasih" (lyric-rangga) — 3 Des 2026 ~22:5x

## Lint
`lint_choreography.mjs --lyrics word_timings.json`: **0 errors, 0 warnings**
(13 lines, avg 6.22 tokens/line, 18 camera shots, 8 syntax colors,
8 hero tokens, 4 snapIn, microUI ghost 2 / select 5 / tooltip 2 /
autocomplete 1 / liveReplace 1 / badge 1, Terminal Dive true.)

## Contact sheet (lokal, SwiftShader stills)
Script: `qa-sheet.mjs` (12 frame) + `qa-two.mjs` (2 frame outro).
Server up, meta duration 21.68 / totalFrames 2602 / title sekian.ts,
12/12 seek finite, **0 console errors** (envelopes + audio + font ke-load).

| t | Isi | Verdict |
|---|-----|---------|
| 0.50 | intro wide, hampir hitam | by design (bukaan wide dist 760) |
| 2.00 | `cinta.boleh(` mulai ketik | PASS |
| 4.00 | `"saja mati"` + caret | PASS |
| 6.00 | `rangga` + tooltip "nama: Rangga" | PASS |
| 8.50 | `"jalan sendiri"` pasca-liveReplace + seleksi teal | PASS |
| 10.80 | `di.salahSatu(` rap mulai | PASS |
| 12.50 | `itu.saya.dikatain` ketik | PASS |
| 13.50 | `haram("tau") &&` + `anak.gak.pernah` | PASS |
| 15.30 | `return kampanye` ketik | PASS |
| 17.40 | `"Pak P` + tooltip "kepada: Pak Prabowo" + seleksi | PASS |
| 18.60 | `sudahAda` + dropdown IntelliSense 3 item, TIDAK terpotong | PASS |
| 20.30 | Terminal Dive: `bun run sekian.ts`, blur | by design (dive + rack-focus outro) |
| 20.60 | dive lanjut, `done` belum muncul | by design |
| 21.30 | pull-out: semua kode + terminal (`done — 0 errors` hijau) | PASS |

## Catatan jujur
- Frame macro hanya menampilkan ujung baris aktif di sekitar caret —
  itu format engine-nya (sama seperti frame referensi proof test), bukan cacat.
- Outro (20.30–20.60) blur selama dive — rack-focus outro bawaan template
  (shift 62, sama seperti template). Baris `✓ done — 0 errors` tetap terbaca
  di pull-out 21.30. Tidak diubah: mengubah focus engine tanpa paham
  mekanismenya berisiko merusak look yang sudah benar.
- Audio belum didengarkan siapa pun (seperti biasa).
