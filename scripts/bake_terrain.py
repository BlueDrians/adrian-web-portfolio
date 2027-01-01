"""Bakes the Bromo Tengger Semeru terrain for src/components/hero-terrain.tsx.

Input: a folder with AWS Terrain Tiles (terrarium, zoom 12, x 3331-3334,
y 2137-2141) saved as {x}_{y}.png. Output: bromo-terrain.bin (heights) and
bromo-terrain.webp (colors with the sunrise light already in them).

  python -I scripts/bake_terrain.py TILES_FOLDER public/terrain

The terrain is a fan seen from the camera: columns are directions, rows are
distances, so the detail is where the visitor looks.
"""
import json
import sys
from concurrent.futures import ThreadPoolExecutor

import numpy as np
from PIL import Image

TILES, OUT = sys.argv[1:3]
QUICK = len(sys.argv) > 3
CAMERA = (567.0, 310.0)  # in pixels of the joined tiles
HEADING = 8.0  # degrees west of south
HALF_ANGLE = 42.0
NEAR, FAR = 700.0, 34000.0
COLUMNS, ROWS = 320, 380
TEXTURE = (1024, 1024) if QUICK else (2048, 2048)
METERS = 37.85  # per pixel
SUN_HEIGHT = 5.0  # degrees
SUN_FROM = np.array([0.97, -0.24])  # east, slightly north (x east, y south)

rng = np.random.default_rng(7)
HASH = rng.random((256, 256, 3)).astype("f4")


def load():
    ground = np.zeros((5 * 256, 4 * 256), "f4")
    for i, x in enumerate(range(3331, 3335)):
        for j, y in enumerate(range(2137, 2142)):
            rgb = np.asarray(Image.open(f"{TILES}/{x}_{y}.png").convert("RGB")).astype("f4")
            height = rgb[..., 0] * 256 + rgb[..., 1] + rgb[..., 2] / 256 - 32768
            ground[j * 256 : j * 256 + 256, i * 256 : i * 256 + 256] = height
    return ground


def blur(a, radius):
    r = int(radius * 3) + 1
    k = np.exp(-0.5 * (np.arange(-r, r + 1) / radius) ** 2)
    k /= k.sum()
    for axis in (0, 1):
        pad = [(0, 0), (0, 0)]
        pad[axis] = (r, r)
        p = np.pad(a, pad, "edge")
        out = np.zeros_like(a)
        for i, w in enumerate(k):
            out += w * (p[i : i + a.shape[0]] if axis == 0 else p[:, i : i + a.shape[1]])
        a = out
    return a


def sample(a, x, y):
    """Smooth (quadratic B-spline) lookup."""
    x = np.clip(x, 1, a.shape[1] - 2.01)
    y = np.clip(y, 1, a.shape[0] - 2.01)
    i, j = np.rint(x).astype("i4"), np.rint(y).astype("i4")
    u, v = (x - i).astype("f4"), (y - j).astype("f4")
    wx = (0.5 * (0.5 - u) ** 2, 0.75 - u * u, 0.5 * (0.5 + u) ** 2)
    wy = (0.5 * (0.5 - v) ** 2, 0.75 - v * v, 0.5 * (0.5 + v) ** 2)
    return sum(wy[b] * wx[c] * a[j + b - 1, i + c - 1] for b in range(3) for c in range(3))


def noise(x, y, size, layer=0):
    x, y = x / size, y / size
    i, j = np.floor(x).astype("i4"), np.floor(y).astype("i4")
    u, v = x - i, y - j
    u, v = u * u * (3 - 2 * u), v * v * (3 - 2 * v)
    h = lambda a, b: HASH[(b + 31 * layer) & 255, a & 255, layer % 3]
    return (h(i, j) * (1 - u) + h(i + 1, j) * u) * (1 - v) + (h(i, j + 1) * (1 - u) + h(i + 1, j + 1) * u) * v


def gullies(x, y, sx, sy, size):
    """Waves that run down the slope, like the gullies on the real cones."""
    i, j = np.floor(x / size).astype("i4"), np.floor(y / size).astype("i4")
    total, weight = 0.0, 1e-4
    for b in (-1, 0, 1):
        for a in (-1, 0, 1):
            h = HASH[(j + b) & 255, (i + a) & 255]
            dx = x - (i + a + h[..., 0]) * size
            dy = y - (j + b + h[..., 1]) * size
            w = np.exp(-2.2 * (dx * dx + dy * dy) / (size * size))
            total = total + w * np.cos((dx * sx + dy * sy) * (2 * np.pi / (size * 0.62)) + h[..., 2] * 2)
            weight = weight + w
    return total / weight


ground = load()
gy, gx = np.gradient(blur(ground, 1.6), METERS)
flat = np.clip(1 - np.hypot(*np.gradient(blur(ground, 4), METERS)) / 0.09, 0, 1)
ground = ground * (1 - flat) + blur(ground, 5) * flat

# Rows are closest together around Batok and Bromo
steps = np.geomspace(NEAR, FAR, 4000)
density = 1 + 1.6 * np.exp(-(((np.log(steps) - np.log(4600)) / 0.55) ** 2)) + 0.5 * (steps > 15000)
density = np.cumsum(density)
density = (density - density[0]) / (density[-1] - density[0])
distance_at = lambda v: np.interp(v, density, steps)


def fan(columns, rows):
    angle = np.radians(np.linspace(-HALF_ANGLE, HALF_ANGLE, columns)).astype("f4")
    distance = distance_at(np.linspace(0, 1, rows)).astype("f4")
    return angle, distance


def heights(angle, distance):
    """Height, position and slope for one block of rows."""
    a = angle[None, :] + np.radians(HEADING)
    x = CAMERA[0] - np.sin(a) * distance[:, None] / METERS
    y = CAMERA[1] + np.cos(a) * distance[:, None] / METERS
    h = sample(ground, x, y)
    sx, sy = sample(gx, x, y), sample(gy, x, y)
    slope = np.hypot(sx, sy)
    X, Y = x * METERS, y * METERS
    side_x, side_y = -sy / (slope + 1e-3), sx / (slope + 1e-3)
    strength = np.clip((slope - 0.1) / 0.25, 0, 1) * np.minimum(slope, 0.75)
    cut = 0
    for size, amount in ((330, 0.085), (150, 0.075), (70, 0.06)):
        cut = cut + gullies(X, Y, side_x, side_y, size) * size * amount
    h = h + cut * strength 
    rough = 0.25 + 0.75 * np.clip(slope / 0.2, 0, 1)
    h = h + rough * ((noise(X, Y, 90, 1) - 0.5) * 5 + (noise(X, Y, 34, 2) - 0.5) * 2.5)
    return h, X, Y, slope, cut * strength


def in_blocks(function, rows, size=128):
    with ThreadPoolExecutor(4) as pool:
        parts = list(pool.map(function, [slice(i, min(i + size, rows)) for i in range(0, rows, size)]))
    return [np.concatenate(p) for p in zip(*parts)]


# Shadows, on the height map itself
shadow_top = ground.copy()
rise = np.tan(np.radians(SUN_HEIGHT)) * METERS
iy, ix = np.mgrid[0 : ground.shape[0], 0 : ground.shape[1]].astype("f4")
lit = np.full_like(ground, 1e9)
for k in np.unique(np.geomspace(1.5, 260, 110).round(1)):
    px, py = ix + SUN_FROM[0] * k, iy + SUN_FROM[1] * k
    i, j = np.clip(px, 0, ground.shape[1] - 2).astype("i4"), np.clip(py, 0, ground.shape[0] - 2).astype("i4")
    clearance = (ground + k * rise - ground[j, i]) / (k * METERS)
    lit = np.minimum(lit, clearance)
lit = blur(np.clip(lit / 0.045 + 0.35, 0, 1), 0.8)
open_sky = np.clip(0.62 + (ground - blur(ground, 9)) / 210, 0.25, 1.15)


def smooth(a, lo, hi):
    t = np.clip((a - lo) / (hi - lo), 0, 1)
    return t * t * (3 - 2 * t)


angle, distance = fan(*TEXTURE)


def color(rows):
    first, last = max(rows.start - 1, 0), min(rows.stop + 1, TEXTURE[1])
    h, X, Y, slope, cut = heights(angle, distance[first:last])
    d = distance[first:last]
    along = np.gradient(h, d, axis=0)
    across = np.gradient(h, angle, axis=1) / d[:, None]
    keep = slice(rows.start - first, rows.start - first + rows.stop - rows.start)
    h, X, Y, slope, cut, along, across = (v[keep] for v in (h, X, Y, slope, cut, along, across))
    a = angle[None, :] + np.radians(HEADING)
    # Slope in map directions: forward is (-sin, cos), right is (-cos, -sin)
    east = -np.sin(a) * along - np.cos(a) * across
    south = np.cos(a) * along - np.sin(a) * across
    size = np.sqrt(1 + east**2 + south**2)
    up = np.sin(np.radians(SUN_HEIGHT))
    flat_sun = np.cos(np.radians(SUN_HEIGHT))
    sun = np.clip((up - (east * SUN_FROM[0] + south * SUN_FROM[1]) * flat_sun) / size, 0, 1)
    x, y = X / METERS, Y / METERS
    sun = sun * sample(lit, x, y)
    sky = sample(open_sky, x, y) * (0.72 + 0.28 / size) * np.clip(1 + cut / 26, 0.55, 1.25)

    patches = noise(X, Y, 420, 3) * 0.6 + noise(X, Y, 130, 4) * 0.4
    grain = noise(X, Y, 45, 5) * 0.5 + noise(X, Y, 18, 6) * 0.5
    sand = np.array([0.25, 0.235, 0.24])
    green = np.array([0.19, 0.18, 0.105])
    ash = np.array([0.43, 0.37, 0.34])
    from_bromo = np.hypot(x - 549, y - 424) * METERS
    from_semeru = np.hypot(x - 462, y - 910) * METERS
    bare = np.maximum(1 - smooth(from_bromo + patches * 700, 900, 1900), 1 - smooth(from_semeru + patches * 1500, 2600, 5200))
    on_batok = 1 - smooth(np.hypot(x - 536, y - 400) * METERS, 800, 1050)
    bare = bare * (1 - on_batok)
    plants = smooth(slope + (patches - 0.5) * 0.25, 0.1, 0.24) * (1 - bare)
    base = sand + (ash - sand) * bare[..., None]
    base = base + (green - base) * plants[..., None]
    base = base * (0.78 + 0.3 * patches + 0.22 * grain)[..., None]
    light = sun[..., None] * np.array([6.6, 2.75, 0.85]) + sky[..., None] * np.array([0.25, 0.32, 0.54])
    c = base * light
    c = c / (1 + c * 0.42)
    # Morning mist that lies on the caldera floor
    mist = (1 - smooth(h, 2085, 2290)) * smooth(h, 1850, 2000) * smooth(noise(X, Y, 1900, 7) * 0.65 + noise(X, Y, 620, 8) * 0.35, 0.36, 0.8)
    c = c + (np.array([0.27, 0.31, 0.43]) - c) * (mist * 0.62)[..., None]
    c = np.where(c < 0.0031308, c * 12.92, 1.055 * np.power(np.maximum(c, 1e-6), 1 / 2.4) - 0.055)
    return ((np.clip(c, 0, 1) * 255 + 0.5).astype("u1"),)


(texture,) = in_blocks(color, TEXTURE[1])
Image.fromarray(texture).save(f"{OUT}/bromo-terrain.webp", quality=78, method=5)

angle, distance = fan(COLUMNS, ROWS)
(mesh,) = in_blocks(lambda rows: heights(angle, distance[rows])[:1], ROWS)
mesh = mesh - (distance[:, None] ** 2) / 2 / 7.4e6  # the earth curves away
np.concatenate([(distance * 1.0).astype("<u2"), (mesh + 1000).clip(0, 65535).astype("<u2").ravel()]).tofile(f"{OUT}/bromo-terrain.bin")
print(json.dumps({"columns": COLUMNS, "rows": ROWS, "halfAngle": HALF_ANGLE, "floor": float(mesh.min())}))
