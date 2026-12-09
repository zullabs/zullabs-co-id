# Kartu Tilt 3D — kartu yang miring mengikuti jari dan kursor

## Peran & hasil
Kamu adalah desainer interaksi senior dan front-end engineer. Buat **satu berkas `index.html`** tanpa build: halaman etalase komponen **kartu tilt 3D**. Kartu miring mengikuti posisi pointer dalam ruang `perspective`, kilau cahaya (glare) bergerak mengikuti pointer, dan lapisan-lapisan isi kartu melayang di kedalaman berbeda (`translateZ`). Wajib ada cadangan untuk keyboard dan layar sentuh — **tanpa memakai giroskop**. Vanilla JS, tanpa pustaka.

## Merek & isi
Merek fiktif: **Lapis Studio** — rumah desain kecil yang membuat kartu digital. Nada: tenang, rapi, sedikit puitis. Teks Bahasa Indonesia nyata:
- Judul: "Kedalaman ada di ujung jari." Subjudul: kartu yang menjawab gerak, bukan sekadar bayangan.
- Tiga varian kartu dalam satu baris:
  1. **Kartu Lanskap** — ilustrasi SVG bukit berlapis + matahari, judul "Senja di Lembah Sianok", label "Cetak Seni · A3".
  2. **Kartu Anggota** — kartu keanggotaan gelap dengan chip, nomor "LPS 0412 2026", nama pemegang fiktif "Raka Pradipta", lapisan holografis.
  3. **Kartu Tiket** — tiket acara "Malam Tipografi", tanggal, kursi, potongan sobekan bergerigi di sisi.
- Di bawahnya panel "Cara kerja" tiga butir ringkas: pointer, keyboard, sentuh.

## Gaya visual
- Nada terang. Palet: latar kertas `#F2EFE7`, teks `#1B1A17`, teks redup `#6B675E`, garis `#DDD8CB`, aksen terakota `#C8553D`, hijau lumut `#2F5D50`, mustard `#E0A93B`, kartu anggota `#16181D`.
- Font Google: **Fraunces** (judul, opsz tinggi, miring untuk satu kata) dan **Inter Tight** (teks & label).
- Tata letak: maks 1240px, hero rata kiri dengan judul besar (clamp 44–104px), lalu grid tiga kartu rasio 3:4 dengan jarak lega. Kartu radius 22px, bayangan lembut berlapis yang ikut bergeser berlawanan arah kemiringan.

## Bagian-bagian halaman
1. Header: logo teks "lapis" dengan tiga garis bertumpuk sebagai ikon SVG.
2. Hero: judul, subjudul, catatan kecil "arahkan kursor, tekan Tab, atau sentuh".
3. Grid tiga kartu dengan keterangan di bawah tiap kartu (nama varian + satu kalimat).
4. Panel "Cara kerja".
5. Footer satu baris.

## Animasi & interaksi
- Kemiringan maksimum 14°. Posisi pointer dinormalisasi −1…1 dari pusat kartu; `rotateY = x × 14`, `rotateX = −y × 14`. Dihaluskan dengan lerp 0,12 per frame (`requestAnimationFrame`).
- Lapisan: latar `translateZ(0)`, ilustrasi tengah `20px`, judul `50px`, lencana `70px`. Parent `transform-style: preserve-3d`.
- Glare: `radial-gradient` putih 0,55 → transparan di posisi pointer, `mix-blend-mode: soft-light` (kartu terang) / `overlay` (kartu gelap). Kartu anggota menambah `conic-gradient` pelangi tipis yang bergeser sesuai sudut.
- Saat keluar, kartu kembali datar dalam ±600ms (lerp yang sama).
- **Keyboard:** kartu `tabindex="0"`; saat fokus, kartu memiringkan diri perlahan ke pose pamer (rotateY 8°, rotateX −6°) dan tombol panah menggeser kemiringan 3° per tekan.
- **Sentuh (tanpa giroskop):** saat jari menyentuh dan menggeser, kartu mengikuti jari (`touch-action: pan-y` agar gulir vertikal tetap jalan). Saat tidak disentuh, kartu yang terlihat (IntersectionObserver) bergoyang pelan otomatis dalam lintasan elips 6 detik (fase tiap kartu berbeda, glare ikut berputar).
- **Mode pamer di desktop:** goyangan elips yang sama berjalan sejak halaman dibuka, lalu berhenti untuk semua kartu begitu kursor pertama kali masuk ke salah satu kartu.

## Responsif & aksesibilitas
- ≤640px: kartu satu kolom, lebar 86vw, maks 360px; judul 44px.
- `prefers-reduced-motion: reduce`: tanpa tilt, tanpa goyang; glare statis di pojok kiri atas.
- Setiap kartu `role="group"` dengan `aria-label`; lapisan dekoratif `aria-hidden`. Kontras teks ≥ 4.5:1, cincin fokus jelas.

## Batasan teknis
Satu `index.html`, vanilla JS, Google Fonts boleh, **tanpa gambar eksternal** — ilustrasi dan ikon SVG/CSS buatan sendiri. Satu loop rAF yang berhenti saat semua kartu diam.

## Cek akhir
Tidak ada error konsol; tidak ada sobekan tepi saat miring; teks tetap tajam; tidak ada scrollbar horizontal di 360px.

## Cara menyesuaikan
- "Ganti kartu tiket menjadi kartu menu kopi dengan palet coklat."
- "Naikkan kemiringan maksimum ke 20° dan tambahkan bayangan jatuh yang lebih tegas."
- "Ubah halaman menjadi nada gelap dengan latar `#101113` dan aksen `#7FD1B9`."
