# Prompt: Hero Bengkel Motor — "Torsi Garage, Medan"

## Peran & hasil
Kamu adalah desainer antarmuka otomotif dan front-end engineer yang paham panel instrumen motor. Buat **satu berkas `index.html`** mandiri (HTML, CSS, JS dalam satu berkas, tanpa build) untuk halaman hero bengkel motor bernada gelap. Pusat perhatiannya adalah **takometer SVG besar yang jarumnya mengikuti kemajuan guliran**, dengan percikan api dari ujung jarum saat putaran tinggi. Bisa dibuka langsung dari disk.

## Merek & isi
- Bengkel fiktif **Torsi Garage**, Jl. Piston Raya No. 8, Medan Sunggal. Buka Senin–Sabtu 08.00–18.00. WhatsApp 0811-0000-8080.
- Nada: lugas, percaya diri, bahasa bengkel sehari-hari tanpa berlebihan. Contoh judul: "Mesin sehat, tarikan kembali enteng."
- Isi: hero (judul, satu paragraf, dua tombol, tiga fakta singkat), daftar layanan berharga, alasan memilih (tiga poin), blok booking, kaki halaman.
- Daftar layanan (nama · keterangan · durasi · harga): Servis ringan Rp85rb, Servis besar Rp250rb, Ganti oli mulai Rp55rb, Tune-up injeksi Rp150rb, Ganti kampas rem Rp60rb, Cek kelistrikan Rp40rb. Harga bersifat contoh.

## Gaya visual
- Palet: aspal `#0B0D0F`, panel `#14181C`, panel terang `#1E242A`, garis `#2A3138`, oranye knalpot `#FF6A1A`, kuning lampu `#FFB020`, merah redline `#E5372B`, teks `#ECE8E1`, teks redup `#8A9096`.
- Font Google: **Barlow Condensed** (700/600, judul dan angka instrumen), **Barlow** (400/500, teks).
- Kesan panel instrumen: garis tipis, angka tabular, tekstur serat karbon halus dari `repeating-linear-gradient`. Hindari gradien ungu-biru, kartu melayang generik, dan ikon emoji. Huruf kapital hanya untuk label kecil.

## Bagian-bagian halaman
1. **Navigasi tetap**: logo (huruf T dalam roda gigi SVG), tautan Layanan / Kenapa kami / Booking, tombol "Booking servis".
2. **Tata letak dua kolom (desktop)**: kolom kiri berisi konten yang digulir; kolom kanan berisi **takometer yang menempel (sticky)**.
3. **Takometer SVG**: busur 270°, skala 0–12 (×1000 rpm), garis besar tiap 1000 dan kecil tiap 500, zona redline 10–12 berwarna merah, busur kemajuan bercahaya oranye, jarum dengan bayangan, hub tengah. Di dalamnya: angka rpm digital, indikator gigi (N, 1–6), dan deretan 5 lampu shift di atas.
4. **Layanan**: baris-baris dengan nama, keterangan, durasi, dan **chip harga** oranye di kanan; baris menyala halus saat hover.
5. **Kenapa kami**: tiga poin (mekanik bersertifikat, suku cadang asli dengan nota, garansi servis 7 hari).
6. **Booking**: formulir singkat (nama, tipe motor, layanan, tanggal) yang membuka pesan WhatsApp berisi data rapi, plus alamat dan jam buka.

## Animasi & interaksi
- Saat halaman dimuat, jarum melakukan **sapuan pembuka** 0 → 12 → idle (1,2k rpm) dalam 1,4 dtk seperti instrumen motor sungguhan.
- Setelah itu target rpm = idle + kemajuan guliran × (11,6k − idle); jarum mengejar target dengan lerp 0,1 per frame dan bergetar halus ±40 rpm saat idle.
- Gigi naik sesuai kemajuan guliran (N di paling atas, lalu 1–6). Lampu shift menyala bertahap mulai 8k rpm dan berkedip di atas 10k.
- **Percikan api** (canvas di atas takometer): partikel garis pendek oranye-kuning keluar dari ujung jarum dengan gravitasi dan memudar; jumlahnya naik sebanding rpm di atas 6k. Maksimal 160 partikel.
- Elemen konten muncul saat digulir: fade + naik 16px, 600ms.
- Tombol utama: sapuan cahaya diagonal saat hover.

## Responsif & aksesibilitas
- ≤900px: satu kolom; takometer berada di hero (lebar maks. 340px), dan muncul **strip takometer mini tetap** di bawah navigasi berisi bilah rpm dan angka gigi.
- `prefers-reduced-motion`: tanpa sapuan pembuka, tanpa getaran, tanpa percikan; jarum langsung mengikuti guliran.
- Takometer memakai `role="img"` dengan label yang diperbarui (misalnya "Putaran mesin 4.200 rpm, gigi 3"), tidak terlalu sering. Kontras teks ≥ 4.5:1, target sentuh ≥ 44px, fokus terlihat.

## Batasan teknis
- Vanilla JS, satu loop `requestAnimationFrame`, berhenti saat tab tidak aktif. Canvas memakai `devicePixelRatio` maksimum 2.
- Tanpa gambar eksternal — semua grafis SVG/CSS/canvas. Hanya Google Fonts sebagai sumber luar. Tanpa error konsol.

## Cek akhir
- Gulir dari atas ke bawah: jarum bergerak halus dari idle sampai hampir 12, gigi naik sampai 6, lampu shift menyala di akhir.
- Strip mini mobile tidak menutupi judul. Tidak ada geser horizontal di 360px.
- Tombol booking membuka wa.me dengan teks yang sudah terisi.

## Cara menyesuaikan
- "Ganti merek menjadi Bengkel Roda Jaya di Pekanbaru dengan warna aksen hijau neon #39FF88."
- "Ubah takometer menjadi speedometer 0–160 km/jam dengan odometer digital."
- "Tambahkan bagian testimoni pelanggan berupa kartu nota servis bergaya struk."
