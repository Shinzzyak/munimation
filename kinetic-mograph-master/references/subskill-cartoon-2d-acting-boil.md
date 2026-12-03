# Hand-Drawn 2D Acting, Boiling Ink & 3-Layer Audio Engine

Panduan teknis inti untuk Mode 1 (`cartoon-story-short`): Canvas 2D `window.renderAt(t)` @ 24fps dengan boiling ink 12fps deterministik dan audio prosedural 3-layer.

## 1. Per-Element Deterministic Boil (12fps on 24fps)

Jangan pernah memakai `Math.random()` global. Setiap elemen wajib punya stream RNG deterministik sendiri berdasarkan `(key, boilIdx)` di mana `boilIdx = Math.floor(t * 12)`:

- Benda bergerak & garis tinta memakai `rng(key, boilIdx)` -> garis bergoyang hangat setiap 2 frame di 24fps.
- Posisi elemen tetap (bintang, titik rumput, tekstur kertas) memakai `staticRng(key)` -> tidak pernah melompat.
- Kamera (`camX`, `camY`, `camZoom`) dan cahaya aditif (`globalCompositeOperation = 'lighter'`) selalu memakai waktu kontinu `t` (24fps penuh).

## 2. Handmade Cel Paint Recipe

Urutan menggambar objek karakter agar terlihat buatan tangan, bukan vektor kaku:

1. **Base fill sedikit bergeser** (+2px) dengan `wobblyPath` agar terasa seperti cat di bawah tinta.
2. **Clip ke dalam badan** lalu tambah:
   - *Light pool* hangat di kiri-atas.
   - *Darker settle* di bagian bawah.
   - Cahaya pantulan dinamis dari sumber cahaya aditif (mis. kunang-kunang / lampu).
3. **Outline tinta digambar TERAKHIR** dengan 2 pass: pass utama (lebar penuh, warna tinta gelap seperti `#231b2e`) + pass kering tipis (`globalAlpha = 0.32`, lebar 60%, jitter 1.25x).
4. **Paper grain overlay** statis (`globalCompositeOperation = 'overlay'`) + vignette lembut di atas seluruh kanvas.

## 3. Closed-Form Acting Helpers

- **`emotions(t, keys)`**:
  - 0.10 dtk sebelum pergantian emosi: `squint` naik ke 1 (mata merem).
  - Tepat di titik pergantian: ekspresi ditukar saat mata tertutup.
  - 0.14 dtk sesudahnya: mata membuka kembali (`squint` turun ke 0) disertai *take* overshoot selama 0.42 dtk.
  - Tambahkan kedipan alami periodik tiap ~2.6 dtk agar karakter tidak pernah terlihat mati.
- **`jumpArc(t, tCrouch, tLaunch, tLand, jumpH)`**:
  - Fase antisipasi: crouch (`sq` turun ke ~0.74, badan sedikit miring belakang).
  - Fase udara: parabola `4 * p * (1 - p) * jumpH`, stretch di awal (`sq ~ 1.26`), rotasi mengikuti arah gerak.
  - Fase mendarat: damped spring squash-and-stretch (`exp(-p * 5.2) * cos(p * pi * 2.2)`) + bayangan kontak membesar kembali.
- **Eyes-First Rule**: gerakkan pupil (`eyeDx`, `eyeDy`) 0.15-0.30 dtk SEBELUM badan atau emosi bereaksi agar penonton langsung tahu ke mana karakter melihat.

## 4. 3-Layer Procedural Audio (`mix_audio.py`)

Bangun `mix.wav` (48 kHz stereo) dari satu timeline bersama:

1. **Ambience Bed**: filtered noise (angin/ruangan) + pola halus berulang (jangkrik/hujan) di level rendah (-28 sampai -22 dB).
2. **Material-Matched Foley**: sintesis bunyi sesuai benda nyata (keramik = sine pendek 1.4-2.1 kHz decay cepat; rumput/jatuh = pitch-drop 135->42 Hz + burst noise; lonceng/sparkle = harmonik 1x/2x/4x decay eksponensial; whoosh = bandpass noise berselubung sinus).
3. **Original Score + 2 Real Silences**: kosongkan melodi 0.30-0.70 dtk tepat sebelum momen lompatan/klimaks agar foley dan nada pertama setelah hening terasa sangat berdampak.
4. **Mastering**: jalankan `ffmpeg -af loudnorm=I=-14:TP=-1.5:LRA=11` saat muxing ke MP4 final.
