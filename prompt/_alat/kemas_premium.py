"""Kemas Paket Prompt Website Premium untuk Lynk.id.

Sumber:  prompt/_premium/<slug>/prompt.md  (di-.gitignore, tidak publik)
         prompt/demo/<slug>/index.html, meta.json
Hasil:   <tujuan>/paket-prompt-website-premium.zip  (+ salinan cadangan prompt mentah)

Pakai:  python -I prompt/_alat/kemas_premium.py [folder_tujuan]
Default tujuan: D:/ZULHENDRA/PROJECT/zullabs-penjualan/produk/prompt-website-premium
"""
import json
import shutil
import sys
import zipfile
from datetime import date
from pathlib import Path

AKAR = Path(__file__).resolve().parent.parent
TUJUAN = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("D:/ZULHENDRA/PROJECT/zullabs-penjualan/produk/prompt-website-premium")

BACA = """PAKET PROMPT WEBSITE PREMIUM — ZUL LABS
Versi {tgl} · {n} prompt premium

Isi tiap folder:
  prompt.md     teks prompt — salin seluruhnya ke Claude / Cursor / v0 / Lovable / Bolt
  index.html    kode sumber demo yang dibuat dari prompt itu (langsung bisa dibuka & dipakai)

Cara pakai singkat:
  1. Tempel prompt.md ke asisten AI → dapat satu index.html.
  2. Ganti nama usaha, teks, harga, nomor WhatsApp terlebih dulu.
  3. Minta perubahan per bagian ("ubah bagian harga jadi 3 paket"), jangan ulang seluruh prompt.
  4. Tayangkan: seret index.html ke app.netlify.com/drop atau Cloudflare Pages.

Lisensi:
  - Boleh: dipakai untuk website pribadi dan website klien Anda, komersial maupun tidak.
  - Tidak boleh: menjual ulang, membagikan ulang, atau menerbitkan teks prompt ini (gratis atau berbayar).

Pembaruan: prompt premium baru dikirim ulang lewat Lynk tanpa biaya tambahan.
Butuh dibuatkan jadi? WhatsApp 0895-6269-32545 · zullabs.co.id/prompt/#jasa

Daftar isi:
{daftar}
"""


def main() -> int:
    prem = AKAR / "_premium"
    item = []
    for p in sorted(prem.glob("*/prompt.md")):
        slug = p.parent.name
        demo = AKAR / "demo" / slug
        if not (demo / "index.html").exists():
            print(f"  ! {slug}: demo/index.html belum ada — dilewati")
            continue
        meta = json.loads((demo / "meta.json").read_text(encoding="utf-8"))
        item.append((slug, meta, p, demo / "index.html"))
    if not item:
        print("Belum ada prompt premium.")
        return 1

    TUJUAN.mkdir(parents=True, exist_ok=True)
    daftar = "\n".join(f"  {i:02d}. {m['judul']} ({slug}) — {m['ringkas']}" for i, (slug, m, _, _) in enumerate(item, 1))
    zip_p = TUJUAN / "paket-prompt-website-premium.zip"
    with zipfile.ZipFile(zip_p, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("BACA-DULU.txt", BACA.format(tgl=date.today().isoformat(), n=len(item), daftar=daftar))
        for i, (slug, m, prompt, html) in enumerate(item, 1):
            dasar = f"{i:02d}-{slug}"
            z.write(prompt, f"{dasar}/prompt.md")
            z.write(html, f"{dasar}/index.html")
            # cadangan prompt mentah di luar repo
            cad = TUJUAN / "prompt" / slug
            cad.mkdir(parents=True, exist_ok=True)
            shutil.copy2(prompt, cad / "prompt.md")
    print(f"{zip_p}  ({zip_p.stat().st_size / 1024:.0f} KB, {len(item)} prompt)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
