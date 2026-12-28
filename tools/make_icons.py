"""Draws the brand images: points on a sphere, joined to their neighbours.

Like the card's sphere, but with few points spread evenly, so that it still reads
as a sphere at 48 pixels. The seed is fixed, so every run gives the same images.
Needs Pillow. The committed images were made with Pillow 13.0.0.

    python tools/make_icons.py
"""

from __future__ import annotations

import math
from collections.abc import Callable
from pathlib import Path

from PIL import Image, ImageDraw

BRAND = Path(__file__).parent.parent / "custom_components" / "constellation" / "brand"

SEED = 11
POINTS = 36
# How far a point may be from its even place.
JITTER = 0.07
NEIGHBOURS = 3
TILT = 0.32
# Drawn larger and scaled down, for smooth edges.
SUPERSAMPLE = 4
CANVAS = 512

# The colour of the far side and of the near side.
THEMES = {
    "": ((2, 112, 184), (8, 62, 116)),
    "dark_": ((41, 182, 246), (214, 244, 255)),
}


def seeded(seed: int) -> Callable[[], float]:
    """The same random numbers as seeded() in card/src/shapes/shape.ts."""
    state = seed & 0xFFFFFFFF

    def times(a: int, b: int) -> int:
        return (a * b) & 0xFFFFFFFF

    def next_number() -> float:
        nonlocal state
        state = (state + 0x6D2B79F5) & 0xFFFFFFFF
        t = times(state ^ (state >> 15), state | 1)
        t ^= (t + times(t ^ (t >> 7), t | 61)) & 0xFFFFFFFF
        return (t ^ (t >> 14)) / 4294967296

    return next_number


def layout() -> list[tuple[float, float, float]]:
    """Points spread evenly over a unit sphere, each moved a little."""
    random = seeded(SEED)
    golden = math.pi * (3 - math.sqrt(5))
    points = []
    for i in range(POINTS):
        u = 1 - 2 * (i + 0.5) / POINTS + (random() - 0.5) * JITTER
        u = max(-1.0, min(1.0, u))
        angle = i * golden + (random() - 0.5) * JITTER * 4
        s = math.sqrt(1 - u * u)
        points.append((s * math.cos(angle), u, s * math.sin(angle)))
    return points


def links(points: list[tuple[float, float, float]]) -> list[tuple[int, int]]:
    """Each point with its nearest neighbours."""
    pairs = set()
    for i, point in enumerate(points):
        near = sorted(
            (math.dist(point, other), j) for j, other in enumerate(points) if j != i
        )
        pairs.update((min(i, j), max(i, j)) for _, j in near[:NEIGHBOURS])
    return sorted(pairs)


def draw(far: tuple[int, int, int], near: tuple[int, int, int]) -> Image.Image:
    """One image at the supersampled size, on a transparent background."""
    size = CANVAS * SUPERSAMPLE
    cos, sin = math.cos(TILT), math.sin(TILT)
    points = [(x, y * cos - z * sin, y * sin + z * cos) for x, y, z in layout()]

    def place(point: tuple[float, float, float]) -> tuple[float, float]:
        return size / 2 + point[0] * size * 0.43, size / 2 - point[1] * size * 0.43

    def depth(z: float) -> float:
        return min(1.0, max(0.0, (z + 1) / 2))

    def colour(d: float, alpha: float) -> tuple[int, int, int, int]:
        mixed = (round(a + (b - a) * d) for a, b in zip(far, near, strict=True))
        return (*mixed, round(alpha * 255))

    # The colour of nothing is the far one, so that scaling leaves no dark rim.
    image = Image.new("RGBA", (size, size), (*far, 0))

    def sheet() -> Image.Image:
        return Image.new("RGBA", (size, size), (*far, 0))

    # Each line and point has a sheet of its own, so that they show through
    # each other. From the far side to the near one.
    for i, j in sorted(links(points), key=lambda p: points[p[0]][2] + points[p[1]][2]):
        d = depth((points[i][2] + points[j][2]) / 2)
        line = sheet()
        ImageDraw.Draw(line).line(
            [place(points[i]), place(points[j])],
            fill=colour(d, 0.30 + 0.45 * d),
            width=round((5 + 5 * d) * SUPERSAMPLE),
        )
        image.alpha_composite(line)
    for point in sorted(points, key=lambda p: p[2]):
        d = depth(point[2])
        x, y = place(point)
        radius = (12 + 17 * d) * SUPERSAMPLE
        dot = sheet()
        ImageDraw.Draw(dot).ellipse(
            [x - radius, y - radius, x + radius, y + radius],
            fill=colour(d, 0.60 + 0.40 * d),
        )
        image.alpha_composite(dot)
    return image


def main() -> None:
    BRAND.mkdir(exist_ok=True)
    for prefix, (far, near) in THEMES.items():
        image = draw(far, near)
        for suffix, side in (("", 256), ("@2x", 512)):
            small = image.resize((side, side), Image.Resampling.LANCZOS)
            small.save(BRAND / f"{prefix}icon{suffix}.png", optimize=True)


if __name__ == "__main__":
    main()
