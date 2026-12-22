#!/usr/bin/env python3
"""Draws the three cutaway cubes (Story, Space, System) and the "All three" cluster, and writes them
into app/components/v2/cubeMarkup.ts as SVG markup for the <Cube> component.

Run from the repo root:  python3 scripts/build-cubes.py

One isometric grid, one cut, three objects. Change the geometry here and run it again; do not edit
cubeMarkup.ts by hand. Each cube is drawn for the sizes it is used at (SIZES below), because the
hand-sketched entrance lines are weighted for the size they appear at.
"""
import json, math, itertools, pathlib

# ---------- the cube: one isometric grid, one cut, three objects ----------
S, CX, CY, C, L = 60, 80, 114, .22, 64          # edge, origin, cut depth, lid lift
def P(x, y, z): return (CX + (x - y) * S * .866, CY + (x + y) * S * .5 - z * S)
def pl(*v): return " ".join("%.1f,%.1f" % P(*p) for p in v)
def d(v, close=False): return "M" + " L".join("%.1f %.1f" % P(*p) for p in v) + (" Z" if close else "")
def lerp(a, b, t): return tuple(a[i] + (b[i] - a[i]) * t for i in range(3))
uid = itertools.count(1)

def obj_story():
    # an open book standing up and facing the viewer (Roger's red sketch, Dec 20): two pages that rise from the gutter,
    # drawn straight on in screen units so it reads as the plain open-book sign
    cx, gy, H, W, r = 80.0, 142.0, 37.0, 34.0, 10.5          # gutter foot, page height, page width, how far the outer edge sits above the gutter
    def top(side, t, drop=0.0):                               # the page's top edge, t=0 at the gutter, 1 at the outer edge
        return (cx + side * W * t, gy - H - r * (1 - (1 - t) ** 2.4) - 2.6 * math.sin(math.pi * min(1, t * 1.15)) * (1 - t * .55) + drop)
    run = lambda side, drop, a=0.0, b=1.0, n=12: [top(side, a + (b - a) * i / n, drop) for i in range(n + 1)]
    raw = lambda v, close=False: "M" + " L".join("%.1f %.1f" % q for q in v) + (" Z" if close else "")
    out = []
    cov = [(x - 2.4 if x < cx else x + 2.4, y + 1.2) for x, y in reversed(run(-1, H + 2.6))] + [(x + 2.4, y + 1.2) for x, y in run(1, H + 2.6)[1:]]
    out.append('<path class="o cov" pathLength="1" d="%s"/>' % raw([(cov[0][0], cov[0][1] - H * .55)] + cov + [(cov[-1][0], cov[-1][1] - H * .55)]))
    for side in (-1, 1):
        out.append('<path class="o pg" pathLength="1" d="%s"/>' % raw(run(side, 0) + list(reversed(run(side, H))), True))
        for k in range(5):
            out.append('<path class="o fine" pathLength="1" d="%s"/>' % raw(run(side, H * (.2 + .15 * k), .2, .84, 8)))
    return "".join(out)

def obj_space():
    xw, t = .5, .1; xf = xw + t
    y0, y1, zt, yc, hw, zs = .28, .94, C + .48, .61, .15, C + .23
    def opening(x):
        arc = [(x, yc + hw * math.cos(math.radians(a)), zs + hw * math.sin(math.radians(a))) for a in range(180, -1, -15)]
        return [(x, yc - hw, C)] + arc + [(x, yc + hw, C)]
    front = [(xf, y0, C)] + opening(xf) + [(xf, y1, C), (xf, y1, zt), (xf, y0, zt)]
    cid = "cl%d" % next(uid)
    return ('<clipPath id="%s"><path d="%s"/></clipPath>' % (cid, d(opening(xf), True))
        + '<path class="o" pathLength="1" d="%s"/>' % d([(xf, yc - hw, C), (.98, yc - hw, C)])
        + '<path class="o" pathLength="1" d="%s"/>' % d([(xf, yc + hw, C), (.98, yc + hw, C)])
        + '<path class="o solid" pathLength="1" d="%s"/>' % d([(xw, y1, C), (xf, y1, C), (xf, y1, zt), (xw, y1, zt)], True)
        + '<path class="o solid" pathLength="1" d="%s"/>' % d([(xw, y0, zt), (xf, y0, zt), (xf, y1, zt), (xw, y1, zt)], True)
        + '<path class="o solid" pathLength="1" d="%s"/>' % d(front, True)
        + '<g clip-path="url(#%s)"><path class="o fine2" pathLength="1" d="%s"/></g>' % (cid, d(opening(xw))))

def obj_system():
    z0, z1 = C + .1, C + .4
    A, B, Cc, D, E, F = (.3, .92, z0), (.9, .92, z0), (.9, .92, z1), (.9, .42, z1), (.42, .42, z1), (.9, .42, z0)
    node = lambda p, cls: '<circle class="n %s" cx="%.1f" cy="%.1f" r="4"/>' % ((cls,) + P(*p))
    return ('<path class="o" pathLength="1" d="%s"/>' % d([A, B, Cc, D, E])
        + '<path class="o" pathLength="1" d="%s"/>' % d([B, F, D])
        + node(A, "ring") + node(E, "ring") + node(B, "dot") + node(D, "dot"))

OBJ = {"story": obj_story, "space": obj_space, "system": obj_system}
SKETCH = [((0,0,1),(1,0,1)), ((1,0,1),(1,1,1)), ((1,1,1),(0,1,1)), ((0,1,1),(0,0,1)),      # the top, as a hand would start it
          ((0,1,1),(0,1,0)), ((1,1,1),(1,1,0)), ((1,0,1),(1,0,0)), ((0,1,0),(1,1,0)), ((1,1,0),(1,0,0))]
def sketch(px, k):
    """Tapered construction lines: each edge overshoots its corners, swells in the middle, and sits a hair off true."""
    wd = 2.1 * 160 / px / k
    out, j = [], 0
    for i, (a, b) in enumerate(SKETCH):
        for rep in range(2 if i in (0, 5, 7) else 1):
            (x0, y0), (x1, y1) = P(*a), P(*b)
            ln, ang = math.hypot(x1 - x0, y1 - y0), math.degrees(math.atan2(y1 - y0, x1 - x0))
            r = ((i * 7 + rep * 5) * 37 % 11) / 10 - .5            # steady, not random: the page builds the same every time
            o0, o1 = 5 + ((i * 3 + rep) % 4) * 1.6, 6 + ((i * 5 + rep * 2) % 5) * 1.5
            off = r * 1.5 + rep * 1.3
            out.append('<g transform="translate(%.1f %.1f) rotate(%.2f)"><path class="sk" style="--j:%d" d="M%.1f %.2f Q%.1f %.2f %.1f %.2f Q%.1f %.2f %.1f %.2f Z"/></g>'
                % (x0, y0, ang + r * 1.6, j, -o0, off, ln * .38, off - wd * (.9 if rep == 0 else .6), ln + o1, off,
                   ln * .38, off + wd * (.9 if rep == 0 else .6) * .35, -o0, off))
            j += 1
    return '<g class="skg">' + "".join(out) + '</g>'

def cube_g(kind, px=160, k=1):
    face = lambda cls, *v: '<polygon class="f %s" pathLength="1" points="%s"/>' % (cls, pl(*v))
    edge = lambda a, b: '<path class="e" pathLength="1" d="%s"/>' % d([a, b])
    body = (face("top", (0,0,1),(1,0,1),(1,C,1),(C,C,1),(C,1,1),(0,1,1))
        + face("rgt", (1,0,0),(1,1,0),(1,1,C),(1,C,C),(1,C,1),(1,0,1))
        + face("lft", (0,1,0),(1,1,0),(1,1,C),(C,1,C),(C,1,1),(0,1,1)))
    notch = (face("in fl", (C,C,C),(1,C,C),(1,1,C),(C,1,C))
        + face("in", (C,C,C),(C,1,C),(C,1,1),(C,C,1)) + face("in", (C,C,C),(1,C,C),(1,C,1),(C,C,1)))
    g1, g2 = P(1, C, 1), P(C, 1, 1)
    guides = "".join('<line class="gd" x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f"/>' % (g[0], g[1], g[0], g[1] - (L - (1 - C) * S) ) for g in (g1, g2))
    # the block sits home at rest: its faces close the cube, its three seams are faint, its three true edges stay full weight
    lid = ('<g class="lid">' + face("top", (C,C,1),(1,C,1),(1,1,1),(C,1,1))
        + face("rgt", (1,C,C),(1,1,C),(1,1,1),(1,C,1)) + face("lft", (C,1,C),(1,1,C),(1,1,1),(C,1,1))
        + edge((1,1,1),(1,C,1)) + edge((1,1,1),(C,1,1)) + edge((1,1,1),(1,1,C)) + '</g>')
    return body + notch + '<g class="obj">' + OBJ[kind]() + '</g>' + guides + lid + sketch(px, k)

def cube(kind, px, extra=""):
    sm = " sm" if px < 100 else ""
    if kind == "trio":
        inner = ('<g transform="translate(36 -2) scale(.55)">%s</g><g transform="translate(0 80) scale(.55)">%s</g><g transform="translate(72 80) scale(.55)">%s</g>'
                 % (cube_g("story", px, .55), cube_g("space", px, .55), cube_g("system", px, .55)))
        return '<svg class="cube trio sm %s" style="--px:%d;width:%dpx" viewBox="0 0 160 180" aria-hidden="true">%s</svg>' % (extra, px, px, inner)
    return '<svg class="cube %s%s %s" style="--px:%d;width:%dpx" viewBox="0 0 160 180" aria-hidden="true">%s</svg>' % (kind, sm, extra, px, px, cube_g(kind, px))


# kind -> the pixel widths it is used at on the site
SIZES = {"story": (230, 132, 48), "space": (230, 132, 48), "system": (230, 132, 48), "trio": (132,)}   # 48: the small marks in Selected work

def inner(kind, px):
    if kind == "trio":
        return ('<g transform="translate(36 -2) scale(.55)">%s</g><g transform="translate(0 80) scale(.55)">%s</g><g transform="translate(72 80) scale(.55)">%s</g>'
                % (cube_g("story", px, .55), cube_g("space", px, .55), cube_g("system", px, .55)))
    return cube_g(kind, px)

def stack(cells):
    """Small plain cubes on the cube's own grid, drawn back to front: (i, j, k) = across, deep, up."""
    u = 26.0; hx, hy = u * .866, u * .5
    pts = lambda cx, cy: [(cx, cy - u), (cx + hx, cy - hy), (cx + hx, cy + hy), (cx, cy + u), (cx - hx, cy + hy), (cx - hx, cy - hy)]
    cells = sorted(cells, key=lambda c: (c[2], c[0] + c[1]))
    pos = [((i - j) * hx, (i + j) * hy - k * u) for i, j, k in cells]
    x0, x1 = min(x for x, y in pos) - hx - 2, max(x for x, y in pos) + hx + 2
    y0, y1 = min(y for x, y in pos) - u - 2, max(y for x, y in pos) + u + 2
    out = []
    for n, (cx, cy) in enumerate(pos):
        h = pts(cx, cy)
        out.append('<g style="--j:%d"><polygon points="%s"/><path d="M%.1f %.1f L%.1f %.1f M%.1f %.1f L%.1f %.1f M%.1f %.1f L%.1f %.1f"/></g>'
                   % (n, " ".join("%.1f,%.1f" % q for q in h), cx, cy, h[3][0], h[3][1], cx, cy, h[1][0], h[1][1], cx, cy, h[5][0], h[5][1]))
    return {"viewBox": "%.1f %.1f %.1f %.1f" % (x0, y0, x1 - x0, y1 - y0), "width": round((x1 - x0) * .42), "html": "".join(out)}

STACKS = {"one": [(0, 0, 0)], "two": [(0, 1, 0), (1, 0, 0)],
          "many": [(0, 2, 0), (1, 1, 0), (2, 0, 0), (.5, 1.5, 1), (1.5, .5, 1), (1, 1, 2)]}

cubes = {"%s-%d" % (k, px): inner(k, px) for k, sizes in SIZES.items() for px in sizes}
stacks = {k: stack(v) for k, v in STACKS.items()}
out = pathlib.Path(__file__).resolve().parent.parent / "app/components/v2/cubeMarkup.ts"
out.write_text(
    "// GENERATED by scripts/build-cubes.py. Do not edit by hand; change the script and run it again.\n"
    "export const CUBE_MARKUP: Record<string, string> = " + json.dumps(cubes, indent=1, ensure_ascii=False) + ";\n\n"
    "export const STACK_MARKUP: Record<string, { viewBox: string; width: number; html: string }> = "
    + json.dumps(stacks, indent=1, ensure_ascii=False) + ";\n")
print("wrote", out, len(cubes), "cubes,", len(stacks), "stacks")
