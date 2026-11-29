"""Builds the downloadable Happy Go Lucky brand kit.

Renders every logo and favicon SVG in public/brand/ to PNG, makes favicon.ico,
packs the brand fonts with their licences, and writes three zips into
public/downloads/:

  hgl-brand-kit.zip   everything below in one file
  hgl-logo-kit.zip    logos + favicons (SVG, PNG, ICO)
  hgl-fonts.zip       Bricolage Grotesque + Poppins (SIL OFL 1.1)

Usage:
  python scripts/build-kit.py FONT_DIR
FONT_DIR holds: bricolage.ttf (the variable font), Poppins-{Regular,Medium,SemiBold,Bold}.ttf,
Bricolage-OFL.txt, Poppins-OFL.txt.
Needs: fonttools, brotli, pillow, resvg-py.
"""
import io
import sys
import zipfile
from pathlib import Path

import resvg_py
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
BRAND = ROOT / "public" / "brand"
DL = ROOT / "public" / "downloads"
FONTS = Path(sys.argv[1])


def render(svg_path, width=None, height=None):
    data = resvg_py.svg_to_bytes(svg_path=str(svg_path), width=width, height=height)
    return bytes(data)


def save(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(data)
    print("wrote", path.relative_to(ROOT), len(data))


# ---------- PNG logos (transparent) ----------
logo_pngs = {}
for svg in sorted((BRAND / "logo").glob("*.svg")):
    w = 2400 if "horizontal" in svg.name else 1600 if "stacked" in svg.name else None
    h = 1024 if "mark" in svg.name else None
    png = render(svg, width=w, height=h)
    out = BRAND / "logo" / "png" / svg.with_suffix(".png").name
    save(out, png)
    logo_pngs[out.name] = png

# ---------- Favicon PNG sets + .ico ----------
FAV_SIZES = [16, 32, 48, 180, 192, 512]
fav_files = {}
for svg in sorted((BRAND / "favicon").glob("favicon-*.svg")):
    stem = svg.stem  # favicon-a-clover-yellow
    for s in FAV_SIZES:
        png = render(svg, width=s, height=s)
        fav_files[f"{stem}/{stem}-{s}.png"] = png
    big = Image.open(io.BytesIO(fav_files[f"{stem}/{stem}-512.png"])).convert("RGBA")
    ico = io.BytesIO()
    big.save(ico, format="ICO", sizes=[(16, 16), (32, 32), (48, 48)])
    fav_files[f"{stem}/{stem}.ico"] = ico.getvalue()
    fav_files[f"{stem}/{stem}.svg"] = svg.read_bytes()

# The live favicon (option A) also ships as /favicon.ico for old browsers
save(ROOT / "public" / "favicon.ico", fav_files["favicon-a-clover-yellow/favicon-a-clover-yellow.ico"])

# ---------- Fonts ----------
font_files = {}
var = (FONTS / "bricolage.ttf").read_bytes()
font_files["Bricolage Grotesque/BricolageGrotesque-Variable.ttf"] = var

# Static instance of the exact logo cut (ExtraBold 800, width 75, optical size 96),
# for tools that cannot set variable axes (Canva, Word, Keynote).
inst = instantiateVariableFont(TTFont(FONTS / "bricolage.ttf"), {"wght": 800, "wdth": 75, "opsz": 96})
fam, sub = "Bricolage Grotesque Condensed ExtraBold", "Regular"
names = inst["name"]
for rec in list(names.names):
    if rec.nameID in (1, 2, 3, 4, 6, 16, 17, 21, 22, 25):
        names.removeNames(nameID=rec.nameID)
for pid, eid, lid in ((3, 1, 0x409), (1, 0, 0)):
    names.setName(fam, 1, pid, eid, lid)
    names.setName(sub, 2, pid, eid, lid)
    names.setName(f"{fam};HGL", 3, pid, eid, lid)
    names.setName(fam, 4, pid, eid, lid)
    names.setName("BricolageGrotesqueCondensed-ExtraBold", 6, pid, eid, lid)
    names.setName("Bricolage Grotesque Condensed", 16, pid, eid, lid)
    names.setName("ExtraBold", 17, pid, eid, lid)
inst["OS/2"].usWeightClass = 800
inst["OS/2"].usWidthClass = 3
for t in ("STAT",):
    if t in inst:
        del inst[t]
buf = io.BytesIO()
inst.save(buf)
static_ttf = buf.getvalue()
font_files["Bricolage Grotesque/BricolageGrotesqueCondensed-ExtraBold.ttf"] = static_ttf
inst.flavor = "woff2"
buf = io.BytesIO()
inst.save(buf)
font_files["Bricolage Grotesque/BricolageGrotesqueCondensed-ExtraBold.woff2"] = buf.getvalue()
font_files["Bricolage Grotesque/OFL.txt"] = (FONTS / "Bricolage-OFL.txt").read_bytes()

for wt in ("Regular", "Medium", "SemiBold", "Bold"):
    font_files[f"Poppins/Poppins-{wt}.ttf"] = (FONTS / f"Poppins-{wt}.ttf").read_bytes()
font_files["Poppins/OFL.txt"] = (FONTS / "Poppins-OFL.txt").read_bytes()

# Single-file downloads of the display font, served next to the zips
save(DL / "BricolageGrotesqueCondensed-ExtraBold.ttf", static_ttf)
save(DL / "BricolageGrotesque-Variable.ttf", var)

FONT_README = """HAPPY GO LUCKY BRAND FONTS

Display and logo: Bricolage Grotesque
  BricolageGrotesqueCondensed-ExtraBold.ttf
    The exact cut used in the logo and in headlines (weight 800, width 75).
    Install this one if you design in Canva, Word, Keynote or PowerPoint.
  BricolageGrotesque-Variable.ttf
    The full family. In Figma, Illustrator or InDesign pick ExtraBold,
    then set Width to 75 and Optical size to 96.

Body and support text: Poppins
  Regular 400 for body, Medium 500 for support text on gradients,
  SemiBold 600 and Bold 700 for buttons and labels.

Both families are free under the SIL Open Font License 1.1 (OFL.txt in each folder).
You may use them for print, web, social and packaging, and share them with
printers and agencies. Do not sell the font files on their own.

How to install
  Mac: double click each .ttf, then Install Font.
  Windows: right click each .ttf, then Install for all users.
  Canva Pro: Brand Kit, Brand fonts, Upload a font.
"""
font_files["README.txt"] = FONT_README.encode()

LOGO_README = """HAPPY GO LUCKY LOGO KIT

logo/svg     Vector files. Use these for print, packaging, signage and the web.
logo/png     Transparent PNGs. Use these for slides, docs and social posts.

Lockups
  horizontal  Default. Website header, email, invoices, wide banners.
  stacked     Square spaces. Social avatars, stickers, gift tags, packaging.
  mark        The clover on its own. Only once the name is already on screen.

Colour versions
  primary     On white, Cloud Grey or Lucky Yellow.
  reverse     On Soft Black.
  on-green    On Lucky Green.
  on-yellow   On Lucky Yellow when green would clash with the photo.
  mono-ink    One colour print, rubber stamps, tape.

Minimum size
  Horizontal 24 px tall on screen, 6 mm tall in print.
  Stacked 64 px tall on screen, 18 mm tall in print.
  Clover mark 16 px on screen. Below that, use a favicon.

favicons     Four options, each as SVG, ICO and PNG at 16, 32, 48, 180, 192 and 512 px.
  A clover on yellow is the one live on the brand book site.
  180 px is the Apple touch icon. 192 and 512 px are for Android and web app manifests.

Colours
  Lucky Green  #00BF63
  Lucky Yellow #F8E656
  Soft Black   #302F34
  Cloud Grey   #F5F5F5
"""


def logo_entries(prefix):
    out = {}
    for svg in sorted((BRAND / "logo").glob("*.svg")):
        out[f"{prefix}logo/svg/{svg.name}"] = svg.read_bytes()
    for name, png in logo_pngs.items():
        out[f"{prefix}logo/png/{name}"] = png
    for name, data in fav_files.items():
        out[f"{prefix}favicons/{name}"] = data
    return out


def write_zip(name, entries):
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED) as z:
        for path, data in entries.items():
            z.writestr(path, data)
    save(DL / name, buf.getvalue())


logo_kit = {"Happy Go Lucky Logo Kit/README.txt": LOGO_README.encode(), **logo_entries("Happy Go Lucky Logo Kit/")}
fonts_kit = {f"Happy Go Lucky Fonts/{k}": v for k, v in font_files.items()}
full = {"Happy Go Lucky Brand Kit/README.txt": LOGO_README.encode(), **logo_entries("Happy Go Lucky Brand Kit/")}
full.update({f"Happy Go Lucky Brand Kit/fonts/{k}": v for k, v in font_files.items()})

for f in ("DESIGN.md", "tokens.css", "tailwind-theme.css", "design-tokens.json"):
    src = ROOT / "public" / f
    if src.exists():  # run scripts/build-tokens.py first
        full[f"Happy Go Lucky Brand Kit/design system/{f}"] = src.read_bytes()

write_zip("hgl-logo-kit.zip", logo_kit)
write_zip("hgl-fonts.zip", fonts_kit)
write_zip("hgl-brand-kit.zip", full)
