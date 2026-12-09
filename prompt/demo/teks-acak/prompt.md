# Prompt: Teks Acak, Huruf Bertahap, dan Mesin Ketik

## Peran & hasil
Kamu adalah desainer-pengembang tipografi interaktif senior. Buat **satu berkas `index.html`** mandiri (HTML + CSS + JS murni, tanpa build) berisi halaman pameran **tiga efek teks judul**: (A) teks acak yang "terpecahkan" menjadi kalimat asli, (B) huruf yang muncul bertahap satu per satu, (C) mesin ketik dengan kursor berkedip. Semua contoh teks Bahasa Indonesia.

## Merek & isi
Merek fiktif: **Lorong Kata**, studio penulisan dan arsip cerita kota. Nada: cerdas, hangat, sedikit misterius.
- Hero (Varian A): "Kata-kata yang menemukan bentuknya." dengan sub-judul "Kami menulis ulang cerita kota yang hampir terlupa — dari pasar pagi sampai terminal tengah malam."
- Tiga judul daftar Varian A: "Arsip Pasar Lama", "Surat dari Terminal", "Peta Bunyi Kampung" — masing-masing dengan nomor dan satu kalimat keterangan.
- Varian B: "Setiap huruf punya waktunya sendiri."
- Varian C: "Hari ini kami sedang …" diikuti frasa berganti: "menulis berita warga.", "memeriksa fakta.", "merekam suara pasar.", "menyusun arsip kota."

## Gaya visual
- Nada **terang**. Latar `#F7F6F1`, tinta `#0E0E0C`, redup `#6A6860`, garis `#DEDBD1`, satu aksen ultramarine `#2B45F5`.
- Font Google: **Archivo** (judul 800, `font-stretch` 100–125% bila tersedia) dan **JetBrains Mono** (karakter acak, nomor, label).
- Judul hero `clamp(3rem, 9vw, 8.5rem)`, rapat (`letter-spacing:-.04em`, `line-height:.92`). Karakter yang masih acak tampil dalam JetBrains Mono warna aksen.
- Tata letak editorial: kolom lebar, garis rambut, nomor mono kecil di kiri.

## Bagian-bagian halaman
1. Kepala: logo teks "Lorong Kata" + label mono "Demo efek teks".
2. Hero Varian A + tombol "Acak lagi".
3. Daftar tiga judul Varian A (acak ulang saat hover/fokus).
4. Varian B: kalimat besar + tombol "Putar ulang".
5. Varian C: baris mesin ketik.
6. Kaki halaman.

## Animasi & interaksi
- **A — acak/dekode**: dipicu `IntersectionObserver` (threshold 0.4) sekali, dan ulang saat `mouseenter`/`focus`. Tiap huruf punya waktu "terkunci" = indeks × 28 ms + acak 0–260 ms; sebelum terkunci, karakternya berganti tiap 50 ms dari set `ABCDEFGHJKLMNPRSTUVWXYZ0123456789#%&*+=/<>`. Spasi dan tanda baca tetap. Durasi total ±1,2 detik. Gunakan satu loop `requestAnimationFrame` per elemen dan batalkan loop lama saat diulang.
- **B — huruf bertahap**: pecah teks menjadi kata (`overflow:hidden`, `white-space:nowrap`) lalu huruf; huruf mulai `translateY(105%) rotate(8deg)` dan opasitas 0, masuk dengan `cubic-bezier(.2,.9,.1,1)` 900 ms, jeda 24 ms per huruf. Dipicu saat terlihat.
- **C — mesin ketik**: ketik 55 ms/huruf (dengan variasi ±25 ms supaya manusiawi), jeda 1.600 ms, hapus 28 ms/huruf, lanjut frasa berikutnya, berulang. Kursor balok 0.08em, kedip 1 s `steps(1)`, tidak berkedip saat mengetik.

## Responsif & aksesibilitas
- ≤640px: judul mengecil, daftar jadi satu kolom, tombol penuh lebar minimal 44px.
- `prefers-reduced-motion`: semua teks langsung tampil final; mesin ketik menampilkan frasa pertama statis tanpa kedip.
- Elemen yang dianimasikan punya `aria-label` berisi teks final; span huruf `aria-hidden="true"`. Varian C memakai `aria-live="polite"` hanya pada frasa yang sudah selesai diketik.

## Batasan teknis
Tanpa pustaka, tanpa gambar eksternal. Hanya Google Fonts. Tidak ada error konsol. Lebar baris tidak boleh membuat tata letak melompat saat diacak (pakai `min-height`/ukuran tetap kontainer).

## Cek akhir
Teks final selalu benar setelah animasi, hover cepat berulang tidak merusak teks, efek tetap rapi 360–1440px.

## Cara menyesuaikan
- "Ganti merek menjadi studio keamanan siber Benteng Sandi dengan nada gelap dan aksen hijau terminal #39FF88."
- "Ubah frasa mesin ketik menjadi daftar layanan kami: desain logo, situs web, video promosi."
- "Tambahkan efek acak pada tombol navigasi saat hover dengan durasi 400 ms."
