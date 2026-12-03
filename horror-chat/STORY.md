# Animasi Horor: "PC 7" — Story + Direction Boards

**Brief Avres (4 Des 2026 ~02:07):** animasi horor tema orang ngobrol —
ada orang ngobrol yang ceritain cerita horor, dan ceritanya dianimasiin.
Paket: kinetic-mograph V7 + pembelajaran animasi sebelumnya + Google AI Studio speech.

**Koreksi Avres 02:12:** cerita pertama ("Ketokan Tiga Kali") DITOLAK — pasaran.
Ditulis ulang pakai skill `cerita-anti-pasaran` (terinstall di
`~/workspace/custom-skills/local-cerita-anti-pasaran/`). Ide pertama yang muncul
(ketokan pintu, jejak basah, rekaman suara sendiri, "jangan dibuka") dibuang semua —
itu ide yang muncul di kepala semua orang. Nama Raka/Dimas + pola twist lama tidak dipakai ulang.

**Format yang me propose:** 1080x1920 vertikal, ~60 detik, Bahasa Indonesia.
1 suara VO (Bimo) + lawan bicara tampil sebagai teks chat di layar (tanpa VO).
Delivery TikTok HD 60fps via `tiktok_prep`.

---

## Cerita: "PC 7"

Jam 3 pagi. Warnet lantai dua sepi. Bimo jaga malam, nyeduh kopi — dua gelas,
kayak biasa. Gelas kedua buat meja sebelah. Kosong, tapi dia tetap nyeduhin.

Layar PC 7 nyala sendiri. "dika_07 is typing..."

Bimo duduk. Dia udah hafal: tiap malam jam segini, akun itu login sendiri.

dika_07: "masih main game itu?"
Bimo: "udah jarang. lu siapa sih?"
dika_07: "lu yang tiap malem nyeduhin kopi dua gelas, kan?"
Bimo diam. Cuma satu orang yang tau kebiasaan itu. Adiknya. Yang udah setahun nggak ada.

dika_07: "gw udah boleh pulang belum?"
Bimo ngetik, tangannya berhenti di atas keyboard. Terus dia ngetik:
"boleh. pulang ya, Dik."
PC 7 logout. Layar gelap.
Bimo ngeliat gelas kedua. Kosong.

### Uji skill (§2.4)
"Bimo ingin adiknya kembali, tetapi yang kembali hanya akun warnet adiknya
yang login sendiri tiap jam 3 pagi, sehingga dia harus memilih antara terus
mengobrol atau mengucapkan selamat tinggal."
— Tidak bisa dipindah ke latar lain tanpa rusak (PC 7 + kopi dua gelas +
username `dika_07` semuanya penopang).

### Detail yang ditanam & terbayar (§3)
1. **Kopi dua gelas** (kebiasaan kecil Bimo) → gelas kedua KOSONG di akhir:
   adiknya beneran ada di sana, minum kopinya, tiap malam.
2. **Username `dika_07`** → angka 07 bukan acak: itu nomor PC tempat adiknya
   dulu selalu duduk.

### Aturan ancaman (§6 horor)
- PC 7 login sendiri tiap jam 03:00, akun itu cuma ngobrol — tidak pernah
  mengancam, tidak pernah muncul wujudnya.
- Dimulai dari hal normal yang sedikit salah (warnet sepi, satu layar nyala sendiri).
- Ketakutan terkait kehilangan, bukan jumpscare.

---

## Naskah video (beat + visual + suara)

| # | Visual | Audio / Dialog | Catatan |
|---|---|---|---|
| 1 | Wide warnet malam: deretan PC gelap, 1 layar nyala (PC 7). Jam dinding 03:00. | Ambience: kipas PC, hujan tipis di jendela. | Hook 3 dtk: layar nyala sendiri. |
| 2 | Bimo nyeduh kopi, dua gelas. Gelas kedua ditaruh di meja sebelah (kosong). | SFX: air panas, sendok. | Kebiasaan kecil — detail 1 ditanam. |
| 3 | Close-up layar PC 7: "dika_07 is typing..." | SFX: ketik keyboard (satu jari, pelan). | Bimo duduk, udah hafal. |
| 4 | Chat tampil: "masih main game itu?" — Bimo jawab (VO): "udah jarang. lu siapa sih?" | VO Bimo + SFX ketik. | |
| 5 | Chat: "lu yang tiap malem nyeduhin kopi dua gelas, kan?" | *HENING 1 (0,7 dtk, musik mati)* — Bimo diam. | Ancaman ketahuan: dia tau kebiasaan Bimo. |
| 6 | Close-up Bimo, lampu redup. Kilas: kursi PC 7 dulu diduduki adiknya (tanpa nunjukin muka). | VO Bimo pelan: "Cuma satu orang yang tau itu." | Wujud ancaman ditahan — tidak ada penampakan. |
| 7 | Chat: "gw udah boleh pulang belum?" | *HENING 2 (1 dtk)* — push-in ke keyboard. Tangan Bimo berhenti. | |
| 8 | Bimo ngetik (VO pelan): "boleh. pulang ya, Dik." — PC 7 logout, layar gelap. | SFX: klik logout, hening. | Akhir ditentukan pilihan Bimo. |
| 9 | Frame penutup: gelas kedua — KOSONG. Uapnya sudah hilang. | Musik mati total, 1 dtk hening, cut. | Detail 1 terbayar. Frame tajam sampai akhir. |

**Aturan v7 yang nempel:** 2 momen hening nyata (beat 5 & 7), -14 LUFS,
readcheck per baris chat, tidak ada hold beku (creeping push-in tiap hold),
CENTER near_static ≤6,0%.

---

## 3 Direction Board (pilih satu)

### Board A — Cartoon 3D Diorama — **DIPILIH Avres 4 Des 02:19 (ganti dari Board C)**
- **Engine:** cartoon-3d-short (three.js + Remotion, template BridgeShort) — TERBUKTI.
- **Look:** warnet malam 3D: Bimo bean-head di meja kasir, deretan PC gelap,
  PC 7 menyala, uap kopi, hujan di jendela. Chat tampil sebagai overlay layar.
- **Kenapa:** paling sinematik, "orang ngobrol" kelihatan beneran.
- **Risiko:** build dunia warnet 3D malam paling berat, render paling lama.
- **Catatan:** aturan skill "English only / no captions" itu buat video kapal —
  video ini Bahasa Indonesia sesuai brief Avres (brief menang). Chat `dika_07`
  tampil sebagai layar PC diegetic, bukan caption.
- **Status:** build jalan (koordinator engine + stills QA); VO Bimo paralel via AI Studio web.

### Board B — Kinetic Mograph + Chat UI (REKOMENDASI ME)
- **Engine:** kinetic-mograph V7 kit (Remotion, `mograph_kit.tsx`) — TERBUKTI.
- **Look:** layar chat yang jadi filmnya: bubble mengetik, "is typing...",
  kinetic typography buat baris kunci, Bimo tampil di sela (close-up gelap) +
  props minimal (gelas kopi, layar PC 7). Sangat Shorts-native — format chat-horor
  memang begitu adanya.
- **Kenapa:** cerita ini lahir sebagai chat — board ini terjemahan paling langsung,
  paling cepat dibangun, paling ringan di render.
- **Risiko:** kurang sinematik dibanding A; dunia warnet cuma kebayang dari sela.

### Board C — 2D Boiling Ink (PALING HOROR) — **DIPILIH Avres 4 Des 02:16**
- **Engine:** v7 Sub-Skill B1 (Canvas 2D `window.renderAt(t)`, boiling ink 12fps) — BARU.
- **Look:** kertas hitam, garis tinta putih menggeliat, layar PC 7 sebagai
  satu-satunya cahaya, uap kopi sebagai goresan tinta.
- **Kenapa:** look paling pas sama tema horor (scratchy, nggak nyaman).
- **Risiko:** engine BELUM PERNAH dibangun di pipeline ini — butuh proof test dulu.
- **Status:** proof test jalan — stills lokal + klip 3-5 dtk Colab T4. File: `horror-chat/proof/`.
- **DIBATALKAN 4 Des 02:19 — Avres ganti ke Board A.** Stills proof (3 frame, PASS) tetap jadi referensi visual komposisi warnet + PC 7. Koordinator klip gerak ditutup sebelum jalan.

---

## Suara (Google AI Studio speech) — status benar

- **TTS = Google AI Studio WEB, me yang generate sendiri via browser pakai akun
  GSuite Avres** (bukan API — tidak ada key di VM). VO kapal (Zubenelgenubi)
  dibuat dengan cara yang sama.
- Buat video ini: **cuma 1 suara VO** (Bimo). Lawan bicara (`dika_07`) tampil
  sebagai teks chat di layar — tanpa VO, tanpa makan kuota.
- **Ekspresi per baris (koreksi Avres 02:21 + 02:23 — AI Studio TTS ada style prompt
  DAN tab Expression di kanan dengan tag inline `<argh>` `<cackle>` `<breath>`):**
  1. `<breath> Jam tiga pagi. Warnet lantai dua sepi.` — napas capek dulu, narasi larut malam.
  2. `Udah jarang. <argh> Lu siapa sih?` — geraman frustrasi sebelum curiga.
  3. `<breath> Cuma satu orang yang tau itu.` — tarikan napas kaget, sadar.
  4. `<breath> Boleh. Pulang ya, Dik.` — napas pelan sebelum melepas.
  - `<cackle>` TIDAK dipakai — Bimo tidak pernah ketawa di cerita ini.
- Kuota free tier AI Studio: 10 req/hari (per 3 Nov 2026) — 1 suara, beberapa take, aman.

## Langkah berikut (setelah Avres pilih board)

1. VO Bimo (AI Studio web, akun GSuite Avres) + word timings.
2. Storyboard + 1 style frame (cek visual dulu sebelum render penuh).
3. Build engine (per file owner, kayak build kapal).
4. Stills QA → render 4 lane Colab T4 → tiktok_prep → QA frame → kirim.
