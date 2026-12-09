# Prompt: Landing Page Travel Umrah — "Nur Safar"

## Peran & hasil
Kamu adalah desainer produk senior dan front-end engineer yang terbiasa membuat situs untuk layanan yang menuntut **kepercayaan**. Buat **satu berkas `index.html`** mandiri (HTML, CSS, JS dalam satu berkas, tanpa build) untuk landing page biro perjalanan umrah. Halaman harus terasa tenang, rapi, jujur soal harga dan jadwal — bukan ramai seperti brosur diskon. Bisa dibuka langsung dari disk.

## Merek & isi
- Nama fiktif: **Nur Safar** — biro perjalanan umrah keluarga di Medan. Tagline: "Berangkat dengan tenang, pulang dengan hati yang lapang."
- Nada: santun, hangat, lugas. Sapaan "Bapak/Ibu". Hindari kata bombastis ("termurah!", "promo gila").
- Isi nyata dalam Bahasa Indonesia: jadwal keberangkatan per bulan (tanggal, lama perjalanan, jarak hotel ke masjid, harga, sisa kursi dari 45), tiga paket (Reguler 9 hari, Plus 12 hari, Keluarga 12 hari) dengan harga dan fasilitas, rencana perjalanan 9 hari, enam pertanyaan umum, nomor WhatsApp fiktif.
- **Jangan** menggambar orang, wajah, atau bangunan suci secara harfiah. Visual cukup pola geometris dan bentuk lengkung.

## Gaya visual
- Palet: hijau malam `#0E3A33`, hijau daun `#1F5C4F`, pasir `#F5EFE3`, krem kartu `#FBF8F1`, emas tua `#B0843A`, emas muda `#E3C88E`, teks `#1B2622`, teks redup `#56645E`.
- Font Google: **DM Serif Display** untuk judul (besar, huruf kecil dominan), **Plus Jakarta Sans** untuk teks.
- Ornamen: pola bintang delapan sudut **orisinal** yang kamu susun sendiri dari dua persegi berputar 45°, dijadikan `<pattern>` SVG bergaris tipis emas berbayang rendah. Bentuk lengkung runcing (pointed arch) sebagai bingkai hero dan tombol tab aktif.
- Tata letak lega, lebar maksimum 1200px, kartu dengan garis 1px dan sudut 20px, bukan bayangan tebal.

## Bagian-bagian halaman (urut)
1. **Navigasi**: logo (bintang delapan + "Nur Safar"), tautan Jadwal · Paket · Perjalanan · Tanya Jawab, tombol "Konsultasi WhatsApp".
2. **Hero**: kiri judul + paragraf + dua tombol + tiga angka kepercayaan; kanan bingkai lengkung runcing berisi langit fajar bergradasi, bulan sabit tipis, bintang kecil, dan pola geometris yang **tergambar sendiri** saat halaman dibuka.
3. **Jadwal keberangkatan**: tab bulan (Januari, Februari, Maret, Ramadan). Setiap tab menampilkan 3 baris keberangkatan dengan **bilah ketersediaan kursi** beranimasi dan label "Sisa 7 kursi". Kursi ≤ 10 diberi warna emas tua dan teks "Hampir penuh".
4. **Perbandingan paket**: tabel tiga kolom (fitur di baris), kolom tengah ditandai "Paling banyak dipilih". Di mobile berubah jadi kartu bertumpuk.
5. **Rencana perjalanan**: garis waktu vertikal 9 hari yang **menggambar dirinya sendiri** mengikuti guliran; tiap simpul menyala saat garis mencapainya.
6. **Tanya jawab**: akordeon 6 butir.
7. **Ajakan WhatsApp**: pita hijau malam dengan pola, judul singkat, tombol WhatsApp berisi pesan otomatis.
8. **Footer**: alamat fiktif, jam layanan, catatan bahwa merek fiktif.

## Animasi & interaksi
- Pola hero: garis SVG `stroke-dasharray` digambar 2.4 dtk `cubic-bezier(.65,0,.35,1)`, bertahap 60ms per elemen; bintang berkedip pelan (opacity 0.3–1, 3–6 dtk acak).
- Tab: indikator aktif bergeser (transform translateX + width) 450ms; isi tab memudar-naik 350ms; bilah kursi mengisi dari 0 ke nilai `(45 − sisa)/45` dalam 900ms `cubic-bezier(.2,.8,.2,1)`, angka sisa menghitung mundur dari 45. Tab bisa dipakai keyboard (panah kiri/kanan, role="tablist").
- Garis waktu: panjang garis = progres gulir di dalam bagian (0–1), dihitung di `requestAnimationFrame`; simpul berubah dari garis jadi isi emas ketika dilewati.
- Akordeon: tinggi beranimasi dengan `grid-template-rows: 0fr → 1fr` 400ms; ikon plus berputar jadi silang. Hanya satu terbuka.
- Elemen muncul saat digulir: fade + naik 20px, 600ms.

## Responsif & aksesibilitas
- Mobile ≤640px: hero bertumpuk (bingkai lengkung di atas, lebih pendek), tab bisa digeser horizontal, tabel jadi kartu, tombol WhatsApp melayang kecil di kiri bawah.
- `prefers-reduced-motion`: pola langsung tampil utuh, garis waktu penuh, bilah langsung di nilai akhir, tanpa kedip.
- Kontras teks ≥ 4.5:1, `aria-selected`, `aria-expanded`, `aria-controls` lengkap, fokus terlihat.

## Batasan teknis
- Vanilla JS saja, tanpa pustaka. Tanpa gambar eksternal; semua ornamen SVG inline buatan sendiri. Hanya Google Fonts sebagai sumber luar.
- Tanpa error konsol. Animasi hanya pada `transform`, `opacity`, `stroke-dashoffset`.

## Cek akhir
- Pola hero tergambar lalu diam, tidak berkedip berlebihan.
- Setiap tab menampilkan data berbeda dan bilah kursi beranimasi ulang saat tab dibuka.
- Garis waktu mencapai simpul terakhir tepat saat bagian selesai digulir.
- Tidak ada gambar orang atau bangunan suci; tidak ada guliran horizontal di 360px.

## Cara menyesuaikan
- "Ganti nama biro menjadi Safar Insani dan warna emas menjadi #C29A52."
- "Tambahkan bulan April dan Mei pada tab jadwal dengan tiga keberangkatan masing-masing."
- "Ubah nomor WhatsApp menjadi 0812-3456-7890 dan pesan otomatisnya menyebut nama paket yang diklik."
