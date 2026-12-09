# Prompt: Undangan Pernikahan Digital — "Laras & Bima"

## Peran & hasil
Kamu adalah desainer undangan dan front-end engineer yang peka pada detail kertas, tipografi, dan gerak lembut. Buat **satu berkas `index.html`** mandiri (HTML, CSS, JS dalam satu berkas, tanpa build) untuk undangan pernikahan digital. Pengalaman dibuka dengan **amplop yang bisa dibuka**, lalu kartu undangan keluar dan halaman lengkap terbuka. Bisa dibuka langsung dari disk.

## Merek & isi
- Undangan fiktif pasangan **Laras & Bima**, disusun oleh wedding organizer fiktif **Rangkai**.
- Nada: hangat, sopan, sederhana. Bahasa Indonesia yang wajar, bukan terjemahan kaku.
- Isi: sapaan tamu ("Kepada Bapak/Ibu/Saudara/i" + nama dari parameter URL `?to=`, bawaan "Tamu Undangan"), tanggal **Sabtu, 15 Mei 2027**, Akad 08.00–09.30 dan Resepsi 11.00–14.00 di gedung fiktif "Pendopo Taman Melati", nama orang tua fiktif, tiga momen cerita singkat, kutipan pendek tulisan sendiri, formulir konfirmasi kehadiran.

## Gaya visual
- Palet: kertas gading `#FBF6EE`, amplop `#E9DCCB`, mawar debu `#C98B8B`, mawar tua `#9E5F5F`, hijau sage `#8A9A7B`, emas lembut `#B8925A`, tinta `#3A2E2A`, tinta redup `#6E5F58`.
- Font Google: **Pinyon Script** khusus nama pasangan, **Cormorant Garamond** untuk judul dan angka, **Jost** untuk teks dan tombol.
- Tekstur kertas dari gradien CSS halus (tanpa gambar). Ornamen ranting dan daun digambar dengan SVG garis tipis, bukan clip-art.
- Tata letak terpusat, kolom sempit (maks. 720px untuk teks), ruang putih lapang, garis pembatas tipis berornamen.

## Bagian-bagian halaman (urut)
1. **Sampul amplop** (lapisan penuh layar): sapaan tamu, amplop 3D dari CSS (panel belakang, kartu di dalam, kantong depan dengan `clip-path`, tutup segitiga), **segel lilin** bermonogram "L·B" sebagai tombol, teks kecil "Ketuk segel untuk membuka". Halaman di belakang tidak bisa digulir sebelum dibuka.
2. **Hero**: ornamen ranting, "Pernikahan", nama pasangan besar dalam huruf sambung, tanggal, kutipan pendek, lalu **hitung mundur** (hari, jam, menit, detik).
3. **Mempelai**: dua kolom nama lengkap + keterangan orang tua, dipisah ampersand besar.
4. **Rangkaian acara**: kartu Akad dan Resepsi (jam, tempat, alamat), tombol "Simpan ke kalender" (unduh berkas .ics buatan JS) dan "Lihat denah".
5. **Cerita singkat**: tiga momen dengan tahun, berjajar dan disambung garis putus-putus.
6. **Konfirmasi kehadiran (RSVP)**: nama, jumlah tamu, pilihan Hadir / Belum bisa hadir (tombol pil), ucapan; hasilnya muncul di **dinding ucapan** di bawahnya dan disimpan di `localStorage`.
7. **Penutup**: terima kasih, nama pasangan, kredit "Dirangkai oleh Rangkai".

## Animasi & interaksi
- Amplop melayang pelan (translateY ±6px, 4 dtk, ease-in-out) sebelum dibuka; segel berdenyut halus.
- Klik segel → segel membesar dan memudar (300ms) → tutup amplop berputar `rotateX(180deg)` 700ms `cubic-bezier(.6,0,.3,1)` → tutup pindah ke belakang kartu → kartu naik keluar 900ms → lapisan sampul memudar 700ms dan guliran dibuka. Total ± 2,2 dtk.
- **Kelopak bunga**: canvas penuh layar, 26 kelopak (bentuk kurva bezier, gradien merah muda), jatuh pelan dengan ayunan sinus dan rotasi; jumlah dikurangi separuhnya di mobile. Jeda saat tab tidak aktif.
- Hitung mundur: angka yang berubah meluncur naik 300ms.
- Elemen muncul saat digulir: fade + naik 18px, 800ms, bertahap.
- Kirim RSVP: kartu ucapan baru masuk dari atas dengan skala 0.96 → 1.

## Responsif & aksesibilitas
- Mobile ≤640px: amplop lebar 88vw, nama pasangan ≥ 3.4rem, kartu acara bertumpuk, cerita jadi vertikal.
- `prefers-reduced-motion`: amplop langsung terbuka dengan fade sederhana, tanpa kelopak, hitung mundur tanpa animasi geser.
- Segel adalah `<button>` dengan label jelas, bisa ditekan Enter/Spasi, fokus terlihat. Kontras teks ≥ 4.5:1.

## Batasan teknis
- Vanilla JS saja. Tanpa gambar eksternal — amplop, segel, ornamen, kelopak semuanya CSS/SVG/canvas buatan sendiri. Hanya Google Fonts sebagai sumber luar.
- Tanpa error konsol; canvas memakai `devicePixelRatio` maksimum 2.

## Cek akhir
- Sebelum dibuka: hanya amplop yang terlihat, tidak bisa digulir.
- Urutan buka mulus tanpa kedip; kartu tidak tertutup kantong depan saat naik.
- Hitung mundur benar menuju 15 Mei 2027 pukul 08.00 WIB.
- RSVP kosong ditolak dengan pesan ramah; ucapan baru tetap ada setelah dimuat ulang.

## Cara menyesuaikan
- "Ganti nama pasangan menjadi Nadia & Fikri, tanggal 20 Juni 2027, dan warna mawar menjadi hijau zaitun #7C8B5A."
- "Tambahkan bagian galeri berisi enam bingkai ilustrasi SVG dengan efek geser horizontal."
- "Kirim hasil RSVP ke WhatsApp 0812-0000-0000 dalam format pesan yang rapi."
