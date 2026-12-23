"""Contact sheet for extracted Helldivers 2 UI textures.

Usage: python _sheet.py <out.png> <glob-or-dir> [more globs...]
Renders every matching PNG onto a dark checkerboard with its file name, so the
icon set can be judged by eye before anything is wired into the theme.
"""
import sys, os, glob
from PIL import Image, ImageDraw

OUT = sys.argv[1]
PATS = sys.argv[2:]
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "art", "raw")

files = []
for pat in PATS:
    files.extend(sorted(glob.glob(os.path.join(ROOT, pat), recursive=True)))
seen, uniq = set(), []
for f in files:
    if f.lower().endswith(".png") and f not in seen:
        seen.add(f)
        uniq.append(f)
files = uniq

CELL, PAD, LABEL = 96, 10, 18
COLS = 8
rows = (len(files) + COLS - 1) // COLS
W = COLS * (CELL + PAD) + PAD
H = rows * (CELL + PAD + LABEL) + PAD
sheet = Image.new("RGB", (W, H), (18, 19, 23))
d = ImageDraw.Draw(sheet)

# checkerboard so alpha is obvious
for y in range(0, H, 16):
    for x in range(0, W, 16):
        if (x // 16 + y // 16) % 2 == 0:
            d.rectangle([x, y, x + 15, y + 15], fill=(26, 27, 32))

for i, f in enumerate(files):
    col, row = i % COLS, i // COLS
    x = PAD + col * (CELL + PAD)
    y = PAD + row * (CELL + PAD + LABEL)
    try:
        im = Image.open(f).convert("RGBA")
    except Exception as exc:
        d.text((x, y), "ERR", fill=(255, 80, 80))
        continue
    im.thumbnail((CELL, CELL), Image.LANCZOS)
    # composite onto a mid grey so white icons show up
    bg = Image.new("RGBA", im.size, (40, 42, 50, 255))
    bg.alpha_composite(im)
    sheet.paste(bg.convert("RGB"), (x + (CELL - im.width) // 2, y + (CELL - im.height) // 2))
    name = os.path.basename(f)[:-4]
    if len(name) > 16:
        name = name[:15] + "…"
    d.text((x, y + CELL + 3), name, fill=(190, 192, 200))

sheet.save(OUT)
print(f"{len(files)} icons -> {OUT} ({W}x{H})")
