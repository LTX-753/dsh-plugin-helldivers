"""Contact sheet for the final icon set in art/icons."""
import glob
import os
from PIL import Image, ImageDraw

files = sorted(glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), "art", "icons", "*.png")))
CELL, PAD, LABEL, COLS = 110, 10, 18, 7
rows = (len(files) + COLS - 1) // COLS
W = COLS * (CELL + PAD) + PAD
H = rows * (CELL + PAD + LABEL) + PAD
sheet = Image.new("RGB", (W, H), (20, 21, 25))
d = ImageDraw.Draw(sheet)
for y in range(0, H, 14):
    for x in range(0, W, 14):
        if (x // 14 + y // 14) % 2 == 0:
            d.rectangle([x, y, x + 13, y + 13], fill=(25, 26, 31))
for i, f in enumerate(files):
    col, row = i % COLS, i // COLS
    x = PAD + col * (CELL + PAD)
    y = PAD + row * (CELL + PAD + LABEL)
    im = Image.open(f).convert("RGBA")
    im.thumbnail((CELL, CELL), Image.LANCZOS)
    bg = Image.new("RGBA", im.size, (38, 40, 48, 255))
    bg.alpha_composite(im)
    sheet.paste(bg.convert("RGB"), (x + (CELL - im.width) // 2, y + (CELL - im.height) // 2))
    d.text((x, y + CELL + 4), os.path.basename(f)[:-4], fill=(200, 200, 210))
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "art", "sheet-icons.png")
sheet.save(out)
print(len(files), "icons ->", out, sheet.size)
