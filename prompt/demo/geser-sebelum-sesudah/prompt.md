# Geser Sebelum–Sesudah — slider pembanding horizontal & vertikal

## Peran & hasil
Kamu adalah desainer produk senior dan front-end engineer. Buat **satu berkas `index.html`** tanpa build: halaman etalase komponen **slider sebelum–sesudah**. Pengguna menyeret pegangan untuk membuka gambar "sesudah" di atas "sebelum". Ada dua varian: **horizontal** (geser kiri–kanan) dan **vertikal** (geser atas–bawah). Bisa dipakai dengan mouse, sentuh, dan keyboard. Gambar kedua kondisi **dibuat sendiri dengan SVG** — tanpa foto. Vanilla JS, tanpa pustaka.

## Merek & isi
Merek fiktif: **Ruang Rupa Interior** — studio desain interior & renovasi kecil. Nada: hangat, teliti, membumi. Teks Bahasa Indonesia nyata:
- Judul: "Lihat bedanya. Geser sendiri." Subjudul: dari sketsa pertama sampai ruang yang siap ditinggali.
- Varian 01 (horizontal) — **Ruang Keluarga**: kiri = sketsa arsitek (garis tinta di kertas berpetak, anotasi ukuran tulisan tangan), kanan = render berwarna dari geometri yang **sama persis** (dinding hangat, lantai kayu, sofa hijau lumut, lampu berpendar, cahaya jendela).
- Varian 02 (vertikal) — **Fasad Warung**: atas = kondisi lama (cat kusam, retak, rolling door berkarat, papan nama pudar & miring, tanaman mati), bawah = setelah renovasi (cat krem & terakota, pintu kayu, jendela berlampu hangat, papan "Warung Senja", pot tanaman rimbun).
- Label kapsul "Sebelum" / "Sesudah" di sudut masing-masing sisi, plus angka persentase posisi yang hidup.

## Gaya visual
- Nada terang. Palet: latar `#F4F1EA`, teks `#1E1F1C`, teks redup `#6A6860`, garis `#DAD5C8`, tinta sketsa `#2D3F57`, anotasi `#C04A2E`, hijau lumut `#2F5D50`, terakota `#C8553D`, kayu `#B98A5E`.
- Font Google: **Instrument Serif** (judul besar, satu kata miring), **Inter** (teks & UI), **Caveat** (anotasi tulisan tangan pada sketsa).
- Tata letak: maks 1200px. Varian 01 selebar kolom dengan rasio 12:7 dan sudut 20px. Varian 02 berupa dua kolom: kiri teks penjelas + daftar kontrol keyboard, kanan bingkai potret 3:4 (maks 460px).

## Bagian-bagian halaman
1. Header: logo teks "ruang rupa" dengan ikon denah SVG.
2. Hero: judul, subjudul.
3. Varian 01 horizontal + keterangan.
4. Varian 02 vertikal + penjelasan.
5. Footer satu baris.

## Animasi & interaksi
- Posisi `--pos` (0–100%) disimpan sebagai CSS custom property; lapisan "sebelum" dipotong dengan `clip-path: inset(...)` sehingga tidak ada pergeseran layout.
- Seret: `pointerdown` di mana saja dalam bingkai langsung melompat ke titik itu lalu ikut bergerak (`setPointerCapture`). Pegangan = garis 2px putih + kenop bulat 52px berisi dua panah SVG; kenop membesar 1,08× saat diseret.
- Keyboard: pegangan adalah `role="slider"` dengan `tabindex="0"`, `aria-valuenow`, `aria-valuetext` ("Sebelum 50%"). Panah = ±2%, Shift+panah = ±10%, Home/End = 0/100%.
- Sentuh: varian horizontal pakai `touch-action: pan-y` agar gulir vertikal halaman tetap jalan; varian vertikal pakai `touch-action: none` hanya di kenop, ketuk bingkai untuk melompat.
- Intro: saat bingkai pertama kali terlihat (IntersectionObserver), pegangan menyapu 50 → 68 → 34 → 50% selama 1,6 detik dengan easing `cubic-bezier(.65,0,.35,1)` sebagai petunjuk bahwa ia bisa digeser. Interaksi pengguna membatalkan intro.
- Label "Sebelum/Sesudah" memudar bila pegangan mendekati sisinya (<12%).

## Responsif & aksesibilitas
- ≤640px: varian 01 rasio 4:3 (SVG `preserveAspectRatio="xMidYMid slice"`), varian 02 satu kolom, kenop 48px.
- `prefers-reduced-motion: reduce`: tanpa intro, tanpa transisi.
- Setiap SVG punya `role="img"` dan `aria-label` yang mendeskripsikan isinya. Kontras teks ≥ 4.5:1, cincin fokus jelas pada kenop.

## Batasan teknis
Satu `index.html`, vanilla JS, Google Fonts boleh, **tanpa gambar eksternal**. Buat satu fungsi pembuat adegan per varian yang menerima mode (`sketsa`/`render` atau `lama`/`baru`) supaya kedua sisi memakai geometri identik.

## Cek akhir
Garis kedua sisi bertemu tepat di pegangan tanpa celah; tidak ada error konsol; seret, sentuh, dan keyboard semuanya berfungsi; tidak ada scrollbar horizontal di 360px.

## Cara menyesuaikan
- "Ganti adegan 01 menjadi dapur: sketsa vs render dengan kabinet putih dan aksen kuningan."
- "Tambahkan varian ketiga yang mengikuti kursor tanpa perlu menyeret."
- "Ubah warna pegangan menjadi terakota dan tampilkan label persentase di atas kenop."
