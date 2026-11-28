"""
Put a photograph into an image slot.

    python3 scripts/add-slot-photo.py <slot> <image file> [--grade]

Writes public/images/<slot>.webp (at most 2400 px wide) plus responsive copies
(<slot>-480.webp, -800, -1200, -1600, whichever are smaller than the photograph), replacing
any earlier files for that slot. Nothing is upscaled. The slot names, aspect ratios and
minimum widths are in src/content/image-slots.ts; IMAGE_REQUIREMENTS.md has the subject and a
generation brief for each slot still waiting for a photograph.

--grade applies the site's light warm-neutral grade (saturation 0.92, slight warm shift), for
generated or stock images that should sit with the representative set. Leave it off for real
project or manufacturer photography.

After running it, describe the photograph in the slot's `alt` (and set `provenance`) in
src/content/image-slots.ts, then rebuild. The build fails if the alt text is empty.
"""
import argparse
import re
import sys
from pathlib import Path

from PIL import Image, ImageEnhance, ImageOps

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "images"
REGISTER = ROOT / "src" / "content" / "image-slots.ts"
MAX_WIDTH = 2400
WIDTHS = (480, 800, 1200, 1600)
QUALITY = 84


def read_slots() -> dict[str, dict[str, str]]:
    """Slot name -> {aspect, minWidth}, read from the TypeScript register."""
    text = REGISTER.read_text(encoding="utf-8")
    slots: dict[str, dict[str, str]] = {}
    for m in re.finditer(r'^\s{2}"?([a-z0-9-]+)"?: \{(.*?)\n?\s*\},?$', text, re.M | re.S):
        body = m.group(2)
        aspect = re.search(r'aspect: "([^"]+)"', body)
        min_width = re.search(r"minWidth: (\d+)", body)
        if aspect and min_width:
            slots[m.group(1)] = {"aspect": aspect.group(1), "minWidth": min_width.group(1)}
    return slots


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("slot")
    parser.add_argument("image", type=Path)
    parser.add_argument("--grade", action="store_true", help="apply the site's warm-neutral grade")
    args = parser.parse_args()

    slots = read_slots()
    if args.slot not in slots:
        print(f"Unknown slot {args.slot!r}. Slots: {', '.join(sorted(slots))}", file=sys.stderr)
        return 1

    im = ImageOps.exif_transpose(Image.open(args.image)).convert("RGB")
    if im.width > MAX_WIDTH:
        im = im.resize((MAX_WIDTH, round(im.height * MAX_WIDTH / im.width)), Image.LANCZOS)
    if args.grade:
        im = ImageEnhance.Color(im).enhance(0.92)
        r, g, b = im.split()
        r = r.point(lambda v: min(255, round(v * 1.02)))
        b = b.point(lambda v: round(v * 0.98))
        im = Image.merge("RGB", (r, g, b))

    slot = slots[args.slot]
    w, h = im.size
    if w < int(slot["minWidth"]):
        print(f"Note: {w} px wide; the slot wants at least {slot['minWidth']} px for a sharp result on large screens.")
    ratio = re.match(r"(\d+):(\d+)", slot["aspect"])
    if ratio:
        target = int(ratio.group(1)) / int(ratio.group(2))
        if abs((w / h) / target - 1) > 0.15:
            print(f"Note: the photograph is {w}:{h}; the slot is {slot['aspect']}. The page crops it to fit, centred unless a focal point is set.")

    for old in OUT.glob(f"{args.slot}*.webp"):
        if re.fullmatch(rf"{re.escape(args.slot)}(-\d{{3,}})?\.webp", old.name):
            old.unlink()
    im.save(OUT / f"{args.slot}.webp", "WEBP", quality=QUALITY, method=6)
    written = [f"{args.slot}.webp ({w}x{h})"]
    for target_w in WIDTHS:
        if target_w < w * 0.9:
            im.resize((target_w, round(h * target_w / w)), Image.LANCZOS).save(OUT / f"{args.slot}-{target_w}.webp", "WEBP", quality=QUALITY, method=6)
            written.append(f"{args.slot}-{target_w}.webp")
    print("Wrote public/images/" + ", ".join(written))
    print(f'Next: describe the photograph in src/content/image-slots.ts ("{args.slot}".alt, and provenance), then rebuild.')
    return 0


if __name__ == "__main__":
    sys.exit(main())
