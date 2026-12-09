# Marquee Logo — baris logo & teks tanpa ujung yang merespons gulir

## Peran & hasil
Kamu adalah desainer brand-motion senior dan front-end engineer. Buat **satu berkas `index.html`** tanpa build: halaman etalase komponen **marquee tak berujung**. Ada beberapa baris yang berjalan berlawanan arah, kecepatannya bertambah mengikuti kecepatan gulir halaman (dan berbalik arah saat menggulir ke atas), berhenti halus saat di-hover, serta memudar di kedua tepi dengan mask. Vanilla JS, tanpa pustaka.

## Merek & isi
Merek fiktif pemilik halaman: **Arus** — agensi produk digital. Nada: lugas, percaya diri. Semua logo klien **fiktif**, digambar sebagai SVG inline sederhana (bentuk geometris + nama dalam font berbeda), misalnya: Arunika, Kaldera, Batu Api, Rimba Kode, Senandika, Pelita Data, Ombak Biru, Tenun Labs, Gerimis, Nusa Kirana. Jangan meniru logo merek nyata.
Teks Indonesia nyata:
- Judul: "Dipercaya mereka yang bergerak cepat." Subjudul: lebih dari 40 tim membangun bersama kami sejak 2019.
- Tiga varian, masing-masing berlabel nomor + nama: **01 Baris Logo** (dua baris logo berlawanan arah), **02 Teks Raksasa** (kata-kata layanan berukuran besar: Strategi, Desain, Kode, Gerak, Riset — bergantian isi penuh dan garis tepi), **03 Pita Testimoni** (kutipan pendek dalam kapsul).
- Indikator kecil "kecepatan gulir" yang menampilkan angka px/detik secara langsung.

## Gaya visual
- Nada gelap. Palet: latar `#0B0C0E`, permukaan `#14161A`, garis `#25282E`, teks `#F1EFEA`, teks redup `#8A8D93`, aksen jingga `#FF7A1A`, aksen kedua toska `#3FD0B5` (dipakai hemat).
- Font Google: **Syne** (judul & teks raksasa, 700–800) dan **Manrope** (teks isi, label). Logo fiktif boleh memakai variasi gaya (italik, huruf lebar, mono) agar terasa beragam.
- Tata letak lebar penuh untuk baris marquee; teks pengantar di kolom maks 1200px. Logo berwarna redup (`#8A8D93`) dan menjadi terang saat baris di-hover.

## Bagian-bagian halaman
1. Header tipis: logo "arus" dengan ikon gelombang SVG, tombol "Mulai bicara".
2. Hero: judul besar, subjudul, indikator kecepatan gulir, lalu langsung **Baris Logo** (varian 01) di bawahnya.
3. Varian 02 Teks Raksasa: dua baris kata besar (clamp 64–168px) berlawanan arah, dipisah simbol bintang SVG jingga.
4. Varian 03 Pita Testimoni: satu baris kapsul kutipan + nama & jabatan fiktif.
5. Blok penutup singkat ("Giliran tim kamu.") dan footer.

## Animasi & interaksi
- Setiap baris = track berisi isi yang diduplikasi sampai ≥ 2× lebar layar; posisi digeser lewat `transform: translate3d` di loop `requestAnimationFrame` dan dibungkus modulo lebar satu set agar mulus tanpa sambungan.
- Kecepatan dasar 40–70 px/detik per baris. Kecepatan gulir diukur dari selisih `scrollY` per frame, dihaluskan (lerp 0,1); faktor percepatan = 1 + min(|v| / 300, 5). Menggulir ke atas membalik arah semua baris sementara.
- Hover pada baris: kecepatan baris itu turun ke 0 dengan lerp 0,08 (berhenti halus, bukan mendadak), logo menjadi terang.
- Mask tepi: `mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)`.
- Teks raksasa sedikit miring (`skewX`) sebanding kecepatan gulir, maksimum 8°.

## Responsif & aksesibilitas
- ≤640px: logo 70% ukuran, teks raksasa 64px, mask tepi 6%, kapsul testimoni lebih sempit.
- `prefers-reduced-motion: reduce`: semua baris berhenti dan menjadi baris yang bisa digulir horizontal secara manual (`overflow-x: auto`).
- Duplikat isi diberi `aria-hidden="true"`; setiap baris punya `aria-label`. Tombol "Jeda gerak" di header untuk menghentikan semua marquee (WCAG 2.2.2). Kontras teks ≥ 4.5:1.

## Batasan teknis
Satu `index.html`, vanilla JS, Google Fonts boleh, **tanpa gambar eksternal** — semua logo SVG inline buatan sendiri. Satu loop rAF untuk semua baris; hitung ulang lebar saat `resize` dan setelah font termuat (`document.fonts.ready`).

## Cek akhir
Tidak ada sambungan/lompatan terlihat; tidak ada error konsol; tidak ada scrollbar horizontal halaman di 360px; jeda gerak berfungsi.

## Cara menyesuaikan
- "Ganti logo menjadi 8 nama klien saya: … dan buat semuanya monokrom putih."
- "Ubah varian Teks Raksasa menjadi daftar kota: Medan, Sibolga, Padang, Jakarta."
- "Matikan pembalikan arah saat gulir ke atas, cukup percepatan saja."
