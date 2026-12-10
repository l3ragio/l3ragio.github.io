#!/usr/bin/env python3
"""Build WebP thumbnails for local heroes listed in native post front matter."""

import json
import re
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
HERO_PATH = re.compile(r"^\s*path: (/assets/img/heroes/[^\s]+\.(?:jpg|jpeg|png))$", re.MULTILINE)


def main():
    sources = set()
    for post in (ROOT / "_posts").glob("*.md"):
        text = post.read_text(encoding="utf-8")
        if text.startswith("---\n"):
            sources.update(HERO_PATH.findall(text.split("---", 2)[1]))

    images = {}
    for src in sorted(sources):
        source = ROOT / src.lstrip("/")
        target = ROOT / "assets/img/cards" / f"{source.name}.webp"
        target.parent.mkdir(parents=True, exist_ok=True)
        with Image.open(source) as image:
            preview = ImageOps.exif_transpose(image)
            preview.thumbnail((768, 768), Image.Resampling.LANCZOS)
            preview.save(target, "WEBP", quality=78, method=6)
        images[src] = {
            "src": "/" + target.relative_to(ROOT).as_posix(),
            "width": preview.width,
            "height": preview.height,
        }

    (ROOT / "_data/card_images.json").write_text(
        json.dumps(images, indent=2) + "\n", encoding="utf-8"
    )


if __name__ == "__main__":
    main()
