# Prompt: Hero Rumah Tenun — kain ditenun benang demi benang di canvas

## Peran & hasil
Kamu adalah desainer-pengembang kreatif senior yang ahli canvas 2D dan tipografi editorial. Buat **satu berkas `index.html`** mandiri (HTML, CSS, JS di dalamnya, tanpa build, tanpa framework) berisi **hero section** untuk rumah tenun. Inti visualnya: sehelai kain yang **ditenun di depan mata pengunjung**, baris demi baris, sampai motifnya utuh — dan judul halaman ikut terungkap seiring kain selesai.

## Merek & isi
- Merek fiktif: **Rumah Partonun**, rumah tenun keluarga di Balige, tepi Danau Toba. ("Partonun" = penenun.)
- Nada: khidmat, bangga, hangat; bahasa sederhana, tidak berlebihan.
- Navigasi: logo kata "Rumah Partonun" dengan ikon belah ketupat SVG + menu "Koleksi", "Penenun", "Cerita Motif", "Kunjungi" + tombol "Pesan".
- Label kecil: "Tenun tangan · Balige, Toba".
- Judul (tiga baris): **"Setiap helai / menyimpan / doa."** — kata "doa." diberi warna emas.
- Paragraf: "Dua belas partonun menenun di alat tenun kayu yang sama sejak kakek-nenek mereka. Motif kami rancang ulang dari bentuk lama: belah ketupat, gigi, dan garis hujan."
- Tombol: "Lihat Koleksi Kain" (utama), "Pesan Kain Adat" (garis).
- Tiga fakta: **12** partonun, **3–6 minggu** per helai, **100%** benang dicelup di Balige.
- Indikator proses kecil di bawah kain: "Menenun baris 48 / 96" yang berganti menjadi "Selesai — Kain No. 017" saat tuntas.

## Gaya visual
- Palet: latar `#0B0908`, panel `#15110E`, teks `#F2EADF`, teks redup `#A89A8A`, merah tenun `#9E1B1B`, merah tua `#5E0E0E`, hitam benang `#141010`, putih benang `#EDE6DA`, emas `#C9A24A`.
- Font Google: **DM Serif Display** untuk judul (besar, line-height 0.92, letter-spacing -0.01em), **Manrope** untuk teks.
- Tata letak desktop: dua kolom — teks di kiri (5/12), kain di kanan (6/12) berupa panel potret 3:4 dengan rumbai (benang lepas) di bagian bawah. Latar diberi pola belah ketupat sangat samar (opasitas 4%) sebagai SVG.
- Motif kain **orisinal & geometris**: tepi kiri-kanan berupa lajur garis merah-hitam-putih; badan kain berupa pita-pita horizontal bergantian — rantai belah ketupat (inti emas, isian merah, garis putih), pita gigi/zigzag putih di atas hitam, dan bidang merah dengan garis-garis tipis hitam. Setiap pita dibatasi garis emas tipis.

## Bagian-bagian halaman (urut)
1. Header.
2. Hero 100svh: kolom teks (label, judul, paragraf, tombol, fakta) + kolom kain.
3. Strip bawah tipis berisi tiga kata kunci motif ("Belah ketupat — perlindungan", "Gigi — keteguhan", "Garis hujan — berkat") dipisah titik.

## Animasi & interaksi
- **Tenun di canvas**: kain berupa grid 72 kolom × 96 baris. Mula-mula hanya benang lungsin (garis vertikal tipis abu-abu) yang terpasang. Lalu benang pakan masuk **satu baris per ±55 ms**, bergantian kiri→kanan dan kanan→kiri, dengan "teropong" (titik emas bercahaya) di ujung benang yang sedang berjalan. Setelah tiap baris, garis "sisir" emas tipis berkedip menandai baris yang dirapatkan. Total ±5,5 detik.
- Tiap sel digambar sebagai anyaman: sel genap menampilkan kilap horizontal (pakan di atas), sel ganjil kilap vertikal (lungsin di atas), agar tampak seperti kain sungguhan, bukan piksel.
- Baris yang selesai digambar ke canvas cadangan (offscreen) sekali saja; frame utama hanya menggambar baris aktif → ringan.
- **Judul terungkap mengikuti progres**: kata ke-i muncul (naik 30 px + fade, 800 ms, `cubic-bezier(.16,1,.3,1)`) saat progres melewati (i+1)/(jumlah kata+1). Paragraf, tombol, dan fakta muncul tepat setelah kain selesai.
- **Mouse memiringkan kain**: rotateY ±9° dan rotateX ±6° (perspective 1200px), dihaluskan lerp 0.08; kilau diagonal di atas kain ikut bergeser berlawanan arah. Di layar sentuh, kain bergoyang pelan otomatis.
- Rumbai bawah berayun halus (sinus, amplitudo 2 px).

## Responsif & aksesibilitas
- ≤640px: kain di atas (lebar 78vw), teks di bawah; judul clamp ±2.8rem; tombol bertumpuk lebar penuh; fakta jadi tiga kolom kecil.
- `prefers-reduced-motion: reduce`: kain langsung tergambar utuh, tanpa kemiringan, semua teks tampil.
- Canvas diberi `role="img"` dan `aria-label` yang menjelaskan motif. Kontras teks ≥ 4.5:1.

## Batasan teknis
- JavaScript murni, canvas 2D, tanpa pustaka. Hanya Google Fonts. Tanpa gambar eksternal; ikon SVG inline.
- `devicePixelRatio` maks 2; hentikan loop saat tab tersembunyi.

## Cek akhir
- Motif terbaca jelas dan simetris; tidak ada celah antar sel. Judul lengkap setelah ±6 detik. Tanpa error konsol; nyaman di 360px dan 1440px.

## Cara menyesuaikan
- "Ganti motif menjadi pola songket Palembang dengan dominan emas di atas merah marun."
- "Ubah merek menjadi Tenun Sumba Lima Rumah dan warna merah menjadi biru nila #1F3A5F."
- "Tambahkan tombol 'Tenun ulang' yang mengulang animasi dengan motif acak."
