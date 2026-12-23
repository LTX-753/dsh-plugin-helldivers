"""Curate + normalise the extracted Helldivers 2 UI textures into theme icons.

Reads art/raw (filediver output), writes art/icons/*.png plus icons.json.

Two kinds are produced:
  mask  - pure white RGBA, so CSS can paint it in any colour (mask-image)
  colour- original colour kept, for emblems and DSS cards

Everything is cropped to its content box and resized to a target, because these
are shipped inside the client plugin as base64 data URIs.
"""
import json
import os
from PIL import Image, ImageChops

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW = os.path.join(BASE, "art", "raw")
OUT = os.path.join(BASE, "art", "icons")
os.makedirs(OUT, exist_ok=True)

# name: (source path relative to raw, kind, target longest side)
PICKS = {
    # --- factions -----------------------------------------------------------
    "faction-superearth": ("content/ui/shared/terminal/superearth_main_logo.png", "mask", 128),
    "faction-terminid":   ("content/ui/shared/faction/faction_logo_bug.png", "mask", 96),
    "faction-automaton":  ("content/ui/shared/faction/faction_logo_bot.png", "mask", 96),
    "faction-illuminate": ("content/ui/shared/faction/faction_logo_illuminate.png", "mask", 96),
    # --- HUD glyphs ---------------------------------------------------------
    "skull":   ("content/ui/shared/misc/skull_icon.png", "mask", 96),
    "star":    ("content/ui/shared/misc/star.png", "mask", 96),
    "mo":      ("content/ui/shared/assignment/major_order_icon.png", "mask", 96),
    "defend":  ("content/ui/shared/assignment/campaign_icon_defend.png", "mask", 96),
    "story":   ("content/ui/shared/assignment/campaign_icon_story.png", "mask", 96),
    "timer":   ("content/ui/shared/misc/mission_time_icon.png", "mask", 96),
    "warning": ("content/ui/shared/misc/hud_warning_triangle.png", "mask", 96),
    "refresh": ("content/ui/shared/misc/refresh_icon.png", "mask", 96),
    "close":   ("content/ui/shared/misc/cross_icon_large.png", "mask", 96),
    # --- title treatment for the current update -----------------------------
    "wings": ("content/ui/shared/helldivers_logo/helldivers_logo.png", "mask", 420),
    # --- colour art ---------------------------------------------------------
    "emblem":    ("content/ui/shared/misc/yellow_logo.png", "colour", 128),
    "medal":     ("content/ui/shared/wallet/icon_medal.png", "colour", 96),
    "dss-move":  ("content/ui/ship/menu/dss/icon_dss_move.png", "colour", 96),
    "dss-eagle": ("content/ui/ship/menu/dss/icon_dss_eagle_storm.png", "colour", 96),
    "dss-bomb":  ("content/ui/ship/menu/dss/icon_dss_planetary_bombardment.png", "colour", 96),
    "dss-lock":  ("content/ui/ship/menu/dss/icon_dss_defensive_lockdown.png", "colour", 96),
    "dss-ship":  ("content/ui/ship/menu/dss/dss_hologram_look.png", "colour", 128),
}


def load_mask(src):
    """Return an L-mode alpha mask for a UI texture.

    These textures are authored as white ink: some carry a real alpha channel,
    some are white-on-black plates, and some (the skull) are white ink on a dark
    grey plate with an opaque alpha. Treating brightness as the ink and the alpha
    channel as the outer bounds covers all three cases — using the alpha alone
    would fill the skull's eye sockets solid.
    """
    im = Image.open(src).convert("RGBA")
    lum = im.convert("L")
    a = im.getchannel("A")
    return ImageChops.multiply(lum, a) if a.getextrema()[0] < 250 else lum


def white_from(alpha, size):
    """Crop to content, keep aspect, resize so the longest side is `size`."""
    box = alpha.getbbox()
    if box:
        alpha = alpha.crop(box)
    w, h = alpha.size
    if max(w, h) > size:
        f = size / max(w, h)
        alpha = alpha.resize((max(1, round(w * f)), max(1, round(h * f))), Image.LANCZOS)
    out = Image.new("RGBA", alpha.size, (255, 255, 255, 0))
    out.putalpha(alpha)
    return out


def colour_from(src, size):
    im = Image.open(src).convert("RGBA")
    box = im.getchannel("A").getbbox()
    if box:
        im = im.crop(box)
    w, h = im.size
    if max(w, h) > size:
        f = size / max(w, h)
        im = im.resize((max(1, round(w * f)), max(1, round(h * f))), Image.LANCZOS)
    return im


manifest = {}
total = 0
for name, (rel, kind, size) in PICKS.items():
    src = os.path.join(RAW, rel)
    if not os.path.exists(src):
        print(f"  MISSING {name}: {rel}")
        continue
    if kind == "mask":
        alpha = load_mask(src)
        icon = white_from(alpha, size)
    else:
        icon = colour_from(src, size)
        # flat two-tone art: a palette keeps these tiny without visible loss
        icon = icon.quantize(colors=48, method=Image.FASTOCTREE)
    dst = os.path.join(OUT, name + ".png")
    icon.save(dst, optimize=True)
    n = os.path.getsize(dst)
    total += n
    manifest[name] = {"kind": kind, "w": icon.width, "h": icon.height, "bytes": n}
    print(f"  {name:20s} {kind:6s} {icon.width:4d}x{icon.height:<4d} {n:6d} B")

with open(os.path.join(OUT, "icons.json"), "w", encoding="utf-8") as f:
    json.dump(manifest, f, indent=2, ensure_ascii=False)

print(f"\n{len(manifest)} icons, {total/1024:.1f} KB total")
