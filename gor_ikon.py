#!/usr/bin/env python3
"""Ikoner för Statistiklabbet: tre staplar i appens blå, med en guldstjärna.
Kör: python3 gor_ikon.py"""
import os
from PIL import Image, ImageDraw

INK = (43, 106, 143)
DARK = (27, 70, 94)
PAPER = (247, 242, 230)
GOLD = (232, 181, 58)
HERE = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(HERE, "public")


def draw(size, maskable=False):
    S = size * 4
    im = Image.new("RGB", (S, S), INK)
    d = ImageDraw.Draw(im)
    m = int(S * 0.20) if maskable else int(S * 0.14)
    w = S - 2 * m
    # tre staplar, olika höga, på en baslinje
    gap = int(w * 0.10)
    bw = (w - 2 * gap) // 3
    base = S - m - int(w * 0.06)
    for i, h in enumerate((0.44, 0.68, 0.90)):
        x0 = m + i * (bw + gap)
        hh = int(w * h)
        d.rounded_rectangle([x0, base - hh, x0 + bw, base], radius=int(bw * 0.16), fill=PAPER)
    # baslinje
    d.rounded_rectangle([m, base + int(w * 0.02), m + w, base + int(w * 0.06)],
                        radius=int(w * 0.02), fill=DARK)
    if not maskable:
        r = int(S * 0.075)
        cx, cy = m + w - r, m + r
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=GOLD)
    return im.resize((size, size), Image.LANCZOS)


def main():
    draw(48).save(os.path.join(PUB, "favicon-48.png"))
    draw(192).save(os.path.join(PUB, "icon-192.png"))
    draw(512).save(os.path.join(PUB, "icon-512.png"))
    draw(512, maskable=True).save(os.path.join(PUB, "icon-maskable-512.png"))
    draw(180).save(os.path.join(PUB, "apple-touch-icon.png"))
    print("ikoner klara")


main()
