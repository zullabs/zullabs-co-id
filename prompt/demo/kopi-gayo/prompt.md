# Prompt: Hero Roastery Kopi Gayo — biji kopi jatuh dalam kedalaman

## Peran & hasil
Kamu adalah desainer-pengembang front-end senior yang biasa membangun situs merek kopi spesialti. Buat **satu berkas `index.html`** mandiri (HTML + CSS + JS di dalamnya, tanpa build, tanpa framework) berisi **hero section** imersif untuk roastery kopi. Halaman harus bisa dibuka langsung dari disk (file://) dan terasa seperti situs pemenang penghargaan, bukan template.

## Merek & isi
- Nama merek fiktif: **Dataran Tinggi Roastery**, roastery kecil di Takengon, Aceh Tengah, di tepi Danau Lut Tawar.
- Nada: tenang, berwibawa, hangat — seperti petani yang bangga, bukan iklan yang berteriak.
- Navigasi: logo kata "Dataran Tinggi" + menu "Biji", "Kebun", "Seduh", "Kunjungi", tombol kecil "Keranjang (0)".
- Label kecil di atas judul: "Arabika Gayo · Panen Raya 2026".
- Judul besar (dua baris): **"Tumbuh di atas awan, disangrai perlahan."**
- Paragraf pendek: "Biji arabika dari kebun keluarga di lereng Bur Ni Telong, dijemur di para-para bambu dan disangrai dalam takaran kecil setiap Kamis."
- Dua tombol: "Pesan Biji Panen Ini" (utama) dan "Kenali Kebun Kami" (garis).
- Tiga angka asal-usul: **1.450 mdpl** (ketinggian kebun), **86,5** (skor cupping), **22 hari** (penjemuran), masing-masing dengan keterangan kecil.
- Catatan rasa di bawah: "Catatan rasa — gula aren, jeruk nipis, rempah kayu manis."

## Gaya visual
- Palet: latar `#0E0A07` (espresso gelap), permukaan `#1A120C`, teks utama `#F3E9DC` (krem susu), teks redup `#B8A48E`, aksen `#D9A35B` (karamel), aksen kedua `#8C3B1F` (ceri kopi matang). Biji kopi: gradasi `#5A3420` → `#2B170C` dengan kilap `#A8724A`.
- Font Google: **Fraunces** (serif, opsz tinggi, berat 300–600, miring untuk satu kata kunci) untuk judul; **Inter** untuk teks dan angka (tabular-nums).
- Tata letak: grid 12 kolom, judul menempati kolom 1–8 dan sangat besar (clamp 3rem–7.5rem, line-height 0.95, letter-spacing -0.02em). Angka asal-usul berjajar di bawah, dipisahkan garis tipis vertikal. Biji kopi mengambang di seluruh layar di belakang dan di depan teks.
- Butir film halus (noise SVG `feTurbulence` opasitas 6%) di atas latar dan vinyet radial agar terasa sinematik.
- Kata "awan" dimiringkan (italic Fraunces) dan diberi warna karamel.

## Bagian-bagian halaman (urut)
1. Header tipis transparan.
2. Hero setinggi 100svh: label, judul, paragraf, dua tombol, deretan angka.
3. Indikator gulir kecil "Gulir untuk menyelam" dengan garis berdenyut.
4. Bagian lanjutan setinggi ±120vh (latar sedikit lebih terang) berisi kutipan petani dan peta ketinggian sederhana berupa garis kontur SVG — gunanya memberi ruang gulir agar parallax terasa.

## Animasi & interaksi
- **Biji kopi** digambar di `<canvas>` sendiri (elips dengan alur tengah berbentuk S, gradasi radial, bayangan lembut). Buat ±42 biji dalam 3 lapis kedalaman (z 0.3–1.4). Lapis jauh: kecil, buram (blur via ukuran & opasitas), lambat. Lapis dekat: besar, tajam, cepat, sebagian menutupi tepi teks.
- Tiap biji jatuh pelan ke bawah (8–40 px/detik sesuai z), berotasi pada sumbu sendiri dan "berguling" 3D (skala-X berosilasi dengan sinus agar tampak berputar), lalu muncul kembali di atas.
- **Parallax gulir**: posisi Y biji digeser `scrollY × (0.2 + z × 0.9)`; teks hero bergeser lebih lambat (0.35×) dan memudar hingga 0 di 70% tinggi layar. Halus dengan lerp 0.08 per frame.
- **Mouse**: arah pandang bergeser hingga ±24 px × z (lebih jauh untuk biji dekat).
- **Pembuka**: label → judul per baris (naik 40 px + fade, 900 ms, `cubic-bezier(.2,.7,.1,1)`, jeda 120 ms) → paragraf → tombol → angka dihitung naik dari 0 selama 1400 ms.
- Tombol utama: hover mengisi dari kiri dengan warna krem, teks berbalik gelap (300 ms).

## Responsif & aksesibilitas
- ≤640px: judul clamp ke ±2.9rem, angka jadi 3 kolom rapat dengan teks kecil, biji dikurangi ke 22, tombol lebar penuh bertumpuk.
- `prefers-reduced-motion: reduce`: biji digambar diam satu kali, tanpa parallax, tanpa hitung naik — angka langsung tampil.
- Kontras teks ≥ 4.5:1; canvas `aria-hidden="true"`; fokus tombol terlihat (outline karamel 2px).

## Batasan teknis
- JavaScript murni, tanpa pustaka. Hanya Google Fonts. Tanpa gambar eksternal atau foto — semua visual dari canvas/SVG/CSS.
- `requestAnimationFrame`, `devicePixelRatio` dibatasi 2, jeda animasi saat tab tersembunyi.

## Cek akhir
- Tidak ada error konsol; 60fps di laptop biasa; teks tidak tertutup biji di area tengah (biji lapis dekat hanya melintas, tidak berhenti di atas judul).
- Tampil benar di 360px dan 1440px.

## Cara menyesuaikan
- "Ganti nama merek menjadi Kebun Kerinci dan lokasinya Kerinci, Jambi, ketinggian 1.600 mdpl."
- "Ubah warna aksen menjadi hijau zaitun #7A8B4F dan biji kopi menjadi biji kakao."
- "Tambahkan bagian produk berisi tiga kantong kopi dengan harga dan tombol tambah ke keranjang."
