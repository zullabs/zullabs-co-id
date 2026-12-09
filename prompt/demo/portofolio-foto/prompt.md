# Prompt: Portofolio Fotografer Lanskap "Nara Halimun" — Galeri Generatif Gelap

## Peran & hasil
Kamu adalah desainer-developer senior yang membangun situs portofolio untuk fotografer dan galeri seni. Buat **satu berkas `index.html`** mandiri (HTML + CSS + JS, tanpa build, tanpa framework) yang langsung bisa dibuka dari disk. Hasilnya situs satu halaman portofolio fotografer lanskap: hero editorial, galeri masonry dengan filter, lightbox dengan navigasi keyboard, bagian tentang, dan kontak.

Karena tidak boleh memakai foto apa pun, setiap "foto" **dilukis sendiri dengan canvas** sebagai lanskap abstrak: langit bergradasi, matahari/bulan bercahaya, punggung gunung berlapis, kabut, laut berkilau, sawah berundak, atau lampu kota malam. Hasilnya harus terasa seperti cetakan fine-art, bukan ilustrasi kartun.

## Merek & isi
- Fotografer fiktif: **Nara Halimun**, fotografer lanskap yang tinggal di Wonosobo, memotret pegunungan, pesisir, dan sawah Nusantara sejak 2016.
- Nada: tenang, puitis, hemat kata. Semua teks Bahasa Indonesia.
- Judul hero: "Cahaya yang datang *sebelum* pagi." dengan anak judul "Lanskap Nusantara, dipotret pelan-pelan."
- 12 karya fiktif, masing-masing punya judul, lokasi, tahun, kategori, dan data kamera fiktif (mis. "Kabut Sindoro — Wonosobo, 2025 — 35 mm · f/8 · 1/125"). Kategori: **Gunung, Pesisir, Sawah, Malam**.
- Tentang: 2 paragraf pendek + 3 fakta (pameran 7, cetak terjual 340+, tahun berkarya 10).
- Kontak: email fiktif halo@narahalimun.id, info pesanan cetak, tautan Instagram palsu.

## Gaya visual
- Palet: latar tinta `#0E0D0B`, permukaan `#171512`, teks kertas `#EFE8DC`, teks redup `#9C958A`, garis `#2B2824`, aksen amber `#D9A441`.
- Font Google: **Instrument Serif** (judul, termasuk huruf miring untuk penekanan) dan **Hanken Grotesk** (teks dan label).
- Judul hero `clamp(52px, 9vw, 150px)`, `line-height: .95`. Label kecil memakai huruf kecil biasa dengan `letter-spacing: .08em`, bukan ALL-CAPS.
- Galeri masonry dengan CSS `columns` (3 kolom desktop, 2 tablet, 1 di ≤640px), jarak 18 px, sudut 2 px. Hero menampilkan satu karya besar lebar penuh dengan teks di atasnya.
- Butiran film halus di setiap gambar (pola noise canvas 128×128, opasitas ±0,08) dan vinyet lembut.

## Bagian-bagian halaman (urut)
1. **Navigasi**: nama "Nara Halimun" dalam serif, tautan Karya / Tentang / Kontak.
2. **Hero**: lanskap canvas lebar penuh (tinggi 88vh) + judul + anak judul + label "Seri terbaru: Halimun, 2026".
3. **Karya**: judul bagian, chip filter (Semua, Gunung, Pesisir, Sawah, Malam) dengan jumlah per kategori, lalu galeri masonry 12 karya. Tiap kartu: gambar, judul, lokasi · tahun.
4. **Lightbox**: layar penuh gelap, gambar besar, judul, lokasi, data kamera, nomor "05 / 12", tombol sebelumnya/berikutnya/tutup (ikon SVG).
5. **Tentang**: potret abstrak (lingkaran gradien dengan siluet gunung), 2 paragraf, 3 fakta angka.
6. **Kontak**: kalimat besar "Ingin cetakan untuk dinding Anda?" + email + info ukuran cetak (A3, A2, A1) + footer.

## Animasi & interaksi
- **Generator lanskap**: fungsi `lukis(canvas, karya)` dengan PRNG berbiji (mulberry32) sehingga setiap karya selalu sama. Lapisan: gradien langit 3 warna → cahaya radial matahari → 4–6 punggung gunung (derau fBm 5 oktaf dengan oktaf atas "ridged" agar puncaknya tajam; tiap punggung bergradien dari warnanya ke warna kabut langit di kaki sehingga tampak perspektif udara tanpa garis kabut keras) → elemen khas kategori (kilau laut, garis sawah berundak, bintang + lampu kota) → butiran → vinyet. Lukis ulang saat ukuran berubah (debounce 200 ms) dengan memperhitungkan `devicePixelRatio`.
- **Pemuatan malas**: lukis kartu hanya ketika masuk layar (`IntersectionObserver`), lalu gambar memudar dari opasitas 0 dan skala 1,04 → 1 selama 0,9 dtk, `cubic-bezier(.22,1,.36,1)`.
- **Hover kartu**: gambar membesar 1,03 dalam 0,7 dtk, keterangan naik 6 px.
- **Filter**: chip aktif berlatar kertas; kartu yang tidak cocok memudar dan mengecil (0,3 dtk) lalu disembunyikan; sisanya muncul berurutan dengan jeda 40 ms.
- **Lightbox**: dibuka dengan animasi skala 0,96 → 1 dan opasitas 0,35 dtk. Navigasi: tombol, tombol panah kiri/kanan, `Esc` menutup, geser (swipe) di layar sentuh. Hanya menavigasi karya yang lolos filter. Kunci gulir body saat terbuka, kembalikan fokus ke kartu saat ditutup.
- **Hero**: judul muncul per kata (opasitas + naik 24 px, jeda 70 ms); gambar hero bergerak parallax pelan (translateY 0,15× gulir).

## Responsif & aksesibilitas
- ≤640px: galeri satu kolom, judul hero 13vw, chip filter bisa digulir horizontal, lightbox menempatkan tombol di bawah.
- `prefers-reduced-motion: reduce`: tanpa parallax, tanpa animasi masuk; perubahan instan.
- Kartu adalah `<button>` dengan `aria-label` berisi judul dan lokasi; lightbox ber-`role="dialog"` `aria-modal="true"`, fokus terkunci di dalamnya. Kontras teks ≥4,5:1.

## Batasan teknis
- JavaScript murni, tanpa pustaka. Hanya Google Fonts sebagai sumber eksternal.
- **Tanpa foto atau gambar eksternal**; semua gambar dilukis canvas. Ikon SVG inline.
- Batasi ukuran canvas (maks 1600 px sisi terpanjang) agar tetap ringan.

## Cek akhir
- 12 karya tampil, tidak ada canvas kosong, filter menghitung jumlah dengan benar.
- Lightbox bisa dioperasikan penuh dengan keyboard.
- Tidak ada error konsol dan tidak ada gulir horizontal di 360 px.

## Cara menyesuaikan
- "Ganti fotografer menjadi **Sekar Biru**, fotografer bawah laut, dengan kategori Terumbu, Gua, dan Pantai."
- "Ubah aksen menjadi biru es `#8FC1E3` dan buat semua lanskap bernuansa musim dingin pagi."
- "Tambahkan tombol 'Pesan cetak' di lightbox yang membuka formulir ukuran dan bingkai."
