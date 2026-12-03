# Doktrin kamera — dari vscode-lyric-studio ke kit kinetic-mograph (Opsi C, 3 Des 2026)

Pemetaan aturan kamera skill vscode-lyric-studio ke kit kita
(`remotion/src/videos/mograph-test/kit.tsx` + `evalCamChain`).
Sumber: `camera-choreography.md`, `production-lessons.md`,
`templates/choreography.template.js`, `templates/engine.js`.

## 4 kurva → padanan kit

| Kurva skill | Matematika | Padanan kit | Pakai untuk |
|---|---|---|---|
| `snapOut` | ease-out eksponensial `1 − 2^(−7,2u)` | **`EZ.snapOut`** (baru, port langsung, 3 Des 2026) | Dive pembuka, landing close-up dramatis |
| `whip` | easeInOutQuint + `whipEnergy` | `EZ.whip` (sudah ada) | Ganti bar/frasa, lompatan baris |
| `zolly` | S-curve kubik, `dist` & `fov` berlawanan arah (dist 345→222, fov 35→49) | **`zollyPair()`** (baru, 3 Des 2026) — analog 2D: subjek scale-up, background counter-scale + counter-translate | Kata emosional, 1× per video |
| `float` | spline Catmull-Rom multi-sumbu | Drift sin/cos yang sudah dipakai di scene (contoh: glow Scene A MographTest) | Membaca lirik / drift chorus, Steadicam tanpa bobot |

Pemetaan yang sudah ada sebelumnya: `amTail`/`amMid`/`amSym`/`amSmooth`/`amOut`
tetap jadi standar estafet; `snapOut` ≈ `amOut` + spring (kini ada kurva
aslinya); `float` ≈ drift yang sudah ada.

## Aturan yang langsung berlaku untuk kit kita

1. **Kamera tidak boleh diam > 2,5 dtk.** Saat hold pun ada drift `float` pelan.
   (Sejalan dengan aturan kit: maks ±6 frame tanpa perubahan visual.)
2. **Impact hanya di puncak asli** (vokal / snare / drop musik). DILARANG memompa
   zoom di tiap ketuk bass (jedag-jedug). Nilai impact naik ke klimaks.
3. **Satu gerakan per shot, satu arah per frasa.** Yaw selang-seling kiri-kanan
   antar frasa; roll dikopel pelan dengan yaw (maks ±9°).
4. **Overlap estafet 65–84%** (aturan kit yang sudah ada) — gerak berikut mulai
   sebelum gerak sebelumnya selesai, kecepatan total tidak pernah 0.
5. **Transisi = slide + crossfade 15–30 frame, bukan hard cut.** Rekomendasi
   studi: default overlap `Trans` 8 → 15 frame (sudah dipakai di Ps61Short;
   default kit tetap 8 — ubah per komposisi, bukan global).
6. **Terminal Dive / outro:** 3–4 dtk terakhir = masuk ke panel akhir
   (whip + pull-back lebar ke hitam), bukan hard cut mendadak.

## Batas kejujuran

- `zollyPair` adalah **analog 2D**, bukan dolly-zoom sungguhan — di dunia 2D
  tidak ada fov. Efeknya: subjek tetap di framing sementara latar "bernapas".
  Jangan klaim ini zolly asli.
- `snapOut` adalah port eksak kurvanya; konteksnya (dive 3D) tidak ikut.
- Aturan "kamera sinkron ±0,35 dtk dengan baris" hanya berlaku penuh untuk
  video lirik; untuk video non-lirik, padanannya adalah checklist di
  `QA-CHECKLIST.md` (≥ 50% baris punya gerakan kamera di awal baris).
