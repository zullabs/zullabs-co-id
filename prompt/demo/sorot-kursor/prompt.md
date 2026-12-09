# Prompt: Sorot Kursor (Senter & Bento Berpendar)

## Peran & hasil
Kamu adalah desainer-pengembang interaksi senior. Buat **satu berkas `index.html`** mandiri (HTML + CSS + JS murni, tanpa build) berisi halaman pameran komponen **sorotan kursor**. Ada **tiga varian**: (A) bagian gelap yang isinya baru terlihat di bawah "senter" kursor, (B) grid bento yang garis tepi kartunya berpendar ke arah kursor, (C) judul besar yang hurufnya menyala di dekat kursor.

## Merek & isi
Merek fiktif: **Observatorium Bukit Lintang**, observatorium rakyat di dataran tinggi yang membuka "Malam Langit Terbuka". Nada: tenang, puitis, mengundang. Teks Bahasa Indonesia nyata:
- Varian A: judul "Gelap bukan kosong." Di bawah senter muncul peta rasi (Orion, Biduk, Layang-layang/Crux) dan kalimat "Ada 2.500 bintang yang bisa dilihat mata telanjang malam ini."
- Varian B: enam kartu — Jadwal Malam Terbuka (Sabtu 19.00–23.00), Teleskop 40 cm, Kelas Astrofoto, Kalender Hujan Meteor (Geminid 14 Desember), Kunjungan Sekolah, Lokasi & Akses.
- Varian C: judul "Cahaya butuh gelap untuk terlihat."

## Gaya visual
- Nada **gelap**. Latar `#07080A`, permukaan `#0E1014`, garis `#1C1F25`, teks `#ECE8DF`, teks redup `#7C7A74`, aksen lampu hangat `#FFB547`, aksen dingin `#7FD1C7`.
- Font Google: **Instrument Serif** (judul, termasuk huruf miring) dan **Inter Tight** (teks, 400–600).
- Judul `clamp(2.8rem, 8vw, 7.5rem)`, rapat. Banyak ruang negatif. Ikon kartu = SVG garis 1.5px.
- Bento: grid 4 kolom, kartu radius 20px, ukuran bervariasi (2×2, 2×1, 1×1).

## Bagian-bagian halaman
1. Kepala tipis: logo SVG (bulan sabit + titik), nama, tautan "Malam Langit Terbuka".
2. Varian A: panggung tinggi 80vh, lapisan dasar redup + lapisan terang yang disingkap senter.
3. Varian B: grid bento enam kartu.
4. Varian C: judul raksasa yang menyala dekat kursor.
5. Kaki halaman.

## Animasi & interaksi
- Posisi kursor disimpan di CSS variable (`--x`, `--y`) lewat `pointermove`, dihaluskan dengan lerp 0.14 per frame di `requestAnimationFrame`.
- A: lapisan terang memakai `mask-image: radial-gradient(circle var(--r) at var(--x) var(--y), #000 30%, transparent 70%)`, radius 180px (desktop). Klik/tahan memperbesar radius ke 320px dengan transisi 400 ms. Tombol "Nyalakan semua" membuka seluruh lapisan.
- B: tiap kartu punya pseudo-elemen tepi 1px berisi `radial-gradient` 260px berwarna aksen di posisi kursor relatif terhadap kartu (dihitung untuk SEMUA kartu, jadi kartu tetangga ikut berpendar di sisi terdekat). Di dalam kartu ada cahaya lembut 8% opasitas.
- C: teks dengan `background-clip: text`, gradien radial aksen di posisi kursor di atas warna dasar redup.
- **Fallback sentuh**: pada `(hover: none)`, senter mengikuti jari saat disentuh/geser, dan saat diam bergerak sendiri pada lintasan Lissajous pelan (periode ±9 detik) agar isi tetap tertemukan. Bento berpendar mengikuti sentuhan terakhir.

## Responsif & aksesibilitas
- ≤640px: bento jadi 1 kolom, radius senter 120px, judul mengecil.
- `prefers-reduced-motion`: senter tidak bergerak otomatis; lapisan A langsung terlihat penuh dan redup halus.
- Isi lapisan tersembunyi tetap ada di DOM dan terbaca pembaca layar; lapisan dekoratif `aria-hidden`. Kontras teks ≥ 4.5:1.

## Batasan teknis
Tanpa pustaka. Tanpa gambar eksternal — peta rasi dibuat dari SVG titik & garis. Hanya Google Fonts. Tidak ada error konsol; satu loop rAF saja.

## Cek akhir
Senter halus tanpa patah, tidak ada "kotak" tepi mask, bento berpendar di tepi yang menghadap kursor, berfungsi di sentuh, 360–1440px rapi.

## Cara menyesuaikan
- "Ganti merek menjadi galeri seni Ruang Senyap dan isi lapisan tersembunyi menjadi sketsa lukisan."
- "Ubah warna lampu menjadi hijau neon #3DFFA2 dan radius senter jadi 240px."
- "Tambahkan bunyi klik lembut (Web Audio) saat senter diperbesar."
