# Prompt: Landing Page Perumahan "Griya Asri Kenanga"

## Peran & hasil
Kamu adalah desainer web senior dan front-end engineer yang paham pemasaran properti. Buat **satu berkas `index.html`** mandiri (HTML, CSS, JS dalam satu berkas, tanpa build) untuk landing page perumahan tapak. Tujuannya: calon pembeli bisa melihat kavling mana yang masih tersedia, membandingkan tipe rumah, dan menghitung cicilan KPR tanpa harus menelepon marketing.

## Merek & isi
- Nama fiktif: **Griya Asri Kenanga**, perumahan 50 kavling di tepi taman, "12 menit dari pusat kota". Tahap 1, sertifikat SHM, tanpa biaya IPL tahun pertama.
- Tiga tipe: **Tipe 36/72 "Melati"** mulai Rp612 juta, **Tipe 45/90 "Kenanga"** mulai Rp789 juta, **Tipe 60/120 "Cempaka"** mulai Rp1,08 miliar. Kavling sudut lebih luas dan harganya menyesuaikan luas tanah.
- Nada: tenang, faktual, transparan soal harga dan status. Hindari kata "termurah", "pasti untung", atau hitungan mundur palsu.

## Gaya visual
- Palet: latar `#F6F4EF`, permukaan `#FFFFFF`, tinta `#1E2A22`, teks sekunder `#5E675F`, hijau hutan `#2F5D46`, hijau daun `#7FAF6B`, tanah liat `#C46A3C`, pasir `#E9DFCF`, kuning booking `#E2A93B`, abu terjual `#B9B4AA`.
- Font Google: **DM Serif Display** (judul) dan **Manrope** (teks dan angka, `tabular-nums` untuk harga).
- Gaya arsitektural: garis tipis, grid rapi, sudut 14–18px, ilustrasi datar fasad rumah di hero (SVG: deretan rumah atap pelana, jendela, pohon bulat). Tanpa gradien ungu-biru, tanpa emoji, ikon SVG inline.

## Bagian-bagian halaman (urut)
1. **Navigasi**: wordmark (ikon daun + atap), tautan Siteplan, Tipe Rumah, Simulasi KPR, tombol "Jadwalkan kunjungan".
2. **Hero**: judul "Rumah tapak di tepi taman, 12 menit dari pusat kota.", sub, dua tombol (Lihat kavling tersedia, Hitung cicilan), ilustrasi fasad SVG, dan strip fakta: 50 kavling, sisa kavling tersedia (dihitung dari data), SHM, harga mulai.
3. **Siteplan interaktif** (bagian utama): denah SVG dengan jalan utama, gerbang, taman dengan pohon, dan 4 blok (A–D). Tiap kavling adalah bentuk yang bisa disorot/disentuh, diberi warna menurut status: **tersedia** (hijau daun), **dipesan** (kuning), **terjual** (abu berarsir). Saat disorot muncul tooltip kecil (nomor, tipe, status). Saat diklik/disentuh, panel detail menampilkan nomor kavling, tipe, luas tanah/bangunan, arah hadap, harga, perkiraan cicilan, dan tombol "Simulasikan KPR". Di atas peta: legenda dengan jumlah per status, filter tipe (Semua/36/45/60), dan sakelar "Hanya yang tersedia".
4. **Tipe rumah**: 3 kartu dengan denah lantai SVG sederhana (dinding, label ruang, bukaan pintu), spesifikasi (kamar tidur, kamar mandi, carport), harga mulai, jumlah unit tersisa, dan tombol "Lihat di siteplan" yang langsung memfilter peta.
5. **Simulasi KPR**: harga rumah (slider, bisa terisi dari kavling terpilih), uang muka 10–50% (slider dengan nominal), tenor (chip 5/10/15/20/25 tahun), suku bunga per tahun (input). Hasil: angsuran per bulan (besar), pokok pinjaman, total bunga, penghasilan minimum yang disarankan (angsuran ≤ 30% penghasilan), batang komposisi pokok vs bunga, dan grafik area sisa pokok per tahun. Pakai rumus anuitas. Sertakan catatan bahwa ini simulasi, bukan penawaran bank.
6. **Lingkungan**: 4 jarak ke fasilitas (sekolah, pasar, rumah sakit, gerbang tol) dalam daftar rapi.
7. **Ajakan kunjungan + footer** fiktif.

## Animasi & interaksi
- Saat siteplan masuk layar, kavling muncul berurutan per blok (skala 0,9 → 1 dan pudar, jeda 12ms per kavling).
- Kavling yang tidak lolos filter meredup 200ms, bukan hilang, agar konteks peta tetap terlihat.
- Angsuran beranimasi menghitung ke nilai baru 400ms; grafik sisa pokok berganti dengan transisi halus.
- Tombol "Simulasikan KPR" mengisi harga di kalkulator, menggulir ke bagian KPR, dan menandai sumbernya ("dari kavling B-04").
- Elemen muncul saat scroll: fade + naik 16px.

## Responsif & aksesibilitas
- ≤760px: siteplan berada dalam wadah yang bisa digeser horizontal (lebar minimum peta 720px) dengan petunjuk "Geser peta"; panel detail tampil di bawah peta; kartu tipe satu kolom; kalkulator bertumpuk.
- Kavling bisa difokus dengan Tab (`role="button"`, `aria-label` lengkap: "Kavling B-04, tipe 45/90, tersedia, Rp789 juta"), Enter/Spasi memilih. Panel detail memakai `aria-live="polite"`.
- `prefers-reduced-motion`: tanpa animasi muncul dan tanpa hitung naik.
- Status tidak hanya dibedakan warna: terjual memakai arsir, dipesan memakai titik kecil.

## Batasan teknis
- HTML/CSS/JS murni, Google Fonts boleh. Tanpa pustaka lain, tanpa gambar eksternal.
- Data kavling (blok, nomor, tipe, luas, hadap, status) dibuat sebagai array JS; peta digambar dari data itu.
- Tidak ada error konsol dan tidak ada scroll horizontal halaman di 360px (hanya wadah peta yang bergeser).

## Cek akhir
- Jumlah pada legenda sama dengan jumlah kavling per status di peta.
- Rumus anuitas benar: harga Rp789 juta, DP 20%, 20 tahun, bunga 7,5% menghasilkan sekitar Rp5,08 juta per bulan.
- Filter tipe dari kartu tipe rumah bekerja dan peta tergulir ke layar.

## Cara menyesuaikan
- "Ganti nama perumahan menjadi Bukit Damar Residence dan tambahkan Blok E berisi 8 kavling tipe 70/140."
- "Ubah status kavling A-03 dan C-07 menjadi terjual, lalu tampilkan label 'Baru terjual' selama seminggu."
- "Tambahkan pilihan bunga berjenjang: 3 tahun pertama fix 5,5%, sisanya floating 10%."
