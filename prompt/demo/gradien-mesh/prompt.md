# Prompt: Latar Gradien Mesh Hidup

## Peran & hasil
Kamu adalah desainer-pengembang grafis web senior yang fasih GLSL. Buat **satu berkas `index.html`** mandiri (HTML + CSS + JS murni, tanpa build, tanpa pustaka) berisi halaman pameran **latar gradien mesh yang bergerak pelan**: (A) hero layar penuh dengan fragment shader WebGL, (B) kartu-kartu versi CSS murni sebagai cadangan, (C) pita ajakan (CTA) yang memakai shader yang sama. Ada **4 palet preset** yang bisa dipilih lewat tombol dan berganti dengan transisi halus.

## Merek & isi
Merek fiktif: **Arunika**, aplikasi jeda napas 3 menit untuk pekerja sibuk. Nada: lembut, menenangkan, tidak menggurui.
- Hero: "Tarik napas. Biarkan warnanya bergerak pelan." — sub: "Tiga menit latihan napas terpandu di sela rapat, tanpa akun, tanpa iklan." Tombol "Mulai jeda 3 menit" dan "Lihat cara kerja".
- Palet: **Senja** (marun, jingga, kuning sawo, merah anggur), **Hutan Hujan** (hijau tua, hijau daun, pupus), **Laut Dalam** (biru malam, biru laut, toska), **Kopi Susu** (krem, karamel, cokelat susu — palet terang).
- CTA: "Jeda kecil, hari yang lebih lapang."

## Gaya visual
- Nada **gelap** sebagai bawaan; palet Kopi Susu mengubah warna teks menjadi gelap otomatis.
- HEX palet: Senja `#2A0F0A #8C2F4B #E2532D #F4A259`; Hutan Hujan `#06231C #0F5C46 #3FA672 #C8E27A`; Laut Dalam `#04121F #0B3D5C #1B8A9E #7FE3D6`; Kopi Susu `#F7F1E8 #F3E6D3 #D9B48F #A8714A`.
- Font Google: **Fraunces** (judul, opsz besar, miring untuk penekanan) dan **Manrope** (teks).
- Lapisan **grain** halus: SVG `feTurbulence` sebagai data-URI, `mix-blend-mode: overlay`, opasitas 0.18.
- Teks di atas gradien wajib terbaca: tambahkan scrim gradien lembut di sisi teks, bukan kotak.

## Bagian-bagian halaman
1. Hero 100svh: kanvas WebGL penuh, judul kiri-bawah, pemilih palet kanan-bawah (empat tombol bulat berisi pratinjau warna + nama), label kecil status "WebGL aktif" / "Mode CSS".
2. Varian B: grid 4 kartu, tiap kartu gradien mesh CSS dari satu palet + tombol "Pakai di hero".
3. Varian C: pita CTA bersudut 28px dengan kanvas shader kedua.
4. Kaki halaman.

## Animasi & interaksi
- Shader: 4 titik warna yang mengorbit pelan, bobot invers-jarak pangkat 2, koordinat dibengkokkan *domain warping* dari fbm 4 oktaf berbasis noise sinus halus (bukan value noise berkisi — kisi terlihat sebagai serpihan bersudut). Kecepatan waktu 0.06 — gerak terasa "bernapas", bukan berputar.
- Ganti palet: interpolasi uniform warna 1.200 ms dengan easeInOutCubic; tombol aktif memakai `aria-pressed`.
- Render di setengah resolusi (gradien tetap mulus), `devicePixelRatio` dibatasi, berhenti saat kanvas di luar layar (`IntersectionObserver`) atau tab tersembunyi.
- Fallback: bila WebGL gagal, tampilkan lapisan CSS (4 `radial-gradient` + animasi `background-position` 18 detik) dengan warna dari CSS variable yang sama.

## Responsif & aksesibilitas
- ≤640px: judul `clamp` mengecil, pemilih palet pindah ke bawah judul dalam satu baris yang bisa digeser, kartu jadi 1 kolom.
- `prefers-reduced-motion`: gambar satu bingkai statis, tanpa animasi CSS; ganti palet langsung.
- Kontras teks ≥ 4.5:1 untuk semua palet (atur warna teks per palet). Tombol min 44px, fokus terlihat.

## Batasan teknis
WebGL1 mentah tanpa pustaka. Tanpa gambar eksternal. Hanya Google Fonts. Tidak ada error konsol; tangani `webglcontextlost`.

## Cek akhir
Gradien tidak bergaris (banding) berkat grain, empat palet berganti mulus, fallback CSS terlihat bila WebGL dimatikan, 360–1440px rapi.

## Cara menyesuaikan
- "Tambahkan palet kelima bernama Fajar Pantai dengan warna #FFDDD2 #FFB4A2 #E5989B #6D6875."
- "Buat gradien bereaksi pada kursor: titik warna terdekat ditarik pelan ke arah kursor."
- "Ganti merek menjadi studio musik Gema Ruang dan buat kecepatan gerak mengikuti ketukan 90 BPM."
