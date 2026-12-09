# Prompt: Hero UMKM Keripik Balado — kepingan memantul & pemilih level pedas

## Peran & hasil
Kamu adalah desainer-pengembang front-end senior yang jago membuat situs merek makanan yang ceria namun tetap rapi. Buat **satu berkas `index.html`** mandiri (HTML + CSS + JS di dalamnya, tanpa build, tanpa framework) berisi **hero section** untuk UMKM keripik balado. Rasanya harus seperti kemasan jajanan premium: berani, lucu, banyak gerak — tapi tidak berantakan.

## Merek & isi
- Merek fiktif: **Kriuak Uni** — keripik singkong balado rumahan dari Bukittinggi, diracik oleh "Uni" (kakak perempuan dalam bahasa Minang).
- Nada: hangat, jenaka, akrab seperti obrolan di lapau; boleh menyelipkan satu-dua kata Minang.
- Navigasi: logo kata "Kriuak Uni" (ikon cabai SVG) + menu "Varian", "Cara Pesan", "Cerita Uni" + tombol "Keranjang".
- Label kecil: "Keripik balado rumahan · Bukittinggi".
- Judul besar: **"Kriuk dulu, pedas belakangan."** — kata "pedas" diberi warna panas yang mengikuti level dan garis bawah coretan SVG.
- Paragraf: "Singkong dari Payakumbuh diiris setipis kertas, digoreng dua kali, lalu dibalur cabai giling dan gula aren. Pilih level pedasmu — Uni racik begitu pesanan masuk."
- **Pemilih level pedas** 1–5 dengan nama: "Sopan", "Hangat", "Berani", "Membara", "Uni Marah".
- Tombol utama: **"Pesan via WhatsApp"** (ikon WA SVG) — tautan `https://wa.me/?text=` berisi pesan yang menyebut level terpilih. Tombol kedua: "Lihat 6 Varian".
- Tiga keunggulan kecil berikon: "Digoreng tiap pagi", "Tanpa pengawet", "Kirim ke seluruh Indonesia".
- Lencana harga bundar di tengah tumpukan keripik: "Rp22rb / 250 gr", dikelilingi teks melingkar "KRIUAK UNI · BALADO ASLI ·" yang berputar pelan.

## Gaya visual
- Nada terang. Palet dasar: latar `#FFF6E9` (krem), tinta `#2A1206`, keripik `#F6C453` → `#E39A2E`, batang cabai `#2F8F3A`, putih `#FFFFFF`.
- **Palet panas per level** (variabel CSS `--heat`, `--heat-soft`, `--bg-tint`): 1 `#F08A24`, 2 `#EE5A1E`, 3 `#E2261C`, 4 `#C3140F`, 5 `#8E0B08`. Latar hero bergeser makin hangat (gradien radial dari `--bg-tint`).
- Font Google: **Bricolage Grotesque** (800, letter-spacing -0.035em, line-height 0.9) untuk judul; **DM Sans** untuk teks.
- Tata letak: dua kolom — teks kiri, "panggung" keripik kanan. Sudut membulat besar (28px) untuk tombol dan pemilih; bayangan tegas bergaya stiker (`0 4px 0 #2A1206`) pada tombol utama.

## Bagian-bagian halaman (urut)
1. Header.
2. Hero 100svh: kolom teks (label, judul, paragraf, pemilih level, dua tombol, tiga keunggulan) + panggung keripik (±16 keping keripik + cabai, lencana harga di tengah).
3. Pita berjalan (marquee) di dasar hero: "Balado Asli · Sanjai Tipis · Pedas Manis · Daun Jeruk · Tanpa MSG ·" berulang, latar `--heat`, teks krem.

## Animasi & interaksi
- **Keping SVG** dibuat lewat JS: keripik = poligon tak beraturan dihaluskan (kurva kuadrat) dengan gradien kuning dan bintik balado berwarna `var(--balado)`; cabai = badan melengkung gradien merah dengan tangkai hijau. Variasikan ukuran dan rotasi.
- **Masuk**: semua keping jatuh dari atas layar ke posisi rumahnya dengan **pegas** (kekakuan 120, redaman 9, integrasi Euler semi-implisit per frame), berurutan dengan jeda 60 ms — memantul 1–2 kali lalu diam sambil "bernapas" (melayang ±4 px).
- **Hover/sentuh**: dalam radius 150 px dari kursor, keping terdorong menjauh (gaya sebanding 1 − jarak/radius) dan berputar, lalu pegas menariknya kembali. Klik panggung = semua keping meledak keluar lalu kembali.
- **Ganti level**: variabel CSS berubah dengan transisi 500 ms; jumlah cabai yang tampil = level + 1 (cabai baru muncul dengan pegas skala 0→1); panggung bergetar kecil (±3 px, 300 ms) di level 4–5; teks WhatsApp ikut diperbarui.
- Lencana teks melingkar berputar 1 putaran / 18 detik. Marquee bergerak 40 detik per siklus.
- Pembuka teks: label, judul per kata, dan paragraf naik + fade (700 ms, `cubic-bezier(.34,1.56,.64,1)` untuk efek memantul kecil).

## Responsif & aksesibilitas
- ≤640px: panggung di atas (tinggi ±44vh, keping diperkecil 0,7×), teks di bawah; judul clamp ±3rem; tombol lebar penuh.
- Pemilih level memakai `<input type="radio">` asli yang disembunyikan secara visual, sehingga panah keyboard berfungsi; label terbaca pembaca layar ("Level 3, Berani").
- `prefers-reduced-motion: reduce`: keping langsung di rumahnya tanpa pegas, tanpa marquee dan putaran, ganti level tanpa getar.
- Kontras teks tinta di atas krem ≥ 7:1; teks di atas `--heat` minimal 4.5:1.

## Batasan teknis
- JavaScript murni tanpa pustaka; Google Fonts saja. Tanpa foto atau gambar eksternal; semua keping, ikon, dan logo SVG inline.
- Satu loop `requestAnimationFrame` untuk semua keping; ubah hanya `transform`.

## Cek akhir
- Keping tidak menutupi judul atau tombol; semua level mengganti warna dengan jelas; tautan WA berisi level; tanpa error konsol; rapi di 360px dan 1440px.

## Cara menyesuaikan
- "Ganti produk menjadi keripik pisang cokelat dan level pedas menjadi level manis 1–5 dengan palet cokelat."
- "Ubah nama merek menjadi Sambal Bu Ros dan keping keripik menjadi botol sambal kecil."
- "Tambahkan bagian testimoni pembeli dengan kartu miring bergaya stiker di bawah hero."
