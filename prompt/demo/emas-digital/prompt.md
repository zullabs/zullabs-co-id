# Prompt: Hero Aplikasi Tabungan Emas — koin 3D, grafik harga hidup, kalkulator setoran

## Peran & hasil
Kamu adalah desainer produk & pengembang front-end senior untuk startup fintech. Buat **satu berkas `index.html`** mandiri (HTML + CSS + JS di dalamnya, tanpa build, tanpa framework) berisi **hero section** aplikasi tabungan emas digital. Pengunjung harus langsung merasakan tiga hal: emasnya terasa nyata (koin 3D), harganya hidup (grafik berdetak), dan menabung itu terjangkau (kalkulator).

## Merek & isi
- Merek fiktif: **Lantak** — aplikasi menabung emas mulai Rp10.000. (Nama dari "emas lantakan".)
- Nada: tenang, meyakinkan, jujur soal risiko; tidak menjanjikan untung.
- Navigasi: logo kata "Lantak" + menu "Cara Kerja", "Biaya", "Keamanan", "Bantuan" + tombol "Masuk" dan "Unduh Aplikasi".
- Label kecil: "Emas 999,9 · tersimpan di brankas mitra".
- Judul: **"Menabung emas, mulai sepuluh ribu."** — kata "emas" bergaya serif miring dengan gradien emas.
- Paragraf: "Sisihkan sedikit tiap hari, Lantak membelikan emas murni untukmu secara otomatis. Bisa dicetak jadi kepingan fisik kapan saja."
- **Kalkulator**: judul kecil "Kalau aku menabung…", slider **Rp10.000–Rp1.000.000 per hari**, pilihan jangka "1 tahun / 3 tahun / 5 tahun", hasil "Total setoran Rp…" dan angka besar "≈ … gram emas". Catatan kecil: "Perkiraan memakai harga saat ini, belum menghitung naik-turun harga emas."
- Tombol: "Mulai Menabung" (utama) + "Lihat Cara Kerja" (teks bergaris bawah).
- **Panel harga**: "Harga beli / gram", angka besar, chip perubahan (hijau/merah), grafik garis 60 titik, label "Data simulasi untuk demo".

## Gaya visual
- Palet: latar `#07080A`, permukaan `#101216`, garis `#1E2228`, teks `#EDEBE6`, redup `#8C8A84`, emas terang `#F5D27A`, emas `#C8962E`, emas gelap `#8A5E14`, naik `#3DD68C`, turun `#FF5C5C`.
- Font Google: **Instrument Serif** (judul, 400, miring untuk kata kunci), **Geist** (teks), **Geist Mono** (semua angka, tabular).
- Tata letak desktop: dua kolom. Kiri: label, judul, paragraf, kalkulator, tombol. Kanan: koin besar (±320px) dengan cincin orbit tipis, di bawahnya panel harga dengan grafik. Cahaya radial emas sangat lembut di belakang koin. Garis grid halus 1px opasitas 4% di latar.

## Bagian-bagian halaman (urut)
1. Header.
2. Hero 100svh dengan dua kolom di atas.
3. Baris kepercayaan tipis di bawah: "Emas fisik 999,9", "Bisa dicetak mulai 1 gram", "Jual kapan saja 24/7", dipisah garis vertikal.

## Animasi & interaksi
- **Koin 3D dengan CSS 3D**: `transform-style: preserve-3d`; muka depan & belakang berupa SVG (cincin tepi, teks melingkar "LANTAK · EMAS MURNI 999,9 · 1 GRAM ·", lambang tiga batang emas di tengah); ketebalan dibuat dari 16 lapisan cakram tipis (`translateZ`) bertekstur gerigi (`repeating-conic-gradient`).
- Koin berputar pelan sendiri (12°/detik). **Kursor** menambah kemiringan: rotateY +mx×40°, rotateX −my×25°, dihaluskan lerp 0.07. Kilau (gradien linear) di muka koin bergeser mengikuti sudut putar.
- **Grafik harga**: titik baru tiap 1,2 detik (jalan acak ±0,12% di sekitar Rp1.412.000), garis bergeser mulus ke kiri di antara detak (interpolasi per frame). Area di bawah garis bergradien emas transparan; titik terakhir berdenyut. Angka harga berkedip hijau/merah 400 ms sesuai arah.
- **Kalkulator**: isi slider berwarna emas sesuai posisi; hasil gram dihitung ulang tiap input dan dianimasikan menghitung (400 ms, ease-out) — dan ikut berubah saat harga berdetak.
- Pembuka: judul per baris naik + fade (800 ms, `cubic-bezier(.22,1,.36,1)`), koin muncul dari skala 0,8 + putaran 180°.

## Responsif & aksesibilitas
- ≤640px: urutan judul → koin (240px) → panel harga → kalkulator → tombol; tombol lebar penuh; menu disembunyikan.
- Slider memakai `<input type="range">` asli dengan `aria-valuetext` berformat rupiah; pilihan jangka berupa tombol radio. Hasil kalkulator `aria-live="polite"`.
- `prefers-reduced-motion: reduce`: koin diam dengan sedikit miring, grafik tidak berdetak, angka langsung tampil.
- Kontras teks ≥ 4.5:1; fokus terlihat (outline emas).

## Batasan teknis
- JavaScript murni (tanpa pustaka); Google Fonts saja; tanpa gambar eksternal — koin, ikon, logo dari SVG/CSS.
- Format angka `Intl.NumberFormat('id-ID')`. Satu loop `requestAnimationFrame`; hentikan saat tab tersembunyi.

## Cek akhir
- Koin tampak tebal saat miring (tidak "kertas"); grafik tidak melompat; kalkulator benar (contoh: Rp10.000 × 365 hari ÷ harga); label "simulasi" terlihat; tanpa error konsol; rapi di 360px dan 1440px.

## Cara menyesuaikan
- "Ganti aset menjadi perak dengan palet perak #C9CED6 dan harga sekitar Rp18.000 per gram."
- "Ubah nama merek menjadi Kepingan dan tambahkan pilihan setoran mingguan selain harian."
- "Tambahkan bagian 'Cara kerja' tiga langkah dengan ilustrasi SVG di bawah hero."
