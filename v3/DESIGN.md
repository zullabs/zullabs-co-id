# zullabs.co.id v3 — "Lapis demi Lapis"

## Kartu konsep

- **Idea:** Zul Labs membangun semuanya lapis demi lapis: video, aplikasi, alat, sampai benda fisik.
- **Anchor:** Zul Labs benar-benar mencetak 3D (PLA/PETG, layer 0,4 mm). Merek lain tidak bisa meminjam konsep ini.
- **Metaphor:** printer FDM dan slicer: G-code, nozel panas, garis lapisan, pratinjau jalur.
- **Signature:**
  - Huruf Z 3D dicetak mengikuti scroll: nozel menelusuri tepi, lapisan teratas menyala jingga.
  - Setelah selesai, Z mendingin lalu terurai menjadi 4 lempeng, yaitu 4 pintu (Studio, Dev, Tools, 3D).
  - Saat diam, printer tetap bekerja mencetak lapisan awal (intro) dan nozel terus menelusuri jalur.
- **Emotion (3 dtk pertama):** "mesin presisi sedang bekerja untuk saya": tenang, hangat, teknis.
- **Motion verb:** *mengendap seperti filamen*. Elemen muncul dari bawah ke atas lewat clip, tidak pernah fade-up generik.
- **Screenshot:** Z setengah tercetak, lapisan atas menyala, garis pratinjau jingga di atasnya, dan HUD G-code di pojok.

## Sistem

| Peran | Hex |
|---|---|
| ground | `#0D0D0B` (bed printer gelap) |
| ground-2 | `#151512` |
| ink | `#EEEAE2` (PLA bone) |
| muted | `#8E897F` |
| line | `#2B2A26` |
| hot | `#FF5B1F` (nozel 215 °C), satu-satunya aksen |

**Huruf:**
- Archivo lebar 112–125: display industrial.
- Instrument Serif italic: suara manusia, mis. "lapis demi lapis".
- JetBrains Mono: G-code, label, dan angka.

**Grid & bentuk:**
- 12 kolom dengan gutter `clamp(16px,2vw,28px)`.
- Radius 0 pada kartu (presisi mesin); pil hanya untuk tombol.

**Gerak:**
- Ease `cubic-bezier(.2,.7,0,1)`, durasi 0,9 dtk.
- Satu pengendali (`p` = progres section `#cetak`) memetakan potongan, panas, ledakan, kamera, teks, dan HUD.

**Fase `p`:**
- 0–0,50: cetak;
- 0,50–0,58: mendingin;
- 0,58–0,70: terurai;
- 0,62–1: pintu 1–4 bergiliran.

## Uji generik

Pola situs agensi umum dihindari:
- Ganti: gradien ungu-biru dan kartu kaca. Diganti: bed printer gelap dengan satu aksen panas.
- Ganti: hero "We build digital experiences" dengan blob 3D. Diganti: objek yang benar-benar dicetak dengan logika printer (G-code nyata di HUD).

## Pustaka

Three.js r170 (MIT) dan Lenis 1.3 (MIT), disimpan sebagai salinan lokal di `v3/vendor/`. Situs tetap statis tanpa build.
