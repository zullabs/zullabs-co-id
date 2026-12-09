"""Bangun prompt/katalog.js dari prompt/demo/<slug>/meta.json (+ prompt.md untuk item gratis).

Juga membuat thumbnail ringan prompt/demo/<slug>/thumb.webp (640px) dari thumb.png bila ffmpeg ada.

Pakai:  python -I prompt/_alat/bangun_katalog.py
"""
import json
import shutil
import subprocess
import sys
from pathlib import Path

AKAR = Path(__file__).resolve().parent.parent  # .../prompt
DEMO = AKAR / "demo"
URUT_TIPE = {"landing": 0, "situs": 1, "hero": 2, "komponen": 3}
WAJIB = ["slug", "judul", "tipe", "industri", "nada", "harga", "ringkas"]


def buat_webp(folder: Path) -> bool:
    png, webp = folder / "thumb.png", folder / "thumb.webp"
    if not png.exists():
        return webp.exists()
    if webp.exists() and webp.stat().st_mtime >= png.stat().st_mtime:
        return True
    if not shutil.which("ffmpeg"):
        return False
    subprocess.run(
        ["ffmpeg", "-y", "-loglevel", "error", "-i", str(png),
         "-vf", "scale=640:-2", "-quality", "78", str(webp)],
        check=True,
    )
    return True


def main() -> int:
    item, salah = [], []
    for folder in sorted(p for p in DEMO.iterdir() if p.is_dir()):
        meta_p = folder / "meta.json"
        if not (meta_p.exists() and (folder / "index.html").exists()):
            salah.append(f"{folder.name}: meta.json/index.html belum ada")
            continue
        meta = json.loads(meta_p.read_text(encoding="utf-8"))
        kurang = [k for k in WAJIB if not meta.get(k)]
        if kurang:
            salah.append(f"{folder.name}: field kurang {kurang}")
            continue
        meta["slug"] = folder.name
        prompt_p = folder / "prompt.md"
        if meta["harga"] == "gratis":
            if not prompt_p.exists():
                salah.append(f"{folder.name}: item gratis tanpa prompt.md")
                continue
            meta["prompt"] = prompt_p.read_text(encoding="utf-8").strip()
        else:
            meta["prompt"] = ""
            if prompt_p.exists():
                salah.append(f"{folder.name}: PERINGATAN prompt.md premium ada di repo publik — pindahkan!")
        meta["thumb"] = f"demo/{folder.name}/thumb.webp" if buat_webp(folder) else ""
        meta.setdefault("efek", [])
        meta.setdefault("baru", False)
        item.append(meta)

    item.sort(key=lambda m: (m["harga"] != "premium", URUT_TIPE.get(m["tipe"], 9), m["judul"]))
    isi = "/* Dibangun otomatis oleh _alat/bangun_katalog.py — jangan disunting manual. */\n"
    isi += "window.KATALOG = " + json.dumps(item, ensure_ascii=False, indent=1) + ";\n"
    (AKAR / "katalog.js").write_text(isi, encoding="utf-8")

    gratis = sum(m["harga"] == "gratis" for m in item)
    print(f"katalog.js: {len(item)} item ({gratis} gratis, {len(item) - gratis} premium)")
    for s in salah:
        print("  !", s)
    return 0


if __name__ == "__main__":
    sys.exit(main())
