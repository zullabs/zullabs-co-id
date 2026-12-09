# Prompt: Landing Page Laundry "Busa Kilat"

## Peran & hasil
Kamu adalah desainer web senior dan front-end engineer yang paham UMKM. Buat **satu berkas `index.html`** mandiri (HTML, CSS, JS dalam satu berkas, tanpa build) untuk landing page jasa laundry antar-jemput. Halaman harus ceria, segar, dan sangat jelas soal harga — pengunjung harus tahu berapa yang dibayar dalam 10 detik.

## Merek & isi
- Nama fiktif: **Busa Kilat — Laundry Antar Jemput**. Slogan: "Cucian beres, Anda tinggal santai."
- Nada: ramah, ringkas, sedikit jenaka, seperti tetangga yang bisa diandalkan. Semua teks Bahasa Indonesia nyata.
- Harga contoh: Cuci Lipat Rp7.000/kg, Cuci Setrika Rp9.000/kg, Setrika Saja Rp6.000/kg. Satuan: Bed cover Rp35.000, Selimut Rp20.000, Jas/Blazer Rp25.000, Sepatu Rp30.000, Boneka Rp15.000. Layanan Kilat 6 jam: +50%. Gratis antar-jemput untuk pesanan ≥ 5 kg.

## Gaya visual
- Palet: latar `#F2F7FC`, permukaan `#FFFFFF`, tinta `#0F213A`, teks sekunder `#53627A`, biru air `#1E6FE8`, biru pucat `#DCEBFF`, kuning lemon `#FFD84D`, hijau selesai `#22B07D`.
- Font Google: **Bricolage Grotesque** (judul, 700–800, tracking rapat) dan **DM Sans** (teks & angka).
- Bentuk: sudut membulat besar (28px), tombol pil, garis tepi tipis biru 12%. Satu elemen kuning lemon per layar sebagai titik fokus. Tanpa gradien ungu, tanpa emoji — ikon SVG inline.

## Bagian-bagian halaman (urut)
1. **Navigasi**: wordmark dengan ikon tetesan busa, tautan (Harga, Cara Kerja, Lacak), tombol "Pesan jemput".
2. **Hero** dengan **canvas gelembung sabun** sebagai latar seluruh hero. Teks di kiri: slogan besar, sub, tombol, dan stiker kuning miring "Gratis jemput ≥ 5 kg". Penghitung kecil "Gelembung dipecahkan: 0".
3. **Kalkulator harga**: dua tab — *Kiloan* dan *Satuan*. Kiloan: slider berat 1–20 kg + pilihan jenis layanan (kartu radio). Satuan: daftar barang dengan tombol −/+. Keduanya punya sakelar "Kilat 6 jam". Panel total di kanan: rincian baris, ongkir (Rp0 bila memenuhi syarat, jika tidak Rp10.000), dan total besar.
4. **Cara kerja**: 4 langkah — Jadwalkan jemput → Kami cuci & keringkan → Setrika & lipat wangi → Diantar ke pintu. Garis jalur SVG menghubungkan langkah, dengan ikon mobil boks kecil yang berjalan di jalur itu.
5. **Lacak pesanan (mock)**: input kode pesanan (contoh terisi "BK-2412"), tombol "Lacak". Hasil berupa linimasa 5 status (Dijemput, Dicuci, Dikeringkan, Disetrika, Diantar) dengan status aktif berdenyut dan estimasi jam tiba.
6. **Footer**: area layanan, jam operasional, kontak fiktif.

## Animasi & interaksi
- **Gelembung canvas**: 26–40 gelembung (jumlah tergantung lebar layar) melayang naik perlahan dengan goyangan sinus, digambar sebagai lingkaran transparan dengan pinggir pelangi tipis (gradien radial + kilau putih). Klik/sentuh gelembung → pecah: 8–12 percikan kecil menyebar 400ms lalu hilang, penghitung bertambah. Gelembung baru lahir dari bawah. Gunakan `devicePixelRatio`, `requestAnimationFrame`, dan hentikan render saat hero tidak terlihat (IntersectionObserver).
- **Total harga** beranimasi menghitung dari nilai lama ke nilai baru selama 450ms (easeOutCubic).
- Tab kalkulator: indikator pil meluncur di bawah tab 300ms.
- **Jalur cara kerja**: saat bagian masuk layar, garis tergambar (`stroke-dashoffset`) 1,6 detik, mobil bergerak mengikuti jalur memakai `getPointAtLength`, tiap langkah menyala saat mobil melewatinya.
- **Pelacak**: setelah klik "Lacak", tampilkan kerangka loading 600ms, lalu langkah terisi satu per satu (120ms jeda) sampai status aktif.
- Elemen muncul saat scroll: fade + naik 20px, 600ms.

## Responsif & aksesibilitas
- ≤640px: hero satu kolom, jumlah gelembung dikurangi, kalkulator bertumpuk (panel total di bawah dan menempel di bawah layar sebagai bar ringkas), langkah cara kerja jadi vertikal dengan jalur vertikal.
- `prefers-reduced-motion`: gelembung digambar diam (tanpa gerak) namun tetap bisa dipecah; jalur langsung tampil penuh; angka langsung berganti.
- Kontras ≥ 4.5:1 untuk teks. Tab memakai `role="tablist"` dan bisa dipindah dengan panah. Tombol −/+ punya `aria-label`. Hasil pelacakan diumumkan via `aria-live`.

## Batasan teknis
- HTML/CSS/JS murni, Google Fonts boleh. Tanpa pustaka lain, tanpa gambar eksternal.
- Tidak ada error konsol. Canvas tidak boleh menahan scroll di ponsel (jangan `preventDefault` pada sentuhan).

## Cek akhir
- Mengubah berat, layanan, kilat, atau jumlah barang langsung memperbarui total dengan benar.
- Gelembung bisa dipecah dengan klik dan sentuh; penghitung bertambah.
- Tidak ada scroll horizontal di 360px; bar total di ponsel tidak menutupi tombol.

## Cara menyesuaikan
- "Ganti nama merek menjadi Wangi Express dan warna utama menjadi hijau tosca #13B3A4."
- "Tambahkan paket langganan bulanan (20 kg, 40 kg, 60 kg) dengan kartu harga dan label paling hemat."
- "Buat tombol Pesan jemput membuka WhatsApp dengan rincian kalkulator yang sudah terisi."
