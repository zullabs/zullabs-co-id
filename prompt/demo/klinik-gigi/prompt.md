# Prompt: Landing Page Klinik Gigi "Senyum Teduh"

## Peran & hasil
Kamu adalah desainer produk senior sekaligus front-end engineer. Buat **satu berkas `index.html`** mandiri (HTML + CSS + JS dalam satu berkas, tanpa langkah build) untuk landing page klinik gigi. Halaman harus bisa dibuka langsung dari disk dan terasa tenang, bersih, dan meyakinkan — seperti klinik yang membuat pasien cemas jadi lega.

## Merek & isi
- Nama fiktif: **Senyum Teduh — Klinik Gigi Keluarga**, berlokasi fiktif di "Jl. Kenanga No. 12".
- Nada: hangat, menenangkan, tidak menggurui. Kalimat pendek. Semua teks Bahasa Indonesia yang wajar, bukan lorem ipsum.
- Headline hero: "Perawatan gigi yang tidak membuat Anda tegang." Sub: penjelasan singkat soal dokter sabar, ruang tenang, harga jelas sejak awal.
- Nama dokter harus generik dan jelas fiktif (mis. "drg. Laras", "drg. Bima"), tanpa foto — gunakan monogram huruf.

## Gaya visual
- Palet: latar `#F5FBF8`, permukaan `#FFFFFF`, tinta `#0E3B36`, teks sekunder `#4D6E69`, mint utama `#5FCDAE`, mint tua `#1F8A72`, mint pucat `#DDF3EB`, aksen koral lembut `#F4A68E` (dipakai hemat, untuk satu-dua sorotan).
- Font Google: **Fraunces** (judul, berat 500–600, sedikit miring untuk satu kata kunci) dan **Plus Jakarta Sans** (teks & UI).
- Tata letak lega: kontainer maks 1180px, jarak antarbagian 120px di desktop. Sudut membulat 20–28px. Bayangan sangat lembut, lebih banyak garis tipis `#0E3B36` 10% daripada bayangan.
- Hindari kartu melayang generik dan gradien ungu-biru. Ikon = SVG garis tipis buatan sendiri.

## Bagian-bagian halaman (urut)
1. **Navigasi**: logo wordmark + ikon gigi SVG, tautan (Perawatan, Dokter, Jadwal, Booking), tombol "Buat janji".
2. **Hero dua kolom**: kiri headline, sub, dua tombol, tiga angka kepercayaan (mis. "12 tahun", "4,9/5 ulasan", "0 biaya tersembunyi"). Kanan: **slider sebelum/sesudah senyum** — ilustrasi SVG bibir dan deretan gigi. Versi "sebelum": gigi kekuningan, satu sela, sedikit miring. Versi "sesudah": putih rapi. Pegangan bulat di tengah yang bisa digeser.
3. **Perawatan**: grid 6 kartu (Pemeriksaan & Pembersihan, Tambal Estetik, Pemutihan, Kawat & Aligner, Perawatan Saluran Akar, Gigi Anak). Tiap kartu: ikon, deskripsi 1 kalimat, durasi, dan "mulai Rp …".
4. **Dokter & jadwal**: tiga dokter (monogram, nama, keahlian) lalu **tabel jadwal praktik** Senin–Sabtu; sel berisi jam atau "—". Kolom hari ini disorot otomatis.
5. **Booking online**: formulir dengan pilihan perawatan, **chip tanggal** 10 hari ke depan (dibuat oleh JS, Minggu dinonaktifkan), chip jam, nama, nomor WhatsApp, catatan. Panel ringkasan di samping yang ikut berubah.
6. **Footer**: alamat, jam buka, kontak fiktif.

## Animasi & interaksi
- Slider: pakai `<input type="range">` yang dilapis transparan agar bisa diseret, diklik, dan digeser keyboard. Lapisan "sesudah" dipotong dengan `clip-path: inset()`. Saat halaman dimuat, slider bergerak sendiri dari 50% → 30% → 50% selama 1,6 detik (`cubic-bezier(.65,0,.35,1)`) sebagai petunjuk, lalu berhenti.
- Kilau kecil (bintang 4 sudut) berdenyut di gigi versi "sesudah", 2,4 detik, berulang.
- Bagian muncul saat di-scroll: geser 24px + fade, 700ms `cubic-bezier(.2,.7,.2,1)`, via IntersectionObserver, bertahap 80ms per kartu.
- Kartu perawatan: saat hover, garis bawah mint memanjang dari kiri (300ms) dan ikon bergeser 4px.
- Chip tanggal/jam: status terpilih berwarna mint tua dengan transisi 200ms. Tombol kirim memvalidasi isian; jika lengkap, tampilkan kartu konfirmasi dengan nomor antrean acak (mis. "ST-0427") tanpa mengirim data ke mana pun.

## Responsif & aksesibilitas
- ≤640px: hero satu kolom (slider di bawah teks), grid perawatan satu kolom, tabel jadwal bisa digeser horizontal dengan petunjuk "geser →", panel ringkasan pindah ke bawah formulir.
- Hormati `prefers-reduced-motion`: matikan animasi pembuka slider, kilau, dan reveal (tampil langsung).
- Kontras teks minimal 4.5:1. Semua kontrol punya label, fokus terlihat (outline mint 3px). Chip memakai `role="radio"` dalam `role="radiogroup"` atau input radio asli yang disembunyikan secara visual.

## Batasan teknis
- Hanya HTML, CSS, JS murni. Google Fonts boleh. Tanpa pustaka lain, tanpa gambar eksternal, tanpa foto — semua visual SVG/CSS.
- Tidak ada error di konsol. Tidak ada permintaan jaringan selain font.

## Cek akhir
- Slider bisa digeser mouse, sentuh, dan keyboard; label "Sebelum"/"Sesudah" terbaca.
- Kolom hari ini tersorot di tabel jadwal; Minggu tidak bisa dipilih.
- Tampilan rapi di 360px, 768px, dan 1440px; tidak ada scroll horizontal di level halaman.

## Cara menyesuaikan
- "Ganti nama merek menjadi Klinik Gigi Sehat Ceria dan warna utama menjadi biru langit #6BB8F0."
- "Tambahkan bagian FAQ berisi 5 pertanyaan soal asuransi dan cicilan perawatan, dengan akordeon."
- "Ubah formulir booking agar tombol kirim membuka WhatsApp dengan pesan yang sudah terisi otomatis."
