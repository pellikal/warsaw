"""
Extract and prepare the client-supplied photographs for the website.

The client supplied website mockups (assets/client-supplied/) with photographs placed
inside them. This script cuts each usable photograph out of its mockup at full source
resolution, stopping above any caption text the mockups print over the image, applies one
restrained grade so the set reads as a family, and writes responsive WebP files to
public/images/.

Drawing-replacement pass (27 Nov 2026): two more photographs were cut from boards that had
been held back, each cropped so that nothing that ruled the board out remains in frame:
  - `modern-window-wall`, from the "Historic / Modern split" board, right photograph: cropped to
    the window wall, leaving out the coastal sky, sea and planting that made it read as a beach house;
  - `frame-section-sample`, from the brand-book flat lay, top right: the window frame corner
    sample, cropped above the invented brochures and away from the logo book.

The grade (27 Nov 2026 photography pass):
  - saturation slightly reduced on every image (warm wood less orange, modern images calmer);
  - a small warm white-balance shift on the cool modern interiors, so the set sits in one
    warm-neutral range;
  - for `specification-samples` and `frame-section-sample` only, the illegible lettering on the
    drawing sheets is softened (as if out of focus), so it does not read as garbled text.
No other retouching. Nothing is upscaled: each file stops at the crop's native width.

Originals are never modified. Re-run after editing CROPS:
    python3 scripts/process-client-photos.py

Images held back or retired, and the reasons, are listed in IMAGE_REQUIREMENTS.md.
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageEnhance, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "assets" / "client-supplied"
OUT = ROOT / "public" / "images"

# id -> (source file, crop box x0, y0, x1, y1 in source pixels)
# Retired 27 Nov 2026 (client-requirements pass): workshop-chisel (identifiable person),
# wood-corner-sample and profile-section (too small).
# Retired 27 Nov 2026 (photography pass): tilt-turn-open (the sash leans sideways in the wall
# plane instead of tilting inward, an unrealistic configuration).
CROPS: dict[str, tuple[str, tuple[int, int, int, int]]] = {
    "brownstone-facade": ("mockup-historic-replicas.jpg", (93, 613, 1368, 1190)),
    "wood-sash-detail": ("mockup-historic-replicas.jpg", (1386, 613, 2660, 1190)),
    "highrise-interior": ("mockup-modern-portfolio.jpg", (246, 563, 1332, 1177)),
    "loft-windows": ("mockup-modern-portfolio.jpg", (1420, 563, 2506, 1177)),
    "corner-glazing-terrace": ("mockup-modern-systems-oknoplast.jpg", (93, 613, 1368, 1190)),
    "tilt-turn-handle": ("mockup-oknoplast-specification.jpg", (208, 580, 1320, 1202)),
    "multipoint-hardware": ("mockup-oknoplast-specification.jpg", (1432, 580, 2545, 1202)),
    "joinery-clamp": ("mockup-craftsman-workshop.jpg", (1422, 567, 2561, 1235)),
    "specification-samples": ("mockup-consultative-services.jpg", (1424, 572, 2540, 1202)),
    # "The Historic Replica Specification" board (supplied 3 Nov 2026 with the first brief).
    "sash-lock-fitting": ("mockup-historic-replica-specification.jpg", (82, 560, 1262, 1162)),
    "mortise-tenon-joint": ("mockup-historic-replica-specification.jpg", (1312, 560, 2494, 1162)),
    # Drawing-replacement pass (27 Nov 2026).
    "modern-window-wall": ("mockup-historic-modern-split.jpg", (1805, 613, 2666, 1195)),
    "frame-section-sample": ("mockup-brand-book-flatlay.jpg", (1240, 0, 2048, 694)),
}

# id -> (saturation, warmth). Warmth w multiplies red by (1 + w) and blue by (1 - w).
GRADE: dict[str, tuple[float, float]] = {
    "brownstone-facade": (0.90, 0.0),
    "wood-sash-detail": (0.88, 0.0),
    "highrise-interior": (0.93, 0.015),
    "loft-windows": (0.93, 0.02),
    "corner-glazing-terrace": (0.92, 0.035),
    "tilt-turn-handle": (0.93, 0.02),
    "multipoint-hardware": (0.93, 0.02),
    "joinery-clamp": (0.90, 0.0),
    "specification-samples": (0.93, 0.0),
    "sash-lock-fitting": (0.90, 0.0),
    "mortise-tenon-joint": (0.90, 0.0),
    "modern-window-wall": (0.92, 0.03),
    "frame-section-sample": (0.93, 0.02),
}

# id -> polygons (crop coordinates) to soften: illegible lettering only.
SOFTEN: dict[str, list[list[tuple[int, int]]]] = {
    "specification-samples": [[(70, 318), (452, 292), (468, 572), (92, 606)]],
    "frame-section-sample": [[(226, 600), (350, 596), (352, 694), (226, 694)]],
}

WIDTHS = (480, 800)  # plus the native width of each crop
QUALITY = 84


def warm(im: Image.Image, w: float) -> Image.Image:
    if not w:
        return im
    r, g, b = im.split()
    r = r.point(lambda v: min(255, round(v * (1 + w))))
    b = b.point(lambda v: round(v * (1 - w)))
    return Image.merge("RGB", (r, g, b))


def soften(im: Image.Image, polygons: list[list[tuple[int, int]]]) -> Image.Image:
    mask = Image.new("L", im.size, 0)
    draw = ImageDraw.Draw(mask)
    for poly in polygons:
        draw.polygon(poly, fill=255)
    mask = mask.filter(ImageFilter.GaussianBlur(18))
    return Image.composite(im.filter(ImageFilter.GaussianBlur(2.4)), im, mask)


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    for image_id, (src, box) in CROPS.items():
        im = Image.open(SRC / src).convert("RGB").crop(box)
        saturation, warmth = GRADE[image_id]
        im = warm(ImageEnhance.Color(im).enhance(saturation), warmth)
        if image_id in SOFTEN:
            im = soften(im, SOFTEN[image_id])
        w, h = im.size
        # A standard width within 10% of the native width adds a file but no real saving.
        widths = sorted({*(x for x in WIDTHS if x < w * 0.9), w})
        for target in widths:
            out = im if target == w else im.resize((target, round(h * target / w)), Image.LANCZOS)
            out.save(OUT / f"{image_id}-{target}.webp", "WEBP", quality=QUALITY, method=6)
        print(f"{image_id:24s} {w}x{h}  -> {', '.join(str(x) for x in widths)}")


if __name__ == "__main__":
    main()
