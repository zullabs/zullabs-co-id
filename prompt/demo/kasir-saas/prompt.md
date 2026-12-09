# Prompt: Landing Page Aplikasi Kasir "Kasira" untuk UMKM — Dasbor Hidup, Gelap

## Peran & hasil
Kamu adalah desainer produk sekaligus front-end engineer senior untuk startup SaaS. Buat **satu berkas `index.html`** berisi landing page aplikasi kasir (POS) untuk UMKM Indonesia. Halaman harus langsung meyakinkan pemilik warung kopi atau toko kelontong dalam 5 detik pertama: mereka melihat dasbor yang "hidup", seolah tokonya sedang ramai pembeli.

## Merek & isi
- Nama produk: **Kasira** (fiktif). Tagline: "Kasir yang ikut menghitung untung."
- Sasaran: warung kopi, kedai makan, toko kelontong, laundry.
- Bahasa Indonesia santai tapi rapi, pakai "Anda". Angka uang memakai format Rupiah Indonesia: `Rp4.872.500` (titik ribuan, tanpa desimal) lewat `Intl.NumberFormat('id-ID')`.
- Contoh pelanggan (fiktif, teks saja): Kopi Teduh, Warung Bu Sri, Laundry Kilat 24, Toko Makmur Jaya, Mie Ayam Pak Kumis, Roti Senja.
- Paket harga: **Mulai** Rp0 (1 kasir, 100 transaksi/bln), **Usaha** Rp79.000/bln (kasir tanpa batas, stok, laporan laba), **Cabang** Rp199.000/bln (multi-outlet, akses karyawan, API). Tahunan = bayar 10 bulan untuk 12 bulan.

## Gaya visual
- Palet: latar `#0A0F0D`, permukaan `#111815`, permukaan naik `#17211C`, teks `#E8F0EC`, teks redup `#8A9A92`, garis `#1F2A25`, aksen mint `#3DDC97`, aksen hangat `#FFB547` (hanya untuk sorotan kecil seperti lencana "Hemat 2 bulan").
- Hindari gradien ungu-biru. Cahaya latar cukup satu radial mint redup di belakang dasbor (potong dengan `overflow-x: clip` agar tidak memicu gulir horizontal).
- Font Google: **Bricolage Grotesque** (judul, 700, `letter-spacing: -0.03em`), **Inter** (teks), **JetBrains Mono** (semua angka uang dan jam, `font-variant-numeric: tabular-nums`).
- Sudut 14–20 px, garis 1 px, tanpa bayangan tebal. Ikon SVG inline goresan 1,6 px.
- Label huruf kecil biasa, bukan ALL-CAPS.

## Bagian-bagian halaman (urut)
1. **Nav** lengket: logo (kotak mint berisi tanda struk), tautan Fitur, Harga, FAQ, tombol "Coba gratis". Latar blur setelah digulir 20 px.
2. **Hero**: lencana kecil "Baru: QRIS dinamis tanpa biaya MDR tambahan", judul besar dua baris, subjudul, dua tombol (utama mint, kedua bergaris), catatan "Tanpa kartu kredit · Siap dalam 3 menit".
3. **Mockup dasbor** di bawah hero, lebar penuh kontainer: bilah jendela, sidebar ikon, tiga kartu KPI (Omzet hari ini, Transaksi, Rata-rata keranjang), grafik batang penjualan per jam (08.00–21.00), dan daftar "Transaksi langsung".
4. **Baris pelanggan**: teks nama-nama usaha bergulir pelan (marquee), dengan masker pudar di kedua tepi.
5. **Fitur bento**: grid 6 petak ukuran berbeda: QRIS & e-wallet, Stok otomatis (bar stok menipis), Laporan laba harian, Mode offline, Struk via WhatsApp, Multi-outlet. Tiap petak punya ilustrasi mini dari HTML/SVG, bukan ikon besar generik.
6. **Testimoni** satu kutipan besar dari pemilik "Kopi Teduh, Bandung" dengan angka hasil ("antrean turun 40%").
7. **Harga**: sakelar Bulanan/Tahunan, tiga kartu; kartu tengah disorot dengan garis mint.
8. **FAQ**: 6 pertanyaan dengan akordeon.
9. **CTA penutup** + footer sederhana.

## Animasi & interaksi
- **Hitung omzet**: saat dasbor masuk layar, omzet naik dari 0 ke `Rp4.872.500` dalam 1,8 dtk dengan easing `easeOutCubic`; transaksi ke 214.
- **Transaksi langsung**: setiap 2,4 dtk satu transaksi baru (menu, jumlah, metode QRIS/Tunai/e-wallet, nominal) masuk dari atas: tinggi 0 → penuh, opasitas 0 → 1, 0,45 dtk `cubic-bezier(.2,.8,.2,1)`. Baris paling bawah dibuang (maks 5). Setiap transaksi menambah omzet (animasi 0,6 dtk), jumlah transaksi, dan menaikkan batang jam berjalan. Baris baru berkedip latar mint 8% lalu memudar.
- **Grafik batang**: batang tumbuh dari bawah (`scaleY` 0 → 1) berurutan, jeda 45 ms, 0,7 dtk. Batang jam berjalan berwarna mint, lainnya mint 35%.
- **Jeda saat tak terlihat**: hentikan simulasi bila dasbor di luar layar atau tab tersembunyi.
- **Sakelar harga**: indikator meluncur 0,3 dtk; angka harga berganti dengan efek gulir vertikal kecil (keluar ke atas, masuk dari bawah, 0,25 dtk).
- **FAQ**: buka/tutup dengan animasi tinggi 0,3 dtk; ikon plus berputar 45°.
- **Muncul saat gulir**: bagian naik 20 px + memudar, 0,7 dtk, sekali saja (`IntersectionObserver`).

## Responsif & aksesibilitas
- ≤640px: judul `clamp(38px, 10vw, 76px)`; dasbor menyembunyikan sidebar, KPI jadi 2 kolom (rata-rata keranjang disembunyikan), grafik tetap; bento satu kolom; kartu harga bertumpuk dengan kartu tengah di urutan pertama.
- `prefers-reduced-motion`: angka langsung nilai akhir, tanpa simulasi transaksi baru, tanpa marquee, tanpa animasi muncul.
- Kontras teks minimal 4,5:1; teks redup hanya untuk teks sekunder.
- Sakelar harga adalah `role="switch"` dengan `aria-checked`; akordeon memakai `<button aria-expanded>` yang mengendalikan panel berlabel.
- Daftar transaksi memakai `aria-live="off"` agar pembaca layar tidak dibanjiri; angka KPI punya label yang jelas.
- Fokus terlihat (outline mint 2 px), target sentuh minimal 44 px.

## Batasan teknis
- Satu berkas, HTML + CSS + JS murni. Tanpa framework, tanpa gambar eksternal. Font dari Google Fonts.
- Simulasi memakai `setTimeout` berantai, bukan interval bertumpuk; formatter Rupiah dibuat sekali.
- Tanpa error konsol; tidak ada gulir horizontal di 360 px.

## Cek akhir
- Dasbor terasa hidup dalam 3 detik pertama dan berhenti saat tidak terlihat.
- Semua nominal berformat `Rp` dengan titik ribuan.
- Sakelar Tahunan menampilkan harga per bulan yang benar (Rp65.833 untuk Usaha, Rp165.833 untuk Cabang) dan lencana "Hemat 2 bulan".
- Akordeon dan sakelar bisa dipakai dengan keyboard saja.

## Cara menyesuaikan
- "Ganti produk menjadi aplikasi kasir khusus **laundry** bernama Bilasan, dengan KPI kilo cucian dan status pesanan."
- "Ubah aksen mint menjadi oranye `#FF7A30` dan buat versi terang dengan latar `#F7F5F0`."
- "Tambahkan bagian perbandingan 'Kasira vs buku catatan' berupa tabel dua kolom dengan tanda centang."
