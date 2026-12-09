# Prompt: Landing Page Bimbel "Cendekia"

## Peran & hasil
Kamu adalah desainer web senior dan front-end engineer yang berpengalaman membuat situs lembaga pendidikan. Buat **satu berkas `index.html`** mandiri (HTML, CSS, JS dalam satu berkas, tanpa build) untuk landing page bimbingan belajar. Kesan yang dituju: hangat, tertib, dan meyakinkan orang tua — seperti ruang kelas yang rapi, bukan iklan yang berteriak.

## Merek & isi
- Nama fiktif: **Cendekia — Bimbingan Belajar**. Slogan di papan tulis: "Belajar jadi masuk akal."
- Pembaca utama orang tua siswa SD–SMA; pembaca kedua siswa SMA kelas 12. Nada: tenang, jelas, tanpa janji berlebihan ("pasti lulus" dilarang).
- Program contoh: **Calistung & Matematika SD** (Rp350.000/bln), **Penguatan SMP** (Rp450.000/bln), **Intensif UTBK SMA** (Rp650.000/bln), **Bahasa Inggris Percakapan** (Rp400.000/bln). Kelas maksimal 8 siswa, rapor perkembangan bulanan.
- Testimoni memakai nama samaran yang jelas generik, misalnya "Ibu R., orang tua siswa kelas 5" atau "Siswa D., kelas 12". Jangan pakai nama lengkap atau foto orang.

## Gaya visual
- Palet: kertas `#FBF7EE`, tinta `#1D2A24`, teks sekunder `#5B655F`, papan tulis `#1F3B33`, kapur putih `#F3F1E7`, kapur kuning `#F2D06B`, bata `#C8573A`, sage `#8FB8A2`, bingkai kayu `#8A5A3B`.
- Font Google: **Young Serif** (judul), **Figtree** (teks), **Kalam** (tulisan kapur di papan).
- Kertas bergaris tipis sebagai tekstur kartu program; papan tulis memakai noise halus dari filter SVG `feTurbulence` dan bekas hapusan samar. Tanpa gradien ungu-biru, tanpa emoji — ikon SVG inline bergaris.

## Bagian-bagian halaman (urut)
1. **Navigasi**: wordmark (ikon toga sederhana + "Cendekia"), tautan Program, Jadwal, Testimoni, tombol "Daftar".
2. **Hero papan tulis**: papan hijau berbingkai kayu dengan rak kapur dan penghapus di bawahnya. Di dalam papan: tanggal hari ini ditulis kapur kecil, judul besar yang **"ditulis" kapur**, paragraf singkat, tombol "Coba kelas gratis" dan "Lihat jadwal". Di sisi kanan papan ada coretan rumus (a² + b² = c², segitiga siku-siku, panah) yang muncul setelah judul selesai.
3. **Strip angka**: 12 tahun mengajar, 18 tutor, maks. 8 siswa per kelas, rapor bulanan.
4. **Program**: 4 kartu bergaya kartu indeks bergaris dengan tab warna jenjang, berisi jenjang, nama program, 3 poin isi, durasi, dan harga per bulan, plus tombol "Pilih program".
5. **Testimoni carousel**: satu kutipan besar per slide, tombol sebelumnya/berikutnya, titik indikator, dapat digeser jari.
6. **Jadwal kelas**: grid Senin–Sabtu berisi sesi (jam, mata pelajaran, jenjang, sisa kursi). Chip filter Semua/SD/SMP/SMA. Tiap sesi punya tombol "Pilih" yang mengisi formulir.
7. **Formulir pendaftaran**: nama siswa, jenjang (chip), program (menyesuaikan jenjang), sesi pilihan (menyesuaikan jenjang), nama orang tua, nomor WhatsApp, centang "ikut kelas uji coba gratis". Setelah kirim, tampilkan kartu bukti pendaftaran dengan kode "CD-xxxx".
8. **Footer**: alamat fiktif, jam belajar, kontak.

## Animasi & interaksi
- **Judul ditulis kapur**: judul berupa `<text>` SVG dengan garis kapur (`stroke-dasharray`/`stroke-dashoffset`) yang terungkap dari kiri ke kanan baris demi baris (masker persegi yang melebar), diikuti batang kapur kecil yang bergerak di ujung tulisan. Setelah garis selesai, isi huruf memudar masuk. Total ±3 detik.
- Coretan rumus tergambar setelah judul (stroke 800ms) lalu tombol muncul.
- Carousel berganti otomatis tiap 6 detik, berhenti saat disorot, difokus, atau tab tidak terlihat.
- Filter jadwal: sesi yang tidak cocok meredup dan mengecil 200ms, bukan langsung hilang.
- Tombol "Pilih" pada jadwal menggulir ke formulir dan menyorot kolom sesi sebentar.
- Elemen muncul saat scroll: fade + naik 16px.

## Responsif & aksesibilitas
- ≤720px: coretan rumus pindah ke bawah judul dan diperkecil; kartu program satu kolom; jadwal berubah menjadi tab hari (Sen–Sab) dengan daftar sesi hari terpilih, tab hari ini aktif otomatis.
- `prefers-reduced-motion`: judul langsung tampil utuh, carousel tidak berputar otomatis, tanpa animasi muncul.
- Judul SVG punya `aria-label` berisi teks judul. Carousel memakai `aria-roledescription="carousel"`, slide berlabel "2 dari 5", dan tombol berlabel. Formulir memakai `<label>`, pesan galat di bawah kolom dengan `aria-describedby`.

## Batasan teknis
- HTML/CSS/JS murni, Google Fonts boleh. Tanpa pustaka lain, tanpa gambar eksternal; tekstur dibuat dengan CSS/SVG.
- Data program dan jadwal disimpan sebagai array JS agar mudah diubah.
- Tidak ada error konsol, tidak ada scroll horizontal di 360px.

## Cek akhir
- Judul terbaca jelas setelah animasi dan saat gerak dikurangi.
- Memilih jenjang SMA hanya menampilkan program dan sesi SMA di formulir.
- Tombol "Pilih" pada jadwal mengisi jenjang dan sesi dengan benar.
- Carousel bisa dipakai dengan papan ketik (Tab ke tombol, Enter).

## Cara menyesuaikan
- "Ganti slogan di papan menjadi 'Pelan-pelan, pasti paham.' dan warna papan menjadi hitam arang #2A2D2B."
- "Tambahkan program Persiapan OSN SMP dengan harga Rp550.000/bln dan dua sesi di hari Sabtu."
- "Buat tombol kirim formulir membuka WhatsApp admin dengan data pendaftaran yang sudah terisi."
