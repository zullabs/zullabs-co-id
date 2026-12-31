# zullabs.co.id v3.5 — "Lapis demi Lapis × Studio Showcase"

Pembaruan opsi **1A**: mempertahankan identitas khas v3 *"Lapis demi Lapis"* (Three.js r170 + Lenis), memadatkan panggung cetak 3D agar pengunjung cepat masuk ke layanan & karya, lalu mengadopsi DNA showcase visual **RunwayML** (media penuh & antarmuka tenang) + kartu terstruktur **Framer** (permukaan arang `#141414`, border hairline `#262626`, tombol pil kontras tinggi) dan memecah alur jualan ke halaman khusus per jasa.

## Kartu konsep

- **Idea:** Satu studio rekayasa yang membangun produk digital dan visual lapis demi lapis — dari video demo SaaS & iklan AI, website & aplikasi mobile, hingga benda cetak 3D.
- **Anchor:** Hanya Zul Labs yang memadukan tiga lini kerja nyata dalam satu atap PT Perorangan Indonesia (PT Zul Labs Teknologi, NIB `1810260016169`) dengan bukti terverifikasi: Upwork 5,0 ★ Top Rated, produk SaaS tayang (`TitikBilas`, `GasPDF`), dan printer FDM fisik.
- **Metaphor:** Bed printer presisi + layar monitoring ruang sunting (RunwayML cinema frame + Framer dark artboard).
- **Signature (dipertahankan & dipadatkan):**
  - Huruf Z 3D dicetak mengikuti scroll, kini dalam rentang padat **`310vh`** (desktop) / **`280vh`** (mobile) — bukan `760vh` — sehingga panggung tetap memukau tanpa menahan pengunjung terlalu lama.
  - Di layar pertama (above the fold), pengunjung langsung bisa melompat ke halaman jasa (`/video/`, `/web-app/`, `/cetak-3d/`) atau melihat Showreel.
- **Emotion (3 dtk pertama):** Presisi, meyakinkan, dan langsung jelas jasa apa yang bisa dibeli hari ini.
- **Motion verb:** *mengendap seperti filamen* (clip-path reveal dari bawah ke atas, ease `cubic-bezier(.2,.7,0,1)`).

## Sistem Desain (Warisan v3 + RunwayML + Framer)

| Peran | Hex | Referensi |
|---|---|---|
| `ground` | `#0D0D0B` | Bed printer gelap (v3) |
| `surface-1` | `#141414` | Kartu & panel showcase (Framer) |
| `surface-2` | `#1B1B18` | Panel hover / sorotan halus |
| `ink` | `#EEEAE2` | Teks utama PLA bone (v3) |
| `muted` | `#9A9489` | Teks pendukung kontras ≥ 5.5:1 di `#0D0D0B` |
| `line` | `#272724` | Garis batas tipis 1px (RunwayML/Framer) |
| `hot` | `#FF5B1F` | Satu-satunya aksen chromatic (nozel 215 °C) |

**Tipografi:**
- **Display & UI:** `Archivo` variable (`wdth 62..125`, `wght 300..900`) dengan negative tracking `-0.03em` s.d. `-0.04em` (gaya poster Framer/RunwayML).
- **Suara Manusia / Editorial:** `Instrument Serif` italic untuk aksen frasa kunci.
- **Teknis / Data / Harga:** `JetBrains Mono` untuk G-code, metadata durasi, harga, dan angka tabular.

**Aturan anti-tampilan-AI:**
- Maksimal **1 warna aksen** (`#FF5B1F`); nol gradien ungu-biru generik; nol shadow neon melayang.
- Radius tajam terukur (`0px` pada frame video full-bleed RunwayML, `12px` pada kartu paket Framer, `999px` pil hanya untuk tombol aksi & filter).
- Media karya nyata (video MP4 + screenshot asli produk), nol screenshot palsu buatan CSS.

## Arsitektur Halaman & Funnel Penjualan

1. **`/` (Beranda — Pintu Masuk & Showreel)**
   - Navbar responsif + **mobile drawer menu** (memperbaiki bug menu hilang di `< 820px`).
   - Hero 3D "Lapis demi Lapis" (padat `310vh`) + pintasan cepat ke 3 jasa utama (`/video/`, `/web-app/`, `/cetak-3d/`).
   - **Trust Strip 1 baris** (PT Zul Labs Teknologi NIB resmi · Upwork 5,0 ★ Top Rated · 4 Kredensial Terverifikasi Credly & Fortinet NSE 3).
   - **Pintu Jasa (Framer Bento Cards):** 3 kartu jasa utama (`Video & Iklan AI`, `Website & Aplikasi`, `Alat & Cetak 3D`) lengkap dengan estimasi harga mulai & tautan langsung ke halaman masing-masing.
   - **Showcase Karya (RunwayML Cinema Grid):** Filter kategori (`Semua`, `Video & Iklan`, `Web & Aplikasi`) + Showreel 2026 besar + Relayline, Kova, TitikBilas, GasPDF, NOOR, LUMA dengan pemutar video inline & kontrol suara/lightbox.
   - **Daftar 11+ Proyek Terverifikasi**, **Ulasan Asli Upwork**, **Cara Kerja 3 Lapis**, dan **CTA WhatsApp Pintar** (pilih layanan → pesan WA pra-isi otomatis).
2. **`/video/` (Halaman Jualan Jasa Video Editing, Demo SaaS & Iklan AI)**
   - Hero + Showreel 2026 penuh dengan kontrol putar/suara.
   - Galeri karya video per kategori (SaaS Launch 16:9: Relayline, Kova, PulseFlow; Explainer: Decoy Effect; Iklan Vertikal 9:16: NOOR, LUMA).
   - 3 Paket Jasa (Reels & Iklan 9:16 · Launch & Demo Produk ⭐ · Seri Tutorial & Onboarding) dengan harga transparan ID + opsi proyek global, estimasi waktu, & tombol pesan WA per paket.
   - FAQ khusus klien video & CTA akhir.
3. **`/web-app/` (Halaman Jualan Jasa Pembuatan Website, Aplikasi Mobile & Integrasi AI)**
   - Hero + showcase produk live (`TitikBilas` + Demo 1-Klik, `GasPDF`, `Jejak3D`, `Interactive Character Hero`, `SupervisiAja`).
   - 3 Paket Jasa (Landing Page Interaktif Kelas Studio ⭐ Rp2.900.000 promo / Rp4.500.000 normal · Asisten Chat AI & Otomasi UMKM mulai Rp1.500.000 · Aplikasi Mobile Flutter / Web App & SaaS Custom).
   - Blok **"Standar Keamanan & Kredensial Terverifikasi"** (Fortinet NSE 3, IBM Cybersecurity Fundamentals, AttackIQ AI Security, Cisco Modern AI & Cybersecurity, Elements of AI + tautan verifikasi Credly).
   - FAQ & CTA WA per paket.
4. **`/cetak-3d/` (Halaman Jasa Cetak 3D Presisi)**
   - Memindahkan katalog 6 produk + panduan bahan PLA/PETG + pengiriman seluruh Indonesia ke halaman sendiri agar beranda tetap tajam di jasa digital.
   - CTA utama ke **WhatsApp pra-isi kirim file STL/3MF/OBJ** (bukan hanya `mailto:`), tetap menyertakan atribusi Wikimedia yang jujur.

## Pustaka & Performa

- Tetap statis murni tanpa build step (HTML + CSS + ES Modules), kompatibel penuh dengan GitHub Pages.
- Vendor lokal: Three.js r170 (MIT) + Lenis 1.3 (MIT) di `v3/vendor/`.
- Shared CSS: `v3/site.css` (token + base + beranda) & `v3/pages.css` (komponen halaman jasa, kartu Framer, pemutar video RunwayML, lightbox, mobile drawer, WA brief builder).
- Shared JS: `v3/ui.js` (navigasi mobile, filter karya, pemutar video inline/suara + lightbox, generator link WA pra-isi).
