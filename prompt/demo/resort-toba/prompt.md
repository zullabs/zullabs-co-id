# Prompt: Landing Page Resort Tepi Danau — "Sopo Tao"

## Peran & hasil
Kamu adalah desainer web senior sekaligus front-end engineer yang paham ilustrasi vektor dan gerak halus. Buat **satu berkas `index.html`** mandiri (CSS dan JS di dalamnya, tanpa build, tanpa framework) untuk landing page sebuah resort butik di tepi danau. Halaman harus bisa dibuka langsung dari disk. Inti pengalamannya: lanskap danau dari SVG berlapis yang bergerak parallax saat digulir, dan langit yang berubah dari **fajar ke senja** seiring pengunjung turun ke bawah halaman.

## Merek & isi
- Nama fiktif: **Sopo Tao** — resort 24 kamar di tepi danau vulkanik, menghadap pulau di tengah danau. Tagline: "Bangun bersama kabut, tidur bersama bintang."
- Nada: tenang, hangat, membumi. Bahasa Indonesia yang wajar, kalimat pendek, tanpa jargon pemasaran berlebihan.
- Isi nyata (bukan lorem ipsum): tiga tipe kamar dengan harga per malam (mis. Kamar Tepi Air Rp1.450.000, Sopo Keluarga Rp2.300.000, Rumah Panggung Bulan Madu Rp2.950.000), empat pengalaman (dayung solu pagi, jalan kaki ke kebun kopi, makan malam ikan bakar di dermaga, menenun bersama perajin), dua paket menginap, alamat fiktif, nomor telepon fiktif.

## Gaya visual
- Palet: tinta danau `#12303B`, air `#2F6F7E`, bukit `#3E5B4A`, kabut `#EEF1EC`, krem kertas `#F7F2E8`, aksen fajar `#E9A56B`, aksen senja `#C8574A`. Teks utama `#16252B` di atas krem.
- Font Google: **Fraunces** (display, opsz tinggi, sedikit miring untuk kata kunci) dan **Manrope** (teks). Judul hero besar (clamp 3.2rem–7.5rem), tracking rapat.
- Tata letak lega, grid 12 kolom di desktop, banyak ruang putih. Kartu kamar bukan kotak melayang: gunakan garis tipis, nomor urut besar, dan ilustrasi SVG sederhana tiap kamar (atap rumah panggung bergaya gorga yang disederhanakan, geometri orisinal).
- Ikon: SVG inline bergaris 1.5px. Tanpa emoji, tanpa foto.

## Bagian-bagian halaman (urut)
1. **Navigasi** tipis: logo teks "Sopo Tao" + tanda kecil gelombang, tautan Kamar · Pengalaman · Paket · Reservasi, tombol "Pesan".
2. **Hero lanskap**: langit (gradien), matahari/bulan, 5 lapis SVG — bukit jauh, bukit tengah, siluet pulau di tengah danau, permukaan danau dengan kilau garis, bukit dekat + pepohonan — plus dua pita kabut yang melayang pelan. Judul dan tagline di atas lanskap, CTA "Lihat kamar" dan "Cek tanggal".
3. **Pengantar**: satu paragraf besar tentang danau, tiga angka (ketinggian 905 mdpl, 24 kamar, 7 menit ke dermaga).
4. **Kamar**: tiga kamar dengan ilustrasi, luas, kapasitas, fasilitas, harga per malam.
5. **Pengalaman**: daftar empat aktivitas dengan jam (mis. 05.40 — Dayung solu fajar) seperti jadwal hari, dari pagi ke malam.
6. **Paket**: dua paket (Akhir Pekan Kabut 2M, Seminggu Pelan 6M) berisi rincian dan harga.
7. **Reservasi**: formulir (nama, WhatsApp, tanggal datang, tanggal pulang, tipe kamar, jumlah tamu, catatan) dengan validasi dan pesan sukses di halaman.
8. **Footer**: alamat, kontak, catatan kecil.

## Animasi & interaksi
- **Parallax**: tiap lapis lanskap bergeser vertikal dengan faktor berbeda (jauh 0.08, pulau 0.15, danau 0.22, dekat 0.35) memakai `transform: translate3d` di dalam `requestAnimationFrame`, dengan interpolasi halus (lerp 0.12).
- **Langit fajar→senja**: hitung progres gulir 0–1 seluruh halaman; interpolasi warna langit atas & bawah melalui 4 titik kunci (fajar merah muda-oranye, pagi biru muda, sore keemasan, senja ungu-jingga-merah). Warna lapis bukit ikut menggelap ke arah senja. Matahari bergerak melengkung lalu turun; bintang memudar masuk di akhir.
- Lanskap hero dibuat `position: sticky` di belakang dua bagian pertama sehingga perubahan langit terasa.
- **Kabut**: dua pita kabut bergeser horizontal tanpa henti (45 dtk & 70 dtk, linear), opasitas 0.5–0.7.
- **Muncul saat digulir**: elemen naik 24px + fade, 700ms, `cubic-bezier(.2,.7,.2,1)`, lewat IntersectionObserver, bertahap 80ms.
- Tombol: garis bawah menyapu dari kiri 300ms.
- Formulir: label mengambang, galat inline, tombol berubah jadi "Terkirim" dengan tanda centang yang tergambar (stroke-dashoffset 500ms).

## Responsif & aksesibilitas
- Mobile ≤640px: satu kolom, judul hero tetap ≥ 2.6rem, formulir dua kolom jadi satu, navigasi jadi tombol menu.
- `prefers-reduced-motion`: matikan parallax, kabut, dan animasi muncul; langit tetap berubah tetapi tanpa interpolasi halus.
- Kontras teks ≥ 4.5:1; teks di atas langit diberi bayangan halus atau panel krem. Semua input berlabel, fokus terlihat jelas.

## Batasan teknis
- Tanpa pustaka wajib; boleh vanilla JS saja. Tanpa gambar eksternal — semua visual SVG/CSS buatanmu.
- Hanya Google Fonts sebagai sumber luar. Tidak ada error konsol. Target 60fps (hanya ubah `transform`, `opacity`, dan atribut warna).

## Cek akhir
- Gulir dari atas ke bawah: langit benar-benar berpindah dari fajar ke senja, bintang muncul di akhir.
- Lapis lanskap bergerak dengan kecepatan berbeda tanpa celah di tepi bawah.
- Formulir menolak tanggal pulang sebelum tanggal datang.
- Tampilan 360px tidak ada guliran horizontal.

## Cara menyesuaikan
- "Ganti nama resort menjadi Rumah Kabut dan warna aksen fajar menjadi #F2B880."
- "Tambahkan bagian galeri berisi enam ilustrasi SVG suasana danau dengan lightbox."
- "Ubah formulir reservasi agar mengirim ringkasan pesanan ke WhatsApp 0812-0000-0000."
