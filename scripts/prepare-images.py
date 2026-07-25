#!/usr/bin/env python3
"""Copy and optimize product images for ylon-next with clean URL-safe names."""

from PIL import Image
from pathlib import Path

SRC = Path(r"D:\cc\zipper\image")
DST = Path(r"D:\cc\zipper\ylon-next\public\images")

# (source filename, destination relative path, max width)
MAPPING = [
    ("germetichnaya-zastezhka-molniya.jpg", "plasticproof-01.jpg", 1200),
    ("alternativa-tizip-1A9A7523.JPG", "plasticproof-02.jpg", 1200),
    ("germetichnaya-molniya.JPG", "plasticproof-03.jpg", 1200),
    ("usilennaya-vodonepronitsaemaya-molniy.jpg", "metalproof-01.jpg", 1200),
    ("vysokoprochnaya-molniya.jpg", "metalproof-02.jpg", 1200),
    ("germetichnaya-molniya-alternativa-YKK-01.jpg", "easyproof-01.jpg", 1200),
    ("tpu-molniya.jpg", "easyproof-02.jpg", 1200),
    ("promyshlennaya-germetichnaya-molniya .jpg", "industrial-01.jpg", 1200),
    ("alternativa-YKK-1A9A7538.JPG", "industrial-02.jpg", 1200),
    ("germetichnaya-molniya-1A9A7503.JPG", "fireproof-01.jpg", 1200),
    ("alternativa-tizip-1A9A7537.JPG", "fireproof-02.jpg", 1200),
    ("alternativa-tizip-1A9A7523.JPG", "blog/drysuit-zipper-guide.jpg", 1200),
    ("germetichnaya-molniya-alternativa-YKK-01.jpg", "og-default.jpg", 1200),
]


def main() -> None:
    (DST / "blog").mkdir(parents=True, exist_ok=True)
    for src_name, dst_rel, max_w in MAPPING:
        src = SRC / src_name
        dst = DST / dst_rel
        if not src.exists():
            print(f"MISSING: {src_name}")
            continue
        img = Image.open(src).convert("RGB")
        w, h = img.size
        if w > max_w:
            img = img.resize((max_w, int(h * max_w / w)), Image.LANCZOS)
        img.save(dst, "JPEG", quality=80, optimize=True, progressive=True)
        print(f"{dst_rel}: {src.stat().st_size // 1024}KB -> {dst.stat().st_size // 1024}KB")


if __name__ == "__main__":
    main()
