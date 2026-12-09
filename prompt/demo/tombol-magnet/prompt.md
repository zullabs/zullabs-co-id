# Tombol Magnet — tiga varian tombol yang tertarik ke kursor

## Peran & hasil
Kamu adalah desainer interaksi senior sekaligus front-end engineer. Buat **satu berkas `index.html`** tanpa proses build: halaman etalase komponen yang memamerkan **tombol magnetik** dalam tiga varian. Tombol "tertarik" ke arah kursor dengan gerak pegas, labelnya bergeser lebih jauh dari badan tombol (parallax), dan klik memunculkan riak (ripple). Semua CSS dan JavaScript ditulis di dalam berkas yang sama, vanilla JS, tanpa pustaka.

## Merek & isi
Merek fiktif: **Daya Tarik** — studio kecil yang membuat komponen antarmuka. Nada: percaya diri, hemat kata, sedikit jenaka. Teks dalam Bahasa Indonesia nyata:
- Judul besar: "Tombol yang ingin disentuh." Subjudul satu kalimat tentang gerak pegas yang terasa fisik, bukan sekadar hover.
- Tiga bagian varian, masing-masing bernomor (01, 02, 03) dengan nama dan satu kalimat penjelas: **Utama** ("Mulai Proyek"), **Garis** ("Lihat Karya"), **Ikon Bundar** (panah, kirim, putar).
- Panel kecil "Parameter" di bawah tiap varian berisi tiga angka: radius tarik, kekakuan pegas, redaman.

## Gaya visual
- Nada gelap hangat. Palet: latar `#0E0F0C`, permukaan `#171913`, garis `#2A2D24`, teks `#EDEBE3`, teks redup `#8E8C82`, aksen kapur-limau `#D4F25A`, aksen kedua jingga bata `#FF6B3D` (hanya untuk ripple dan titik kecil).
- Font Google: **Space Grotesk** (judul, 600–700, huruf rapat −0.03em) dan **JetBrains Mono** (label angka & parameter).
- Tata letak: kolom 1200px maksimum. Judul sangat besar (clamp 44–112px) rata kiri. Tiap varian berupa "panggung" lebar dengan grid titik halus di latar (radial-gradient), tombol di tengah, area tarik ditandai lingkaran putus-putus samar yang muncul saat kursor mendekat.

## Bagian-bagian halaman
1. Header tipis: logo teks "daya tarik" + tautan jangkar ke 01/02/03.
2. Hero: judul, subjudul, satu tombol utama besar sebagai demo pertama.
3. Varian 01 Utama: tombol pil terisi aksen, teks gelap, ukuran besar & kecil berdampingan.
4. Varian 02 Garis: tombol pil bergaris 1.5px; saat hover isian aksen naik dari bawah (clip-path) dan teks berganti warna.
5. Varian 03 Ikon Bundar: tiga tombol lingkaran 72px dengan ikon SVG inline, `aria-label` jelas.
6. Footer satu baris.

## Animasi & interaksi
- Area tarik = lingkaran radius 1,6× lebar tombol. Di dalam area, target posisi = (jarak kursor ke pusat) × 0,35 untuk badan, × 0,6 untuk label (parallax).
- Gerak pakai simulasi pegas per frame `requestAnimationFrame`: kekakuan 0,15, redaman 0,78. Saat kursor keluar, target kembali ke 0 sehingga tombol memantul halus ke tempatnya.
- Ripple: saat `pointerdown`, lingkaran jingga muncul di titik sentuh, skala 0→1 dan opasitas 0,45→0 dalam 650ms `cubic-bezier(.2,.8,.2,1)`. Tombol sedikit mengecil (scale .96) saat ditekan.
- Hero masuk: judul per baris naik 24px + fade, 700ms, jeda 80ms.

## Responsif & aksesibilitas
- ≤640px: judul 44px, panggung setinggi 220px, tombol tetap ≥48px. Di perangkat sentuh (`hover: none`) efek magnet dimatikan; ripple tetap.
- `prefers-reduced-motion: reduce`: tanpa magnet, tanpa animasi masuk, ripple diganti perubahan warna singkat.
- Semua tombol elemen `<button>` asli, fokus keyboard memakai cincin aksen 2px offset 3px. Kontras teks ≥ 4.5:1.

## Batasan teknis
Satu `index.html`, vanilla JS, Google Fonts boleh, **tanpa gambar eksternal**, ikon SVG inline. Satu loop rAF bersama untuk semua tombol, berhenti saat semua diam.

## Cek akhir
Tidak ada error konsol; tombol kembali tepat ke posisi semula; tidak ada scrollbar horizontal di 360px; tab bisa menjangkau semua tombol.

## Cara menyesuaikan
- "Ganti warna aksen menjadi `#7CE0D3` dan font judul menjadi Sora."
- "Tambahkan varian keempat: tombol teks bergaris bawah yang garisnya ikut tertarik."
- "Perkuat tarikan menjadi 0,5 dan buat pegas lebih lentur (redaman 0,7)."
