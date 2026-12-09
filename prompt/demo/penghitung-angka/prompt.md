# Prompt: Penghitung Angka Berformat Indonesia

## Peran & hasil
Kamu adalah desainer-pengembang antarmuka senior. Buat **satu berkas `index.html`** mandiri (HTML + CSS + JS murni, tanpa build, tanpa framework) berisi halaman pameran komponen **penghitung angka statistik** yang mulai berhitung saat masuk layar. Halaman memamerkan **tiga varian**: angka besar berhitung naik, odometer bergulir per digit, dan cincin progres.

## Merek & isi
Merek fiktif: **Lumbung Data**, laporan dampak tahunan sebuah jaringan koperasi tani. Nada tenang, jujur, bangga. Semua teks Bahasa Indonesia nyata, contoh:
- Judul halaman: "Angka yang tumbuh bersama petani."
- Varian A — "Laporan Dampak 2026": 1.250.000 transaksi tercatat, Rp48,7 jt rata-rata omzet anggota per bulan, 312 desa terlayani, 94% pinjaman lunas tepat waktu.
- Varian B — "Odometer panen": 87.430 ton gabah tersalur, 1.250.000 kantong pupuk.
- Varian C — "Target tahunan": tiga cincin (Simpanan 82%, Pelatihan 64%, Gudang digital 97%).
Setiap varian diberi label kecil "Varian A/B/C" dan tombol "Putar ulang".

## Gaya visual
- Nada **terang**. Latar kertas `#F3EFE6`, tinta `#16150F`, teks redup `#6B665A`, aksen bata `#D9542B`, hijau sawah `#1E6B55`, garis `#D8D1C2`.
- Font Google: **Bricolage Grotesque** (judul & angka, 700–800, `font-variant-numeric: tabular-nums`) dan **Inter** (teks).
- Angka besar `clamp(3rem, 7vw, 6.5rem)`, letter-spacing rapat. Satuan ("Rp", "jt", "%") lebih kecil dan berwarna aksen.
- Tata letak: hero pendek dua kolom, lalu tiap varian sebagai bagian penuh dengan garis pemisah tipis, grid 4 kolom untuk varian A.

## Bagian-bagian halaman
1. Hero: judul, paragraf penjelas, catatan "Gulir — angka mulai berhitung saat terlihat".
2. Varian A: grid 4 statistik dengan keterangan dan garis aksen yang memanjang.
3. Varian B: dua odometer besar dalam panel gelap kontras.
4. Varian C: tiga cincin progres SVG dengan angka persen di tengah.
5. Kaki halaman singkat.

## Animasi & interaksi
- Pemicu: `IntersectionObserver` (threshold 0.35), sekali jalan; tombol "Putar ulang" mengulang varian itu.
- Varian A: `requestAnimationFrame`, durasi 1800 ms, easing easeOutExpo, stagger 120 ms per kartu. Format memakai `Intl.NumberFormat('id-ID')`: titik ribuan, koma desimal (1.250.000; 48,7). Garis aksen tumbuh `scaleX` 0→1 bersamaan.
- Varian B: tiap digit adalah kolom 0–9 diulang dua kali; bergulir `translateY` ke digit tujuan pada putaran kedua, `cubic-bezier(.16,1,.3,1)` 1600 ms, digit kanan berhenti paling akhir (stagger 90 ms). Titik ribuan statis.
- Varian C: `stroke-dashoffset` lingkaran mengikuti angka persen yang berhitung di rAF yang sama, durasi 1600 ms.

## Responsif & aksesibilitas
- ≤640px: grid jadi 2 kolom lalu 1, odometer mengecil dengan `clamp`, cincin bertumpuk.
- `prefers-reduced-motion: reduce`: tampilkan nilai akhir langsung tanpa gerak.
- Nilai akhir tersedia untuk pembaca layar (`aria-label` berisi angka final), elemen yang bergerak `aria-hidden`.
- Kontras teks ≥ 4.5:1.

## Batasan teknis
Tanpa pustaka, tanpa gambar eksternal; ikon SVG inline. Hanya Google Fonts. Tidak ada error konsol.

## Cek akhir
Angka tidak "melompat" lebar saat berhitung (tabular-nums), format Indonesia benar, tiap varian bisa diputar ulang, tampil rapi 360–1440px.

## Cara menyesuaikan
- "Ganti merek menjadi Klinik Sehat Bersama dan angka statistiknya menjadi jumlah pasien, dokter, dan kepuasan."
- "Ubah warna aksen menjadi biru laut #1D4ED8 dan latar menjadi gelap #0B0F14."
- "Tambahkan varian D: angka dengan grafik garis kecil (sparkline) yang menggambar diri saat berhitung."
