"""
Extract and prepare the client-supplied photographs for the website.

The client supplied website mockups (assets/client-supplied/) with photographs placed
inside them. This script cuts each usable photograph out of its mockup at full source
resolution, stopping above any caption text the mockups print over the image, applies one
light, uniform grade so the set reads as a family (slightly less saturation, no other
changes), and writes responsive WebP files to public/images/.

Originals are never modified. Re-run after editing CROPS:
    python3 scripts/process-client-photos.py

Images held back (not exported) and the reasons are listed in docs/PHOTO_PLAN.md.
"""
from pathlib import Path
from PIL import Image, ImageEnhance

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "assets" / "client-supplied"
OUT = ROOT / "public" / "images"

# id -> (source file, crop box x0, y0, x1, y1 in source pixels)
CROPS: dict[str, tuple[str, tuple[int, int, int, int]]] = {
    "brownstone-facade": ("mockup-historic-replicas.jpg", (93, 613, 1368, 1190)),
    "wood-sash-detail": ("mockup-historic-replicas.jpg", (1386, 613, 2660, 1190)),
    "highrise-interior": ("mockup-modern-portfolio.jpg", (246, 563, 1332, 1177)),
    "loft-windows": ("mockup-modern-portfolio.jpg", (1420, 563, 2506, 1177)),
    "corner-glazing-terrace": ("mockup-modern-systems-oknoplast.jpg", (93, 613, 1368, 1190)),
    "tilt-turn-open": ("mockup-modern-systems-oknoplast.jpg", (1386, 613, 2660, 1190)),
    "tilt-turn-handle": ("mockup-oknoplast-specification.jpg", (208, 580, 1320, 1202)),
    "multipoint-hardware": ("mockup-oknoplast-specification.jpg", (1432, 580, 2545, 1202)),
    "workshop-chisel": ("mockup-craftsman-workshop.jpg", (191, 567, 1330, 1235)),
    "joinery-clamp": ("mockup-craftsman-workshop.jpg", (1422, 567, 2561, 1235)),
    "specification-samples": ("mockup-consultative-services.jpg", (1424, 572, 2540, 1202)),
    "wood-corner-sample": ("mockup-brand-book-flatlay.jpg", (96, 0, 610, 600)),
    "profile-section": ("mockup-brand-book-flatlay.jpg", (1500, 0, 1940, 360)),
}

WIDTHS = (480, 800)  # plus the native width of each crop
SATURATION = 0.93
QUALITY = 84


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    for image_id, (src, box) in CROPS.items():
        im = Image.open(SRC / src).convert("RGB").crop(box)
        im = ImageEnhance.Color(im).enhance(SATURATION)
        w, h = im.size
        widths = sorted({*(x for x in WIDTHS if x < w), w})
        for target in widths:
            out = im if target == w else im.resize((target, round(h * target / w)), Image.LANCZOS)
            out.save(OUT / f"{image_id}-{target}.webp", "WEBP", quality=QUALITY, method=6)
        print(f"{image_id:24s} {w}x{h}  -> {', '.join(str(x) for x in widths)}")


if __name__ == "__main__":
    main()
