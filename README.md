# zullabs.co.id — situs resmi PT Zul Labs Teknologi

Situs statis (GitHub Pages). Beranda dan halaman jasa memakai desain "Studio Terang" (31 Des 2026).

- `index.html` — beranda, ditulis langsung
- `video/`, `web-app/`, `cetak-3d/`, `profil/` — DIHASILKAN dari `terang/src/halaman.py`; jangan sunting `index.html`-nya langsung
- `terang/` — CSS, JS gabungan, dan sumbernya di `src/`. Setelah mengubah sumber: `ESBUILD=/jalur/esbuild bash terang/bangun.sh`
- `v3/` — desain lama; `v3/vendor/` (Three.js, Lenis) masih dipakai saat membangun, dan `404.html` masih memakai gaya v3
- `media/` — video & foto; foto katalog 3D = ilustrasi Wikimedia Commons (atribusi di halaman)
- `kebijakan-privasi.html`, `syarat-ketentuan.html` — halaman legal (UU PDP No. 27/2022)
- `CNAME` — domain kustom GitHub Pages (zullabs.co.id)

Pratinjau lokal: `npx serve .` lalu buka http://localhost:3000

## Setelah domain dibeli
1. Buat repo GitHub (akun zulfflow), push, aktifkan Pages dari branch `main` / root.
2. DNS di DomaiNesia: A record `@` → 185.199.108.153, .109.153, .110.153, .111.153; CNAME `www` → zulfflow.github.io
3. Centang "Enforce HTTPS" di pengaturan Pages.
4. Email kontak sudah diganti ke admin@zullabs.co.id (14 Nov 2026).
