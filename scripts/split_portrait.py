"""Splits the About photo into layers at different depths, in the evening light
of /duel. Run: python -I scripts/split_portrait.py <photo> <output folder>
Needs numpy and Pillow. The outline of the person was traced by hand."""
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

PERSON = [(275,300),(285,301),(295,303),(300,302),(306,303),(309,307),(309,313),(306,319),(303,322),(303,338),(301,345),(298,350),(296,356),(296,360),(300,364),(305,370),(308,376),(311,385),(313,395),(313,410),(311,425),(309,440),(309,465),(313,478),(318,490),(323,498),(326,508),(324,515),(320,521),(319,530),(321,545),(320,556),(316,582),(313,600),(309,625),(305,645),(302,665),(300,680),(304,687),(306,694),(308,701),(316,700),(321,701),(328,704),(333,708),(337,714),(337,721),(265,721),(265,705),(266,696),(258,693),(249,689),(247,676),(249,668),(251,657),(249,645),(247,630),(246,615),(247,603),(250,590),(251,582),(255,572),(254,550),(256,540),(251,530),(250,520),(249,510),(246,500),(246,490),(243,483),(236,473),(229,462),(224,450),(219,442),(216,435),(218,427),(222,418),(228,407),(235,393),(239,381),(246,374),(255,368),(262,364),(268,359),(262,352),(259,345),(255,335),(254,322),(257,312),(263,305)]
ARM_GAP = [(240,432),(243,436),(246,445),(250,455),(251,463),(249,465),(244,456),(240,446),(238,438)]
LEFT_TRUNK = [(318,180),(325,180),(329,230),(334,290),(338,330),(342,370),(346,400),(347,436),(335,436),(335,400),(333,360),(330,300),(323,240)]
RIGHT_TRUNK = [(712,120),(720,120),(720,200),(712,250),(706,300),(704,340),(710,390),(696,390),(697,340),(698,300),(704,250)]
STAKES = [[(338,383),(342,385),(324,433),(320,432)], [(343,383),(347,383),(365,436),(360,437)]]
TOWERS = [
    [(204,140),(222,128),(256,146),(258,308),(206,308)],
    [(290,258),(355,256),(357,184),(398,176),(431,184),(446,195),(446,308),(290,308)],
    [(440,16),(470,0),(566,0),(575,24),(576,308),(444,308)],
    [(566,24),(600,17),(615,26),(620,308),(573,308)],
]

photo = Image.open(sys.argv[1]).convert("RGB")
W, H = photo.size
rgb = np.asarray(photo).astype(np.float32) / 255
Y, X = np.mgrid[0:H, 0:W].astype(np.float32)
r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]


def shape(points, hole=None):
    big = Image.new("L", (W * 4, H * 4))
    draw = ImageDraw.Draw(big)
    draw.polygon([(x * 4, y * 4) for x, y in points], fill=255)
    if hole:
        draw.polygon([(x * 4, y * 4) for x, y in hole], fill=0)
    return np.asarray(big.resize((W, H), Image.BOX)).astype(np.float32) / 255


def blur(a, radius):
    return np.asarray(Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(radius))).astype(np.float32) / 255


def grow(a, size):
    return np.asarray(Image.fromarray((a > 0.02).astype(np.uint8) * 255).filter(ImageFilter.MaxFilter(size))) > 0


def fill(image, hole):
    """Fills holes from their surroundings, coarse to fine."""
    weight = (~hole).astype(np.float32)
    levels = [(image * weight[..., None], weight)]
    while min(levels[-1][1].shape) > 2:
        c, w = levels[-1]
        h2, w2 = (c.shape[0] + 1) // 2, (c.shape[1] + 1) // 2
        pc = np.pad(c, ((0, h2 * 2 - c.shape[0]), (0, w2 * 2 - c.shape[1]), (0, 0)))
        pw = np.pad(w, ((0, h2 * 2 - w.shape[0]), (0, w2 * 2 - w.shape[1])))
        levels.append((pc.reshape(h2, 2, w2, 2, 3).sum((1, 3)) / 4, pw.reshape(h2, 2, w2, 2).sum((1, 3)) / 4))
    c, w = levels[-1]
    out = c / np.maximum(w, 1e-6)[..., None]
    for c, w in reversed(levels[:-1]):
        up = np.stack([np.asarray(Image.fromarray(out[..., k]).resize((c.shape[1], c.shape[0]), Image.BILINEAR)) for k in range(3)], -1)
        m = np.clip(w, 0, 1)[..., None]
        out = np.where(m > 0, c / np.maximum(m, 1e-6), up) * m + up * (1 - m)
    return out


def fill_rows(image, hole):
    """Fills each row with the mirrored ground on both sides, which keeps its texture."""
    out = image.copy()
    for y in range(H):
        xs = np.flatnonzero(hole[y])
        if not len(xs):
            continue
        a, c = xs[0], xs[-1] + 1
        x = np.arange(a, c)
        left = image[y, np.clip(2 * a - 1 - x, 0, W - 1)]
        right = image[y, np.clip(2 * c - x, 0, W - 1)]
        t = ((x - a + 0.5) / (c - a))[:, None]
        t = t * t * (3 - 2 * t)
        out[y, a:c] = left * (1 - t) + right * t
    return out


person = blur(shape(PERSON, ARM_GAP), 0.7)
light = rgb.mean(-1)
leaf = np.clip((g - b - 0.05) / 0.1, 0, 1)
dark = np.clip((0.36 - light) / 0.12, 0, 1) * (b - r < 0.06)
leaves = np.maximum(leaf, dark)
towers = np.max([shape(points) for points in TOWERS], 0)
# Against the sky, whatever is less blue than the sky is a leaf
against_sky = np.clip((0.86 - b) / 0.3, 0, 1)
leaves = np.where(towers > 0.5, leaves, against_sky)
left = leaves * (X > 212) * (X < 418) * (Y < 283) * ~((X < 262) * (Y > 128))
right = leaves * (X > 645) * (Y < 262)
trees_left = np.max([left, *(blur(shape(part), 0.6) for part in [LEFT_TRUNK, *STAKES])], 0)
trees_right = np.maximum(right, blur(shape(RIGHT_TRUNK), 0.6))
trees = np.maximum(trees_left, trees_right) * (1 - person)

behind = grow(person, 7)
scene = fill(rgb, grow(trees, 5) | behind)
scene = fill_rows(scene, behind)
# Cut edges keep the color of their own layer, not of what was behind them
own = lambda mask: fill(rgb, mask < 0.9)

sky = np.clip((scene[..., 2] - 0.56) / 0.12, 0, 1) * (1 - blur(towers, 0.6)) * np.clip((306 - Y) / 6, 0, 1)
sky = blur(sky, 0.6)


def evening(image, amount=1.0):
    linear = np.clip(image, 0, 1) ** 2.2
    grey = (linear * [0.3, 0.5, 0.2]).sum(-1, keepdims=True)
    tinted = (grey * 0.5 + linear * 0.5) * np.array([0.5, 0.42, 0.6])
    return np.clip(tinted, 0, 1) ** (1 / 2.2)


t = np.clip((306 - Y) / 306, 0, 1)[..., None]
glow = np.array([0.62, 0.32, 0.27]); middle = np.array([0.33, 0.25, 0.42]); top = np.array([0.14, 0.15, 0.3])
air = np.where(t < 0.5, glow + (middle - glow) * (t * 2) ** 0.8, middle + (top - middle) * (t * 2 - 1))
cloud = (scene.min(-1, keepdims=True) - 0.3) * 0.22
back = evening(scene)
haze = np.exp(-np.abs(Y - 306) / 70)[..., None] * 0.28
back = back * (1 - haze) + glow * haze
back = back * (1 - sky[..., None]) + (air + cloud) * sky[..., None]

save = lambda a, name, alpha=None: Image.fromarray((np.clip(a if alpha is None else np.dstack([a, alpha]), 0, 1) * 255).astype(np.uint8)).save(f"{sys.argv[2]}/{name}", quality=88, method=6, exact=True)
save(back, "back.webp")
save(evening(own(trees)), "trees.webp", trees)
figure = evening(own(person))
# A warm edge from the low sun on his right, where the photo is sunlit too
edge = np.clip(person - np.roll(blur(person, 2.5), -3, 1), 0, 1)[..., None]
figure = figure + edge * np.array([0.5, 0.24, 0.12]) * (X > 270)[..., None]
save(figure, "person.webp", person)
flat = back * (1 - trees[..., None]) + evening(own(trees)) * trees[..., None]
flat = flat * (1 - person[..., None]) + figure * person[..., None]
Image.fromarray((np.clip(flat, 0, 1) * 255).astype(np.uint8)).save(f"{sys.argv[2]}/flat.jpg", quality=88)
if len(sys.argv) > 3:
    sheet = Image.new("RGB", (W * 2, H * 2), (255, 0, 255))
    sheet.paste(Image.open(f"{sys.argv[2]}/flat.jpg"), (0, 0))
    sheet.paste(Image.open(f"{sys.argv[2]}/back.webp"), (W, 0))
    for name, at in (("trees", (0, H)), ("person", (W, H))):
        layer = Image.open(f"{sys.argv[2]}/{name}.webp")
        sheet.paste(layer, at, layer)
    sheet.save(sys.argv[3])
