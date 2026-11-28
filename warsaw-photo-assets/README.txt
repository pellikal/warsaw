Warsaw photography assets — representative AI-generated images.
Extract this folder to the repository root (as warsaw-photo-assets/). Run from the repository root:

python3 scripts/add-slot-photo.py home-approach warsaw-photo-assets/home-approach.webp --grade
python3 scripts/add-slot-photo.py home-craft-dutchman warsaw-photo-assets/home-craft-dutchman.webp --grade
python3 scripts/add-slot-photo.py historic-replicas-hero-2 warsaw-photo-assets/historic-replicas-hero-2.webp --grade
python3 scripts/add-slot-photo.py historic-replicas-lpc warsaw-photo-assets/historic-replicas-lpc.webp --grade
python3 scripts/add-slot-photo.py restoration-hero-2 warsaw-photo-assets/restoration-hero-2.webp --grade
python3 scripts/add-slot-photo.py restoration-choice warsaw-photo-assets/restoration-choice.webp --grade
python3 scripts/add-slot-photo.py our-approach-hero-historic warsaw-photo-assets/our-approach-hero-historic.webp --grade

Set provenance: "representative" in src/content/image-slots.ts for every slot and update alt text as follows:

home-approach: Six-over-six wood double-hung window with a dark green frame in a brick wall and carved stone surround.
home-craft-dutchman: New timber patch fitted into the bottom rail of a weathered painted wood sash.
historic-replicas-hero-2: Six-over-six wood double-hung window in a carved brownstone surround.
historic-replicas-lpc: Brass sash latch and varnished wooden meeting rails.
restoration-hero-2: Weathered wooden sash on a workbench with a fitted timber patch and hand tools.
restoration-choice: Representative cutaway of wooden sash rail profiles and glazing.
our-approach-hero-historic: Traditional wood sash windows along a brownstone facade with ivy.

Notes: These images are generated, not actual Warsaw work or manufacturer photos. Keep the footer disclosure. The cutaway is conceptual and must be checked by a window specialist before public use. Several files are below the requested minimum widths; no upscaling was done. The Our Approach image is an earlier alternate composition, not a straight-on three-window elevation. Run build and browser checks; no repository files have been changed.
