# Membuat video/, web-app/, cetak-3d/, profil/ (index.html) dari isi di bawah. Jalankan lewat bangun.sh
from html import escape
from pathlib import Path
from urllib.parse import quote
AKAR = Path(__file__).resolve().parent.parent.parent
WA = "https://wa.me/62895626932545?text="
def wa(t): return WA + quote(t, safe="")
LUAR = 'target="_blank" rel="noopener"'
Z = '<svg viewBox="0 0 24 30" aria-hidden="true"><path d="M0 0h24v6.2L10 23.8h14V30H0v-6.2L14 6.2H0z"/></svg>'
NAV = [("video", "Video"), ("web-app", "Web dan aplikasi"), ("cetak-3d", "Cetak 3D"), ("profil", "Profil")]

META = {
'video': '''<title>Jasa Video Editing, Demo Produk SaaS &amp; Iklan AI — Zul Labs</title>
<meta name="description" content="Jasa produksi video demo produk SaaS 2.5D, tutorial aplikasi dwibahasa, explainer animasi, dan iklan vertikal 9:16 AI kelas studio (−14 LUFS) oleh PT Zul Labs Teknologi." />
<link rel="canonical" href="https://zullabs.co.id/video/" />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://zullabs.co.id/video/" />
<meta property="og:title" content="Jasa Video Editing, Demo SaaS &amp; Iklan AI — Zul Labs" />
<meta property="og:description" content="Video peluncuran produk, demo UI 2.5D, explainer animasi, dan iklan vertikal 9:16 dengan standar audio −14 LUFS." />
<meta property="og:image" content="https://zullabs.co.id/terang/og.jpg" />
<meta name="twitter:card" content="summary_large_image" />
''',
'web-app': '''<title>Jasa Pembuatan Website Interaktif, Aplikasi &amp; Chat AI — Zul Labs</title>
<meta name="description" content="Jasa pembuatan website landing page interaktif kelas studio, web app &amp; SaaS, aplikasi mobile Flutter, dan asisten chat AI jalur resmi oleh PT Zul Labs Teknologi." />
<link rel="canonical" href="https://zullabs.co.id/web-app/" />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://zullabs.co.id/web-app/" />
<meta property="og:title" content="Jasa Pembuatan Website Interaktif, Aplikasi &amp; Chat AI — Zul Labs" />
<meta property="og:description" content="Landing page interaktif mulai Rp2,9 jt, asisten chat AI resmi mulai Rp1,5 jt, hingga aplikasi mobile Flutter &amp; SaaS kustom." />
<meta property="og:image" content="https://zullabs.co.id/terang/og.jpg" />
<meta name="twitter:card" content="summary_large_image" />
''',
'cetak-3d': '''<title>Jasa Cetak 3D Presisi (PLA &amp; PETG, Kirim Seluruh Indonesia) — Zul Labs</title>
<meta name="description" content="Jasa cetak 3D presisi nozel 0,4 mm dari file STL/3MF/OBJ atau katalog siap cetak. Bahan PLA &amp; PETG, harga jelas di awal, dikirim ke seluruh Indonesia." />
<link rel="canonical" href="https://zullabs.co.id/cetak-3d/" />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://zullabs.co.id/cetak-3d/" />
<meta property="og:title" content="Jasa Cetak 3D Presisi — Zul Labs" />
<meta property="og:description" content="Dari file STL/3MF/OBJ jadi benda fisik. Bahan PLA &amp; PETG, dikirim ke seluruh Indonesia." />
<meta property="og:image" content="https://zullabs.co.id/terang/og.jpg" />
<meta name="twitter:card" content="summary_large_image" />
''',
'profil': '''<title>Tentang PT Zul Labs Teknologi — Profil Perusahaan &amp; Legalitas</title>
<meta name="description" content="Profil resmi PT Zul Labs Teknologi: identitas badan hukum Indonesia (NIB 1810260016169), empat lini layanan digital &amp; cetak 3D, rekam jejak Upwork 5,0 ★ Top Rated, serta kredensial teknis terverifikasi." />
<link rel="canonical" href="https://zullabs.co.id/profil/" />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://zullabs.co.id/profil/" />
<meta property="og:title" content="Tentang PT Zul Labs Teknologi — Profil Perusahaan" />
<meta property="og:description" content="Studio rekayasa digital &amp; kreatif berbadan hukum di Indonesia: video produk &amp; iklan AI, website &amp; aplikasi mobile, produk SaaS, dan cetak 3D presisi." />
<meta property="og:image" content="https://zullabs.co.id/terang/og.jpg" />
<meta name="twitter:card" content="summary_large_image" />
''',
}

def bingkai(slug, judul, ringkas, isi, skrip, kelas=""):
    def tautan(): return "".join(f'<a href="../{s}/"{" aria-current=page" if s == slug else ""}>{n}</a>' for s, n in NAV)
    return f'''<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
{META[slug]}<meta name="theme-color" content="{'#ff5b1f' if kelas else '#f3ede2'}" />
<link rel="icon" type="image/svg+xml" href="../assets/favicon.svg" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,300..900&display=swap" rel="stylesheet" />
<link rel="stylesheet" href="../terang/terang.css" />
<link rel="stylesheet" href="../terang/halaman.css" />
</head>
<body class="{kelas}">
<a class="skip" href="#konten">Lewati ke konten</a>
<header class="nav" data-nav>
  <a class="logo" href="../" aria-label="Zul Labs, ke beranda">{Z}<span>Zul Labs</span></a>
  <nav class="nav__links" aria-label="Utama">{tautan()}</nav>
  <div class="nav__act"><a class="btn btn--ink btn--sm" href="#kontak">Mulai proyek</a><button type="button" class="burger" data-burger aria-label="Buka menu" aria-expanded="false" aria-controls="menu"><i></i><i></i></button></div>
</header>
<div class="drawer" id="menu" data-drawer aria-hidden="true">
  <button type="button" class="btn btn--line btn--sm" data-drawer-close>Tutup</button>
  <nav aria-label="Menu seluler"><a href="../">Beranda</a>{tautan()}<a href="#kontak">Kontak</a></nav>
</div>
<main id="konten">
{isi}
</main>
<footer class="kaki">
  <p>PT Zul Labs Teknologi, NIB 1810260016169<br />Jl. KH Dewantara Blok C11, Pandan Wangi, Pandan, Tapanuli Tengah, Sumatera Utara 22611</p>
  <p><a href="../kebijakan-privasi.html">Kebijakan privasi</a><a href="../syarat-ketentuan.html">Syarat dan ketentuan</a></p>
</footer>
<script src="../terang/{skrip}" defer></script>
</body>
</html>
'''

def paket(judul, ket, daftar):
    o = f'<section class="paket" id="paket" aria-labelledby="paket-h"><div class="paket__atas"><h2 id="paket-h" class="judul">{judul}</h2><p>{ket}</p></div>'
    for d in daftar:
        o += f'''<article class="p{' p--utama' if d.get('utama') else ''}">
  <div class="p__kiri"><h3>{d['n']}</h3><p class="p__harga">{d['h']}</p><p>{d['s']}</p><a class="btn {'btn--ink' if d.get('utama') else 'btn--line'}" href="{wa(d['wa'])}" {LUAR}>{d['b']}</a></div>
  <div class="p__kanan"><p class="p__untuk">{d['u']}</p><ul>{''.join(f'<li>{x}</li>' for x in d['l'])}</ul><p class="p__cat">{d['c']}</p></div>
</article>'''
    return o + '</section>'

def tanya(daftar):
    return '<section class="tanya" aria-labelledby="tanya-h"><h2 id="tanya-h" class="judul">Yang sering ditanyakan</h2><div>' + "".join(f'<details{" open" if i == 0 else ""}><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(daftar)) + '</div></section>'

def kontak(judul, ket, chips, l1, l2, contoh, subjek, sapa, alamat=""):
    c = "".join(f'<button type="button" class="chip{" is-active" if i == 0 else ""}" data-service-chip="{escape(v)}" aria-pressed="{"true" if i == 0 else "false"}">{escape(n)}</button>' for i, (n, v) in enumerate(chips))
    return f'''<section class="kontak" id="kontak" aria-labelledby="kontak-h">
  <div><h2 id="kontak-h">{judul}</h2><p>{ket}</p>{alamat}
    <p class="langsung"><a href="{wa(sapa)}" {LUAR}>WhatsApp</a><a href="mailto:admin@zullabs.co.id?subject={quote(subjek)}">admin@zullabs.co.id</a><a href="https://www.instagram.com/zullabs.id/" {LUAR}>Instagram</a><a href="https://www.youtube.com/@zullabs" {LUAR}>YouTube</a></p></div>
  <form action="https://wa.me/62895626932545" target="_blank" data-brief-form data-default-service="{escape(chips[0][1])}">
    <div class="chips" role="group" aria-label="Pilih kebutuhan">{c}</div>
    <label for="nama">{l1}</label><input id="nama" name="nama" type="text" autocomplete="name" />
    <label for="butuh">{l2}</label><textarea id="butuh" name="text" rows="4" aria-describedby="contoh"></textarea>
    <p class="contoh" id="contoh">Contoh: {contoh}</p>
    <button type="submit" class="btn btn--hot">Kirim lewat WhatsApp</button>
  </form>
</section>'''

def lanjut(slug):
    ket = {"video": "Demo produk, iklan, tutorial", "web-app": "Landing page, aplikasi, asisten chat", "cetak-3d": "Purwarupa, casing, dekorasi"}
    return '<nav class="lanjut" aria-label="Layanan lain">' + "".join(f'<a href="../{s}/"><b>{n}</b><span>{ket[s]}</span></a>' for s, n in NAV if s in ket and s != slug) + '</nav>'

# ---------- VIDEO ----------
KARYA = [
 ("kova", "Kova", "Demo produk untuk perangkat lunak bisnis: layar bersih, narasi jernih.", 0),
 ("noor", "NOOR", "Iklan vertikal busana, 20 detik, dipotong mengikuti irama musik.", 1),
 ("decoy-explainer", "The Decoy Effect", "Animasi penjelasan 80 detik tentang cara orang memilih harga.", 0),
 ("luma", "LUMA", "Iklan vertikal kelas yoga dengan cahaya senja, 20 detik.", 1),
 ("pulseflow", "PulseFlow", "Video panduan yang mudah diikuti pengguna baru.", 0),
 ("relayline", "Relayline", "Film peluncuran produk AI, dengan elemen 3D dan desain suara.", 0)]
rel = "".join(f'''<article class="r{' r--tegak' if v else ''}"><div class="r__media"><video src="../media/{f}.mp4" poster="../media/{f}.jpg" muted loop playsinline preload="none" data-autoplay aria-hidden="true"></video></div>
<div class="r__ket"><h3>{n}</h3><p>{k}</p><button type="button" class="tonton" data-play-src="../media/{f}.mp4" data-play-title="{n}">Tonton<span class="sr"> {n}</span></button></div></article>''' for f, n, k, v in KARYA)
video = f'''<section class="buka buka--video">
  <h1>Video yang membuat orang berhenti menggulir.</h1>
  <div class="buka__teks"><p>Demo produk, iklan vertikal, animasi penjelasan, dan seri tutorial. Anda menyetujui naskah dan contoh tampilannya dulu, baru kami produksi.</p>
    <div class="aksi"><a class="btn btn--hot" href="#paket">Lihat paket dan harga</a><button type="button" class="btn btn--line" data-play-src="../media/showreel-2026.mp4" data-play-title="Showreel Zul Labs 2026">Putar dengan suara</button></div>
    <p class="buka__kecil">Selesai 3–5 hari kerja. Hasil akhir 1080p atau 4K. <a href="https://youtu.be/5Y3ZV7bdUx0" {LUAR}>Tonton showreel di YouTube</a></p></div>
  <video class="buka__video" src="../media/showreel-2026.mp4" poster="../media/showreel-2026.jpg" muted loop playsinline preload="none" data-autoplay aria-label="Showreel Zul Labs 2026, tanpa suara"></video>
</section>
<section class="rel" id="karya" data-rel aria-labelledby="rel-h">
  <div class="rel__layar"><div class="rel__atas"><h2 id="rel-h" class="judul">Pilih gaya yang cocok untuk Anda</h2><p>Semua merek di sini adalah karya contoh studio.</p></div>
  <div class="rel__jalur" data-jalur>{rel}</div></div>
</section>
<section class="alur" aria-labelledby="alur-h"><h2 id="alur-h" class="judul">Anda tahu arahnya sebelum membayar</h2>
<ol><li><h3>Cerita singkat</h3><p>Kirim tautan produk atau rekaman mentah, tujuan video, dan satu dua contoh gaya yang Anda suka.</p></li><li><h3>Naskah dan contoh tampilan</h3><p>Anda melihat keduanya lebih dulu. Bebas mengubah arah di tahap ini.</p></li><li><h3>Produksi</h3><p>Berjalan setelah arah disepakati dan DP 50% diterima.</p></li><li><h3>Revisi dan serah terima</h3><p>Dua kali revisi. Pelunasan 50%, lalu Anda menerima video tanpa tanda air.</p></li></ol></section>
''' + paket("Paket video", "DP 50% setelah naskah dan contoh tampilan disetujui. Sisanya dibayar sebelum video akhir diserahkan. Invoice resmi PT Zul Labs Teknologi.", [
 dict(n="Reels dan iklan vertikal", h="Mulai Rp1.500.000", s="3–4 hari kerja", b="Pesan paket ini", wa="Halo Zul Labs, saya tertarik Paket Reels & Iklan Vertikal 9:16.", u="Satu iklan AI 20–30 detik, atau empat Reels dari rekaman Anda. Cocok untuk usaha lokal, kreator, dan iklan Instagram atau TikTok.", l=["Pembuka yang kuat di tiga detik pertama, dengan teks yang mudah dibaca", "Visual AI khusus, atau penyuntingan rekaman asli Anda", "Musik berlisensi dan efek suara dengan volume standar platform", "Siap unggah 1080×1920, dua kali revisi"], c="Tersedia langganan bulanan."),
 dict(utama=1, n="Peluncuran dan demo produk", h="Mulai Rp3.500.000", s="4–5 hari kerja. Klien luar negeri mulai $390–$590.", b="Pesan paket ini", wa="Halo Zul Labs, saya tertarik Paket Launch & Demo Produk Studio.", u="Paling diminati. Video utama 45–60 detik untuk halaman depan situs, peluncuran aplikasi, presentasi investor, dan iklan.", l=["Satu video mendatar 1080p dan satu potongan vertikal untuk Reels atau LinkedIn", "Animasi tampilan aplikasi, dengan elemen 3D bila perlu", "Narasi Bahasa Indonesia atau Inggris, lengkap dengan berkas teks terjemahan (SRT)", "Naskah dan contoh tampilan sebelum produksi penuh", "Dua kali revisi dan invoice resmi"], c="Mulai dengan DP 50%. Bebas mengubah arah di tahap naskah."),
 dict(n="Seri tutorial dan panduan", h="Penawaran khusus", s="7–10 hari kerja, untuk 5–20 episode atau lebih", b="Minta penawaran seri", wa="Halo Zul Labs, saya ingin diskusi Seri Video Tutorial / Onboarding.", u="Untuk panduan aplikasi atau kursus. Seluruh video tampil seragam dan mudah diperbarui saat produk Anda berubah.", l=["Rekaman layar yang rapi, dengan data sensitif disamarkan", "Bahasa Indonesia, Inggris, atau Spanyol", "Penanda klik, sorotan, dan bab", "Harga per episode lebih hemat daripada pesanan satuan"], c="Kami pernah mengerjakan lebih dari 20 video demo untuk satu platform.")]) + tanya([
 ("Apa yang perlu saya siapkan sebelum memesan video?", "Cukup tautan situs atau aplikasi Anda (atau rekaman mentah untuk Reels), tujuan video, dan satu dua contoh gaya yang Anda sukai. Naskah, susunan adegan, narasi, dan musik bisa kami bantu dari nol."),
 ("Apakah saya bisa melihat arah visual sebelum bayar penuh?", "Ya. Setelah membahas kebutuhan, kami siapkan rencana naskah dan contoh tampilan. Produksi penuh berjalan setelah arah disepakati dan DP 50% diterima."),
 ("Apakah tersedia narasi Bahasa Indonesia dan Inggris?", "Tersedia keduanya, dengan suara studio atau dengan rekaman suara tim Anda sendiri."),
 ("Apakah bisa mengeluarkan invoice resmi perusahaan?", "Bisa. Semua pekerjaan diterbitkan atas nama PT Zul Labs Teknologi (NIB 1810260016169), untuk klien dalam maupun luar negeri.")]) + kontak("Mari buat video Anda.", "Ceritakan produknya. Kami balas dengan rencana dan harga sebelum pekerjaan dimulai.", [("Demo produk", "Video Launch & Demo Produk"), ("Reels dan iklan", "Reels & Iklan Vertikal 9:16"), ("Animasi penjelasan", "Explainer Animasi"), ("Seri tutorial", "Seri Tutorial Aplikasi")], "Nama atau merek (opsional)", "Tautan produk dan perkiraan durasi", "video demo aplikasi 45 detik, ditambah potongan vertikal untuk iklan Instagram.", "Pesan Jasa Video Zul Labs", "Halo Zul Labs, saya ingin konsultasi jasa video.") + lanjut("video")

# ---------- WEB ----------
DEMO = [
 ("coach-reagen", "Coach Reagen", "https://reagen.zullabs.co.id/", "Situs portofolio seorang coach. Karakternya menoleh dan bereaksi mengikuti kursor Anda."),
 ("jejak3d", "Jejak3D", "https://jejak3d.web.app/", "Ubah tempat atau jalur pendakian mana pun menjadi peta 3D siap cetak. Coba ketik Danau Toba."),
 ("titikbilas-app", "TitikBilas", "https://titikbilas.com/app/", "Kasir laundry. Pilih Coba Demo 1-Klik untuk masuk tanpa mendaftar.")]
tab = "".join(f'<button type="button" class="demo__tab" data-demo="{u}" data-gambar="../media/demo-{f}.jpg" data-ket="{escape(k)}" aria-pressed="{"true" if i == 0 else "false"}">{n}</button>' for i, (f, n, u, k) in enumerate(DEMO))
KRED = [
 ("Fortinet NSE 3, FortiGate 7.6 Operator", "Keamanan jaringan, firewall, dan kontrol akses. Lulus NSE 1 sampai 3.", "", "Kode 0727174623ZZ"),
 ("IBM SkillsBuild, Cybersecurity Fundamentals", "Pertahanan sistem, risiko siber, enkripsi, dan deteksi ancaman.", "https://www.credly.com/badges/bbc5f30e-bc3b-443d-9b02-964b291b289b", "Periksa di Credly"),
 ("AttackIQ, Foundations of AI Security", "Keamanan aplikasi berbasis AI dan pencegahan kebocoran data (5 CPE).", "https://www.credly.com/users/zul-labs", "Periksa di Credly"),
 ("Cisco Networking Academy, Modern AI dan Cybersecurity", "Dua kredensial: penerapan AI, serta perlindungan identitas dan jaringan.", "https://www.credly.com/users/zul-labs", "Periksa di Credly"),
 ("University of Helsinki, Elements of AI", "Dasar kecerdasan buatan dan penerapannya secara etis (2 ECTS).", "https://certificates.mooc.fi/validate/irngd3yza1", "Periksa sertifikat"),
 ("Dubai Future Foundation, One Million Prompters", "Merancang alur kerja AI untuk otomasi bisnis dan layanan pelanggan.", "https://omp.dub.ai/certificate/4089fDRGWwse", "Periksa sertifikat")]
def kredensial(judul, ket):
    return f'<section class="kred" id="kredensial" aria-labelledby="kred-h"><div><h2 id="kred-h" class="judul">{judul}</h2><p>{ket}</p></div><ul>' + "".join(f'<li><h3>{n}</h3><p>{k}</p>' + (f'<a href="{u}" {LUAR}>{t}<span class="sr">, {n}</span></a>' if u else f'<span>{t}</span>') + '</li>' for n, k, u, t in KRED) + '</ul></section>'
web = f'''<section class="buka buka--web">
  <h1>Jangan percaya dulu. Coba saja.</h1>
  <div class="buka__teks"><p>Kami membuat landing page, aplikasi, dan asisten chat untuk usaha Anda. Tiga karya di bawah ini sudah tayang, dan bisa langsung Anda coba.</p>
  <div class="aksi"><a class="btn btn--hot" href="#paket">Lihat paket dan harga</a><a class="btn btn--line" href="#kontak">Ceritakan kebutuhan</a></div></div>
</section>
<section class="demo" id="bukti" data-demo-ruang aria-label="Demo yang bisa dicoba">
  <div class="demo__tabs" role="group" aria-label="Pilih demo">{tab}</div>
  <div class="demo__layar" data-layar><img src="../media/demo-coach-reagen.jpg" width="1440" height="900" alt="" data-demo-gambar /><button type="button" class="btn btn--hot demo__mulai" data-demo-mulai>Coba langsung</button></div>
  <div class="demo__ket"><p data-demo-ket aria-live="polite">{DEMO[0][3]}</p><a class="tonton" data-demo-luar href="{DEMO[0][2]}" {LUAR}>Buka di tab baru</a></div>
</section>
<section class="produk" aria-labelledby="produk-h"><h2 id="produk-h" class="judul">Produk kami sendiri, dari nol sampai tayang</h2>
 <article><img src="../media/titikbilas.jpg" width="1440" height="900" loading="lazy" alt="Halaman utama TitikBilas, aplikasi kasir laundry" /><div><h3>TitikBilas</h3><p>Sistem kasir laundry untuk Android dan web. Cetak struk lewat Bluetooth, kirim nota WhatsApp otomatis, lacak penjemputan dengan GPS, dan bantu pemilik mencegah kecurangan kasir.</p><div class="aksi"><a class="btn btn--ink" href="https://titikbilas.com/" {LUAR}>Kunjungi TitikBilas</a><a class="btn btn--line" href="https://titikbilas.com/app/" {LUAR}>Coba demo</a></div></div></article>
 <article><img src="../media/gaspdf.jpg" width="1440" height="1080" loading="lazy" alt="Halaman utama GasPDF dengan 19 alat PDF" /><div><h3>GasPDF</h3><p>Sembilan belas alat PDF di browser: tanda tangan, gabung, pisah, kompres, dan baca teks dari gambar, ditambah ringkasan dokumen dengan AI. Berkas tidak perlu diunggah ke server.</p></div></article>
 <p class="produk__kaki">Untuk klien, kami juga menyelesaikan versi awal aplikasi navigasi motor dengan peta, rute, dan dasbor berkendara.</p>
</section>
''' + paket("Paket web dan aplikasi", "Setiap proyek dimulai dari contoh tampilan awal, supaya Anda yakin sebelum pembangunan penuh. DP 50%, invoice resmi PT.", [
 dict(utama=1, n="Landing page interaktif", h='Rp2.900.000 <s><span class="sr">harga normal </span>Rp4.500.000</s>', s="5–7 hari kerja. Harga promo dengan slot terbatas, DP Rp1.450.000.", b="Pesan landing page", wa="Halo Zul Labs, saya tertarik Paket Landing Page Interaktif (Rp2,9 jt).", u="Untuk klinik, konsultan, merek lokal, pelatih, kontraktor, atau agensi yang ingin tampil jauh di atas pesaingnya.", l=["Desain khusus untuk usaha Anda, cepat di HP dan laptop", "Satu fitur pembeda: hero interaktif atau efek gulir sinematik", "Teks penjualan, tombol WhatsApp siap pakai, dan dasar pencarian Google", "Dibantu memasang domain dan hosting, dua kali revisi"], c="Domain .com atau .id terdaftar atas nama Anda sendiri."),
 dict(n="Asisten chat AI", h="Mulai Rp1.500.000", s="3–5 hari kerja. Tambah Rp299 ribu per bulan, atau beli putus Rp2,5 juta dengan akun API Anda.", b="Minta demo 1 menit", wa="Halo Zul Labs, saya tertarik Paket Asisten Chat AI Resmi (mulai Rp1,5 jt).", u="Untuk laundry, klinik, kuliner, atau toko yang kewalahan menjawab pertanyaan harga, jadwal, dan pesanan yang berulang.", l=["Menjawab pelanggan 24 jam sesuai daftar harga dan aturan usaha Anda", "Pesanan masuk tercatat otomatis di Google Sheets", "Memakai jalur resmi: chat di situs Anda atau WhatsApp Business API", "Pelatihan singkat untuk admin Anda"], c="Khusus usaha laundry, tersedia paket TitikBilas."),
 dict(n="Aplikasi web dan Android", h="Mulai Rp12.000.000", s="3–8 minggu, dibayar bertahap sesuai cakupan fitur", b="Diskusikan cakupan", wa="Halo Zul Labs, saya ingin diskusi pembuatan Web App / Aplikasi Mobile Custom.", u="Aplikasi sungguhan dari nol, mulai dari versi pertama sampai siap dipakai seluruh usaha Anda.", l=["Dibangun dengan Flutter, React atau Next.js, dan Firebase atau Supabase", "Pembayaran Midtrans dan QRIS, GPS, cetak struk, dan AI", "Pengujian keamanan akses dan dokumen serah terima", "Kode sumber sepenuhnya milik Anda"], c="Kami juga memperbaiki aplikasi yang dibuat dengan Lovable, Bolt, atau Cursor.")]) + kredensial("Aman sejak baris pertama", "Aplikasi usaha tidak cukup hanya enak dilihat. Kredensial keamanan dan AI kami bisa Anda periksa di penerbitnya.") + tanya([
 ("Apakah website saya cepat di HP dan ramah Google?", "Ya. Setiap situs dirancang untuk HP lebih dulu, tanpa plugin berat, dengan struktur dan keterangan yang dibaca mesin pencari, serta tombol yang mudah dijangkau ibu jari."),
 ("Apakah ada biaya bulanan untuk landing page?", "Tidak ada sewa bulanan ke kami. Anda hanya membayar perpanjangan domain tahunan, sekitar Rp180–300 ribu, langsung atas nama usaha Anda. Hosting bisa gratis atau sangat hemat."),
 ("Bisa memperbaiki aplikasi yang dibuat dengan AI?", "Bisa. Kami memeriksa, memperbaiki bug, memperkuat keamanan database, dan membantu rilis aplikasi yang dirintis lewat Lovable, Bolt, Cursor, atau FlutterFlow.")]) + kontak("Apa yang ingin Anda bangun?", "Kami balas dengan perkiraan waktu dan cara paling hemat untuk tahap usaha Anda sekarang.", [("Landing page", "Landing Page Interaktif (Rp2,9 jt)"), ("Asisten chat AI", "Asisten Chat AI Resmi"), ("Aplikasi web", "Web App / SaaS Custom"), ("Aplikasi Android", "Aplikasi Mobile Flutter")], "Nama atau usaha (opsional)", "Kebutuhan Anda", "landing page klinik yang bisa menerima jadwal lewat WhatsApp.", "Konsultasi Web & Aplikasi Zul Labs", "Halo Zul Labs, saya ingin konsultasi website atau aplikasi.") + lanjut("web-app")

# ---------- CETAK 3D ----------
KAT = [("vas-spiral", "Vas spiral", "PLA, tinggi 15 cm", "119.900", "Vas bergelombang putih"), ("vas-mesh", "Vas jala", "PLA atau PETG, tinggi 12 cm", "93.900", "Vas jala oranye"), ("figur", "Figur dan miniatur", "PLA, 8–10 cm, bisa dari berkas Anda", "47.900", "Figur katak putih di samping koin"), ("mangkuk", "Mangkuk ulir", "PETG, aman untuk makanan kering, Ø14 cm", "79.900", "Mangkuk ulir berisi permen"), ("kotak", "Kotak susun", "PETG tembus cahaya, 15×10×6 cm", "145.900", "Kotak biru tembus cahaya"), ("teknik", "Purwarupa teknik", "PETG, sesuai gambar kerja, per bagian", "67.900", "Bagian motor hasil cetak 3D")]
LAMA = {"vas-spiral": "Vas spiral", "vas-mesh": "Vas jala", "figur": "Figur & miniatur", "mangkuk": "Mangkuk ulir", "kotak": "Kotak susun", "teknik": "Purwarupa teknik"}
kat = "".join(f'<article><img src="../media/p3d-{f}.jpg" width="900" height="1125" loading="lazy" alt="{a}" /><div><h3>{n}</h3><p>{s}</p><p class="kat__harga">Mulai Rp{h}</p><a class="tonton" href="{wa("Halo Zul Labs, saya tertarik cetak 3D "+LAMA[f]+".")}" {LUAR}>Pesan<span class="sr"> {n}</span></a></div></article>' for f, n, s, h, a in KAT)
KREDIT = [("D Eaketts", "CC BY-SA 4.0", "3D_Printed_Vase.jpg"), ("GrinningIodize", "CC BY-SA 4.0", "Orange_3D-printed_vase_with_wilted_flower.jpg"), ("Dennis Sylvester Hurd", "CC0", "White_PLA_Spool.jpg"), ("Creative Tools", "CC BY 2.0", "Candy_bowl_v01_(16611191811).jpg"), ("Creative Tools", "CC BY 2.0", "Stacking_box_v03_(16426523399).jpg"), ("Oak Ridge National Laboratory", "CC BY 2.0", "3D_printed_motor_parts_(15951650844).jpg")]
def geser(i, n, a, b, v, l, sat): return f'<div class="geser"><label for="v-{i}">{n}</label><output for="v-{i}" data-out="{i}">{v}{sat}</output><input type="range" id="v-{i}" data-vas="{i}" data-satuan="{sat}" min="{a}" max="{b}" value="{v}" step="{l}" /></div>'
WARNA = [("Oranye", "#ff5b1f"), ("Krem", "#efe3cd"), ("Arang", "#33302b"), ("Hijau botol", "#1f6a50")]
warna = "".join(f'<button type="button" data-warna="{h}" data-nama="{n.lower()}" aria-pressed="{"true" if i == 0 else "false"}"><i style="background:{h}"></i>{n}</button>' for i, (n, h) in enumerate(WARNA))
cetak = f'''<section class="vas" data-vas-ruang>
  <div class="vas__isi">
    <div class="vas__blok"><h1>Kirim berkasnya, terima bendanya.</h1><p>Purwarupa, casing, miniatur, dan dekorasi. Kirim berkas STL, 3MF, atau OBJ, dan kami balas dengan perkiraan bahan, waktu, dan harga. Anda membayar setelah harga disepakati.</p>
      <div class="aksi"><a class="btn btn--hot" href="#kontak">Kirim berkas</a><a class="btn btn--line" href="#katalog">Lihat katalog</a></div><p class="buka__kecil">Dikirim lewat ekspedisi ke seluruh Indonesia.</p></div>
    <div class="vas__blok" id="rancang"><h2>Belum punya berkas? Rancang vas di sini.</h2><p class="vas__petunjuk">Geser pengaturannya, dan vas di layar langsung berubah. Seret vasnya untuk memutar.</p>
      <div class="vas__atur">{geser("tinggi", "Tinggi", 10, 20, 15, 1, " cm")}{geser("sirip", "Jumlah sirip", 5, 24, 12, 1, "")}{geser("puntir", "Puntiran", 0, 180, 80, 5, "°")}{geser("lekuk", "Lekuk perut", 0, 100, 60, 5, "%")}
      <div class="warna" role="group" aria-label="Warna">{warna}</div></div>
      <a class="btn btn--hot" data-vas-pesan href="{wa("Halo Zul Labs, saya ingin mencetak vas rancangan sendiri.")}" {LUAR}>Kirim rancangan ini</a><p class="buka__kecil">Vas spiral 15 cm mulai Rp119.900. Kami periksa dulu apakah bentuknya bisa dicetak, dan warna mengikuti filamen yang tersedia.</p></div>
  </div>
  <div class="vas__gl" data-vas-gl><img src="../media/p3d-vas-spiral.jpg" alt="" /></div>
</section>
<section class="kat kat--peta" id="peta" aria-labelledby="peta-h"><div class="kat__atas"><h2 id="peta-h" class="judul">Peta 3D tempat Anda</h2><div><p>Gunung yang Anda daki, rute lari, atau kota kelahiran, dicetak sampai empat warna. Pilih contoh di bawah atau rancang tempat lain di Jejak3D.</p><div class="aksi"><a class="btn btn--hot" href="https://jejak3d.web.app/pesan" target="_blank" rel="noopener">Pesan peta</a></div></div></div><div class="kat__grid"><article><img src="../media/peta-toba.jpg" width="1200" height="900" loading="lazy" alt="Model 3D Danau Toba dan Pulau Samosir" /><div><h3>Danau Toba</h3><p>9 × 12 cm, warna menurut ketinggian</p><p class="kat__harga">Mulai Rp99.000</p><a class="tonton" href="https://jejak3d.web.app/#contoh=toba" target="_blank" rel="noopener">Sesuaikan<span class="sr"> peta Danau Toba</span></a></div></article><article><img src="../media/peta-rinjani.jpg" width="1200" height="900" loading="lazy" alt="Model 3D Gunung Rinjani dan Danau Segara Anak" /><div><h3>Gunung Rinjani</h3><p>12 × 12 cm, dengan Danau Segara Anak</p><p class="kat__harga">Mulai Rp99.000</p><a class="tonton" href="https://jejak3d.web.app/#contoh=rinjani" target="_blank" rel="noopener">Sesuaikan<span class="sr"> peta Gunung Rinjani</span></a></div></article><article><img src="../media/peta-bromo.jpg" width="1200" height="900" loading="lazy" alt="Model 3D kaldera Bromo dan puncak Semeru" /><div><h3>Bromo dan Semeru</h3><p>12 × 12 cm, puncaknya putih</p><p class="kat__harga">Mulai Rp99.000</p><a class="tonton" href="https://jejak3d.web.app/#contoh=bromo" target="_blank" rel="noopener">Sesuaikan<span class="sr"> peta Bromo dan Semeru</span></a></div></article><article><img src="../media/peta-jakarta.jpg" width="1200" height="900" loading="lazy" alt="Model 3D kawasan Monas dan gedung di sekitarnya" /><div><h3>Sekitar Monas</h3><p>12 × 12 cm, dengan jalan dan bangunan</p><p class="kat__harga">Mulai Rp99.000</p><a class="tonton" href="https://jejak3d.web.app/#contoh=jakarta" target="_blank" rel="noopener">Sesuaikan<span class="sr"> peta Sekitar Monas</span></a></div></article></div><p class="buka__kecil kat__cat">Gambar adalah model digital, bukan foto hasil cetak. Harga belum termasuk ongkos kirim. Data peta © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>, elevasi © <a href="https://mapterhorn.com/attribution" target="_blank" rel="noopener">Mapterhorn</a>.</p></section>
<section class="kat" id="katalog" aria-labelledby="kat-h"><div class="kat__atas"><h2 id="kat-h" class="judul">Katalog cetak</h2><p>Harga mulai, belum termasuk ongkos kirim. Harga akhir mengikuti ukuran, bahan, dan kepadatan isi. Foto adalah ilustrasi kategori, bukan hasil cetak langsung kami.</p></div><div class="kat__grid">{kat}</div></section>
<section class="bahan" aria-labelledby="bahan-h"><h2 id="bahan-h" class="judul">Dua bahan, dua kegunaan</h2><div class="bahan__dua"><div><h3>PLA</h3><p>Untuk benda yang dilihat. Permukaannya rapi dan detailnya tajam.</p><p>Dekorasi, miniatur, maket, prototipe visual, kotak pajangan, gantungan kunci.</p></div><div><h3>PETG</h3><p>Untuk benda yang dipakai. Lebih liat dan lebih tahan panas daripada PLA.</p><p>Komponen mekanik ringan, casing alat elektronik, braket, dan benda tembus cahaya.</p></div></div><p class="buka__kecil">Dicetak dengan nozel 0,4 mm.</p></section>
''' + kontak("Punya berkas? Kirim saja.", "Sebutkan ukuran dan jumlahnya di sini, lalu lampirkan berkas STL, 3MF, atau OBJ di percakapan WhatsApp.", [("Dari berkas saya", "Cetak 3D dari File STL/3MF"), ("Purwarupa teknik", "Purwarupa Teknik PETG"), ("Dari katalog", "Katalog Dekorasi / Figur 3D")], "Nama dan kota tujuan pengiriman", "Ukuran, jumlah, dan pilihan bahan", "casing alat 12×8×4 cm, 3 buah, PETG hitam.", "Pesan Cetak 3D Zul Labs", "Halo Zul Labs, saya ingin cetak 3D.") + lanjut("cetak-3d") + '<details class="kredit"><summary>Kredit foto katalog</summary><p>' + " ".join(f'<a href="https://commons.wikimedia.org/wiki/File:{f}" {LUAR}>{f.rsplit(".", 1)[0].replace("_", " ")}</a>, {n} ({l}).' for n, l, f in KREDIT) + ' Seluruhnya dari Wikimedia Commons, dipotong agar sesuai bingkai.</p></details>'

# ---------- PROFIL ----------
FAKTA = [("Nama badan hukum", "PT Zul Labs Teknologi"), ("Merek", "Zul Labs"), ("Bentuk", "Perseroan Perorangan, PMDN"), ("Direktur", "Zulhendra"), ("Pengesahan Kemenkum", "AHU-A132220.AH.01.30.Tahun 2026"), ("Bidang usaha (KBLI)", "62199, Aktivitas Pemrograman Komputer Lainnya"), ("Alamat", "Jl. KH Dewantara Blok C11, RT/RW 001/001, Kel. Pandan Wangi, Kec. Pandan, Kab. Tapanuli Tengah, Sumatera Utara 22611"), ("Situs resmi", '<a href="../">zullabs.co.id</a>, <a href="https://titikbilas.com/">titikbilas.com</a>')]
LINI = [("../video/", "Video", "Demo produk, iklan, animasi penjelasan, dan seri tutorial."), ("../web-app/", "Website dan aplikasi", "Landing page, aplikasi web dan Android, serta asisten chat AI. Dibangun dengan React, TypeScript, Firebase, dan Flutter."), ("../web-app/index.html#bukti", "Produk sendiri", "TitikBilas untuk laundry, GasPDF dengan 19 alat PDF, dan Jejak3D untuk peta 3D."), ("../cetak-3d/", "Cetak 3D", "Purwarupa, casing, miniatur, dan dekorasi dari PLA atau PETG.")]
profil = f'''<section class="papan"><h1>PT Zul Labs Teknologi</h1><div><p>Studio video, web, aplikasi, dan cetak 3D dari Pandan, Tapanuli Tengah. Kami bekerja untuk klien di dalam dan luar negeri, sebagai perusahaan resmi.</p><div class="aksi"><a class="btn btn--ink" href="#legalitas">Lihat legalitas</a><a class="btn btn--line" href="#kontak">Ajukan kerja sama</a></div></div></section>
<section class="legal" id="legalitas" aria-labelledby="legal-h"><h2 id="legal-h" class="judul">Legalitas</h2><p class="legal__nib"><span>Nomor Induk Berusaha</span>1810260016169</p><dl>{"".join(f"<div><dt>{a}</dt><dd>{b}</dd></div>" for a, b in FAKTA)}</dl><p class="legal__kaki">Setiap proyek dapat disertai penawaran, perjanjian cakupan kerja, dan invoice resmi.</p></section>
<section class="lini" aria-labelledby="lini-h"><h2 id="lini-h" class="judul">Yang kami kerjakan</h2>{"".join(f'<a href="{u}"><h3>{n}</h3><p>{k}</p></a>' for u, n, k in LINI)}</section>
''' + kredensial("Kredensial yang bisa Anda periksa", "Setiap sertifikat dapat dicek langsung ke penerbitnya.") + f'''<section class="ulasan ulasan--satu" aria-label="Ulasan klien"><blockquote><p lang="en">“He delivered ahead of schedule … I would 1,000% hire him again.”</p><footer>Nicole H., reel demo situs web, Oktober 2026</footer></blockquote><p class="ulasan__ket">Top Rated di Upwork, ulasan 5,0.</p><a class="btn btn--ink" href="https://www.upwork.com/freelancers/~019297416949d4bdf7" {LUAR}>Lihat profil Upwork</a></section>
''' + kontak("Mari bekerja sama.", "Kirim ringkasan kebutuhan Anda. Kami siapkan penawaran resmi atas nama PT Zul Labs Teknologi.", [("Kerja sama", "Kerja Sama / Penawaran Proyek"), ("Video", "Jasa Video & Iklan AI"), ("Website dan aplikasi", "Pembuatan Website & Aplikasi"), ("Cetak 3D", "Cetak 3D")], "Nama atau perusahaan", "Ringkasan kebutuhan", "video profil perusahaan dan situs baru, target tayang bulan depan.", "Kerja Sama PT Zul Labs Teknologi", "Halo Zul Labs, saya ingin membahas kerja sama.")

for slug, judul, ringkas, isi, skrip, kelas in [
 ("video", "Jasa video dan iklan, Zul Labs", "Demo produk, iklan vertikal, animasi, dan seri tutorial. Mulai Rp1.500.000.", video, "sub.js", ""),
 ("web-app", "Website dan aplikasi, Zul Labs", "Landing page, aplikasi, dan asisten chat AI. Coba demo yang sudah tayang.", web, "sub.js", ""),
 ("cetak-3d", "Cetak 3D, Zul Labs", "Kirim berkas STL, 3MF, atau OBJ, atau rancang vas Anda sendiri.", cetak, "vas.js", ""),
 ("profil", "Profil PT Zul Labs Teknologi", "Legalitas, layanan, dan kredensial PT Zul Labs Teknologi.", profil, "sub.js", "oranye")]:
    (AKAR / slug).mkdir(exist_ok=True)
    (AKAR / slug / "index.html").write_text(bingkai(slug, judul, ringkas, isi, skrip, kelas), encoding="utf-8", newline="\n")
