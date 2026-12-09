# Spesifikasi Etalase Prompt Website — Zul Labs

Etalase `zullabs.co.id/prompt/`: kumpulan **prompt website orisinal berbahasa Indonesia** yang, bila ditempel ke
Claude / Cursor / v0 / Lovable / Bolt, menghasilkan satu halaman web beranimasi dalam satu `index.html`.
Setiap item punya **demo hidup** yang dibuat dengan mengikuti prompt itu sendiri.

Thinking Gods (thinkingods.com/prompts) hanya **referensi pola** (kategori, alur jual). **Dilarang** menyalin
teks prompt, nama, tata letak, atau desain mereka — syarat mereka melarang menjual ulang prompt mereka.

## Struktur per item

```
prompt/demo/<slug>/index.html   demo hidup (satu berkas, mandiri)
prompt/demo/<slug>/meta.json    data kartu etalase
prompt/demo/<slug>/prompt.md    teks prompt (HANYA item gratis; item premium disimpan di luar repo)
```

`meta.json`:
```json
{
  "slug": "kopi-gayo",
  "judul": "Gayo Roastery",
  "tipe": "hero | landing | situs | komponen",
  "industri": "Makanan & Minuman",
  "nada": "gelap | terang",
  "harga": "gratis | premium",
  "ringkas": "Satu kalimat ≤110 karakter: apa yang dibangun + efek utamanya.",
  "efek": ["parallax scroll", "partikel canvas"],
  "baru": true
}
```

## Aturan prompt (`prompt.md`)
- Ditulis sendiri, Bahasa Indonesia, gaya brief desainer senior ke AI. 350–900 kata.
- Struktur tetap: **Peran & hasil** (satu index.html, tanpa build) → **Merek & isi** (nama fiktif, nada, teks Indonesia nyata) →
  **Gaya visual** (palet HEX, font Google, tata letak) → **Bagian-bagian halaman** (urut) → **Animasi & interaksi**
  (spesifik: pemicu, durasi, easing) → **Responsif & aksesibilitas** (mobile ≤640px, `prefers-reduced-motion`, kontras) →
  **Batasan teknis** (pustaka CDN yang boleh, tanpa gambar eksternal) → **Cek akhir**.
- Merek **fiktif**. Jangan memakai nama/logo bisnis nyata, orang nyata, atau PLN.
- Diakhiri blok "Cara menyesuaikan" berisi 3 baris contoh perintah lanjutan (mis. "Ganti nama merek menjadi … dan warna utama menjadi …").

## Aturan demo (`index.html`)
- Satu berkas, dibuka langsung dari disk (file://) dan dari GitHub Pages. `<html lang="id">`, judul `<Judul> — Demo Prompt Zul Labs`.
- Visual dari **CSS / SVG / canvas / WebGL** buatan sendiri. **Tanpa foto stok / gambar eksternal**. Ikon = SVG inline.
- Pustaka hanya lewat CDN jsDelivr bila perlu (GSAP 3, Three.js r160+, Lenis). Google Fonts boleh.
- Wajib: responsif 360–1440px, `prefers-reduced-motion` dihormati, tidak ada error konsol, 60fps wajar.
- Pita kecil pojok kanan bawah: `Dibuat dari prompt Zul Labs · zullabs.co.id/prompt` (tautan ke `https://zullabs.co.id/prompt/`), tidak menutupi konten penting.
- Kualitas setara situs pemenang Awwwards: tipografi berani, ruang lega, gerak bermakna — bukan template generik.
  Hindari "AI look": kartu melayang generik, ALL-CAPS berlebihan, gradien ungu-biru acak, emoji sebagai ikon.

## Verifikasi wajib per demo
Screenshot dengan Edge headless lalu **lihat gambarnya** (Read tool) untuk desktop & mobile:
```bash
E="/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
"$E" --headless=new --disable-gpu --hide-scrollbars --user-data-dir="<tmp>/edgeprof-<slug>" \
  --window-size=1280,800 --virtual-time-budget=4000 --screenshot="<tmp>/<slug>-d.png" "file:///<path>/index.html"
# mobile: --window-size=390,844
```
Perbaiki sampai tampil benar (tidak kosong, tidak terpotong, teks terbaca).
Thumbnail etalase: simpan screenshot desktop 1280×800 sebagai `prompt/demo/<slug>/thumb.png` — ambil dengan `--virtual-time-budget` cukup agar animasi pembuka selesai.
