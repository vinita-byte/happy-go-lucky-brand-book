"""Builds the Happy Go Lucky logo system + favicons as outlined SVGs.

Type: Bricolage Grotesque (OFL), instanced at ExtraBold 800 / width 75 / opsz 96,
converted to paths so the files never depend on an installed font.

Usage: python3 scripts/build-logo.py path/to/BricolageGrotesque[opsz,wdth,wght].ttf
Writes into public/brand/.
"""
import math
import sys
from pathlib import Path

from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

INK, GREEN, YELLOW, CLOUD, WHITE = "#302F34", "#00BF63", "#F8E656", "#F5F5F5", "#FFFFFF"

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "brand"

font = instantiateVariableFont(TTFont(sys.argv[1]), {"wght": 800, "wdth": 75, "opsz": 96})
glyphs = font.getGlyphSet()
cmap = font.getBestCmap()
UPM = font["head"].unitsPerEm
CAP = font["OS/2"].sCapHeight or 700
TRACK = -0.02 * UPM  # tight, but letters never touch


def kern_pairs():
    """Flatten GPOS pair kerning (format 1 + 2) into a dict."""
    pairs = {}
    if "GPOS" not in font:
        return pairs
    gpos = font["GPOS"].table
    for lookup in gpos.LookupList.Lookup:
        subs = lookup.SubTable
        if lookup.LookupType == 9:
            subs = [s.ExtSubTable for s in subs]
        for st in subs:
            if getattr(st, "LookupType", 2) != 2 and lookup.LookupType != 9:
                continue
            if not hasattr(st, "Format"):
                continue
            cov = st.Coverage.glyphs
            if st.Format == 1:
                for i, first in enumerate(cov):
                    for pvr in st.PairSet[i].PairValueRecord:
                        v = getattr(pvr.Value1, "XAdvance", 0) if pvr.Value1 else 0
                        if v:
                            pairs.setdefault((first, pvr.SecondGlyph), v)
            elif st.Format == 2:
                c1, c2 = st.ClassDef1.classDefs, st.ClassDef2.classDefs
                seconds = {}
                for g, c in c2.items():
                    seconds.setdefault(c, []).append(g)
                for first in cov:
                    rec = st.Class1Record[c1.get(first, 0)]
                    for c2i, r2 in enumerate(rec.Class2Record):
                        v = getattr(r2.Value1, "XAdvance", 0) if r2.Value1 else 0
                        if v:
                            for second in seconds.get(c2i, []):
                                pairs.setdefault((first, second), v)
    return pairs


KERN = kern_pairs()


def text_paths(text, x, baseline, scale):
    """Return (svg path d, bounds, advance) for text at a given em scale."""
    names = [cmap[ord(ch)] for ch in text]
    d_parts, cursor = [], 0.0
    bp = BoundsPen(glyphs)
    for i, name in enumerate(names):
        g = glyphs[name]
        t = (scale, 0, 0, -scale, x + cursor * scale, baseline)
        sp = SVGPathPen(glyphs, ntos=lambda v: f"{v:.1f}".rstrip("0").rstrip("."))
        g.draw(TransformPen(sp, t))
        d_parts.append(sp.getCommands())
        g.draw(TransformPen(bp, t))
        cursor += g.width + TRACK
        if i + 1 < len(names):
            cursor += KERN.get((name, names[i + 1]), 0)
    return " ".join(d_parts), bp.bounds, (cursor - TRACK) * scale


def heart(cx, cy, r, angle):
    """One clover leaf: a heart whose point sits on the clover centre."""
    pts = [
        (0, 0), (-0.58, -0.32), (-0.68, -0.78), (-0.40, -0.98),
        (-0.20, -1.11), (0, -1.0), (0, -0.84),
        (0, -1.0), (0.20, -1.11), (0.40, -0.98),
        (0.68, -0.78), (0.58, -0.32), (0, 0),
    ]
    a = math.radians(angle)
    ca, sa = math.cos(a), math.sin(a)
    # slimmer leaves, nudged off-centre so each heart keeps its own silhouette
    pts = [(px * 0.8, py * 0.94 - 0.1) for px, py in pts]
    p = [(cx + r * (px * ca - py * sa), cy + r * (px * sa + py * ca)) for px, py in pts]
    f = lambda q: f"{q[0]:.2f},{q[1]:.2f}"
    return (
        f"M{f(p[0])}C{f(p[1])} {f(p[2])} {f(p[3])}C{f(p[4])} {f(p[5])} {f(p[6])}"
        f"C{f(p[7])} {f(p[8])} {f(p[9])}C{f(p[10])} {f(p[11])} {f(p[12])}Z"
    )


def clover(cx, cy, r, color, stem=True):
    leaves = "".join(heart(cx, cy, r, a) for a in (45, 135, 225, 315))
    out = f'<path fill="{color}" d="{leaves}"/>'
    if stem:
        s = r * 0.16
        out += (
            f'<path fill="none" stroke="{color}" stroke-width="{s:.2f}" stroke-linecap="round" '
            f'd="M{cx:.2f},{cy:.2f}q{r*0.25:.2f},{r*0.55:.2f} {r*0.05:.2f},{r*1.05:.2f}"/>'
        )
    return out


def svg(w, h, body, title, pad=0):
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{-pad} {-pad} {w + 2*pad:.1f} {h + 2*pad:.1f}" '
        f'role="img" aria-label="{title}"><title>{title}</title>{body}</svg>\n'
    )


def write(rel, content):
    p = OUT / rel
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(content)
    print("wrote", p.relative_to(ROOT))


# ---------- Horizontal lockup: [clover] Happy Go Lucky ----------
def horizontal(text_c, go_c, mark_c):
    size = 100  # em in px -> cap height ~ CAP/UPM*100
    sc = size / UPM
    cap = CAP * sc
    r = cap * 0.62
    mark_w = r * 2.05
    gap = cap * 0.28
    x0 = mark_w + gap
    words = [("Happy", text_c), ("Go", go_c), ("Lucky", text_c)]
    space = glyphs[cmap[32]].width * sc * 0.72
    body, x = clover(r * 1.0, cap * 0.5, r, mark_c), x0
    ymin, ymax = 0, cap
    for word, col in words:
        d, b, adv = text_paths(word, x, cap, sc)
        body += f'<path fill="{col}" d="{d}"/>'
        ymin, ymax = min(ymin, b[1]), max(ymax, b[3])
        x = x + adv + space
    width = x - space
    shift = -ymin
    return width, ymax - ymin, f'<g transform="translate(0 {shift:.2f})">{body}</g>'


# ---------- Stacked lockup ----------
def stacked(text_c, go_c, mark_c):
    size = 100
    sc = size / UPM
    cap = CAP * sc
    lead = cap * 1.32
    d1, b1, a1 = text_paths("Happy", 0, cap, sc)
    d2, b2, a2 = text_paths("Go", 0, cap + lead, sc)
    d3, b3, a3 = text_paths("Lucky", a2 + glyphs[cmap[32]].width * sc * 0.72, cap + lead, sc)
    r = cap * 0.48
    mcx = a1 + r * 1.25
    body = (
        f'<path fill="{text_c}" d="{d1}"/><path fill="{go_c}" d="{d2}"/><path fill="{text_c}" d="{d3}"/>'
        + clover(mcx, cap * 0.42, r, mark_c)
    )
    xmax = max(b3[2], mcx + r * 1.15)
    ymax = max(b1[3], b3[3])
    return xmax, ymax, body


# ---------- Write logo files ----------
variants = {
    "primary": (INK, GREEN, GREEN),
    "reverse": (CLOUD, GREEN, GREEN),     # on Soft Black
    "on-green": (INK, WHITE, WHITE),      # on Lucky Green
    "on-yellow": (INK, GREEN, INK),       # on Lucky Yellow
    "mono-ink": (INK, INK, INK),          # stamps, single-colour print
}
for name, cols in variants.items():
    w, h, body = horizontal(*cols)
    write(f"logo/hgl-logo-horizontal-{name}.svg", svg(w, h, body, "Happy Go Lucky", pad=4))
    w, h, body = stacked(*cols)
    write(f"logo/hgl-logo-stacked-{name}.svg", svg(w, h, body, "Happy Go Lucky", pad=4))

# Mark alone
write("logo/hgl-mark-green.svg", svg(100, 100, clover(50, 47, 40, GREEN), "Happy Go Lucky clover"))
write("logo/hgl-mark-ink.svg", svg(100, 100, clover(50, 47, 40, INK), "Happy Go Lucky clover"))

# ---------- Favicons (64 x 64, built to survive 16 px) ----------
def tile(bg, inner, radius=14):
    return f'<rect width="64" height="64" rx="{radius}" fill="{bg}"/>' + inner


def monogram(text, colors, size, baseline, x=None):
    sc = size / UPM
    d_all, cursor_x, parts = "", 0, []
    total = text_paths(text, 0, 0, sc)[2]
    x = (64 - total) / 2 if x is None else x
    for ch, col in zip(text, colors):
        d, _, adv = text_paths(ch, x, baseline, sc)
        parts.append(f'<path fill="{col}" d="{d}"/>')
        x += adv + TRACK * sc
    return "".join(parts)


favicons = {
    # A: the clover, alone. Most legible at 16 px. Recommended.
    "a-clover-yellow": tile(YELLOW, clover(32, 29, 21, GREEN, stem=False)
                            + f'<path fill="none" stroke="{GREEN}" stroke-width="3.6" stroke-linecap="round" d="M32,29q5.2,11.5 1,22"/>'),
    # B: the clover, reversed for dark browser tabs.
    "b-clover-ink": tile(INK, clover(32, 29, 21, YELLOW, stem=False)
                         + f'<path fill="none" stroke="{YELLOW}" stroke-width="3.6" stroke-linecap="round" d="M32,29q5.2,11.5 1,22"/>'),
    # C: the G from "Go", the middle of the name and the green word.
    "c-g-green": tile(GREEN, monogram("G", [WHITE], 72, 58)),
    # D: hgl monogram, closest to the old top-bar mini logo.
    "d-hgl-yellow": tile(YELLOW, monogram("hgl", [INK, GREEN, INK], 46, 46)),
}
for name, body in favicons.items():
    write(f"favicon/favicon-{name}.svg", svg(64, 64, body, "Happy Go Lucky"))
