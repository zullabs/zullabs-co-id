# Prompt: Situs Agensi Kreatif "Studio Arus" — Tipografi Kinetik Gelap

## Peran & hasil
Kamu adalah desainer-developer senior yang biasa membangun situs agensi peraih penghargaan. Buat **satu berkas `index.html`** mandiri (HTML + CSS + JS dalam satu berkas, tanpa build, tanpa framework) yang bisa dibuka langsung dari disk. Hasilnya situs satu halaman untuk sebuah agensi kreatif di Jakarta, dengan tipografi raksasa yang bergerak, marquee yang bereaksi terhadap kecepatan gulir, kursor kustom, dan daftar proyek dengan pratinjau melayang.

## Merek & isi
- Nama merek fiktif: **Studio Arus** — agensi identitas merek, situs web, dan gerak di Kemang, Jakarta Selatan. Berdiri 2019, 14 orang.
- Nada bicara: percaya diri, hangat, sedikit jenaka; kalimat pendek. Semua teks Bahasa Indonesia yang wajar, bukan lorem ipsum.
- Slogan pembuka: "Kami membuat merek yang **bergerak**." dengan baris kecil: "Identitas, situs, dan animasi untuk perusahaan yang tidak mau terlihat sama."
- Enam proyek fiktif (nama klien, bidang, tahun): Kopi Tepi Rel (identitas, 2026), Langit Rental (situs web, 2026), Pasar Kata (penerbit, 2025), Nusa Panel Surya (kampanye, 2025), Rumah Gendis (kemasan, 2024), Teater Lampu Kuning (gerak, 2024).
- Layanan: Strategi merek, Identitas visual, Situs & produk digital, Gerak & 3D.
- Kontak: halo@studioarus.id (fiktif), Jl. Kemang Raya, Jakarta.

## Gaya visual
- Palet: latar `#0B0B0C`, permukaan `#151517`, teks `#EDEAE3`, teks redup `#8C8A85`, garis `#2A2A2D`, aksen tunggal jingga sinyal `#FF5A1F`. Jangan memakai gradien ungu-biru.
- Font Google: **Archivo** (variabel, pakai sumbu lebar `wdth` 62–125 dan berat 400–900) untuk judul raksasa; **Inter Tight** untuk teks; **JetBrains Mono** untuk label kecil (nomor, tahun).
- Judul hero memenuhi lebar layar: `clamp(56px, 11.2vw, 210px)`, `white-space: nowrap`, `line-height: .86`, huruf rapat (`letter-spacing: -0.04em`).
- Tata letak grid 12 kolom, margin samping 4vw, banyak ruang kosong. Garis tipis 1px sebagai pemisah, bukan kartu berbayang.
- Tekstur butiran halus (noise SVG inline sebagai `background-image`, opasitas 0,06) di atas seluruh halaman.

## Bagian-bagian halaman (urut)
1. **Navigasi** tipis: logo kata "arus." (titik berwarna aksen), tautan Karya / Layanan / Studio / Kontak, jam Jakarta (WIB) berjalan dalam font mono.
2. **Hero**: tiga baris judul; kata "bergerak" berwarna aksen dan lebarnya (`wdth`) bernapas perlahan. Di bawahnya baris kecil dan indikator "Gulir" mono.
3. **Marquee** dua baris berlawanan arah berisi layanan dipisah tanda bintang SVG.
4. **Karya terpilih**: daftar 6 baris (nomor, nama klien besar, bidang, tahun) dipisah garis.
5. **Angka**: 3 statistik (proyek selesai 120+, penghargaan 18, kota klien 9) dengan hitung naik.
6. **Layanan**: 4 kolom bernomor dengan deskripsi satu kalimat.
7. **Kontak**: kalimat raksasa "Punya ide? Mari bicara." + email besar yang bisa disalin, lalu footer kecil.

## Animasi & interaksi
- **Pembuka**: tiap baris hero muncul dari bawah topeng (`overflow:hidden`, translateY 110% → 0), stagger 90 ms, durasi 1,1 dtk, easing `cubic-bezier(.2,.8,.2,1)`.
- **Lebar napas**: kata aksen beranimasi `font-variation-settings` `wdth` 75 ↔ 125 selama 3,2 dtk, bolak-balik.
- **Marquee reaktif kecepatan**: jalankan dengan `requestAnimationFrame`; kecepatan dasar 0,6 px/frame ditambah kecepatan gulir (delta scrollY, diredam lerp 0,1). Arah membalik saat pengguna menggulir ke atas. Kemiringan `skewX` mengikuti kecepatan (maks 8°).
- **Kursor kustom**: lingkaran 14 px yang mengikuti mouse dengan lerp 0,18 (`mix-blend-mode: difference`). Di atas baris proyek, kursor membesar jadi lingkaran 96 px bertuliskan "Lihat". Di atas tautan, mengecil jadi titik. Sembunyikan di perangkat sentuh.
- **Pratinjau proyek**: saat hover baris, kartu 320×220 px mengikuti kursor (lerp 0,12) dengan sedikit rotasi sesuai kecepatan horizontal. Isinya **gradien generatif** unik per proyek (mesh dari 3–4 `radial-gradient` + noise + bentuk geometris SVG), bukan foto. Baris lain meredup ke opasitas 0,35.
- **Muncul saat gulir**: `IntersectionObserver` — elemen naik 40 px dan memudar masuk, 0,8 dtk.
- **Hitung naik**: angka dari 0 ke target dalam 1,6 dtk dengan easing `easeOutExpo` ketika terlihat.
- **Salin email**: klik email menyalin ke papan klip dan menampilkan "Tersalin ✓" selama 1,6 dtk (pakai ikon SVG centang, bukan emoji).

## Responsif & aksesibilitas
- Mobile ≤640px: judul turun ke 14,6vw dengan `wdth` 82, navigasi jadi logo + jam saja, daftar proyek menampilkan pratinjau gradien kecil sebaris (bukan melayang), kursor kustom dimatikan.
- `prefers-reduced-motion: reduce`: matikan marquee berjalan (tampilkan statis), napas lebar, kursor lerp, dan animasi muncul; semua konten langsung terlihat.
- Kontras teks minimal 4,5:1. Fokus keyboard terlihat (garis aksen 2 px). Baris proyek adalah tautan sungguhan yang bisa di-Tab.

## Batasan teknis
- Tanpa pustaka; JavaScript murni. Hanya Google Fonts sebagai sumber eksternal.
- Tanpa gambar eksternal; semua visual dari CSS, SVG inline, atau canvas.
- Animasi hanya mengubah `transform` dan `opacity` (kecuali sumbu font) agar tetap 60fps.

## Cek akhir
- Tidak ada error di konsol, tidak ada gulir horizontal di 360 px.
- Hero terbaca penuh pada 1280×800 tanpa terpotong.
- Kursor dan pratinjau tidak muncul di layar sentuh.
- Semua teks berbahasa Indonesia dan merek benar-benar fiktif.

## Cara menyesuaikan
- "Ganti nama merek menjadi **Studio Gelombang** dan warna aksen menjadi hijau limau `#C6F432`."
- "Ganti enam proyek dengan portofolio agensi arsitektur dan pratinjau gradien bernuansa beton dan kayu."
- "Tambahkan bagian testimoni klien berbentuk kutipan besar yang berganti otomatis setiap 5 detik."
