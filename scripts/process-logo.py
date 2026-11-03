"""Clean the supplied Warsaw Windows & Preservation logo JPEG into web assets.

The design is NOT altered: we only remove JPEG noise from the white background,
convert the black artwork to a transparent-background PNG, trim the margins,
and derive a white-on-transparent variant. Geometry and proportions are preserved.
"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image

src = Path(sys.argv[1])
out = Path(sys.argv[2])
out.mkdir(parents=True, exist_ok=True)

im = Image.open(src).convert("L")
g = np.asarray(im).astype(np.float32)

# Alpha from darkness. Anything lighter than WHITE_CUT is treated as background
# (removes JPEG ringing); anything darker than BLACK_CUT is solid ink.
WHITE_CUT, BLACK_CUT = 215.0, 70.0
alpha = np.clip((WHITE_CUT - g) / (WHITE_CUT - BLACK_CUT), 0, 1)
alpha = (alpha * 255).astype(np.uint8)

# Trim to the artwork's bounding box with a small, even margin.
ys, xs = np.where(alpha > 8)
pad = 24
y0, y1 = max(ys.min() - pad, 0), min(ys.max() + pad, alpha.shape[0] - 1)
x0, x1 = max(xs.min() - pad, 0), min(xs.max() + pad, alpha.shape[1] - 1)
alpha = alpha[y0:y1 + 1, x0:x1 + 1]
h, w = alpha.shape
print(f"trimmed artwork: {w}x{h} (ratio {w/h:.3f})")

def build(rgb):
    arr = np.zeros((h, w, 4), dtype=np.uint8)
    arr[..., 0], arr[..., 1], arr[..., 2] = rgb
    arr[..., 3] = alpha
    return Image.fromarray(arr, "RGBA")

black = build((17, 17, 17))      # near-black ink (#111111) renders cleaner than pure #000
white = build((255, 255, 255))

black.save(out / "warsaw-logo-black.png", optimize=True)
white.save(out / "warsaw-logo-white.png", optimize=True)

# Header-sized derivatives (2x for retina). Header renders at ~220px wide on desktop.
for name, img in (("black", black), ("white", white)):
    for width in (480, 960):
        r = img.resize((width, round(h * width / w)), Image.LANCZOS)
        r.save(out / f"warsaw-logo-{name}-{width}.png", optimize=True)
        r.save(out / f"warsaw-logo-{name}-{width}.webp", quality=92, method=6)

# Open Graph / social card: logo centred on warm off-white, 1200x630.
og = Image.new("RGB", (1200, 630), (247, 245, 241))
scale = 880 / w
lg = black.resize((880, round(h * scale)), Image.LANCZOS)
og.paste(lg, ((1200 - 880) // 2, (630 - lg.height) // 2), lg)
og.save(out / "og-default.png", optimize=True)

# Favicon candidates (for client approval). Coordinates are in trimmed-image space.
# Candidate A: the Royal Castle clock tower on the right of the skyline.
# Candidate B: the "W" of the WARSAW wordmark.
# Favicon crops were produced interactively from this alpha mask; see docs/DESIGN_SYSTEM.md §5.
print("done")
