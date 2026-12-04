"""Extract high-DPI figure plates from Harrison's 22e Part 3 PDF into public/figures/."""

from __future__ import annotations

from pathlib import Path
import fitz
from PIL import Image, ImageChops

ROOT = Path(__file__).resolve().parent.parent
PDF_PATH = ROOT.parent / "references" / "Harrisons 22e Parts" / "Part 03 - Pharmacology.pdf"
OUT_DIR = ROOT / "public" / "figures"

# Coordinates tuned against PDF page bounding boxes (w=612, h=783)
# Excludes captions and surrounding body prose cleanly.
FIGURE_SPECS = [
    {
        "id": "fig-71-1",
        "page_index": 0,  # Book p. 483
        "rect": (340, 498, 576, 630),
    },
    {
        "id": "fig-71-2",
        "page_index": 1,  # Book p. 484
        "rect": (55, 426, 294, 639),
    },
    {
        "id": "fig-71-3",
        "page_index": 1,  # Book p. 484
        "rect": (300, 24, 564, 339),
    },
    {
        "id": "fig-71-4",
        "page_index": 2,  # Book p. 485
        "rect": (328, 446, 566, 666),
    },
    {
        "id": "fig-71-5",
        "page_index": 4,  # Book p. 487
        "rect": (222, 408, 574, 711),
    },
    {
        "id": "fig-72-1",
        "page_index": 9,  # Book p. 492
        "rect": (102, 22, 500, 325),
    },
]

SCALE = 4.5  # ~324 DPI base render
TARGET_WIDTHS = {
    "1x": 480,
    "2x": 960,
    "3x": 1440,
}


def trim_white_margin(img: Image.Image, pad: int = 16) -> Image.Image:
    rgb = img.convert("RGB")
    bg = Image.new("RGB", rgb.size, (255, 255, 255))
    diff = ImageChops.difference(rgb, bg)
    # Ignore negligible anti-aliasing noise (< 6)
    bbox = diff.point(lambda p: 255 if p > 6 else 0).getbbox()
    if bbox:
        rgb = rgb.crop(bbox)
    canvas = Image.new("RGB", (rgb.width + pad * 2, rgb.height + pad * 2), (255, 255, 255))
    canvas.paste(rgb, (pad, pad))
    return canvas


def main() -> None:
    if not PDF_PATH.exists():
        raise FileNotFoundError(f"Source PDF not found: {PDF_PATH}")
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    doc = fitz.open(PDF_PATH)
    mat = fitz.Matrix(SCALE, SCALE)

    for spec in FIGURE_SPECS:
        page = doc[spec["page_index"]]
        clip = fitz.Rect(*spec["rect"])
        pix = page.get_pixmap(matrix=mat, clip=clip, alpha=False)
        img = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
        trimmed = trim_white_margin(img, pad=20)

        for suffix, target_w in TARGET_WIDTHS.items():
            ratio = target_w / trimmed.width
            target_h = max(1, round(trimmed.height * ratio))
            resized = trimmed.resize((target_w, target_h), Image.Resampling.LANCZOS)
            out_path = OUT_DIR / f"{spec['id']}@{suffix}.png"
            resized.save(out_path, format="PNG", optimize=True)
        print(f"Extracted {spec['id']} ({trimmed.width}x{trimmed.height} -> 1x/2x/3x)")


if __name__ == "__main__":
    main()
