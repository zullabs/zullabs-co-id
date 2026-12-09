# Prompt: Toko Online Batik "Wastra Laras" — Katalog Terang dengan Keranjang & Checkout WhatsApp

## Peran & hasil
Kamu adalah desainer e-commerce dan front-end engineer senior. Buat **satu berkas `index.html`** untuk toko batik kecil yang menjual lewat WhatsApp. Pengunjung harus bisa memilih kategori, melihat detail produk, memasukkan ke keranjang, lalu mengirim pesanan rapi ke WhatsApp penjual. Semuanya tanpa backend dan tanpa foto: setiap kain digambar dengan **pola SVG orisinal** yang terinspirasi motif batik.

## Merek & isi
- Nama toko: **Wastra Laras** (fiktif), rumah batik dari Laweyan, Solo. Tagline: "Kain yang dibuat pelan, untuk dipakai lama."
- 12 produk dalam 4 kategori: **Kain** (Parang Sogan, Kawung Nila, Truntum Malam), **Kemeja** (Kemeja Parang Rusak, Kemeja Ceplok Kopi, Kemeja Lereng Indigo), **Selendang** (Selendang Mega Mendung, Selendang Truntum Rose, Selendang Kawung Pasir), **Aksesori** (Tas Jinjing Ceplok, Masker Kain Parang, Ikat Kepala Lereng).
- Harga Rupiah format `Rp1.250.000` lewat `Intl.NumberFormat('id-ID')`, rentang Rp85.000–Rp1.450.000. Tiap produk punya teknik (tulis/cap/kombinasi), ukuran, dan satu kalimat makna motif.
- Bilah pengumuman: "Gratis ongkir Jawa–Bali untuk belanja di atas Rp500.000".

## Gaya visual
- Tema **terang** seperti kain mori: latar `#F6F1E7`, permukaan `#FBF8F2`, tinta `#2A1E16`, teks redup `#6E6257`, garis `#E4DACB`, aksen sogan `#8A4B22`, aksen nila `#1F3A5F`.
- Font Google: **Fraunces** (judul, berat 500, huruf miring untuk kata penekanan) dan **DM Sans** (teks, tombol, harga).
- Sudut kecil 6–10 px, tanpa bayangan tebal; kedalaman dari garis 1 px dan warna permukaan. Ikon SVG inline goresan 1,6 px.
- **Pola SVG** dibuat lewat `<pattern>`: Parang (lengkung S diagonal berderet), Kawung (empat elips mengelilingi titik), Truntum (bunga kecil bertitik pada grid selang-seling), Mega Mendung (awan berlapis garis konsentris), Ceplok (bintang empat dalam grid), Lereng (garis miring berselang motif titik). Palet tiap kain diambil dari pewarna alam: sogan, nila, krem, merah bata.
- Bentuk produk: kain terlipat (persegi dengan bayangan lipatan), siluet kemeja, selendang yang menjuntai, dan tas/aksesori, semuanya diisi pola.

## Bagian-bagian halaman (urut)
1. **Bilah pengumuman** tipis berwarna nila.
2. **Header** lengket: logo teks, tautan Koleksi, Cerita Motif, Cara Pesan, tombol keranjang dengan lencana jumlah.
3. **Hero** dua kolom: kiri judul besar, paragraf, tombol "Lihat koleksi"; kanan komposisi tiga panel kain bermotif yang saling menumpuk.
4. **Koleksi**: chip kategori (Semua, Kain, Kemeja, Selendang, Aksesori) + pilihan urutan (Terpopuler, Harga terendah, Harga tertinggi) + grid produk 4 kolom. Kartu: gambar SVG, nama, teknik, harga, tombol "+ Keranjang" kecil.
5. **Lihat cepat (modal)**: gambar besar, nama, makna motif, teknik, ukuran (pilihan S/M/L/XL khusus kemeja), jumlah, tombol "Masukkan keranjang".
6. **Cerita motif**: tiga kartu pola besar dengan makna singkat Parang, Kawung, Truntum.
7. **Cara pesan**: 3 langkah bernomor (pilih, cek keranjang, kirim lewat WhatsApp).
8. **Footer**: alamat fiktif, jam buka, catatan merek fiktif.
9. **Laci keranjang** dari kanan: daftar item (gambar mini, nama, varian, jumlah −/+, hapus), subtotal, catatan ongkir, tombol "Pesan lewat WhatsApp".

## Animasi & interaksi
- **Hero**: pola di panel bergeser sangat pelan (`patternTransform` translate, siklus 40 dtk, linear); panel muncul bertumpuk dengan jeda 120 ms, 0,8 dtk, `cubic-bezier(.22,1,.36,1)`.
- **Kartu**: hover mengangkat gambar 1,03× dalam 0,5 dtk dan memunculkan tombol "Lihat cepat".
- **Filter & urutan**: kartu memudar keluar 0,2 dtk lalu grid baru masuk bertahap (jeda 35 ms).
- **Tambah ke keranjang**: lencana keranjang memantul (skala 1 → 1,3 → 1, 0,4 dtk), muncul toast "Ditambahkan: …" 2,2 dtk.
- **Modal & laci**: modal skala 0,97 → 1 + opasitas 0,3 dtk; laci meluncur dari kanan 0,35 dtk; latar gelap 40%.
- **Keranjang** disimpan di `localStorage` (kunci `wastra-cart`) dan tetap ada setelah muat ulang.
- **Checkout**: susun pesan berisi daftar item, varian, jumlah, subtotal per item, total, lalu buka `https://wa.me/<nomor>?text=` dengan `encodeURIComponent`. Nomor disimpan di satu konstanta `WA_NUMBER` (isi contoh, wajib diganti).

## Responsif & aksesibilitas
- ≤640px: hero satu kolom dengan panel kain di atas; grid 2 kolom; chip kategori bisa digulir horizontal; laci keranjang lebar penuh; modal jadi lembar dari bawah.
- `prefers-reduced-motion`: tanpa pergeseran pola, tanpa pantulan lencana; transisi menjadi instan.
- Kontras teks minimal 4,5:1 di atas latar krem.
- Modal dan laci: `role="dialog"`, `aria-modal`, jebakan fokus, `Esc` menutup, fokus kembali ke pemicu. Lencana keranjang diumumkan lewat `aria-live="polite"`.
- Gambar SVG punya `role="img"` dan `aria-label` berisi nama motif. Tombol −/+ punya label jelas, target sentuh minimal 44 px.

## Batasan teknis
- Satu berkas, HTML + CSS + JS murni. Tanpa framework, tanpa gambar eksternal. Font dari Google Fonts.
- Data produk di satu array JS; kartu, modal, dan keranjang dirender dari data itu. ID pola SVG harus unik per gambar.
- Tanpa error konsol; tidak ada gulir horizontal di 360 px.

## Cek akhir
- Filter, urutan, lihat cepat, tambah, ubah jumlah, hapus, dan total Rupiah semuanya benar.
- Keranjang bertahan setelah muat ulang.
- Pesan WhatsApp terbaca rapi dan memuat total.
- Semua alur bisa dijalankan dengan keyboard saja.

## Cara menyesuaikan
- "Ganti toko menjadi **tenun ikat NTT** bernama Benang Timur dengan motif garis dan belah ketupat."
- "Tambahkan pilihan kurir (JNE, SiCepat, ambil sendiri) di keranjang dan masukkan ke pesan WhatsApp."
- "Ubah tema menjadi gelap bernuansa malam dengan latar `#1A1410` dan aksen emas `#C9A15B`."
